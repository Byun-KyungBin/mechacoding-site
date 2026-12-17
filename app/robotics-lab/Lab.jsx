'use client'
import {useEffect,useMemo,useState} from 'react'
import Link from 'next/link'
import {topics,lineRun,pidRun,tip,goal} from './models'
import Arm from '../Arm'
import '../path.css'
import Scene from './Scenes'
import Vision from './Vision'

function Experiment({id}){
 const inputs=topics[id][5],defaults=inputs.map(x=>x[5])
 const [params,setParams]=useState(defaults),[a,b,c]=params
 const [t,setT]=useState(0),[running,setRunning]=useState(false)
 const frames=useMemo(()=>id===1?lineRun(a,b):[],[id,a,b])
 const points=useMemo(()=>id===4?pidRun(a,b,c):[],[id,a,b,c])
 const duration=[Math.min(60/a,(60-b)/a+.2),(frames.length-1)/100,4,0,6][id]
 useEffect(()=>{
  if(!running)return
  let request,begin=performance.now()
  function step(now){const elapsed=(now-begin)/1000;setT(Math.min(duration,elapsed));if(elapsed>=duration)setRunning(false);else request=requestAnimationFrame(step)}
  request=requestAnimationFrame(step);return ()=>cancelAnimationFrame(request)
 },[running,duration])
 const done=t>=duration,dist=Math.max(0,60-a*t),f=frames[Math.min(frames.length-1,Math.floor(t*100+.0001))]
 let value='',note='',code='',status=running?'실험 중':done?'실험 완료':'실행 대기'
 if(id===0){
  value=Number(dist.toFixed(1))+' cm';code='robot.drive('+a+')\nwhile robot.distance() > '+b+':\n    pass\nrobot.stop()'
  const diff=Math.round(dist-10)
  if(running&&dist<=b)status='정지 명령 전송'
  note=!t?'실행하면 벽까지 남은 거리가 바뀝니다.':running?b+'cm 앞에서 정지 명령을 보냅니다.':!diff?'정확히 멈췄어요. 다음에는 속도를 바꿔 보세요.':dist<.001?'벽에 닿았어요. 더 일찍 정지 명령을 보내세요.':diff>0?'목표까지 '+diff+'cm 남았어요. 명령을 더 늦게 보내세요.':'목표를 '+(-diff)+'cm 지나쳤어요. 명령을 더 일찍 보내세요.'
 }else if(id===1){
  code='speed = '+a+'\ngain = '+b+'\nturn = gain * error / 5'
  value=Math.min(100,Math.floor((f.x-40)/6.6))+'%';note=done?f.lost?'선을 놓쳤어요. 속도를 낮추거나 조향 강도를 높여 보세요.':'완주했어요. 속도를 한 단계 높여 볼까요?':'초록색 센서가 흰색 선을 따라갑니다. 수치는 가로 진행률입니다.'
 }else if(id===2){
  code='ratio = '+b+' / '+a+'\nrpm = 60 / ratio\ntorque = input_torque * ratio'
  value=Number((60*a/b).toFixed(1))+' rpm';note='출력 토크는 입력의 '+Number((b/a).toFixed(2))+'배입니다. 주황색 표식으로 회전 방향을 비교하세요.'
 }else if(id===3){
  status='실시간 조작';const [x,y]=tip(a,b),err=Math.hypot(x-goal[0],y-goal[1]);value=err.toFixed(1)+' cm';note=err<=10/6.3?'집게가 목표 안에 도착했어요!':'집게 중심과 목표 사이 거리입니다. 각도를 바꾸면 바로 움직입니다.'
  code='shoulder = '+a+'°\nelbow = '+b+'°\nx, y = '+x.toFixed(1)+', '+y.toFixed(1)
 }else{
  code='P, I, D = '+a+', '+b+', '+c+'\nu = P * error + I * total\n    - D * velocity'
  value=points[Math.min(600,Math.floor(t*100))].toFixed(2);note=done?'6초 후 목표와의 차이 '+Math.abs(1-points[600]).toFixed(2)+' · 최대 초과율 '+Math.max(0,(Math.max(...points)-1)*100).toFixed(1)+'%':'흰색은 현재 위치, 초록색 점선은 목표입니다.'
 }
 function reset(next){setRunning(false);setT(0);setParams(next)}
 return <><div className="field"><div className="between"><span><i className="lamp"/>{status}</span><span className="mono">{topics[id][2].toUpperCase()}　/　SIM</span></div>
 <Scene {...{id,a,b,t,dist,f,points}}/><div className="readout"><b>{value}</b><p aria-live="polite">{note}</p></div></div>
 <div className="editor"><small>{id===0?'PYTHON　/　코드 예시':id===3?'LIVE　/　관절과 좌표':'MODEL　/　계산 예시'}</small><code>{code}</code>
 {inputs.map(([name,unit,min,max,step],j)=><div className="control" key={name}><div className="between"><label htmlFor={'slider'+j}>{name}</label><output>{params[j]} {unit}</output></div>
 {id===0&&!j?<div className="controls">{[20,40,60].map(v=><button key={v} aria-pressed={v===a} disabled={running} onClick={()=>reset([v,b])}>{v}</button>)}</div>:<input type="range" id={'slider'+j} min={min} max={max} step={step} value={params[j]} disabled={running} onChange={e=>reset(params.map((x,k)=>k===j?Number(e.target.value):x))}/>}</div>)}
 <div className="between">{id!==3&&<button className="run" disabled={running} onClick={()=>{setT(0);setRunning(true)}}>{running?'실행 중':done?'↻　다시 실행':id===0?'▶　코드 실행':'▶　실험 시작'}</button>}
 <button className={id===3?'run':'reset'} aria-label="초기화" onClick={()=>reset(defaults)}>{id===3?'↺　처음 자세로':'↺'}</button></div></div></>
}
export default function Lab(){
 const [id,setId]=useState(0)
 useEffect(()=>{function sync(){setId(Math.max(0,topics.findIndex(x=>x[0]===location.hash.slice(1))))}sync();window.addEventListener('hashchange',sync);return ()=>window.removeEventListener('hashchange',sync)},[])
 const [key,,category,title,description,,hint,why]=topics[id]
 return <section className="lab"><nav aria-label="실험 선택" className="modules">{topics.map(([k,label],i)=><a key={k} href={'#'+k} aria-current={i===id?'page':undefined} onClick={()=>setId(i)}><span>0{i+1}</span>{label}</a>)}</nav>
 <small>ROBOTICS LAB　/　0{id+1}　·　{category.toUpperCase()}</small>
 <div className="labtop"><div><h1>{title}</h1><p>{description}</p></div><Link href="/programs">교육과정 살펴보기　↗</Link></div>
 <div key={key}><div className="console">{id===5?<Vision/>:<Experiment id={id}/>}</div>
 {id===3&&<details><summary>입체 로봇팔 움직여 보기</summary><p>받침을 돌리고 어깨를 들어 집게가 닿는 위치를 비교해 보세요.</p><Arm/></details>}
 <details><summary>원장님의 힌트</summary><p>{hint}</p></details>
 <details><summary>{id===5?'그림을 어떻게 구분하나요?':'실험 원리와 실제 로봇의 차이'}</summary><p>{why}</p></details></div>
 <div className="contact"><div><b>직접 만든 로봇으로도 실험해 보고 싶다면</b><p>광교·호매실에서 학생의 경험에 맞는 첫 프로젝트를 안내합니다.</p></div><Link href="/contact">체험수업 및 레벨진단 신청　→</Link></div>
 </section>
}
