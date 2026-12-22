import {sources,known,apps,marks,modes,areas,readContext,target} from '../../attribution'
import {summary,unique,campaigns} from '../../metrics'
import {breakdown} from './breakdown'
type Counts=Record<string,number>
const names=['','Discovery','Foundation','VEX IQ Competition','VEX V5 Competition','Software & AI','Maker & Innovation','Future Ready']
const sourceKeys=Object.keys(sources)
const labels=['홈','교육과정','작품','학원 소개','상담','실험실']
const ages=['5~7세','초1~3','초4','초5~6','중등','고등']
const works=['이진수 회전판','센서 자동차','경기 로봇','브릭 모빌','3단 선풍기','공 발사대']
const add=(m:Counts,k:string,v=1)=>m[k]=(m[k]||0)+v
const rate=(a:number,b:number)=>b?(100*a/b).toFixed(1)+'%':'—'
const avg=(s:number,n:number)=>{const sec=Math.round(s/n);return !n?'—':(sec>=60?Math.floor(sec/60)+'분 ':'')+sec%60+'초'}
const sum=(a:number[])=>a.reduce((x,y)=>x+y,0)
const date=(day:number)=>new Date(day*86400000).toISOString().slice(0,10)
const channel=(k:string)=>['blog','place','search','naver','pgg','phm'].includes(k)?'네이버':['google','ggg','ghm'].includes(k)?'구글':['carrot','dgg','dhm'].includes(k)?'당근':sources[k]
const region=(k:string,ad:string)=>areas[target(k,ad)]
export function aggregate(rows:string[],today:number,days:number){
 const from=date(today-days+1),until=date(today)
 const m:Counts=Object.create(null),samples=new Map<string,ReturnType<typeof summary>>()
 const start=today-days+1
 function groups(src:string,ad:string){
   return ['all',src,'ch'+channel(src),'area'+region(src,ad),'ad'+ad,'pair'+src+ad]
 }
 for(const row of rows){
   const [,day,labels,file]=row.split('/')
   if(day<from||day>until)continue
   const d=Date.parse(day)/86400000
   if(!Number.isInteger(d))continue
   if(labels==='sample'){
     const s=summary(file?.replace(/\.txt$/,'')||'')
     if(s&&s.day===d&&s.seq>(samples.get(s.id)?.seq||0))samples.set(s.id,s)
     continue
   }
   const batch=labels.split('.')
   const ctx=readContext(batch.find(k=>k.startsWith('ctx_'))||'')
   for(const k of batch){
     add(m,k)
     if(k==='visit')add(m,'day'+d)
     if(k==='contact')add(m,'click'+d)
     const [type,src,ad,dev,prev,lang]=k.split('_')
     if(!known(src))continue
     if(type==='src')add(m,'platform'+channel(src))
     if(!campaigns.includes(ad))continue
     if(type==='start'&&src==='unknown'){
       const status=+prev===0?'same':+prev<30?'back':+prev===30?'new':'na'
       add(m,'unknown_'+status)
       add(m,'unknown_'+(ctx?.mode||'old'))
       if(ctx){
         add(m,'unknown_first_'+ctx.first)
         add(m,'unknown_app_'+ctx.app)
         add(m,'unknown_mark_'+ctx.mark)
       }
     }
     if(ctx&&['start','lead','camp'].includes(type)){
       const prefix=type==='start'?'vis':type==='lead'?'leads':'campus'+dev
       const {first,initial,mode,app,mark,area}=ctx
       for(const key of ['total','first_'+first,'mode_'+mode,'app_'+app,'mark_'+mark,
           'link_'+area,'initial_'+initial,'route_'+src+'_'+area]){
         add(m,prefix+'_'+key)
       }
     }
     if(type==='start'){
       add(m,'device'+dev);add(m,'lang'+lang)
       if(+prev<31){
         add(m,'eligible'+d)
         add(m,'measured')
         if(unique(+prev,d-start))add(m,+prev===30?'new':'return')
         if(+prev>0)add(m,'uniq'+d)
         if(+prev>Math.min(d-start,(d+3)%7))add(m,'week'+(d-(d+3)%7))
         if(+prev>Math.min(d-start,Number(day.slice(-2))-1))add(m,'month'+day.slice(0,7))
       }
       add(m,'base'+d)
       for(const key of groups(src,ad))add(m,'n'+key)
     }
     if(type==='camp')for(const key of groups(src,ad))add(m,'to'+dev+key)
     if(type==='lead')for(const key of groups(src,ad))add(m,'lead'+key)
   }
 }
 for(const s of Array.from(samples.values())){
   if(!s)continue
   for(const key of groups(s.src,s.ad)){
     add(m,'samples'+key);add(m,'time'+key,s.total)
     for(const v of s.actions)if(v.startsWith('c')||v==='t')add(m,key+v)
   }
   add(m,'bucket'+[10,30,60,180,Infinity].findIndex(b=>s.total<b))
   add(m,'last'+s.last)
   s.seconds.forEach((t,i)=>{if(t>=0){add(m,'page'+i);add(m,'seconds'+i,t)}})
   for(const v of s.actions)add(m,'act'+v)
 }
 return m
}
function table(head:string[],rows:(string|number)[][]){
 return `<div class="scroll" tabindex="0" role="region" aria-label="${head[0]} 표"><table><thead><tr>${head.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map((x,i)=>i?'<td>'+x+'</td>':'<th scope="row">'+x+'</th>').join('')+'</tr>').join('')}</tbody></table></div>`
}
const detail=(title:string,body:string)=>'<details><summary>'+title+'</summary>'+body+'</details>'
function originDetails(n:(key:string)=>number){
 const missing=n('src_unknown'),tracked=n('vis_total')
 const split=(key:string)=>[n('vis_'+key),n('leads_'+key),n('campusg_'+key),n('campush_'+key)]
 const rows=(group:string,map:Record<string,string>,showUnknown=false)=>
   Object.entries(map).flatMap(([id,name])=>{
     const key=group+'_'+id
     const counts=split(key)
     return counts.some(Boolean)?[[name,...counts,...(showUnknown?[n('unknown_'+key)]:[])]]:[]
   })
 const contact=['방문','상담 클릭','광교 클릭','호매실 클릭']
 const grid=(title:string,group:string,map:Record<string,string>,unassigned=false)=>{
   const data=rows(group,map,unassigned)
   return data.length?table([title,...contact,...(unassigned?['출처 미상 방문']:[])],data):'<p>'+title+' · 아직 기록이 없습니다.</p>'
 }
 const first={...sources,unknown:'확인 이력 없음'}
 const status=[['같은 날 다시 방문',n('unknown_same')],['이전 1~29일 내 방문',n('unknown_back')],
   ['신규 추정',n('unknown_new')],['판별 불가',Math.max(0,missing-n('unknown_same')-n('unknown_back')-n('unknown_new'))]] as [string,number][]
 const clues=[['기존 탭 재개',n('unknown_resume')],['사이트 내부',n('unknown_internal')],['외부 출처 없음',n('unknown_empty')],
   ['이전 기록 등 구분 불가',Math.max(0,missing-n('unknown_resume')-n('unknown_internal')-n('unknown_empty'))]] as [string,number][]
 const route=Object.fromEntries(sourceKeys.flatMap(src=>Object.entries(areas).map(([key,name])=>[src+'_'+key,sources[src]+' · '+name])))
 return detail('직접·출처 미상 '+missing+'회 · 재방문과 기존 탭',
   missing?'<h4>브라우저 방문 이력</h4>'+bars(status,missing)+'<h4>이번 방문이 시작된 방식</h4>'+bars(clues,missing)+
   '<p>같은 방문을 두 기준으로 나눴습니다. 두 표를 더하지 마세요. 외부 출처가 없어도 주소를 직접 입력했다고 단정할 수 없습니다.</p>':'<p>이 기간에 출처 미상 방문이 없습니다.</p>')+
   detail('처음 확인된 유입과 이번 방문 · 상세 '+tracked+'회',
     '<p>처음 식별한 채널을 브라우저별로 최대 30일 기억합니다. 표의 수치는 해당 이력이 있는 방문 횟수입니다. 원래 방문 경로는 바꾸지 않습니다.</p>'+
     grid('처음 확인된 채널','first',first,true)+grid('이번 방문 방식','mode',modes)+
     '<p>출처 미상 방문은 전체 방문에 포함됩니다. 상세 집계 도입 전 기록은 아래 표에 소급하지 않습니다.</p>')+
   detail('앱 브라우저와 광고·공유 링크 단서',
     grid('앱 브라우저 추정','app',apps,true)+grid('링크 표시','mark',marks,true)+
     '<p>앱과 링크는 별도 단서입니다. 공유된 링크일 수 있어 메타 표시는 유료 광고로 계산하지 않습니다. 광고 클릭 ID나 브라우저 원문은 저장하지 않습니다.</p>')+
   detail('캠퍼스별 첫 유입 → 이번 링크 → 상담 클릭',
     grid('첫 유입 링크 대상','initial',areas)+grid('이번 링크 대상','link',areas)+grid('이번 경로와 대상','route',route)+
     '<p>각 표는 같은 방문을 다른 기준으로 보여 줍니다. 클릭은 실제로 선택한 캠퍼스별로 세며 한 방문에서 양쪽을 누르면 각각 집계됩니다.</p>')
}
function bars(rows:[string,number][],total:number){
 return rows.map(([key,v])=>`<div class="bar"><span>${key}</span><span class="rail"><i style="width:${total?Math.min(100,v*100/total):0}%"></i></span><b>${v}회</b><small>${rate(v,total)}</small></div>`).join('')
}
function panel(m:Counts,today:number,days:number){
 const n=(k:string)=>m[k]||0
 const a=(k:string)=>n('act'+k)
 const vis=n('visit'),base=n('nall'),sample=n('samplesall'),people=n('new')+n('return')
 const title=days===1?'오늘':'최근 '+days+'일'
 const indices=[1,2,3,4,5,6,7]
 const first=(c:string)=>sum([0,...indices].map(i=>n('first'+c+i)))
 const card=(k:string,v:string,note:string)=>`<article><b>${k}</b><strong>${v}</strong><span>${note}</span></article>`
 const campus=(c:string,name:string)=>card(name+' 캠퍼스',first(c)+'회',`전화 ${n('channel'+c+'p')} · 톡톡 ${n('channel'+c+'t')} · 전환 ${rate(first(c),vis)}<br>과정 미선택 ${n('first'+c+'0')} · 모바일 상담창 ${a('b'+c)}회`)
 const sorted=sourceKeys.slice().sort((x,y)=>n('src_'+y)-n('src_'+x))
 const platforms=Array.from(new Set(sorted.map(channel))).sort((x,y)=>n('platform'+y)-n('platform'+x))
 const tagged=sum(platforms.map(k=>n('platform'+k)))
 const metrics=(key:string)=>[base?n('n'+key):'—',base?n('lead'+key):'—',base?n('tog'+key):'—',base?n('toh'+key):'—',rate(n('lead'+key),n('n'+key)),avg(n('time'+key),n('samples'+key)),n('samples'+key)]
 const cols=['측정 방문','상담 클릭','광교','호매실','전환율','평균 체류','시간 표본']
 const campaignsUsed=campaigns.filter(ad=>n('nad'+ad)||n('leadad'+ad))
 const byAd=(ad:string)=>ad==='none'?'광고 태그 없음':ad==='paid'?'유료 · 코드 없음':ad
 const dates=Array.from({length:days},(_,i)=>today-days+1+i)
 function trend(mode:string){
   const groups=new Map<string,number[]>()
   for(const d of dates){
    const key=mode==='일'?''+d:mode==='주'?''+(d-(d+3)%7):date(d).slice(0,7)
    if(!groups.has(key))groups.set(key,[])
    groups.get(key)!.push(d)
   }
   return table([mode+'별','방문','순방문 추정','상담 클릭','전환율'],Array.from(groups).reverse().map(([k,ds])=>{
     const count=(p:string)=>sum(ds.map(d=>n(p+d)))
     const v=count('day'),c=count('click')
     return [mode==='월'?k:date(ds[0]).slice(5)+(ds.length>1?' ~ '+date(ds[ds.length-1]).slice(5):''),v,count('eligible')?n((mode==='일'?'uniq':mode==='주'?'week':'month')+k):'—',c,rate(c,v)]
   }))
 }
 const peak=Math.max(1,...dates.map(d=>n('day'+d)))
 const graph=`<div class="chart" tabindex="0" role="region" aria-label="일별 방문 횟수">${dates.map(d=>`<div title="${date(d)} · ${n('day'+d)}회"><b>${n('day'+d)||''}</b><i style="height:${100*n('day'+d)/peak}px"></i><small>${date(d).slice(5)}</small></div>`).join('')}</div>`
 const courses=indices.slice().sort((i,j)=>n('pick'+j)-n('pick'+i))
 return `<section class="period p${days}" id="d${days}">
 <h2>${title} <small>${date(dates[0])} ~ ${date(today)}</small></h2>
 <div class="cards">
 ${card('전체 방문',vis+'회','상담 클릭 '+n('contact')+'회 · 전환 '+rate(n('contact'),vis))}
 ${card('순방문 추정',n('measured')?people+'명':'—','신규 '+(people?n('new'):'—')+' · 재방문 '+(people?n('return'):'—')+' · 1인당 '+(people?(n('measured')/people).toFixed(1)+'회':'—'))}
 ${card('평균 유효 체류',avg(n('timeall'),sample),'10초 미만 '+rate(n('bucket0'),sample)+' · '+sample+'회 측정')}
 </div>
 <p>전체 ${vis}회 중 새 집계 ${base}회 · 순방문 계산 가능 ${n('measured')}회 · 시간 요약 ${sample}회</p>
 <div class="duo">${campus('g','광교')}${campus('h','호매실')}</div>
 <p>상담은 전화·톡톡을 누른 방문입니다. 실제 통화·등록은 확인할 수 없습니다. 두 캠퍼스를 누르면 양쪽에 포함됩니다.</p>
 <div class="box"><h3>어디서 들어왔나요?</h3>
 ${bars(platforms.filter(k=>n('platform'+k)).map(k=>[k,n('platform'+k)]),tagged)}
 <p>경로 집계 ${tagged}회 · 이전 방식 등 제외 ${Math.max(0,vis-tagged)}회. 직접·출처 미상에는 앱이 출처를 숨긴 경우도 포함됩니다.</p>
 ${originDetails(n)}
 ${detail('전체 유입 채널 · 상담 전환과 체류',table(['플랫폼','전체 방문',...cols],platforms.filter(k=>n('platform'+k)).map(k=>[k,n('platform'+k),...metrics('ch'+k)]))+table(['유입 경로','전체 방문',...cols],sorted.map(k=>[sources[k],n('src_'+k),...metrics(k)]))+'<p>상담 전환율과 평균 시간은 각각 측정 방문과 시간 표본 기준입니다. 광교·호매실은 실제로 클릭한 캠퍼스입니다.</p>')}
 ${detail('광고별 유입 · 광교와 호매실 상담 비교',table(['링크 대상',...cols],['광교','호매실','공통·미지정'].map(k=>[k,...metrics('area'+k)]))+table(['광고 코드',...cols],campaignsUsed.map(k=>[byAd(k),...metrics('ad'+k)]))+table(['채널 × 광고',...cols],sorted.flatMap(k=>campaignsUsed.filter(ad=>ad!=='none'&&n('npair'+k+ad)).map(ad=>[sources[k]+' · '+byAd(ad),...metrics('pair'+k+ad)])))+'<p>링크에 지정한 캠퍼스이며 상담을 누른 곳과 다를 수 있습니다. 캠퍼스가 명시된 광고 코드를 우선하고, 없으면 유입 태그를 봅니다. 태그가 없는 광고를 구분하거나 광고 성과를 확정할 수는 없습니다.</p>')}
 ${detail('유입별 과정 선택 · 체험',table(['경로','표본',...indices.map(i=>names[i]),'체험'],sorted.filter(k=>n('samples'+k)).map(k=>[sources[k],n('samples'+k),...indices.map(i=>n(k+'c'+i)),n(k+'t')])))}
 ${detail('광교·호매실 × 유입 × 전화·톡톡 × 직전 과정',breakdown(m,names))}
 </div>
 <div class="box"><h3>방문 추이</h3>${graph}
 ${detail('일별 · 주별 · 월별 상세',trend('일')+trend('주')+trend('월')+'<p>선택한 기간 안에서만 합산합니다. 주는 월요일부터, 월은 1일부터입니다. 기록이 없는 날은 0으로 표시합니다.</p>')}
 ${detail('신규·재방문 · 기기 · 첫 화면 언어',`<h4>순방문 추정 · 브라우저 기준</h4>${bars([['신규',n('new')],['재방문',n('return')]],people).replaceAll('회</b>','명</b>')}<h4>기기 유형 추정</h4>${bars([['모바일·태블릿',n('devicem')],['PC 등',n('devicep')]],base)}<h4>첫 화면</h4>${bars([['한국어',n('langk')],['영어',n('lange')]],base)}`)}
 </div>
 <div class="box"><h3>얼마나 머물렀나요?</h3>
 ${bars(['10초 미만','10~29초','30~59초','1~3분 미만','3분 이상'].map((k,i)=>[k,n('bucket'+i)]),sample)}
 <p>30초 이상 ${rate(sample-n('bucket0')-n('bucket1'),sample)} · 1분 이상 ${rate(n('bucket3')+n('bucket4'),sample)} · 3분 이상 ${rate(n('bucket4'),sample)}</p>
 ${detail('페이지별 평균 체류 · 마지막 화면',table(['페이지','열어 본 방문','평균 체류','마지막 화면','종료 추정률'],labels.map((k,i)=>[k,n('page'+i),avg(n('seconds'+i),n('page'+i)),n('last'+i),rate(n('last'+i),n('page'+i))]))+'<p>마지막 화면은 마지막으로 받은 탭 숨김·종료 시점입니다. 같은 페이지를 여러 번 열면 시간을 합산합니다.</p>')}
 </div>
 <div class="box"><h3>어떤 과정에 관심이 많나요?</h3>
 ${bars(courses.map(i=>[names[i],n('pick'+i)]),vis)}
 <p>여러 과정 선택 가능 · 시간 요약 표본 중 수업 예제 체험 ${rate(a('t'),sample)} · 실험 조작 ${rate(a('a'),sample)}</p>
 ${detail('7개 과정별 선택 · 체험 · 상담',table(['과정','선택','체험','체험률','광교 상담','호매실 상담','추천 링크','영상 재생 클릭'],courses.map(i=>[names[i],n('pick'+i),n('trial'+i),rate(n('trial'+i),n('pick'+i)),...['g','h'].map(c=>n('first'+c+i)+' ('+rate(n('first'+c+i),n('pick'+i))+')'),a('r'+i),a('f'+i)]))+'<p>상담은 캠퍼스별 첫 클릭 직전에 선택한 과정에 배정합니다. 괄호 안은 해당 과정 선택 대비 비율입니다.</p>')}
 ${detail('학년 필터별 관심 과정',table(['필터','선택',...indices.map(i=>names[i])],ages.map((k,j)=>[k,a('g'+(j+1)+'0'),...indices.map(i=>a('g'+(j+1)+i))]))+'<p>홈에서 선택한 필터 이후의 과정 관심입니다. 실제 학생 학년을 뜻하지 않습니다.</p>')}
 ${detail('학생 작품 · 시연 영상 · 실험실',table(['작품','관심','직접 조작','영상 클릭'],works.map((k,i)=>[k,a('w'+i),a('d'+i),a('v'+i)]))+table(['미션 난이도','시작 클릭'],['5~7세','초1~2','초3~4','초5~6','중등','고등'].map((k,i)=>[k,a('l'+i)]))+'<p>작품 링크·조작·시연 버튼 등 직접 행동만 셉니다. 영상 클릭은 재생 완료를 뜻하지 않습니다.</p>')}
 </div></section>`
}
export function dashboard(rows:string[],now:number){
 const today=Math.floor(now/86400000)
 const periods=[1,7,30]
 return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>메카코딩 상담 통계</title>
 <style>
 *{box-sizing:border-box}body{margin:0;background:#f3f5f6;color:#162d3a;font:15px/1.55 system-ui,sans-serif;word-break:keep-all;font-variant-numeric:tabular-nums}
 main{max-width:1040px;margin:auto;padding:32px 22px 70px}header,.bar,h2{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
 header{font-size:13px;color:#46616b}header b{letter-spacing:2px;color:#006855}h1{font-size:clamp(25px,4vw,36px);letter-spacing:-.055em;margin:14px 0 20px}
 nav{display:flex;position:sticky;top:0;background:#f3f5f6;padding:10px 0;z-index:3;gap:8px}
 input{position:absolute;opacity:0;width:1px;height:1px}label{cursor:pointer;flex:1;text-align:center;border:1px solid #cad6da;border-radius:10px;padding:11px;background:white;font-weight:700}
 input:checked+label{background:#123343;color:white;border-color:#123343}input:focus-visible+label,:focus-visible{outline:3px solid #ba5c10;outline-offset:2px}
 .period{display:none}main:has(#tab1:checked) .p1,main:has(#tab7:checked) .p7,main:has(#tab30:checked) .p30{display:block}
 @supports not selector(:has(*)){.period{display:block}nav{display:none}}
 h2{font-size:20px;margin:14px 0}h3{font-size:20px;letter-spacing:-.04em;margin:0 0 16px}h4{margin:16px 0 8px}
 .cards,.duo{display:grid;gap:12px;grid-template-columns:repeat(3,1fr)}.duo{grid-template-columns:repeat(2,1fr)}
 article,.box{background:white;border-radius:16px;padding:22px;border:1px solid #dfe6e8;min-width:0}
 article{display:flex;flex-direction:column;gap:4px}article strong{font-size:32px;letter-spacing:-.05em}
 .cards article:first-child{background:#123343;color:white}.cards article:first-child span{color:#d6e5ec}
 .duo article{border-top:4px solid #007260}.duo article+article{border-top-color:#935622}
 .box{margin-top:18px}small,article span,p{color:#49616e;font-size:14px;font-weight:400}p{margin:12px 2px 18px}
 .bar{display:grid;grid-template-columns:minmax(135px,25%) 1fr 66px 60px;margin:10px 0;font-size:14px}
 .bar b,.bar small{text-align:right}.rail{background:#edf2f3;height:10px;border-radius:6px}.rail i{display:block;background:#128572;height:100%;border-radius:6px}
 details{border-top:1px solid #dce5e7}summary{cursor:pointer;padding:15px 0;font-weight:650}summary::marker{color:#007260}
 .scroll,.chart{overflow:auto;overscroll-behavior-inline:contain;margin:6px 0 14px}
 .chart{display:flex;gap:6px;align-items:end;background:#f5f8f9;border-radius:12px;padding:15px 10px}
 .chart div{flex:1;text-align:center;min-width:42px;font-size:13px}.chart small{font-size:12px}.chart i{display:block;background:#128572;border-radius:5px 5px 0 0;margin:3px auto;width:68%;max-width:42px}
 table{width:100%;border-collapse:separate;border-spacing:0;font-size:14px;white-space:nowrap}th,td{text-align:right;padding:11px 12px;border-bottom:1px solid #e0e7ea}
 tr>:first-child{text-align:left;position:sticky;left:0;background:white}thead tr>th,thead tr>th:first-child{background:#eaf1f2}thead tr:nth-child(2) th:first-child{position:static}th[colspan]{text-align:center}
 tbody tr:hover>*{background:#f2f8f7}code{overflow-wrap:anywhere;word-break:break-all}
 @media(max-width:670px){main{padding:20px 12px 48px}article,.box{padding:14px}.cards{grid-template-columns:1fr 1fr}.cards article:first-child{grid-column:1/-1}.cards,.duo{gap:8px}article strong{font-size:25px}article span,p,small{font-size:13px}.bar{grid-template-columns:30% 1fr 44px 48px;font-size:12px;gap:5px;overflow-wrap:anywhere;word-break:normal}.bar small{font-size:12px}label{padding:10px 2px;font-size:14px}th,td{font-size:13px;padding:9px}tr>:first-child{white-space:normal;min-width:86px;max-width:128px}h3{font-size:18px}}
 </style></head><body><main><header><b>MECHA CODING</b><span>${new Date(now).toISOString().slice(0,16).replace('T',' ')} KST · 원장 전용</span></header>
 <h1>방문과 캠퍼스 상담</h1>
 <p>로그인한 브라우저에 1년간 통계 제외를 설정합니다. 쿠키를 허용한 경우에 적용되며 다른 기기에서도 한 번씩 로그인해 주세요.</p>
 <nav aria-label="조회 기간">${periods.map(d=>`<input type="radio" name="range" id="tab${d}" aria-controls="d${d}" ${d===7?'checked':''}><label for="tab${d}">${d===1?'오늘':'최근 '+d+'일'}</label>`).join('')}</nav>
 ${periods.map(d=>panel(aggregate(rows,today,d),today,d)).join('')}
 <div class="box">
 ${detail('캠퍼스별 일반 링크 만드는 법','<p>예시 · 인스타그램 광교</p><code>https://www.mechacoding.kr/?utm_source=instagram&amp;utm_content=campus_gg</code><p>호매실은 campus_hm을 사용하세요. 캠퍼스 광고 코드, 플랫폼별 캠퍼스 태그, 일반 링크 표시 순으로 적용됩니다. 일반 링크 표시는 광고로 세지 않습니다.</p>')}
 ${detail('광고 추적 링크 만드는 법','<p>플랫폼별 링크에 아래 형식으로 태그를 붙이세요. 예를 들어 인스타그램 광교 1번 광고는</p><code>https://www.mechacoding.kr/?utm_source=instagram&amp;utm_campaign=gg1</code><p>utm_source 값은 '+sourceKeys.filter(k=>!['unknown','other'].includes(k)).map(k=>sources[k]+' '+k).join(' · ')+'입니다. 기존 링크도 유지됩니다.</p><p>utm_campaign은 광교 gg1~gg3, 호매실 hm1~hm3, 공통 all1~all3 중 하나를 사용하세요. 같은 기간에 서로 다른 광고에 같은 코드를 쓰면 합산됩니다. 이름이나 전화번호를 넣지 마세요.</p>')}
 ${detail('집계 기준과 개인정보 보호','<p>한국 시간 기준, 같은 탭에서 집계 활동이 30분 없거나 날짜가 바뀌면 새 방문입니다. 유입은 지정 태그를 우선하고 없으면 이전 사이트를 분류합니다.</p><p>순방문은 직전 방문일로 중복을 줄인 브라우저 추정치입니다. 첫 방문 또는 30일 만의 방문은 신규, 기간 전 30일 이내 기록이 있으면 재방문으로 구분합니다. 기기 변경, 쿠키 삭제·차단, 동시 접속과 수집 거부로 차이가 납니다.</p><p>시간과 상세 행동은 탭이 가려지거나 닫힐 때 받은 마지막 요약 기준입니다. 무조작 60초 이후와 숨긴 시간은 제외합니다. 방문당 30분, 전송 최대 3회이며 강제 종료 등으로 누락될 수 있습니다. 새 집계 이전의 상세 지표는 소급하지 않습니다. 표본이 없으면 세부 건수 0은 기록 없음, —는 계산 불가입니다.</p>')}
 </div><p>공용 기기에서는 확인 후 탭을 닫아 주세요. <a href="/admin">다시 로그인해 갱신</a></p></main></body></html>`
}
