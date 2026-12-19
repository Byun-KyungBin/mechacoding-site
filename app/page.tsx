'use client'
import {GradeGuide,GradeLabel} from '../app/GradeGuide'
import SelectionMark from '../app/SelectionMark';

import { useEffect, useState } from 'react';
import {VisitSteps,parentQuestions} from '../app/ParentGuide'
import ProgramFinder from '../app/ProgramFinder'
import HomeSections from '../app/HomeSections'
import Link from 'next/link';

import {ClassStory} from '../app/AcademyShowcase'

const slides = [
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-robotics-lab.webp')",
    label: 'Robotics · Software · AI',
    title: '생각을 현실로 만드는 힘',
    desc: '학생이 직접 설계하고 만듭니다. 실험을 거듭하며 문제를 해결합니다.',
    sub: ['5세부터 고3까지', 'VEX Robotics · Python · Arduino · AI', '체험 수업 · 레벨 진단'],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-debugging.webp')",
    label: 'Project Based Learning',
    title: '설계부터 결과까지',
    desc: '문제를 발견하고 해결 방법을 설계합니다. 결과는 자신의 말로 설명합니다.',
    sub: [],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-competition.webp')",
    label: 'VEX Robotics Competition',
    title: '세계로 뻗어나가는\n로봇 경쟁력',
    desc: 'VEX World Championship 진출을 목표로 로봇 설계와 경기 전략을 훈련합니다.',
    sub: [],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-desk.webp')",
    label: 'Software & AI',
    title: '코드로 만드는\n미래 기술',
    desc: 'Python과 C++로 프로그램을 만들고 AI를 프로젝트에 활용합니다.',
    sub: [],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-explaining.webp')",
    label: 'Portfolio & Admissions',
    title: '결과로 증명하는\n포트폴리오',
    desc: '국제학교와 해외 대학 진학을 준비하며 프로젝트 과정과 결과를 포트폴리오에 담습니다.',
    sub: [],
  },
];

