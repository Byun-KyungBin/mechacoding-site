'use client'
import {GradeGuide,GradeLabel} from '../app/GradeGuide'

import { useEffect, useState } from 'react';
import {VisitSteps,parentQuestions} from '../app/ParentGuide'
import ProgramFinder from '../app/ProgramFinder'
import HomeSections from '../app/HomeSections'
import Link from 'next/link';

import {ClassStory} from '../app/AcademyShowcase'

const slides = [
  {
    bg: "var(--mc-photo-shade), url('/images/hero-robotics-lab.webp')",
    label: 'Robotics · Software · AI',
    title: '생각을 현실로 만드는 힘',
    desc: '학생이 직접 설계하고 만듭니다. 실험을 거듭하며 문제를 해결합니다.',
    sub: ['5세부터 고3까지', 'VEX Robotics · Python · Arduino · AI', '체험 수업 · 레벨 진단'],
  },
  {
    bg: "var(--mc-photo-shade), url('/images/hero-debugging.webp')",
    label: 'Project Based Learning',
    title: '설계부터 결과까지',
    desc: '문제를 발견하고 해결 방법을 설계합니다. 결과는 자신의 말로 설명합니다.',
    sub: [],
  },
  {
    bg: "var(--mc-photo-shade), url('/images/hero-competition.webp')",
    label: 'VEX Robotics Competition',
    title: '세계로 뻗어나가는\n로봇 경쟁력',
    desc: 'VEX World Championship 진출을 목표로 로봇 설계와 경기 전략을 훈련합니다.',
    sub: [],
  },
  {
    bg: "var(--mc-photo-shade), url('/images/hero-desk.webp')",
    label: 'Software & AI',
    title: '코드로 만드는\n미래 기술',
    desc: 'Python과 C++로 프로그램을 만들고 AI를 프로젝트에 활용합니다.',
    sub: [],
  },
  {
    bg: "var(--mc-photo-shade), url('/images/hero-explaining.webp')",
    label: 'Portfolio & Admissions',
    title: '결과로 증명하는\n포트폴리오',
    desc: '국제학교와 해외 대학 진학을 준비하며 프로젝트 과정과 결과를 포트폴리오에 담습니다.',
    sub: [],
  },
];

function CoverTitle({title,index}:{title:string,index:number}) {
  if(index!==0)return <>{title}</>
  const at=title.indexOf('ideas')
  const cut=at<0?3:at
  return <>{title.slice(0,cut).trim()}<br/> <em>{title.slice(cut).trim()}</em></>
}

