import {breakdown} from './breakdown'
import {list,put,del} from '@vercel/blob'
import {createHash} from 'node:crypto'
import {digest} from './access'
export const preferredRegion='icn1'
export const maxDuration=30
const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'"}
const names=['','Discovery','Foundation','VEX IQ Competition','VEX V5 Competition','Software & AI','Maker & Innovation','Future Ready']
const sum=(m:Record<string,number>,k:string)=>m[k]||0
function rate(a:number,b:number){return b?(a*100/b).toFixed(1)+'%':'—'}
function panel(m:Record<string,number>,days:number){
 const n=(k:string)=>sum(m,k)
 const first=(c:string)=>names.reduce((s,_,i)=>s+n('first'+c+i),0)
 const campus=(c:string,title:string)=>`<article><b>${title}</b><strong>${first(c)}회</strong>전화 ${n('channel'+c+'p')} · 톡톡 ${n('channel'+c+'t')}<br>전체 방문 대비 ${rate(first(c),n('visit'))}<br>과정 선택 없이 문의 ${n('first'+c+0)}회</article>`
 return `<section id="d${days}"><h2>${days===1?'오늘':'최근 '+days+'일'}</h2><div class="cards"><article><b>전체 방문</b><strong>${n('visit')}회</strong>상담 클릭 ${n('contact')}회<br>클릭 전환율 ${rate(n('contact'),n('visit'))}</article>${campus('g','광교')}${campus('h','호매실')}</div>
 <div class="scroll"><table><thead><tr><th>과정</th><th>선택</th><th>체험</th><th>광교 상담 클릭</th><th>호매실 상담 클릭</th></tr></thead><tbody>${names.map((name,i)=>({name,i,p:n('pick'+i)})).slice(1).sort((a,b)=>b.p-a.p).map(({name,i,p})=>`<tr><td>${name}</td><td>${p}</td><td>${n('trial'+i)}</td>${['g','h'].map(c=>`<td>${n('first'+c+i)} <small>${rate(n('first'+c+i),p)}</small></td>`).join('')}</tr>`).join('')}</tbody></table></div>${breakdown(m,names)}</section>`
}
export async function POST(req:Request){
 if(Number(req.headers.get('content-length')||999)>200)return new Response(null,{status:403})
 const data=new URLSearchParams(await req.text())
 if(createHash('sha256').update(data.get('key')||'').digest('hex')!==digest)return new Response(null,{status:403,headers})
 if(data.get('check')==='1'){
   const prefix='test/'+crypto.randomUUID()
   const b=await put(prefix,'test',{access:'private'})
   try{return Response.json({ok:(await list({prefix})).blobs.length===1},{headers})}finally{await del(b.url)}
 }
 const now=Date.now()+32400000
 const date=(i:number)=>new Date(now-i*86400000).toISOString().slice(0,10)
 const days=[1,7,30]
 const stats:Record<string,number>[]=[{},{},{}]
 const months=new Set(Array.from({length:30},(_,i)=>date(i).slice(0,7)))
 const start=days.map(d=>date(d-1))
 for(const month of Array.from(months)){
  let cursor:string|undefined
  do{
   const res=await list({prefix:'counts/'+month,limit:1000,cursor})
   for(const b of res.blobs){
    const [,day,labels]=b.pathname.split('/')
    if(!labels||day>date(0))continue
    for(const label of labels.split('.'))stats.forEach((m,i)=>{if(day>=start[i])m[label]=(m[label]||0)+1})
   }
   cursor=res.hasMore?res.cursor:undefined
  }while(cursor)
 }
 const html=`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>메카코딩 상담 통계</title><style>
 body{font:15px/1.65 system-ui;color:#152533;background:#f8f7f3;margin:4vw auto;padding:0 5%;max-width:1060px;word-break:keep-all}header{font:bold 12px monospace;letter-spacing:.14em}h1{font-size:clamp(25px,4vw,42px);letter-spacing:-.06em}h2{margin:30px 0 12px}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}article{background:#102333;color:#d6e3ee;padding:18px;border-radius:9px}b{color:#f9d49a}strong{display:block;font-size:30px;color:white}.scroll{overflow:auto}table{width:100%;border-collapse:collapse;white-space:nowrap;background:white;margin-top:10px}th,td{padding:10px;text-align:right;border-bottom:1px solid #e0e4e4}td:first-child,th:first-child{text-align:left}small{color:#22675a}a{color:inherit;padding:8px 12px;background:white;margin-right:5px}p{color:#455969}section{margin-bottom:50px}@media(max-width:620px){.cards{grid-template-columns:1fr 1fr}article{padding:12px;font-size:13px}article:first-child{grid-column:span 2}table{font-size:13px}td:first-child,th:first-child{position:sticky;left:0;background:white}}
 details{margin:6px 0;background:white;padding:12px}summary{cursor:pointer;font-weight:600}thead tr:first-child th[colspan]{text-align:center;background:#e0ebe7}thead tr:nth-child(2) th:first-child{text-align:right;position:static}h3{margin:26px 0 4px}.scroll{overscroll-behavior-inline:contain}nav{display:flex;flex-wrap:wrap;gap:6px}
 </style><header>MECHA CODING　/　PRIVATE　 ·　${new Date(now).toISOString().slice(0,16).replace('T',' ')} KST</header><h1>캠퍼스별 유입과 상담 클릭</h1>
 <nav><a href="#d1">오늘</a><a href="#d7">7일</a><a href="#d30">30일</a></nav>
 <p>방문 시작 시 지정된 유입 태그를 우선 사용하고, 없으면 이전 사이트를 분류합니다. 앱에서 출처가 가려지면 직접·출처 미상으로 표시됩니다. 유입 경로는 방문 출처이며 광고 기여 확정값이 아닙니다.</p><p>전화·톡톡 버튼을 누른 방문을 집계합니다. 실제 통화 연결이나 메시지 접수는 포함 여부를 확인할 수 없습니다.</p>
 ${days.map((d,i)=>panel(stats[i],d)).join('')}
 <p>같은 탭에서 30분 동안 활동이 없거나 한국 시간 자정이 지나면 새 방문으로 봅니다. 방문마다 각 과정 선택과 체험은 한 번씩 셉니다. 체험은 수업 예제 조작을 뜻합니다. 선택에는 체험을 포함하며 자동 표시와 단순 스크롤은 제외합니다.</p>
 <p>캠퍼스별 첫 상담 클릭을 직전에 선택한 과정에 연결합니다. 표의 비율은 해당 과정 선택 방문 대비 각 캠퍼스 상담 클릭 비율입니다. 두 곳에 모두 문의하거나 전화와 톡톡을 함께 쓰면 각 항목에 한 번씩 포함돼 합계가 다를 수 있습니다. 기간은 오늘을 포함하며 설치 전 기록은 없습니다.</p></html>`
 return new Response(html,{headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
}
