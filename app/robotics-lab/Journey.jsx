'use client'
import LabView from '@/app/projects/LabView'
import {createPortal} from 'react-dom'
import React,{useState as state,useEffect as effect,useRef as ref} from 'react'
import Lab from './Lab'
import {grades,ages,goals,courses} from './courses'
import {Bench} from './Bench'
const gold='#ffbf46',mint='#79f4cd'
function Robot({x,y,a=0}){return <g className="rover" style={{transform:`translate(${x}px,${y}px) rotate(${a}deg)`}}><rect x="-21" y="-21" width="42" height="42" rx="10" fill="#070f12"/><rect x="-25" y="-16" width="47" height="32" rx="9" fill={gold}/><rect x="-10" y="-12" width="25" height="24" fill="#162636" rx="7"/><path d="M4 -7v4M4 3v4" stroke={mint} strokeWidth="4"/><path d="M25 -7L32 0 25 7" fill="white"/></g>}
function Board({id,k,win}){
 const stageRef=ref(null)
 const direct=id===7,loop=id===5,bug=id===11,turn=id===1,cost=id===20
 const route=loop?['RU','RU','RRU'][k].repeat([2,3,2][k]):cost?['RRRR','RRRRR','RRRRR'][k]:({4:['RRRU','RRUURR','RRRRUUR'],7:['UUR','RURRU','UUURRRR'],16:['URR','RRRUU','URRRRUU']}[id]||['RRU','RUURU','RRURRU'])[k]
 const [code,set]=state(bug?[...route.slice(0,[2,1,4][k])+'D'+route.slice([3,2,5][k])]:[]),[n,count]=state(1),[pos,move]=state([0,4,0,0]),[msg,say]=state(''),[busy,setBusy]=state(false),[cursor,at]=state(-1)
 const timer=ref(),arrival=ref()
 effect(()=>()=>{clearInterval(timer.current);clearTimeout(arrival.current)},[])
 const [x,y,a,used]=pos,end=[route.split('R').length-1,4-(route.split('U').length-1)]
 const rocks=cost?[[],[23],[20,21]][k]:loop?[]:({4:[[19,20],[19,21,27],[18,20,21,29]],7:[[25,19],[18,26,14],[25,19,13,14,15]],16:[[25,13],[19,20,26+2],[25,13,15,23]]}[id]||[[19,15],[20,9,18],[19,14,17,23]])[k]
 const mud=[[25,26],[26,27],[25,26,27]][k]
 const budget=cost?[6,7,9][k]:direct?route.length+2:loop?[2,2,3][k]:turn?route.length+[1,3,3][k]:id===4||id===16?route.length-1:route.length
 const labels=turn?{F:'전진',A:'↶ 왼쪽',B:'↷ 오른쪽'}:id===16?{R:'right(1)',U:'up(1)',RR:'right(2)',D:'down(1)'}:{R:'→',U:'↑',L:'←',D:'↓',...(id===4?{RR:'→×2'}:{})}
 const [history,record]=state([]),[last,log]=state(null)
 function trace(list){
  let [u,v,r,c]=direct?pos:[0,4,0,0],steps=[]
  const seq=Array(loop?n:1).fill(list).flat().flatMap((z,j)=>[...z].map(m=>[m,j%list.length]))
  for(const [m,j] of seq){
   if(m==='A'||m==='B')r+=m==='A'?-1:1
   else{
    const dir=m==='F'?((r%4)+4)%4:'RDLU'.indexOf(m)
    u+=[1,0,-1,0][dir];v+=[0,1,0,-1][dir]
    if(!turn)r+=((dir-r)%4+6)%4-2
   }
   const blocked=u<0||v<0||u>5||v>4||rocks.includes(v*6+u)
   if(!blocked)c+=cost&&mud.includes(v*6+u)?5:1
   steps.push({p:[u,v,r,c],j,blocked})
   if(blocked)break
  }
  return steps
 }
 const plan=direct?[]:trace(code),path=direct?history:plan.filter(s=>!s.blocked).map(s=>s.p)
 const load=direct?used:cost?(plan.at(-1)?.p[3]||0):code.length
 function reset(){clearTimeout(arrival.current);clearInterval(timer.current);move([0,4,0,0]);record([]);at(-1);say('');setBusy(false)}
 function run(list){
  if(!direct&&stageRef.current?.getBoundingClientRect().top<70)
   stageRef.current.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  if(!direct)move([0,4,0,0])
  const seq=trace(list)
  let i=0
  function step(){
   const {p,j,blocked}=seq[i++], [u,v,r,c]=p
   at(j)
   if(!blocked){move(p);if(direct)record([...history,p])}
   if(!blocked&&i<seq.length)return
   clearInterval(timer.current)
   const ok=!blocked&&c<= (cost||direct?budget:Infinity)&&u===end[0]&&v===end[1]
   const note=blocked?(direct?'앞이 막혔습니다. 다른 방향을 선택하세요.':('막힌 명령'+' #'+(j+1))):ok?'목표 도착':cost&&c>budget?'비용 초과'+' +'+(c-budget):direct&&c>=budget?'이동 한도 도달 · 한 칸 되돌리세요.':('목표까지 최소 칸 수'+' · '+(Math.abs(end[0]-u)+Math.abs(end[1]-v)))
   say(note);setBusy(ok)
   if(!direct)log({list:[...list],n,note})
   if(ok)arrival.current=setTimeout(()=>{setBusy(false);win()},620)
  }
  say('');if(direct)step();else{setBusy(true);timer.current=setInterval(step,390)}
 }
 return <><div className="stage" ref={stageRef}><LabView en={false} data={{id,k,x,y,a,end,rocks,mud,path,over:cost&&load>budget}}><svg viewBox="0 0 480 340">{Array.from({length:30},(_,j)=>{
 let cx=75+j%6*66,cy=38+Math.floor(j/6)*66
 return <g key={j}><rect x={cx-30} y={cy-30} rx="10" width="60" height="60" fill={rocks.includes(j)?'#63727a':cost&&mud.includes(j)?'#82532c':'#21343d'}/><text x={cx} y={cy+9} textAnchor="middle" fontSize="29" fill={j===end[1]*6+end[0]?gold:mint}>{rocks.includes(j)?'×':j===end[1]*6+end[0]?'◎':cost&&mud.includes(j)?'5':''}</text></g>})}<polyline points={[[75,302],...path.map(([u,v])=>[75+66*u,38+66*v])].join(" ")} fill="none" stroke={cost&&load>budget?"#ffa77a":mint} strokeWidth="4" strokeLinecap="round" strokeDasharray="6 8"/>{path.map(([u,v],i)=><circle key={i} cx={75+66*u} cy={38+66*v} r="5" fill={mint}/>)}<Robot x={75+x*66} y={38+y*66} a={a*90}/></svg></LabView><p role="status">{msg||(direct?'방향을 누르면 즉시 이동합니다.':bug?'화살표를 누를 때마다 오른쪽으로 90°씩 돌아갑니다.':'점선은 예상 경로입니다.')}</p></div>
<div className="tools"><div className="labMetric"><span>{cost?'경로 비용':direct?'이동 횟수':'명령 수'}</span><strong>{load} / {budget}</strong></div>
<b>{cost?'예산 안에서 ◎까지 가세요. 갈색 칸은 비용 5, 나머지는 1입니다.':bug?'◎로 가는 경로에서 잘못된 명령 하나를 고치세요.':turn?'흰 화살표가 앞입니다. 회전하면 방향만 바뀝니다. ◎까지 전진하세요.':loop?'반복할 구간만 입력하고 횟수를 바꿔 ◎에 맞추세요.':direct?'회색 벽을 피해 ◎로 이동하세요.':id===16?'◎까지 이동하세요. right(2)는 오른쪽 두 칸입니다.':id===4?'→×2는 한 번에 두 칸. 명령 수를 줄여 ◎에 도착하세요.':'화살표로 ◎까지 길을 만들고 실행하세요. ×는 벽입니다.'}</b>
{!direct&&<div className="blocks">{code.map((m,j)=><button disabled={busy} key={j} className={cursor===j?'hot':plan.find(s=>s.blocked)?.j===j?'blocked':''} onClick={()=>{reset();set(bug?code.map((z,h)=>h===j?'RDLU'[('RDLU'.indexOf(z)+1)%4]:z):code.filter((_,h)=>h!==j))}}>{labels[m]}</button>)}{!code.length&&'아래 버튼으로 명령 추가'} </div>}
{!bug&&<div className="keys">{Object.entries(labels).map(([m,label])=><button disabled={busy||(!direct&&code.length>=budget)||(direct&&used>=budget)} key={m} onClick={()=>{if(direct)return run([m]);reset();set([...code,m])}}>{label}</button>)}</div>}
{loop&&<label>반복 횟수　<select value={n} disabled={busy} onChange={e=>{reset();count(+e.target.value)}}>{[1,2,3,4].map(x=><option key={x}>{x}</option>)}</select></label>}
{!direct&&<button className="go" disabled={busy||!code.length} onClick={()=>run(code)}>▶　실행</button>}<div className="labActions">
{!bug&&<button disabled={busy||!(direct?history.length:code.length)} onClick={()=>{if(direct){const prev=history.slice(0,-1);record(prev);move(prev.at(-1)||[0,4,0,0]);say('')}else{reset();set(code.slice(0,-1))}}}>↶ 한 단계 취소</button>}
<button onClick={()=>{reset();count(1);set(bug?[...route.slice(0,[2,1,4][k])+'D'+route.slice([3,2,5][k])]:[])}}>처음부터</button></div>
{last&&!busy&&<button className="labLast" onClick={()=>{reset();count(last.n);set(last.list)}}>직전 경로 복원 · {last.note}</button>}</div></>
}
function Sort({id,k,win}){
 const assembly=id===3,filter=id===14
 const colors=['#ef7759','#69e6ba','#ffcf62'],names=['빨강 ●','초록 ▲','노랑 ■'],items=[[0,1,0,2],[1,1,0,2,1],[2,0,1,2,1,0]][k]
 const [i,set]=state(0),[msg,say]=state('')
 const j=items[Math.min(i,items.length-1)],big=i%2===0,answer=filter?Number([j===0,j===1&&big,j===2||big][k]):j
 return <><div className="stage"><div className="labBatch">{items.map((v,h)=><i className={h<i?"past":h===i?"now":""} key={h}/>)}</div><LabView en={false} data={{id,k,items,i,j,big}}><svg viewBox="0 0 480 320">{assembly?items.map((m,h)=><g key={h}>{[130,350].map((x,r)=><rect className={r&&h<i?'placed':''} key={x} x={x-70} y={254-h*39} width="140" height="35" rx="7" stroke={h===i&&assembly?'#fff':'none'} strokeWidth={3} fill={!r||h<i?colors[m]:'#30414b'}/>)}</g>):<text key={i} className="incoming" x="240" y="195" textAnchor="middle" fill={colors[j]} fontSize={big||!filter?125:62}>{['●','▲','■'][j]}</text>}</svg></LabView><p>{assembly?'왼쪽은 견본입니다. 오른쪽 흰 테두리를 채우세요.':filter?(big?'큰 ':'작은 ')+names[j]:names[j]}　·　{i}/{items.length}</p></div>
 <div className="tools">{i===items.length?<button onClick={()=>{set(0);say('')}}>한 번 더 실행</button>:<><b>{assembly?'왼쪽과 똑같이 아래부터 쌓아 보세요.':filter?['빨강만 통과','초록이면서 큰 것만 통과','노랑이거나 크면 통과'][k]:'화면의 색과 모양이 같은 버튼을 누르세요.'}</b>{(filter?['제외','통과']:names).map((m,h)=><button key={m} onClick={()=>{if(h!==answer)return say(assembly?'아래에서 '+(i+1)+'번째 색을 확인해요.':filter?'크기와 색 조건을 다시 비교해 보세요.':'같은 모양을 찾아요.');say('처리 완료'+' · '+(i+1)+' / '+items.length);if(i+1===items.length){set(i+1);win()}else set(i+1)}}>{m}</button>)}<p aria-live="polite">{msg}</p></>}</div></>
}