export default function HomePage() {
  const [paused,pause]=useState(false); const [grade,setGrade] = useState(0);
  const [current, setCurrent] = useState(0);
  const [ready, setReady] = useState<number[]>([0]);

  function prepare(index:number) {
    setReady(prev => prev.includes(index) ? prev : [...prev,index]);
  }

  useEffect(() => {
    if(paused) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let preload:number, advance:number;
    const stop = () => {
      window.clearTimeout(preload);
      window.clearInterval(advance);
    };
    const sync = () => {
      stop();
      if(document.hidden || motion.matches) return;
      const next = (current + 1) % slides.length;
      preload = window.setTimeout(() => prepare(next), 1500);
      advance = window.setInterval(() => {
        if(!document.activeElement?.closest(".slide")) setCurrent(next);
      }, 8500);
    };
    sync();
    motion.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    return () => {
      stop();
      motion.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
    };
  }, [paused,current]);

  return (
    <>
      {/* Hero Slider */}
      <div role="region" aria-label="대표 수업 소개" className="academyHero relative overflow-hidden bg-black">
        {slides.map((slide, i) => (
          <div
            aria-hidden={i!==current} key={i}
            className={`slide ${i === current ? 'active' : ''}`}
            style={{ backgroundImage: ready.includes(i) ? slide.bg : 'linear-gradient(180deg, #0b1116 0%, #16202a 100%)' }}
          >
            <div className="slide-inner">
              <div className="slide-content slide-text-content w-full">
                <p className="text-white/75 text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">{slide.label}</p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-5 sm:mb-6 leading-tight whitespace-pre-line break-keep [text-shadow:0_3px_30px_rgba(0,0,0,0.5)]">
                  <CoverTitle title={slide.title} index={i}/>
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed px-4 break-keep [text-wrap:balance] [text-shadow:0_2px_20px_rgba(0,0,0,0.85)]">
                  {slide.desc}
                </p>

              </div>
            <div className="slide-buttons">
              <Link href="/programs" tabIndex={current===i?0:-1} className="browsePrograms">교육과정 보기</Link>
              <Link href="/contact" tabIndex={current===i?0:-1} className="hero-cta-btn hero-cta-btn--white">
                교육 상담 및 레벨 진단
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </Link>
            </div>
            </div>
          </div>
        ))}
        {/* Dots */}
        <div className="coverRail absolute bottom-20 lg:bottom-8 z-30 left-1/2 transform -translate-x-1/2 flex items-center gap-1">
          <span className="folio" aria-hidden="true">0{current+1}</span>
          <button type="button" className="mcPause" aria-label={paused?"슬라이드 재생":"슬라이드 멈춤"} onClick={()=>pause(!paused)}>{paused?"▶":"Ⅱ"}</button>{slides.map((_, i) => (
            <button
              key={i}
              aria-label={"슬라이드 "+(i+1)+" · "+slides[i].title} aria-pressed={i===current} onClick={() => {prepare(i);setCurrent(i);pause(true)}}
              className="p-2"
            >
              <span className={`block h-1 w-8 rounded-full transition-all ${i === current ? 'bg-white' : 'bg-white/35'}`} />
            </button>
          ))}
          <span className="folio end" aria-hidden="true">05</span>
        </div>
        <a className="coverDown" href="#student-work">Student work <svg aria-hidden="true" width="18" height="20" viewBox="0 0 18 20" fill="none"><path d="M9 2v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.3"/></svg></a>
      </div>
      <div className="coverNotes">{slides[0].sub.map(s=><span key={s}>{s}</span>)}</div>

      <HomeSections area="work" en={false}/>

      <div id="programs" className="pathway">
        <div className="mcGuide mx-auto">
          <details className="quickFinder">
            <summary>학년별 맞춤 과정 찾기</summary>
            <div className="mcGrades schoolGrades" role="group" aria-label="학년 선택">
              {[1,2,3,4,5,6].map(i=>
                <button type="button" key={i} aria-pressed={grade===i} aria-controls="pathResults"
                  onClick={()=>setGrade(grade===i?0:i)}><GradeLabel index={i} en={false}/></button>)}
            </div>
            <details className="gradeHelp"><summary>한국 학년 · Grade · Year 기준</summary><GradeGuide en={false}/></details>
            <div id="pathResults" aria-live="polite">
              {grade>0 && <>
                <div className="courseShortcuts">
                  {[
                    {title:'Discovery',groups:[1]},
                    {title:'Foundation',groups:[2,3]},
                    {title:'VEX IQ Competition',groups:[2,3,4,5]},
                    {title:'VEX V5 Competition',groups:[5,6]},
                    {title:'Software & AI',groups:[4,5,6]},
                    {title:'Maker & Innovation',groups:[4,5,6]},
                    {title:'Future Ready',groups:[5,6]},
                  ].map((item,i)=>item.groups.includes(grade) &&
                    <Link key={item.title} href={"/programs#stage-"+(i+1)}>{item.title} <span aria-hidden="true">↗</span></Link>)}
                </div>
                <ProgramFinder key={grade} grade={grade} en={false}/>
              </>}
            </div>
          </details>
          <Link className="allCourses" href="/programs">전체 과정 보기 <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <HomeSections area="coach" en={false}/>
      <ClassStory en={false}/>

      {/* Why MechaCoding */}
      <div className="homeBlock homeWhy max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto text-center mb-16 break-keep [text-wrap:balance]">
          <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Why MechaCoding</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 leading-tight">
            <span className="block">AI가 짠 코드,</span>
            <span className="block">틀린 줄은 누가 찾을까요?</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-500 leading-relaxed mb-6">
            “장애물까지 10cm 이하면 멈춰.”{' '}<br className="hidden sm:inline" />
            AI가 ‘10cm 미만’으로 코드를 썼다면, 정확히 10cm에서 로봇은 어떻게 움직일까요?
          </p>
          <p className="text-base sm:text-lg text-gray-500 leading-relaxed">
            학생이 먼저 조건을 말로 정리합니다. 그다음 AI에 요청하고, 마지막으로 결과를 직접 확인합니다.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>, title: "로직부터 설계합니다", desc: "거리를 반복해서 읽고, 10cm 이하면 정지, 그보다 멀면 전진하도록 순서를 정합니다." },
            { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>, title: "AI에 정확히 요청합니다", desc: "“거리는 cm 단위야. 10cm도 정지에 포함해. 파이썬 함수로 쓰고, 조건마다 설명해 줘.”" },
            { icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>, title: "답을 직접 검증합니다", desc: "9, 10, 11을 차례로 넣어 봅니다. 10에서 전진이 나오면 ‘미만’을 ‘이하’로 고치고 다시 시험합니다." },
          ].map((item, i) => (
            <div key={i} className="why-card text-center">
              <div className="w-14 h-14 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{item.icon}</svg>
              </div>
              <h3 className="text-lg font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Trial Section */}
      <div className="homeBlock max-w-4xl mx-auto px-6 py-20 lg:py-28">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Trial Class</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">체험 수업과 레벨 진단</h2>
          <p className="text-gray-500 text-base sm:text-lg">첫 상담부터 과정 선택까지, 네 단계로 진행합니다.</p>
        </div>
        <div>
          <VisitSteps en={false}/>
        </div>
        <div className="text-center mt-8">
          <Link href="/contact" className="hero-cta-btn hero-cta-btn--black">
            체험 수업 문의
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </Link>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-gray-50">
        <div className="homeBlock max-w-3xl mx-auto px-6 py-20 lg:py-28">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold">자주 묻는 질문</h2>
          </div>
          <FaqSection en={false} />
        </div>
      </div>

      {/* CTA Banner */}
      <div className="cta-banner py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-white/50 text-sm uppercase tracking-[0.3em] mb-4">Consultation</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">첫 프로젝트를 위한 상담</h2>
          <p className="text-white/60 text-lg mb-10 max-w-2xl mx-auto">학생이 만들어 보고 싶은 것부터 들려주세요. 경험에 맞는 시작 과정을 안내합니다.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:031-895-5774" className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors w-full sm:w-auto justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <div className="text-left">
                <div className="text-xs text-black/50">광교 캠퍼스</div>
                <div className="text-base font-semibold">031-895-5774</div>
              </div>
            </a>
            <a href="tel:031-292-2697" className="inline-flex items-center gap-3 bg-transparent text-white border border-white/30 px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors w-full sm:w-auto justify-center">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <div className="text-left">
                <div className="text-xs text-white/50">호매실 캠퍼스</div>
                <div className="text-base font-semibold">031-292-2697</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

function FaqSection({en}:{en:boolean}) {
  const topics = parentQuestions(en)
  const [topic, setTopic] = useState(0)
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="parentFaq">
      <div className="faqTopics" role="group" aria-label={en?'Question topics':'FAQ'}>
        {topics.map(({name},index)=>(
          <button type="button" key={index} aria-pressed={topic===index}
            aria-controls="faq-list" onClick={()=>{setTopic(index);setOpen(0)}}>{name}</button>
        ))}
      </div>
      <div id="faq-list">
        {topics[topic].rows.map(({q,a,href,label},i)=>{
          const expanded = open===i
          const id = 'parent-answer-'+i
          return <div className="faq-item" key={topic+'-'+i}>
            <h3>
              <button type="button" className="faq-question" aria-controls={id} aria-expanded={expanded}
                onClick={()=>setOpen(expanded?null:i)}>
                <span>{q}</span><span className="faqMark" aria-hidden="true">{expanded?'−':'+'}</span>
              </button>
            </h3>
            <div id={id} hidden={!expanded} className={expanded?'faq-answer open':'faq-answer'}>
              <p>{a}</p>
              {expanded && <Link href={href}>{label} <span aria-hidden="true">↗</span></Link>}
            </div>
          </div>
        })}
      </div>
    </div>
  )
}
