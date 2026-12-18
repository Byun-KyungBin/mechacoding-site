'use client'
import SelectionMark from '../app/SelectionMark'
import {useState,useEffect,useRef} from 'react'
import './studio.css'
import './edition.css'

type Props={en:boolean}
const courses=[
['Discovery','Pre-K – K','/images/studio/young.jpg',54,'조립한 로봇에 명령을 하나씩 더하며 움직임의 순서를 배웁니다.','Build a robot and test one command at a time.'],
['Foundation','Grades 1–4','/images/studio/car.jpg',42,'거리 센서가 읽은 값에 따라 로봇을 멈추는 조건을 정합니다.','Decide when a robot should stop using distance readings.'],
['VEX IQ Competition','Grades 1–9','/images/studio/relay.jpg',40,'공을 안정적으로 받아낼 수 있도록 입구의 너비와 각도를 조정합니다.','Adjust the intake to collect a ball consistently.'],
['VEX V5 Competition','Grades 7–12','/images/studio/championship.jpg',50,'기어비에 따라 달라지는 속도와 힘을 비교해 경기 전략을 세웁니다.','Compare torque and speed when choosing a gear ratio for competition.'],
['Software & AI','Grades 5–12','/images/studio/binary.jpg',50,'AI가 제안한 코드를 실행하기 전, 입력에 따른 결과를 먼저 예상합니다.','Predict the result before running code suggested by AI.'],
['Maker & Innovation','Grades 5–12','/images/studio/mobile.jpg',36,'막대가 서로 다른 시점에 움직이도록 회전 구조를 설계합니다.','Design a mechanism that moves each arm at a different time.'],
['Future Ready','Grades 7–12','/images/studio/present.jpg',48,'설계와 실험 기록을 정리하고 선택의 근거를 발표합니다.','Present a design decision using evidence from your tests.']] as const
function Player({en}:Props){
  const ref=useRef<HTMLVideoElement>(null)
  const [chapter,setChapter]=useState(0)
  const starts=[0,3.4,6.7,9.7]
  const labels=en?['Robot lift','Edge detection','Kinetic sculpture','Ball transfer']:['로봇 리프트','책상 끝 감지 자동차','브릭 모빌','공 이송 로봇']
  const wanted=useRef(true)
  const [paused,setPaused]=useState(true)
  useEffect(()=>{
    const v=ref.current!
    wanted.current=!matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible=false
    const sync=()=>{
      if(visible && wanted.current && !document.hidden) v.play().catch(()=>setPaused(v.paused))
      else v.pause()
    }
    const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
    observer.observe(v)
    document.addEventListener('visibilitychange',sync)
    return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);v.pause()}
  },[])
  return <>
    <video ref={ref} muted loop playsInline poster="/images/studio/poster.jpg" preload="none"
      aria-label={en?'Student robots in action':'학생 작품 작동 영상'}
      onPlay={()=>setPaused(false)} onPause={()=>setPaused(true)}
      onTimeUpdate={({currentTarget:v})=>setChapter(starts.filter(t=>t<=v.currentTime).length-1)}>
      <source media="(max-width: 760px)" src="/images/studio/640.mp4" type="video/mp4"/>
      <source src="/images/studio/840.mp4" type="video/mp4"/>
    </video>
    <div className="filmNotes">
      <span key={chapter}><b>0{chapter+1}</b>　{labels[chapter]}</span>
      <div className="filmChapters">{labels.map((label,j)=>
        <button key={label} aria-pressed={j===chapter} aria-label={label} onClick={()=>{
          const video=ref.current!
          video.currentTime=starts[j]+.32
          setChapter(j)
        }}/>)}</div>
    </div>
    <div className="play">
      <button aria-label={paused?(en?'Play':'재생'):(en?'Pause':'일시 정지')} onClick={()=>{
        const v=ref.current!
        wanted.current=v.paused
        if(v.paused)v.play().catch(()=>setPaused(true))
        else v.pause()
      }}>{paused?'▶':'Ⅱ'}</button>
    </div>
  </>
}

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
    observer.observe(v)
    document.addEventListener('visibilitychange',sync)
    return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',sync);v.pause()}
  },[clip])
  return <div className={'mcHighlight'+(story?' mcStoryFilm':'')}>
    <img src={photo} alt={alt} loading="lazy" style={{objectPosition:'50% '+position+'%'}}/>
    <video ref={ref} poster={photo} muted playsInline loop preload="none" aria-label={alt} onPlaying={()=>setPaused(false)} onPause={()=>setPaused(true)}/>
    <button type="button" aria-label={(paused?(en?'Play':'재생'):(en?'Pause':'일시 정지'))+' · '+alt} onClick={()=>{
      const v=ref.current!
      manual.current=!v.paused
      if(v.paused){if(!v.src)v.src=clip;v.play().catch(()=>setPaused(true))}
      else v.pause()
    }}>{paused?'▶':'Ⅱ'}</button>
  </div>
}
function note(i:number,en:boolean){
  return i===3?(en?'Competition archive':'대회 자료 사진'):i===4?(en?'Binary display project':'이진수 회전판 작품'):''
}
export function CourseImage({num,en}:Props & {num:number}){
  const c=courses[num-1]
  const clip=['','edge','relay','','binary','mobile','present'][num-1]
  if(clip)return <Highlight key={clip} photo={c[2]} clip={'/images/'+(clip==='present'?'studio':'projects')+'/'+clip+'.mp4'} alt={note(num-1,en)||c[0]} en={en} position={c[3]}/>
  return <img src={c[2]} loading="lazy" decoding="async" className="w-full h-full object-cover lg:absolute lg:inset-0" style={{objectPosition:'50% '+c[3]+'%'}} alt={note(num-1,en)||c[0]}/>
}
export function PhotoNote({en}:Props){
  return <>{en?'Photos from our academy illustrate the programs. V5 shows a competition scene and Software & AI features a student’s binary display.':'메카코딩 수업과 작품, 대회에서 촬영한 사진입니다. V5는 대회 현장, 소프트웨어·AI는 학생이 만든 이진수 회전판으로 소개합니다.'}</>
}

