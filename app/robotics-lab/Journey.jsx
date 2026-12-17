'use client'
import React,{useState as state,useEffect as effect,useRef as ref} from 'react'
import {Record} from '../Path'
import {activity} from '../Activity'
import Lab from './Lab'
import {ages,goals,courses} from './courses'
import {Bench} from './Bench'
const gold='#ffbf46',mint='#79f4cd'
function Robot({x,y,a=0}){return <g className="rover" style={{transform:`translate(${x}px,${y}px) rotate(${a}deg)`}}><rect x="-21" y="-21" width="42" height="42" rx="10" fill="#070f12"/><rect x="-25" y="-16" width="47" height="32" rx="9" fill={gold}/><rect x="-10" y="-12" width="25" height="24" fill="#162636" rx="7"/><path d="M4 -7v4M4 3v4" stroke={mint} strokeWidth="4"/><path d="M25 -7L32 0 25 7" fill="white"/></g>}
function Board({id,k,win}){
 const direct=id===7,loop=id===5,bug=id===11,turn=id===1,cost=id===20
 const route=loop?['RU','RU','RRU'][k].repeat([2,3,2][k]):cost?['RRRR','RRRRR','RRRRR'][k]:({4:['RRRU','RRUURR','RRRRUUR'],7:['UUR','RURRU','UUURRRR'],16:['URR','RRRUU','URRRRUU']}[id]||['RRU','RUURU','RRURRU'])[k]
 const [code,set]=state(bug?[...route.replace('U','D')]:[]),[n,count]=state(1),[pos,move]=state([0,4,0,0]),[msg,say]=state(''),[busy,setBusy]=state(false),[cursor,at]=state(-1)
 const timer=ref(),arrival=ref()
 effect(()=>()=>{clearInterval(timer.current);clearTimeout(arrival.current)},[])
 const [x,y,a,used]=pos,end=[route.split('R').length-1,4-(route.split('U').length-1)]
 const rocks=cost?[[],[19],[20,21]][k]:loop?[]:({4:[[19,20],[19,21,27],[18,20,21,29]],7:[[25,19],[18,26,14],[25,19,13,14,15]],16:[[25,13],[19,20,26+2],[25,13,15,23]]}[id]||[[19,15],[20,9,18],[19,14,17,23]])[k]
 const mud=[[25,26],[26,27],[25,26,27]][k]
 const budget=cost?[6,9,9][k]:direct?route.length+2:loop?[2,2,3][k]:turn?route.length+4:id===4||id===16?route.length-1:route.length
 const labels=turn?{F:'전진',A:'↶ 왼쪽',B:'↷ 오른쪽'}:id===16?{R:'right(1)',U:'up(1)',RR:'right(2)',D:'down(1)'}:{R:'→',U:'↑',L:'←',D:'↓',...(id===4?{RR:'→×2'}:{})}
 function reset(){clearTimeout(arrival.current);clearInterval(timer.current);move([0,4,0,0]);at(-1);say('');setBusy(false)}
 function run(list){
 if(!direct)move([0,4,0,0])
 let [u,v,r,c]=direct?pos:[0,4,0,0],i=0,seq=Array(loop?n:1).fill(list).flat().flatMap((z,j)=>[...z].map(m=>[m,j%list.length]))
 function stop(t){clearInterval(timer.current);setBusy(false);say(t)}
 function step(){
 let [m,j]=seq[i++];at(j)
 if(m==='A'||m==='B')r+=m==='A'?-1:1
 else{
 let dir=m==='F'?((r%4)+4)%4:'RDLU'.indexOf(m)
 u+=[1,0,-1,0][dir];v+=[0,1,0,-1][dir]
 if(!turn)r+=((dir-r)%4+6)%4-2
 }
 if(u<0||v<0||u>5||v>4||rocks.includes(v*6+u))return stop(i+'번째 동작이 막혔어요. '+(direct?'다른 방향으로 가 보세요.':'그 직전 위치를 확인하세요.'))
 c+=cost&&mud.includes(v*6+u)?5:1;move([u,v,r,c])
 if((cost||direct)&&c>budget)return stop('예산 초과! 초기화하고 다른 길로 가 보세요.')
 if(i===seq.length){
 const ok=u===end[0]&&v===end[1]
 stop(ok?'도착! 사용량 '+c:direct?'':'목표까지 가로 '+Math.abs(u-end[0])+'칸, 세로 '+Math.abs(v-end[1])+'칸 남았어요.')
 if(ok){setBusy(true);arrival.current=setTimeout(()=>{setBusy(false);win()},520)}
 }}
 say('');if(direct)step();else{setBusy(true);timer.current=setInterval(step,330)}
 }
 return <><div className="stage"><svg viewBox="0 0 480 340">{Array.from({length:30},(_,j)=>{
 let cx=75+j%6*66,cy=38+Math.floor(j/6)*66
 return <g key={j}><rect x={cx-30} y={cy-30} rx="10" width="60" height="60" fill={rocks.includes(j)?'#63727a':cost&&mud.includes(j)?'#82532c':'#21343d'}/><text x={cx} y={cy+9} textAnchor="middle" fontSize="26" fill={mint}>{rocks.includes(j)?'×':j===end[1]*6+end[0]?'★':cost&&mud.includes(j)?'5':''}</text></g>})}<Robot x={75+x*66} y={38+y*66} a={a*90}/></svg><p>{msg||('사용 '+used+'　 /　'+(cost?'비용 한도 ':direct?'이동 한도 ':'명령 한도 ')+budget)}</p></div>
<div className="tools"><b>{cost?'갈색은 비용 5, 나머지는 1. 비용 '+budget+' 이내로 ★에 도착하세요.':bug?'잘못된 화살표를 눌러 바꾸고 ★까지 가세요.':turn?'하얀 코가 앞이에요. 돌아서 ★까지 가세요.':loop?'오른쪽으로 간 뒤 위로 가는 묶음을 반복해 ★에 도착하세요.':direct?'버튼으로 ★까지 이동하세요. 회색 벽은 피하세요.':id===16?'right(2)는 오른쪽 두 칸, up(1)은 위 한 칸이에요. 명령 한도 안에 ★까지 가세요.':id===4?'→×2는 한 번에 오른쪽 두 칸이에요. 명령을 아껴 ★까지 가세요.':'회색 벽을 피해 ★까지 가는 명령을 쌓으세요.'}</b>
{!direct&&<div className="blocks">{code.map((m,j)=><button disabled={busy} key={j} className={cursor===j?'hot':''} onClick={()=>{reset();set(bug?code.map((z,h)=>h===j?'RDLU'[('RDLU'.indexOf(z)+1)%4]:z):code.filter((_,h)=>h!==j))}}>{labels[m]}</button>)}{!code.length&&'명령을 추가해 주세요'} </div>}
{!bug&&<div className="keys">{Object.entries(labels).map(([m,label])=><button disabled={busy||(!direct&&code.length>=budget)||(direct&&used>=budget)} key={m} onClick={()=>{if(direct)return run([m]);reset();set([...code,m])}}>{label}</button>)}</div>}
{loop&&<label>반복 횟수　<select value={n} disabled={busy} onChange={e=>count(+e.target.value)}>{[1,2,3,4].map(x=><option key={x}>{x}</option>)}</select></label>}
{!direct&&<button className="go" disabled={busy||!code.length} onClick={()=>run(code)}>▶　실행</button>}<button onClick={()=>{reset();set(bug?[...route.replace("U","D")]:[])}}>초기화</button></div></>
}
function Sort({id,k,win}){
 const assembly=id===3,filter=id===14
 const colors=['#ef7759','#69e6ba','#ffcf62'],names=['빨강 ●','초록 ▲','노랑 ■'],items=[[0,1,0,2],[1,2,0,2,1],[2,0,1,2,1,0]][k]
 const [i,set]=state(0),[msg,say]=state('')
 const j=items[i],big=i%2===0,answer=filter?Number([j===0,j===1&&big,j===2||big][k]):j
 return <><div className="stage"><svg viewBox="0 0 480 320">{assembly?items.map((m,h)=><g key={h}>{[130,350].map((x,r)=><rect className={r&&h<i?'placed':''} key={x} x={x-70} y={254-h*39} width="140" height="35" rx="7" fill={!r||h<i?colors[m]:'#30414b'}/>)}</g>):<text key={i} className="incoming" x="240" y="195" textAnchor="middle" fill={colors[j]} fontSize={big||!filter?125:62}>{['●','▲','■'][j]}</text>}</svg><p>{assembly?'왼쪽 견본　 /　오른쪽 내 조립대':filter?(big?'큰 ':'작은 ')+names[j]:names[j]}　·　{i}/{items.length}</p></div>
 <div className="tools">{i===items.length?<button onClick={()=>{set(0);say('')}}>다시 조립하기</button>:<><b>{assembly?'왼쪽과 똑같이 아래부터 쌓아 보세요.':filter?['빨강만 통과','초록이면서 큰 것만 통과','노랑이거나 크면 통과'][k]:'같은 색과 모양의 상자를 눌러요.'}</b>{(filter?['제외','통과']:names).map((m,h)=><button key={m} onClick={()=>{if(h!==answer)return say(assembly?'아래에서 '+(i+1)+'번째 색을 확인해요.':filter?'크기와 색 조건을 다시 비교해 보세요.':'같은 모양을 찾아요.');say('잘했어요!');if(i+1===items.length){if(assembly)set(i+1);win()}else set(i+1)}}>{m}</button>)}<p aria-live="polite">{msg}</p></>}</div></>
}