export default function HomePage() {
  const [paused,pause]=useState(false); const [grade,setGrade] = useState(-1);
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
                  {slide.title}
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed px-4 break-keep [text-wrap:balance] [text-shadow:0_2px_20px_rgba(0,0,0,0.85)]">
                  {slide.desc}
                </p>
                {slide.sub.length > 0 && (
                  <div className="mt-6 sm:mt-7 flex flex-wrap justify-center gap-2 sm:gap-2.5 text-[12px] sm:text-[13px] font-medium text-white/85">
                    {slide.sub.map((s, j) => (
                      <span key={j} className="rounded-full border border-white/25 bg-white/10 px-3 sm:px-3.5 py-1.5 leading-none backdrop-blur-[2px] [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="slide-buttons">
              <Link href="/programs" tabIndex={current===i?0:-1} className="browsePrograms">교육과정 보기</Link>
              <Link href="/contact" tabIndex={current===i?0:-1} className="hero-cta-btn hero-cta-btn--white">
                교육 상담 및 레벨 진단
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </Link>
            </div>
          </div>
        ))}
        {/* Dots */}
        <div className="absolute bottom-20 lg:bottom-8 z-30 left-1/2 transform -translate-x-1/2 flex items-center gap-1">
          <button type="button" className="mcPause" aria-label={paused?"슬라이드 재생":"슬라이드 멈춤"} onClick={()=>pause(!paused)}>{paused?"▶":"Ⅱ"}</button>{slides.map((_, i) => (
            <button
              key={i}
              aria-label={"슬라이드 "+(i+1)+" · "+slides[i].title} aria-pressed={i===current} onClick={() => {prepare(i);setCurrent(i);pause(true)}}
              className="p-2"
            >
              <span className={`block h-1 w-8 rounded-full transition-all ${i === current ? 'bg-white' : 'bg-white/35'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Recommended Path */}
      <div id="programs" className="pathway">
        <div className="mcGuide mx-auto px-5 py-16 lg:py-20">
          <div className="pathHead">
            <div>
              <p className="sectionLabel">Programs</p>
              <h2>학년별 과정 찾기</h2>
              <p>나이 또는 학년을 선택해 추천 과정과 프로젝트 예시를 확인하세요.</p>
            </div>
            <Link href="/programs">7개 과정 자세히 보기 <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="mcGrades schoolGrades" role="group" aria-label="학년 선택">
            {['전체','5~7세','초1~3','초4','초5~6','중1~3','고1~3'].map((g,i)=>
              <button type="button" key={g} aria-pressed={grade===i} aria-controls="pathResults" onClick={()=>setGrade(grade===i?-1:i)}><GradeLabel index={i} en={false}/></button>)}<SelectionMark value={grade}/>
          </div>
          <details className="gradeHelp"><summary>한국 학년 · Grade · Year 기준</summary><GradeGuide en={false}/></details>
          <div id="pathResults" hidden={grade<0}>
          {grade>0 && <ProgramFinder key={grade} grade={grade} en={false}/>}
          <div aria-live="polite" className="mcPaths">
            {[
              { title: 'Discovery', desc: '로보틱스 · 코딩 입문', groups: [1], example: "블록 명령의 순서에 따라 달라지는 로봇의 경로를 관찰합니다." },
              { title: 'Foundation', desc: '로보틱스 · 코딩 기초', groups: [2,3], example: "거리 센서의 측정값을 기준으로 로봇의 정지 조건을 설계합니다." },
              { title: 'VEX IQ Competition', desc: "VEX IQ 설계와 경기 전략", groups: [2,3,4,5], example: "경기 경로별 주행 시간과 성공률을 비교해 팀의 전략을 정합니다." },
              { title: 'VEX V5 Competition', desc: "VEX V5 정밀 설계와 제어", groups: [5,6], example: "기어비에 따른 회전 속도와 인양 능력의 변화를 측정합니다." },
              { title: 'Software & AI', desc: '코딩 로직 · AI 프롬프트 설계', groups: [4,5,6], example: "센서 값을 바꿔 가며 AI가 만든 코드에서 잘못된 정지 조건을 찾아 고칩니다." },
              { title: 'Maker & Innovation', desc: "디지털 제작과 시제품 설계", groups: [4,5,6], example: "센서와 3D 프린팅 부품을 결합해 물체를 감지하는 장치를 제작합니다." },
              { title: 'Future Ready', desc: "연구 프로젝트와 포트폴리오", groups: [5,6], example: "실험 기록과 설계 도면으로 주요 설계 변경의 근거를 설명합니다." },
            ].map((item,i)=>grade>0 && !item.groups.includes(grade) ? null : (
              <Link key={item.title} href={"/programs#stage-"+(i+1)}>
                <span className="mcStage">0{i+1}</span>
                <div><small><GradeLabel index={i} course en={false}/></small><h3>{item.title}</h3></div>
                <div>
                  {grade===3 && item.title==='Foundation' ? (
                    <><strong>처음이라면 · 로봇 조립과 코딩 기초</strong><p>바퀴를 달아 로봇을 움직이고, 컵 앞에서 멈추도록 센서와 코드를 연결해 봅니다.</p></>
                  ) : grade===3 && item.title==='VEX IQ Competition' ? (
                    <><strong>팀으로 도전하고 싶다면 · 대회 준비</strong><p>팀원과 주행 경로를 정하고, 여러 번 달려 가장 안정적인 방법을 찾습니다.</p></>
                  ) : <><strong>{item.desc}</strong><p>{item.example}</p></>}
                </div>
                <span className="mcMore">과정 상세 <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
          <p className="text-center mt-6 text-sm text-gray-600">학년은 과정을 고르기 위한 기준입니다. 학생의 경험과 목표에 따라 시작 지점은 달라질 수 있습니다.</p>
          </div>
        </div>
      </div>

      <HomeSections area="work" en={false}/>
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
  const [open, setOpen] = useState<number | null>(null);
  const faqs = parentQuestions(en)

  return (
    <div>
      {faqs.map((faq, i) => (
        <div key={i} className="faq-item">
          <button
            aria-controls={"parent-answer-"+i} aria-expanded={open===i} className="faq-question flex items-center justify-between py-5 text-gray-600"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-medium pr-4">{faq.q}</span>
            <svg className={`faq-icon w-5 h-5 flex-shrink-0 ${open === i ? 'open' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          <div id={"parent-answer-"+i} aria-hidden={open!==i} className={`faq-answer ${open === i ? 'open' : ''}`}>
            <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
