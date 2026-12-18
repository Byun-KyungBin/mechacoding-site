'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const slides = [
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-robotics-lab.webp')",
    label: 'Robotics · Software · AI',
    title: "우리는 학생의 로봇을\n대신 만들어주지 않습니다.",
    desc: "시간이 걸려도 원리는 함께 짚고, 설계와 조립은 학생이 직접 합니다.",
    sub: ['5세~고3 · Pre-K–Grade 12', 'VEX Robotics · Python · Arduino · AI', "체험 수업 · 레벨 진단"],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-debugging.webp')",
    label: 'Project-Based Learning',
    title: "정답은 1분이면\n알려줄 수 있습니다.\n우리는 일부러\n30분을 기다립니다.",
    desc: "어제는 선생님과 찾았던 오류를 오늘은 학생이 먼저 찾아 고칩니다.",
    sub: [],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-competition.webp')",
    label: 'VEX Robotics Competition',
    title: "대회 출전권은 운이 아니라,\n수십 번 뜯어고친\n노트가 따냅니다.",
    desc: "실패한 주행도 기록으로 남기면, 다음 설계의 근거가 됩니다.",
    sub: [],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-explaining.webp')",
    label: 'Software & AI',
    title: "작동만 하는 로봇은\n반쪽입니다.\n이유를 말로 설명해야\n완성입니다.",
    desc: "“왜 여기서 속도를 줄였니?” 코드가 작동한 뒤에 묻는 질문입니다.",
    sub: [],
  },
  {
    bg: "linear-gradient(180deg, rgba(5,9,13,0.66) 0%, rgba(5,9,13,0.46) 40%, rgba(5,9,13,0.84) 100%), url('/images/hero-desk.webp')",
    label: 'Study Habits',
    title: "코드를 짜는 AI는\n이미 많습니다.\n우리는 그 AI를\n지휘할 아이를 기릅니다.",
    desc: "우리가 가르치는 것은 공부하는 방법입니다.",
    sub: [],
  },
];