function Drive({save}){
 const frame=ref()
 effect(()=>{function on(e){if(e.source!==frame.current?.contentWindow||e.origin!==location.origin)return
 if(e.data?.height)frame.current.style.height=Math.min(2000,e.data.height+4)+'px'
 if([1,2,3].includes(e.data?.done))save(e.data.done)}
 window.addEventListener('message',on);return()=>window.removeEventListener('message',on)},[save])
 return <iframe title="자동차 주행 실험" ref={frame} src="/track.html" style={{width:'100%',height:900,border:0}}/>
}
function Play({id,save,done}){
 const [k,step]=state(done===3?0:done),[success,finish]=state(false)
 function win(){finish(true);save(k+1)}
 const Game=[0,1,4,5,7,11,16,20].includes(id)?Board:[2,3,14].includes(id)?Sort:Bench
 return <><div className="jrow"><a href={'#age-'+Math.floor(id/4)}>← 과목 목록</a><a href={'#record-'+Math.floor(id/4)}>{ages[Math.floor(id/4)]} · 내 기록 {done}/3　↗</a></div>
 {id===8?<Drive save={save}/>:<>
 <h1>{courses[id][0]}</h1><p>{courses[id][1]}</p>
 <div className="jrow progress">{['원리 익히기','적용하기','도전하기'].map((n,i)=><button key={i} disabled={i>done} className={k===i?'active':''} onClick={()=>{step(i);finish(false)}}>{i<done?'✓ ':i+1+'. '}{n}</button>)}</div>
 <div className="game" key={k}><div style={{display:'contents'}} {...(success?{inert:''}:{})}><Game id={id} k={k} win={win}/></div>{success&&<div role="status" className={id===3?"won assembled":"won"}><small>★　MISSION COMPLETE　★</small><h2>{k===2?'세 단계 모두 성공!':(k+1)+'단계 성공!'}</h2><p>{courses[id][2]}</p>{k===2?<a className="go" href={'#record-'+Math.floor(id/4)}>배지와 기록 보기　→</a>:<button autoFocus className="go" onClick={()=>{step(k+1);finish(false)}}>다음 단계　→</button>}<button onClick={()=>finish(false)}>결과 다시 보기</button></div>}</div></>}
 <div className="note"><b>학부모 관찰 포인트</b><p>{courses[id][2]} {goals[Math.floor(id/4)].split('. ')[1]}</p></div></>
}
export default function Journey(){
 const [hash,set]=state(''),[scores,update]=state({}),[local,offline]=state(true)
 effect(()=>{function sync(){set(location.hash.slice(1));window.scrollTo(0,0)}sync()
 try{update(JSON.parse(localStorage.getItem('mc-lab-1'))||{})}catch{offline(false)}
 window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[])
 const eng=['stop','line','gears','arm','pid','vision'].includes(hash),id=/^course-([0-9]|1[0-9]|2[0-3])$/.test(hash)?+hash.slice(7):-1
 const record=/^record-[0-5]$/.test(hash)
 const age=record?Number(hash.slice(-1)):id>=0?Math.floor(id/4):/^age-[0-5]$/.test(hash)?+hash.slice(4):2
 effect(()=>{if(id>=0)try{sessionStorage.setItem('mc-last',String(id))}catch{}},[id])
 function save(n){if(n===3)activity("finish-"+id);const next={...scores,[id]:Math.max(n,scores[id]||0)};update(next);try{localStorage.setItem('mc-lab-1',JSON.stringify(next))}catch{offline(false)}}
 return <><nav className="jswitch"><a href={'#age-'+age} className={!eng?'sel':''}>연령별 미션</a><a href="#stop" className={eng?'sel':''}>공학 실험실</a></nav>
 {eng?<Lab/>:<section className="journey">{record?<><a href={'#age-'+age}>← 과목 목록</a><Record scores={scores} age={age}/></>:id>=0?<Play key={id} id={id} save={save} done={scores[id]||0}/>:<>
 <div className="hero"><div><small>ROBOTICS LAB　 /　 LEARNING JOURNEY</small><h1>우리 아이는 무엇을 배울까요?</h1><p>연령을 선택하고, 한 과목씩 세 단계에 도전해 보세요.</p></div><svg viewBox="0 0 240 130" width="230" aria-hidden="true"><path d="M5 99H100V35H206" fill="none" stroke="#79f4cd" strokeDasharray="6 6" strokeWidth="3"/><Robot x={58} y={99}/><text x="182" y="49" fontSize="40" fill="#ffbf46">★</text></svg></div>
 <nav className="ages">{ages.map((a,i)=><a key={a} className={age===i?'active':''} href={'#age-'+i}>{a}</a>)}</nav>
 <div className="jrow"><h2>{ages[age]}의 학습 목표</h2><a href={'#record-'+age}>체험 기록　{[0,1,2,3].reduce((sum,i)=>sum+(scores[age*4+i]||0),0)} / 12　↗</a></div>
 <p>{goals[age]}</p>
 <div className="cards">{courses.slice(age*4,age*4+4).map(([title,desc],j)=>{
 let i=age*4+j
 return <a key={i} href={'#course-'+i}><small>0{j+1}　 /　{scores[i]||0} OF 3</small><h2>{title}</h2><p>{desc}</p><strong>{scores[i]===3?'다시 도전':'체험하기'}　↗</strong></a>})}</div>
 <p>{local?'진행 기록은 이 브라우저에만 저장됩니다.':'이 브라우저에서는 진행 기록이 유지되지 않을 수 있어요.'} 연령은 체험 추천 기준이며 실제 수업은 학생의 경험에 따라 달라집니다.</p></>}
 <div className="jrow bottom"><a href="/programs#finder">우리 아이 과정 찾기　↗</a><a href="/contact">체험수업 상담　↗</a></div></section>}</>
}