export default function AcademyShowcase({en}:Props){
  const url=en?'/en/contact':'/contact'
  return <div className="mcStudio">
    <section className="hero edition" id="home">
      <div className="words">
        <div className="eyebrow">Robotics &amp; Coding Academy</div>
        <h1>{en?<>Built by students.<br/><em>In their own code.</em></>:<>직접 설계한 로봇을<br/><em>내 코드로 움직입니다.</em></>}</h1>
        <p>{en?<>Our director and coaches guide students from their first build to competition robotics.</>:<>첫 조립부터 대회 로봇의 설계와 제어까지,<br/>원장과 전담 코치가 함께 지도합니다.</>}</p>
        <div className="editionMeta">{en?'Pre-K – Grade 12':'5세 – 고등학생'}<i/>{en?'Gwanggyo · Homaesil':'수원 광교 · 호매실'}</div>
        <div className="actions">
          <a className="cta" href="#programs">{en?'Find a program':'학년별 과정 찾기'} <span>↓</span></a>
          <a href={url}>{en?'Contact us':'상담 문의'} <span>↗</span></a>
        </div>
      </div>
      <div className="film"><div className="filmTag">Student work</div><Player en={en}/></div>
    </section>
  </div>
}

export function CourseBrowser({en}:Props){
  const [i,select]=useState(0)
  const c=courses[i]
  return <div className="mcStudio">
      <div className="courses">
        <select className="courseSelect" aria-label={en?"Select a program":"과정 선택"} value={i} onChange={e=>select(Number(e.target.value))}>{courses.map(([name],j)=><option key={name} value={j}>0{j+1}　{name}</option>)}</select>
        <div className="panel" aria-live="polite">
          <CourseImage key={i} num={i+1} en={en}/>
          <a key={i} className="mcCaption" href={(en?'/en':'')+'/programs#stage-'+(i+1)}><small>{[c[1],note(i,en)].filter(Boolean).join(' · ')}</small><h3>{c[0]} </h3><p>{en?c[5]:c[4]}</p><strong>{en?"Explore this program":"수업 내용과 체험 보기"} ↗</strong></a>
        </div>
        <div className="list">{courses.map(([title],j)=>
          <button key={title} data-course={j+1} aria-pressed={i===j} onClick={e=>{
            select(j)
            const el=e.currentTarget
            if(el.parentElement!.scrollWidth>el.parentElement!.clientWidth)
              el.parentElement!.scrollTo({left:el.offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
          }}><span>0{j+1}</span>{title}<em>{i===j?'↙':'↗'}</em></button>
        )}<SelectionMark value={i}/></div>
      </div>

  </div>
}
export function GuideTitle({en}:Props){
  return <div className="guideHeading">
    <div><small>Programs</small><h2>{en?'Programs by grade':'학년별 교육과정'}</h2></div>
    <a href={en?'/en/programs':'/programs'}>{en?'Compare all 7 programs':'전체 7개 과정 비교'} ↗</a>
  </div>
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
