import {createRemoteJWKSet,jwtVerify,type JWTVerifyGetKey} from 'jose'
import {aggregate} from '../academy-report/dashboard'
import {sources} from '../../attribution'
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
 const groups:[string,string[][]][]=[
  ['방문과 체류',[
   ['전체 방문',visits+'회'],['순방문 추정',eligible?`${people}명 · 신규 ${n('new')} / 재방문 ${n('return')}`:'—'],
   ['평균 유효 체류',dwell],['측정 표본',`순방문 ${eligible}회 · 체류 ${timed}회`]]],
  ['캠퍼스별 상담 클릭',[['전체',clicks+'회 · '+percent(clicks,visits)],['광교',detail('g',g)],['호매실',detail('h',h)]]],
  ['유입 경로',refs.length?refs.map(k=>[sources[k],n('src_'+k)+'회 · '+percent(n('src_'+k),visits)]):[['분류된 방문','없음']]]
 ]
 const title=stamp.slice(0,10)+' · 00:00 ~ '+stamp.slice(11,16)+' KST'
 const note='순방문은 브라우저 기준 추정치입니다. 체류는 탭을 떠날 때 받은 표본 기준입니다. 상담은 전화·톡톡 클릭이며 두 캠퍼스에 중복될 수 있습니다. 점검 범위는 조회 성공과 기록의 일관성입니다.'
 const url='https://www.mechacoding.kr/admin'
 const text=[title,status,...groups.map(([name,rows])=>name+'\n'+rows.map(r=>r.join('  ')).join('\n')),note,url].join('\n\n')
 const html=`<div lang="ko" style="background:#f2f5f6;padding:12px;font:15px/1.55 Arial,sans-serif;color:#153343"><div style="max-width:580px;margin:auto">
 <div style="background:#123343;color:white;border-radius:14px;padding:22px"><b style="letter-spacing:2px;color:#98ecd3">MECHA CODING</b><h2 style="margin:10px 0 3px">오늘의 방문과 상담</h2>${title}</div>
 <p style="padding:14px;background:${warnings.length?'#fff1d4':'#def5ec'};border-radius:10px"><b>${warnings.length?'확인 필요':'기록 점검'}</b>　${status}</p>
 ${groups.map(([name,rows])=>`<div style="padding:16px;margin-bottom:12px;background:white;border-radius:12px"><b style="color:#006853;font-size:17px">${name}</b><table width="100%" style="border-collapse:collapse;font-size:14px">${rows.map(([k,v])=>`<tr><th style="text-align:left;padding:10px 0;border-bottom:1px solid #e4eceb;width:38%">${k}</th><td style="text-align:right;padding:10px 0;border-bottom:1px solid #e4eceb">${v}</td></tr>`).join('')}</table></div>`).join('')}
 <p style="font-size:13px;color:#465e69">${note}</p><a href="${url}" style="display:block;text-align:center;padding:14px;background:#123343;color:white;border-radius:10px;text-decoration:none">상세 통계 열기</a></div></div>`
 return {day:stamp.slice(0,10),attention:!!warnings.length,html,text}
}
