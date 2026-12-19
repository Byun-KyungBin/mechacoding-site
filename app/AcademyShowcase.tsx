'use client'
import {useState,useEffect,useRef} from 'react'
import './studio.css'
import './edition.css'

type Props={en:boolean}
const courses=[
['Discovery','5~7세','/images/studio/build.jpg',54,'조립한 로봇에 명령을 하나씩 더하며 움직임의 순서를 배웁니다.','Build a robot and test one command at a time.'],
['Foundation','Grades 1–4','/images/studio/car.jpg',42,'거리 센서가 읽은 값에 따라 로봇을 멈추는 조건을 정합니다.','Decide when a robot should stop using distance readings.'],
['VEX IQ Competition','Grades 1–9','/images/studio/mix-match.jpg',40,'믹스앤매치에서 핀을 쌓을 때 로봇이 멈출 위치와 팔을 올릴 높이를 조정합니다.','Tune where the robot stops and how high it lifts its arm to stack pins in Mix & Match.'],
['VEX V5 Competition','Grades 7–12','/images/studio/championship.jpg',50,'기어비에 따라 달라지는 속도와 힘을 비교해 경기 전략을 세웁니다.','Compare torque and speed when choosing a gear ratio for competition.'],
['Software & AI','Grades 5–12','/images/studio/binary.jpg',50,'AI가 제안한 코드를 실행하기 전, 입력에 따른 결과를 먼저 예상합니다.','Predict the result before running code suggested by AI.'],
['Maker & Innovation','Grades 5–12','/images/studio/mobile.jpg',36,'막대가 서로 다른 시점에 움직이도록 회전 구조를 설계합니다.','Design a mechanism that moves each arm at a different time.'],
['Future Ready','Grades 7–12','/images/studio/present.jpg',48,'설계와 실험 기록을 정리하고 선택의 근거를 발표합니다.','Present a design decision using evidence from your tests.']] as const
function Highlight({photo,clip,alt,en,position,story=false}:{photo:string,clip:string,alt:string,en:boolean,position:number,story?:boolean}){
  const ref=useRef<HTMLVideoElement>(null)
  const [paused,setPaused]=useState(true)
  const manual=useRef(false)
  useEffect(()=>{
    const v=ref.current!
    manual.current=matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible=false
    const sync=()=>{
      if(visible && !manual.current && !document.hidden){
        if(!v.src)v.src=clip
        v.play().catch(()=>setPaused(v.paused))
      }else v.pause()
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting && entry.intersectionRatio>=0.15;sync()},{threshold:[0,.15]})
    // Warm the poster shortly before the video enters the viewport.
    const posterObserver=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      v.poster=photo
      posterObserver.disconnect()
    },{rootMargin:'800px 0px'})
    posterObserver.observe(v)
    observer.observe(v)
    document.addEventListener('visibilitychange',sync)
    return ()=>{posterObserver.disconnect();observer.disconnect();document.removeEventListener('visibilitychange',sync);v.pause()}
  },[clip,photo])
  return <div className={'mcHighlight'+(story?' mcStoryFilm':'')}>
    <img src={photo} alt={alt} loading="lazy" style={{objectPosition:'50% '+position+'%'}}/>
    <video ref={ref} muted playsInline loop preload="none" aria-label={alt} onPlaying={()=>setPaused(false)} onPause={()=>setPaused(true)}/>
    <button type="button" aria-label={(paused?(en?'Play':'재생'):(en?'Pause':'일시 정지'))+' · '+alt} onClick={()=>{
      const v=ref.current!
      manual.current=!v.paused
      if(v.paused){if(!v.src)v.src=clip;v.play().catch(()=>setPaused(true))}
      else v.pause()
    }}>{paused?'▶':'Ⅱ'}</button>
  </div>
}
function note(i:number,en:boolean){
  if(i===2)return en?'VEX IQ Mix & Match · Robot stacking pins':'VEX IQ 믹스앤매치 · 로봇이 핀을 쌓는 모습'
  return i===3?(en?'Competition archive':'대회 자료 사진'):i===4?(en?'Binary display project':'이진수 회전판 작품'):''
}
export function CourseImage({num,en}:Props & {num:number}){
  const c=courses[num-1]
  const clip=['','edge','mix-match','','binary','mobile','present'][num-1]
  if(clip)return <Highlight key={clip} photo={c[2]} clip={'/images/'+(clip==='present'?'studio':'projects')+'/'+clip+'.mp4'} alt={note(num-1,en)||c[0]} en={en} position={c[3]}/>
  return <img src={c[2]} loading="lazy" decoding="async" className="w-full h-full object-cover lg:absolute lg:inset-0" style={{objectPosition:'50% '+c[3]+'%'}} alt={note(num-1,en)||c[0]}/>
}
export function PhotoNote({en}:Props){
  return <>{en?'Photos from our academy illustrate the programs. V5 shows a competition scene and Software & AI features a student’s binary display.':'메카코딩 수업과 작품, 대회에서 촬영한 사진입니다. V5는 대회 현장, 소프트웨어·AI는 학생이 만든 이진수 회전판으로 소개합니다.'}</>
}

export function ClassStory({en}:Props){
  return <div className="mcStudio">
<section className="wrap" id="projects"><div className="eyebrow">In the classroom</div><h2>{en?<>Three challenges in class</>:<>수업에서 마주하는 세 가지 문제</>}</h2><div className="story">
<article><img src="/images/studio/build.jpg" style={{objectPosition:"50% 48%"}} loading="lazy" alt=""/><small>01　 /　 BUILD</small><h3>{en?<>Will the frame stay square?</>:<>차체가 비뚤어졌을 때</>}</h3><p>{en?<>Measure both diagonals of the rectangular frame. If they differ, realign the corners before tightening the screws.</>:<>직사각형 차체의 두 대각선 길이를 재 봅니다. 길이가 다르면 모서리 각도를 바로잡고 나사를 다시 조입니다.</>}</p></article>
<article><Highlight story photo="/images/studio/edge.jpg" clip="/images/projects/edge.mp4" alt={en?"Edge detection":"책상 끝 감지"} en={en} position={53}/><small>02　 /　 TEST</small><h3>{en?<>Find the stopping point</>:<>책상 끝에서 멈추려면</>}</h3><p>{en?<>The car keeps rolling after the sensor detects the edge. Move the sensor forward and measure the distance left.</>:<>센서가 책상 끝을 감지해도 차는 조금 더 굴러갑니다. 센서를 앞쪽으로 옮기고, 멈춘 뒤 얼마나 여유가 남는지 잽니다.</>}</p></article>
<article><img src="/images/studio/team.jpg" style={{objectPosition:"50% 56%"}} loading="lazy" alt=""/><small>03　 /　 TEAMWORK</small><h3>{en?<>Choose a route together</>:<>팀의 주행 경로를 정할 때</>}</h3><p>{en?<>Which route should we take in a match? Teammates compare times and success rates over several runs.</>:<>한 번 가장 빨랐던 길과 여러 번 성공한 길 중 어느 쪽을 고를까요? 팀원들이 기록을 비교해 결정합니다.</>}</p></article>
</div></section>


  </div>
}