function Drive({save}){
 const frame=ref(),[slot,mount]=state(null),[distance,travel]=state(100)
 function loaded(){
  const doc=frame.current.contentDocument,svg=doc.querySelector('svg')
  if(!svg)return
  const host=doc.createElement('div')
  svg.before(host)
  mount(host)
 }
 effect(()=>{function on(e){if(e.source!==frame.current?.contentWindow||e.origin!==location.origin)return
 if(e.data?.trackStart&&innerWidth<851)frame.current.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 if(Number.isFinite(e.data?.distance))travel(e.data.distance)
 if(e.data?.height)frame.current.style.height=Math.min(2000,e.data.height+4)+'px'
 if([1,2,3].includes(e.data?.done))save(e.data.done)}
 window.addEventListener('message',on);return()=>window.removeEventListener('message',on)},[save])
 return <>{slot&&createPortal(<LabView data={{id:8,distance}} en={false}/>,slot)}<iframe onLoad={loaded} title="자동차 주행 실험" ref={frame} src="/track.html" style={{width:'100%',height:900,border:0,scrollMarginTop:75}}/></>
}
function Play({id,save,done}){
 const [session,restart]=state(0),[k,step]=state(Math.min(2,done)),[success,finish]=state(false)
 function win(){finish(true);save(k+1)}
 const Game=[0,1,4,5,7,11,16,20].includes(id)?Board:[2,3,14].includes(id)?Sort:Bench
 return <><div className="jrow"><a href={'#age-'+Math.floor(id/4)}>← 과목 목록</a><small>{[ages[Math.floor(id/4)], grades[Math.floor(id/4)]].filter(Boolean).join(' · ')}　 /　{done}단계 완료</small></div>
 {id===8?<Drive save={save}/>:<>
 <h1>{courses[id][0]}</h1><p>{courses[id][1]}</p>
 <div className="jrow progress">{['원리 익히기','적용하기','도전하기'].map((n,i)=><button key={i} disabled={i>done} className={k===i?'active':''} onClick={()=>{step(i);finish(false)}}>{i<done?'✓ ':i+1+'. '}{n}</button>)}</div>
 <div className="game" key={k+"-"+session}><div style={{display:'contents'}} {...(success?{inert:''}:{})}><Game id={id} k={k} win={win}/></div>{success&&<div role="status" className={id===3?"won assembled":"won"}><small>{[2,3,11,14].includes(id)?'정답입니다!':'목표를 달성했습니다!'}</small><h2>{k===2?'세 단계 모두 성공!':(k+1)+'단계 성공!'}</h2><p>{courses[id][2]}</p>{k===2?<a className="go" href={'#age-'+Math.floor(id/4)}>다른 과목 체험하기　→</a>:<button autoFocus className="go" onClick={()=>{step(k+1);finish(false)}}>다음 단계　→</button>}<div className="labActions"><button onClick={()=>finish(false)}>결과 다시 보기</button><button onClick={()=>{finish(false);restart(session+1)}}>같은 단계 재도전</button></div></div>}</div></>}
 <div className="note"><b>학부모를 위한 관찰 안내</b><p>{courses[id][2]} {goals[Math.floor(id/4)].split('. ')[1]}</p></div></>
}
export default function Journey(){
 const [origin,setOrigin]=state('')
 const [hash,set]=state(''),[scores,update]=state({}),[local,offline]=state(true)
 effect(()=>{const stage=new URLSearchParams(location.search).get('stage')
 if(/^[1-7]$/.test(stage))setOrigin('#stage-'+stage)
 function sync(){set(location.hash.slice(1));window.scrollTo(0,0)}sync()
 try{update(JSON.parse(localStorage.getItem('mc-lab-1'))||{})}catch{offline(false)}
 window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[])
 const eng=['stop','line','gears','arm','pid','vision'].includes(hash),id=/^course-([0-9]|1[0-9]|2[0-3])$/.test(hash)?+hash.slice(7):-1
 const age=id>=0?Math.floor(id/4):/^age-[0-5]$/.test(hash)?+hash.slice(4):2
 function save(n){
  let next={...scores}
  try{Object.assign(next,JSON.parse(localStorage.getItem('mc-lab-1'))||{})}catch{offline(false)}
  next[id]=Math.max(n,next[id]||0)
  update(next)
  try{localStorage.setItem('mc-lab-1',JSON.stringify(next))}catch{offline(false)}
 }
 return <><nav className="jswitch"><a href={'#age-'+age} className={!eng?'sel':''}>연령별 미션</a><a href="#stop" className={eng?'sel':''}>공학 실험실</a></nav>
 {eng?<Lab/>:<section className="journey">{id>=0?<Play key={id} id={id} save={save} done={scores[id]||0}/>:<>
 <div className="hero"><div><small>ROBOTICS LAB　 /　 LEARNING JOURNEY</small><h1>학년별 로보틱스 탐구</h1><p>학년을 선택하고 첫 설계를 시험하세요. 결과를 보고 조건을 바꾸면 다음 단계가 열립니다.</p></div><svg viewBox="0 0 240 130" width="230" aria-hidden="true"><path d="M5 99H100V35H206" fill="none" stroke="#79f4cd" strokeDasharray="6 6" strokeWidth="3"/><Robot x={58} y={99}/><text x="182" y="49" fontSize="40" fill="#ffbf46">★</text></svg></div>
 <nav className="ages">{ages.map((a,i)=><a key={a} aria-current={age===i?'true':undefined} className={age===i?'active':''} href={'#age-'+i}>{a}{grades[i] && <span style={{display:"block",fontSize:12,fontWeight:500,marginTop:3}}>{grades[i]}</span>}</a>)}</nav>
 <div className="jrow"><h2>{ages[age]} 학습 목표</h2><small>{[0,1,2,3].reduce((sum,i)=>sum+(scores[age*4+i]||0),0)} / 12 완료</small></div>
 <p>{goals[age]}</p>
 <div className="labProgress"><span style={{width:([0,1,2,3].reduce((sum,i)=>sum+(scores[age*4+i]||0),0)/12*100)+"%"}}/></div><div className="cards">{courses.slice(age*4,age*4+4).map(([title,desc],j)=>{
 let i=age*4+j
 return <a key={i} href={'#course-'+i}><small>0{j+1}　 /　{scores[i]||0} OF 3</small><h2>{title}</h2><p>{desc}</p><strong>{scores[i]===3?'다시 도전':scores[i]?'이어서 실험':'미션 시작'}　↗</strong></a>})}</div>
 <p>{local?'진행 기록은 이 브라우저에만 저장됩니다.':"현재 브라우저에서는 진행 기록이 저장되지 않을 수 있습니다."} G(Grade)와 Y(Year)는 미션 난이도를 고르기 위한 참고 표기입니다. 학교별 학기와 입학 기준에 따라 차이가 있습니다. 실제 수업은 학생의 경험과 이해도를 함께 고려합니다.</p></>}
 <div className="jrow bottom"><a href={"/programs"+origin}>교육과정 보기　↗</a><a href="/contact">체험수업 상담　↗</a></div></section>}</>
}
