import {createRemoteJWKSet,jwtVerify,type JWTVerifyGetKey} from 'jose'
import {aggregate} from '../academy-report/dashboard'
import {sources,apps,marks,modes,areas} from '../../attribution'
import {summary} from '../../metrics'

const audience='755120666350-okftoai7au5hjmhvcl9jcvrn688i7h3i.apps.googleusercontent.com'
const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))
export async function allowed(req:Request,key:JWTVerifyGetKey=keys){
 const owner=process.env.REPORT_GOOGLE_SUB
 const bearer=req.headers.get('authorization')||''
 if(!owner||!/^\d{10,24}$/.test(owner)||!bearer.startsWith('Bearer ')||bearer.length>8192)return false
 try{
   const {payload}=await jwtVerify(bearer.slice(7),key,{issuer:['https://accounts.google.com','accounts.google.com'],audience,subject:owner,algorithms:['RS256'],requiredClaims:['iat','exp'],maxTokenAge:'65m'})
   return payload.aud===audience&&(!payload.azp||payload.azp===audience)
 }catch{return false}
}
type Section=[string,string[][],string?]
function trafficSections(n:(key:string)=>number):Section[]{
 const total=n('visit'),tracked=n('vis_total'),unknown=n('src_unknown')
 const sections:Section[]=[]
 const counts=(prefix:string,labels:Record<string,string>,omit='')=>Object.entries(labels)
   .filter(([id])=>id!==omit&&n(prefix+id)>0)
   .sort(([a],[b])=>n(prefix+b)-n(prefix+a))
   .map(([id,label])=>label+' '+n(prefix+id)+'회').join(' · ')
 if(unknown){
   const missed=Math.max(0,unknown-n('unknown_same')-n('unknown_back')-n('unknown_new'))
   const history=counts('unknown_',{same:'당일 재방문',back:'이전 1~29일 내 방문',new:'신규 추정'})
   const fields=[['방문 이력',[history,missed?'판별 불가 '+missed+'회':''].filter(Boolean).join(' · ')]]
   const why=counts('unknown_',{resume:modes.resume,internal:modes.internal,empty:modes.empty})
   const first=counts('unknown_first_',sources,'unknown')
   if(why)fields.push(['시작 방식',why])
   if(first)fields.push(['첫 유입 단서',first])
   sections.push(['직접·출처 미상 '+unknown+'회',fields,'이전에 확인된 경로가 있어도 이번 방문의 출처는 미상으로 유지합니다.'])
 }
 const coverage='전체 '+total+'회 중 '+tracked+'회'
 const details=[['상세 기록',coverage]]
 if(tracked){
   details.push(['처음 확인된 채널',counts('vis_first_',{...sources,unknown:'이력 없음'})],
     ['이번 방문 방식',counts('vis_mode_',modes)],
     ['앱 브라우저 추정',counts('vis_app_',apps,'none')||'감지 없음'],
     ['광고·공유 표시',counts('vis_mark_',{...marks,meta:'메타 링크',google:'구글 광고 표시'},'none')||'감지 없음'])
 }
 sections.push(['유입 상세',details,tracked?
   '첫 채널은 브라우저별 최대 30일 기준입니다. 각 행은 같은 방문을 다른 기준으로 봅니다. 앱이나 메타 링크만으로 유료 광고 여부를 판단할 수 없습니다.':
   '상세 기록이 아직 없습니다. 이전 방문은 소급하지 않습니다.'])
 if(tracked||n('campusg_total')||n('campush_total')){
   const rows:string[][]=[]
   for(const [key,name] of Object.entries(areas)){
     const count=n('vis_link_'+key),g=n('campusg_link_'+key),h=n('campush_link_'+key)
     if(count||g||h)rows.push([name+' 링크',count+'회 방문 · '+(g||h?'광교 '+g+' / 호매실 '+h+' 클릭':'상담 클릭 없음')])
   }
   const first=counts('vis_initial_',areas)
   if(first)rows.unshift(['첫 링크 대상',first])
   for(const [campus,name] of [['g','광교'],['h','호매실']]){
     const via=Object.entries(sources).flatMap(([src,label])=>{
       const clicks=Object.keys(areas).reduce((s,k)=>s+n('campus'+campus+'_route_'+src+'_'+k),0)
       return clicks?[label+' '+clicks+'회']:[]
     })
     if(via.length)rows.push([name+' 상담 경로',via.join(' · ')])
   }
   if(rows.length)sections.push(['캠퍼스 링크와 상담',rows,'이번 링크의 대상과 실제 상담 버튼을 누른 캠퍼스를 구분합니다. 상세 기록이 있는 방문만 포함합니다.'])
 }
 return sections
}