export default function HomePage() {
  const [grade,setGrade] = useState(0);
  const [current, setCurrent] = useState(0);
  const [ready, setReady] = useState<number[]>([0]);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(slides.map((_, i) => i)), 1500);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const timer = setInterval(() => {
      if(!document.activeElement?.closest(".slide"))setCurrent(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Hero Slider */}
      <div className="relative overflow-hidden bg-black" style={{ height: 'calc(100vh - var(--site-header))' }}>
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
              <Link href="/contact" className="hero-cta-btn hero-cta-btn--white">
                교육 상담 및 레벨 진단
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </Link>
            </div>
          </div>
        ))}
        {/* Dots */}
        <div className="absolute bottom-24 sm:bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-1">
          {slides.map((_, i) => (
            <button
              key={i}
              aria-label={"Slide "+(i+1)} aria-pressed={i===current} onClick={() => setCurrent(i)}
              className="p-2"
            >
              <span className={`block h-1 w-8 rounded-full transition-all ${i === current ? 'bg-white' : 'bg-white/35'}`} />
            </button>
          ))}
        </div>
      </div>

      {/* Why MechaCoding */}
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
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

      {/* Stance: why no winter crash course */}
      <div className="bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24 break-keep">
          <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Our Stance</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug [text-wrap:balance]">우리가 겨울방학 단기 특강을 하지 않는 이유</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <p className="border-t border-black/80 pt-6 text-xl sm:text-2xl font-semibold leading-[1.55] [text-wrap:balance]">
                4주 만에 실력이 늘기를 바라신다면, 저희와는 맞지 않습니다.
              </p>
              <p className="mt-5 text-[13px] text-gray-400">변경빈 대표원장 · 메카코딩학원</p>
            </div>
            <div className="space-y-5 text-[15px] leading-[1.85] text-gray-600 [text-wrap:pretty]">
              <p>빨리 완성된 로봇을 보고 싶은 조급함이, 아이가 스스로 생각할 시간을 빼앗습니다.</p>
              <p>로봇은 한 번 움직였다고 익히는 것이 아닙니다. 같은 조건에서 다시 달리고, 실패한 이유를 적고, 다음 시도를 스스로 정하는 데 시간이 걸립니다.</p>
              <p>짧은 특강은 그 시간을 대신 채워 줄 뿐입니다. 그래서 겨울방학에도 정규 과정과 같은 기준으로 수업합니다. 진도를 앞당기는 대신, 아이가 설명할 수 있는 것을 늘립니다.</p>
              <Link href="/contact" className="inline-flex items-center gap-2 border-b border-black/20 pb-1 text-sm font-semibold text-black transition-colors hover:border-black">
                겨울방학 수업 일정 문의
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Programs Preview */}
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Programs</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">분야별 교육과정</h2>
          <p className="text-black/50 text-base sm:text-lg max-w-2xl mx-auto px-4 sm:px-0">
            로봇 설계의 기초부터 대회 전략, 인공지능 프로젝트까지. 대표 과정 네 가지를 소개합니다.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { img: '/images/course-discovery.webp', badge: 'bg-green-500', badgeText: '입문', age: '5~7세 · Pre-K–K', label: 'DISCOVERY', title: '로보틱스 · 코딩 입문', desc: "블록 명령의 순서를 바꾸면 로봇의 움직임이 어떻게 달라지는지 관찰합니다.", color: 'text-green-400' },
            { img: '/images/course-foundation.webp', badge: 'bg-blue-600', badgeText: '기초', age: '초1~3 · 초4 입문 | Grades 1–4', label: 'FOUNDATION', title: '로보틱스 · 코딩 기초', desc: "센서가 읽은 거리에 따라 로봇의 속도와 방향을 조절합니다.", color: 'text-blue-400' },
            { img: '/images/course-vex-iq.webp', badge: 'bg-red-600', badgeText: '대회', age: '초1~중3 · Grades 1–9', label: 'VEX IQ COMPETITION', title: 'VEX IQ 대회반', desc: "역할을 나누고, 경기 전략에 맞춰 로봇의 구조와 코드를 조정합니다.", color: 'text-red-400' },
            { img: '/images/course-software-ai.webp', badge: 'bg-purple-600', badgeText: '고급', age: '초5~고3 · Grades 5–12', label: 'SOFTWARE & AI', title: '소프트웨어 · AI', desc: "로봇의 동작을 논리로 설계하고, AI가 쓴 코드를 직접 확인합니다.", color: 'text-purple-400' },
          ].map((card, i) => (
            <Link key={i} href="/programs" className="course-card aspect-[3/4] block">
              <img src={card.img} loading="lazy" decoding="async" className="w-full h-full object-cover" alt={card.title} />
              <div className={`level-badge ${card.badge} text-white`}>{card.badgeText}</div>
              <div className="age-badge">{card.age}</div>
              <div className="course-overlay" />
              <div className="course-info text-white">
                <p className="text-xs text-white/60 mb-1">{card.label}</p>
                <h3 className="text-lg font-bold mb-1">{card.title}</h3>
                <div className="course-desc">
                  <p className="text-sm text-white/70 leading-relaxed">{card.desc}</p>
                  <span className={`mt-3 ${card.color} text-sm font-medium flex items-center gap-1`}>
                    자세히 보기 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/programs" className="hero-cta-btn hero-cta-btn--black">
            전체 교육과정
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>

      {/* Recommended Path */}
      <div className="bg-gray-50">
        <div className="mcGuide mx-auto px-5 py-16 lg:py-20">
          <div className="text-center">
            <p className="text-sm font-medium text-black/50 uppercase tracking-[0.3em] mb-3">Academic Pathways</p>
            <h2 className="text-3xl md:text-4xl font-bold">성장 단계에 맞춘{' '}<br className="md:hidden"/>교육과정</h2>
            <p className="mt-4 text-gray-600">학년을 고르면 과정별 학습 주제와 프로젝트 예시를 나란히 볼 수 있습니다.</p>
          </div>
          <div className="mcGrades">
            {['전체','5~7세','초1~3','초4','초5~6','중1~3','고1~3'].map((g,i)=>
              <button type="button" key={g} aria-pressed={grade===i} onClick={()=>setGrade(i)}>{g}</button>)}
          </div>
          <div aria-live="polite" className="mcPaths">
            {[
              { age: '5~7세 · Pre-K–K', title: 'Discovery', desc: '로보틱스 · 코딩 입문', groups: [1], example: "블록 명령의 순서에 따라 달라지는 로봇의 경로를 관찰합니다." },
              { age: '초1~3 · 초4 입문 | Grades 1–4', title: 'Foundation', desc: '로보틱스 · 코딩 기초', groups: [2,3], example: "거리 센서의 측정값을 기준으로 로봇의 정지 조건을 설계합니다." },
              { age: '초1~중3 · Grades 1–9', title: 'VEX IQ Competition', desc: "VEX IQ 설계와 경기 전략", groups: [2,3,4,5], example: "경기 경로별 주행 시간과 성공률을 비교해 팀의 전략을 정합니다." },
              { age: '중1~고3 · Grades 7–12', title: 'VEX V5 Competition', desc: "VEX V5 정밀 설계와 제어", groups: [5,6], example: "기어비에 따른 회전 속도와 인양 능력의 변화를 측정합니다." },
              { age: '초5~고3 · Grades 5–12', title: 'Software & AI', desc: '코딩 로직 · AI 프롬프트 설계', groups: [4,5,6], example: "센서 값을 바꿔 가며 AI가 만든 코드에서 잘못된 정지 조건을 찾아 고칩니다." },
              { age: '초5~고3 · Grades 5–12', title: 'Maker & Innovation', desc: "디지털 제작과 시제품 설계", groups: [4,5,6], example: "센서와 3D 프린팅 부품을 결합해 물체를 감지하는 장치를 제작합니다." },
              { age: '중1~고3 · Grades 7–12', title: 'Future Ready', desc: "연구 프로젝트와 포트폴리오", groups: [5,6], example: "실험 기록과 설계 도면으로 주요 설계 변경의 근거를 설명합니다." },
            ].map((item,i)=>grade && !item.groups.includes(grade) ? null : (
              <Link key={item.title} href={"/programs#stage-"+(i+1)}>
                <span className="mcStage">0{i+1}</span>
                <div><small>{item.age}</small><h3>{item.title}</h3></div>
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
          <div className="text-center mt-6">
            <Link href="/contact" className="hero-cta-btn hero-cta-btn--black">
              교육 상담 및 레벨 진단
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Trial Section */}
      <div className="max-w-4xl mx-auto px-6 py-20 lg:py-28">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Trial Class</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">체험 수업과 레벨 진단</h2>
          <p className="text-gray-500 text-base sm:text-lg">첫 상담부터 과정 선택까지, 네 단계로 진행합니다.</p>
        </div>
        <div>
          {[
            { step: '01', title: '상담 신청', desc: "전화 또는 네이버 톡톡으로 학생의 학년과 관심 분야를 알려주세요." },
            { step: '02', title: '레벨 진단', desc: "1시간 동안 학생이 문제를 이해하고 해결해 가는 과정을 살펴봅니다." },
            { step: '03', title: "체험 수업", desc: "정규 수업과 같은 환경에서 프로젝트 수업을 한 차례 진행합니다." },
            { step: '04', title: '과정 안내', desc: "진단 결과와 체험 수업에서 관찰한 내용을 바탕으로 과정과 일정을 제안합니다." },
          ].map((item, i) => (
            <div key={i} className="trial-step">
              <div className="flex items-start gap-4">
                <span className="text-2xl font-bold text-black/10 flex-shrink-0 w-10">{item.step}</span>
                <div>
                  <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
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
        <div className="max-w-3xl mx-auto px-6 py-20 lg:py-28">
          <div className="text-center mb-16">
            <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-bold">자주 묻는 질문</h2>
          </div>
          <FaqSection />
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

function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);
  const faqs = [
    { q: '몇 살부터 수업이 가능한가요?', a: "5세부터 참여할 수 있습니다. 입문 과정에서는 로봇을 조립하고 움직임의 순서를 익힙니다." },
    { q: "처음 코딩을 배우는 학생도 참여할 수 있나요?", a: "네. 블록으로 명령을 만들고 로봇이 움직이는지 확인하는 활동부터 시작합니다." },
    { q: 'VEX Robotics 대회는 어떻게 참가하나요?', a: "대회반에서 팀을 구성하고 경기 규칙과 설계 전략을 익힙니다. 참가 대회는 학생의 연령과 대회별 자격 요건에 따라 안내합니다." },
    { q: '수업 일정과 횟수는 어떻게 되나요?', a: "일반 과정은 주 1~2회이고, 대회반은 시즌에 따라 훈련 일정이 달라집니다." },
    { q: "광교와 호매실의 교육과정은 어떻게 다른가요?", a: "두 캠퍼스는 같은 교육과정을 운영합니다. 통학 거리와 희망 시간대를 고려해 선택하시면 됩니다." },
  ];

  return (
    <div>
      {faqs.map((faq, i) => (
        <div key={i} className="faq-item">
          <button
            aria-expanded={open===i} className="faq-question flex items-center justify-between py-5 text-gray-600"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="font-medium pr-4">{faq.q}</span>
            <svg className={`faq-icon w-5 h-5 flex-shrink-0 ${open === i ? 'open' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          <div aria-hidden={open!==i} className={`faq-answer ${open === i ? 'open' : ''}`}>
            <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