export function digest(rows:string[],now:number){
 const day=Math.floor(now/86400000)
 const stamp=new Date(now).toISOString()
 const m=aggregate(rows,day,1)
 const n=(s:string)=>m[s]||0
 const visits=n('visit'),eligible=n('measured'),people=n('new')+n('return'),timed=n('samplesall')
 const clicks=n('contact')
 const percent=(x:number,y:number)=>y?(100*x/y).toFixed(1)+'%':'—'
 const seconds=timed?Math.round(n('timeall')/timed):0
 const dwell=timed?(seconds>=60?Math.floor(seconds/60)+'분 ':'')+seconds%60+'초':'—'
 const refs=Object.keys(sources).filter(k=>n('src_'+k)).sort((a,b)=>n('src_'+b)-n('src_'+a))
 const attributed=refs.reduce((t,k)=>t+n('src_'+k),0)
 const warnings:string[]=[]
 if(!visits)warnings.push('방문 기록 없음 · 수집 여부 확인 필요')
 else{
   if(!eligible)warnings.push('순방문 표본 없음')
   if(!timed)warnings.push('체류시간 표본 없음')
   if(attributed<visits)warnings.push('유입 분류 제외 '+(visits-attributed)+'회')
 }
 const campus=(c:string)=>Array.from({length:8},(_,i)=>n('first'+c+i)).reduce((a,b)=>a+b,0)
 const g=campus('g'),h=campus('h')
 if(attributed>visits||people>eligible||eligible>visits||timed>visits||clicks>visits||Math.max(g,h)>clicks||g+h<clicks||n('nall')>visits)warnings.push('집계 합계 불일치')
 if(rows.some(r=>r.includes('/sample/')&&summary(r.split('/')[3]?.replace(/\.txt$/,'')||'')?.day!==day))warnings.push('체류 기록 형식 확인 필요')
 const status=warnings.join(' · ')||'조회 및 집계 합계 이상 없음'
 const detail=(c:string,v:number)=>`${v}회 (${percent(v,visits)}) · 전화 ${n('channel'+c+'p')} · 톡톡 ${n('channel'+c+'t')}`
 const groups:Section[]=[
  ['방문과 체류',[
   ['전체 방문',visits+'회'],['순방문 추정',eligible?`${people}명 · 신규 ${n('new')} / 재방문 ${n('return')}`:'—'],
   ['평균 유효 체류',dwell],['측정 표본',`순방문 ${eligible}회 · 체류 ${timed}회`]]],
  ['캠퍼스별 상담 클릭',[['전체',clicks+'회 · '+percent(clicks,visits)],['광교',detail('g',g)],['호매실',detail('h',h)]]],
  ['유입 경로',refs.length?refs.map(k=>[sources[k],n('src_'+k)+'회 · '+percent(n('src_'+k),visits)]):[['분류된 방문','없음']]],
  ...trafficSections(n)
 ]
 const title=stamp.slice(0,10)+' · 00:00 ~ '+stamp.slice(11,16)+' KST'
 const note='순방문은 브라우저 기준 추정치입니다. 체류는 탭을 떠날 때 받은 표본 기준입니다. 상담은 전화·톡톡 클릭이며 두 캠퍼스에 중복될 수 있습니다. 점검 범위는 조회 성공과 기록의 일관성입니다.'
 const url='https://www.mechacoding.kr/admin'
 const text=['메카코딩학원 · 오늘의 방문과 상담',title,status,...groups.map(([name,rows,help])=>[name,...rows.map(r=>r.join('  ')),help].filter(Boolean).join('\n')),note,url].join('\n\n')
 const formatValue=(value:string,stack:boolean)=>value.split(' · ').map(x=>`<span style="display:inline-block">${x}</span>`).join(stack?'<br>':' · ')
 const html=`<div lang="ko" style="background:#f2f5f6;padding:12px;font:15px/1.55 Arial,sans-serif;color:#153343;word-break:keep-all"><div style="max-width:580px;margin:auto">
 <div style="background:#123343;color:white;border-radius:14px;padding:18px 22px 22px">
 <img src="https://www.mechacoding.kr/images/MechaCoding-logo-white.png" width="200" height="63" alt="메카코딩학원" style="display:block;width:200px;max-width:100%;height:auto;margin-left:-11px;color:white;font-size:18px;font-weight:bold;border:0">
 <h2 style="margin:10px 0 3px;font-size:21px;line-height:1.4">오늘의 방문과 상담</h2><span style="font-size:14px;color:#d6e5ec">${title}</span></div>
 <p style="padding:14px;background:${warnings.length?'#fff1d4':'#def5ec'};border-radius:10px"><b>${warnings.length?'확인 필요':'기록 점검'}</b>　${status}</p>
 ${groups.map(([name,rows,help])=>`<div style="padding:16px;margin-bottom:12px;background:white;border-radius:12px;word-break:keep-all;overflow-wrap:anywhere"><h3 style="margin:0 0 4px;color:#006853;font-size:17px">${name}</h3><table width="100%" style="border-collapse:collapse;font-size:14px;table-layout:fixed">${rows.map(([k,v])=>`<tr><th scope="row" style="text-align:left;vertical-align:top;padding:10px 8px 10px 0;border-bottom:1px solid #e4eceb;width:34%">${k}</th><td style="text-align:right;padding:10px 0;border-bottom:1px solid #e4eceb">${formatValue(v,!!help)}</td></tr>`).join('')}</table>${help?`<p style="color:#455f6b;font-size:13px;margin:10px 0 0">${help}</p>`:''}</div>`).join('')}
 <p style="font-size:13px;color:#465e69">${note}</p><a href="${url}" style="display:block;text-align:center;padding:14px;background:#123343;color:white;border-radius:10px;text-decoration:none">상세 통계 열기</a></div></div>`
 return {day:stamp.slice(0,10),attention:!!warnings.length,html,text}
}
