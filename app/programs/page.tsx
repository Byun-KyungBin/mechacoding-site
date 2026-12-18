import Link from 'next/link';

export default function ProgramsPage() {
  const stages = [
    { num: 1, color: 'text-green-700', checkColor: 'text-green-500', age: '5~7세 · Pre-K–K', title: 'DISCOVERY', sub: '로보틱스 · 코딩 입문', items: ['블록 코딩', '기초 로봇 조립', '센서 체험', '창의 프로젝트'], goal: "명령의 순서와 로봇의 움직임을 연결합니다.", img: 'https://images.pexels.com/photos/5665501/pexels-photo-5665501.jpeg?auto=compress&cs=tinysrgb&w=1200', right: false },
    { num: 2, color: 'text-blue-600', checkColor: 'text-blue-500', age: '초1~초3 · Grades 1–3', title: 'FOUNDATION', sub: '로보틱스 · 코딩 기초', items: ['VEX IQ 기초 조립', '센서 활용', '텍스트 코딩 입문', '팀 프로젝트'], goal: "센서 입력에 따라 동작을 바꾸는 로봇을 설계합니다.", img: 'https://images.pexels.com/photos/7869138/pexels-photo-7869138.jpeg?auto=compress&cs=tinysrgb&w=1200', right: true },
    { num: 3, color: 'text-red-600', checkColor: 'text-red-500', age: '초1~중3 · Grades 1–9', title: 'VEX IQ COMPETITION', sub: "VEX IQ 설계와 경기 전략", items: ["구동 구조와 동력 전달", "경기 규칙 분석", '팀 전략 수립', '대회 참가'], goal: "팀의 경기 전략을 로봇 설계에 반영하고, 반복 주행으로 검증합니다.", img: 'https://images.pexels.com/photos/7869134/pexels-photo-7869134.jpeg?auto=compress&cs=tinysrgb&w=1200', right: false },
    { num: 4, color: 'text-red-700', checkColor: 'text-red-600', age: '중1~고3 · Grades 7–12', title: 'VEX V5 COMPETITION', sub: "VEX V5 설계와 자율 제어", items: ['기구 설계', 'CAD', '프로그래밍 (C++)', '대회 참가'], goal: "기구 설계와 C++ 제어를 결합해 자율주행의 정밀도를 높입니다.", img: '/images/hero-competition.webp', right: true },
    { num: 5, color: 'text-purple-600', checkColor: 'text-purple-500', age: '초5~고3 · Grades 5–12', title: 'SOFTWARE & AI', sub: "코딩 로직과 생성형 AI", items: ['Python · C++', '조건문과 반복문으로 로봇 제어', '프롬프트 설계와 코드 검증', 'Python 데이터 분석과 자동화'], goal: "문제를 작은 단계로 나누고 AI에 필요한 조건을 정확히 전달합니다. 답이 틀렸을 때는 학생이 직접 원인을 찾아 수정합니다.", img: 'https://images.pexels.com/photos/7988086/pexels-photo-7988086.jpeg?auto=compress&cs=tinysrgb&w=1200', right: false },
    { num: 6, color: 'text-orange-700', checkColor: 'text-orange-500', age: '초5~고3 · Grades 5–12', title: 'MAKER & INNOVATION', sub: "디지털 제작과 시제품 설계", items: ['Arduino', 'IoT', '3D Printing', '센서 제어'], goal: "직접 설계한 부품에 센서와 제어 회로를 결합해 시제품을 완성합니다.", img: 'https://images.pexels.com/photos/33373082/pexels-photo-33373082.jpeg?auto=compress&cs=tinysrgb&w=1200', right: true },
    { num: 7, color: 'text-indigo-600', checkColor: 'text-indigo-500', age: '중1~고3 · Grades 7–12', title: 'FUTURE READY', sub: "연구 프로젝트와 진학 준비", items: ['알고리즘 심화', "공학 포트폴리오 작성", '입시 준비', 'AI 융합 프로젝트'], goal: "연구 질문과 실험 결과를 정리해 설계 판단의 근거를 제시합니다.", img: 'https://images.pexels.com/photos/6614837/pexels-photo-6614837.jpeg?auto=compress&cs=tinysrgb&w=1200', right: false },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
      <div className="mb-12">
        <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Programs</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">일곱 가지 교육과정</h1>
        <p className="text-black/50 text-base sm:text-lg">로봇을 처음 조립하는 수업부터 독립적인 연구까지. 과정별 학습 목표와 주요 주제를 정리했습니다.</p><p className="mt-3 text-sm text-gray-500">국제학교 학생은 재학 중인 학년을 기준으로 하되, 수강 과정은 프로젝트 경험과 학습 목표를 함께 살펴 안내합니다.</p>
      </div>

      {stages.map((s) => (
        <div id={"stage-"+s.num} style={{scrollMarginTop:96}} key={s.num} className="stage-card bg-white rounded-2xl overflow-hidden mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {s.right ? (
              <>
                <div className={`p-6 sm:p-8 lg:p-12 flex flex-col justify-center order-2 lg:order-1`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-bold ${s.color} uppercase tracking-wider`}>Stage {s.num}</span>
                    <span className="text-xs text-gray-400">|</span>
                    <span className="text-xs text-gray-500">{s.age}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">{s.title}</h3>
                  <p className="text-gray-500 mb-6">{s.sub}</p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    {s.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className={`w-4 h-4 ${s.checkColor} mt-0.5 flex-shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-gray-900">목표: <span className="text-gray-500 font-normal">{s.goal}</span></p>
                  </div>
                </div>
                <div className="h-56 sm:h-64 lg:h-auto order-1 lg:order-2">
                  <img src={s.img} loading="lazy" decoding="async" className="w-full h-full object-cover" alt={s.title} />
                </div>
              </>
            ) : (
              <>
                <div className="h-56 sm:h-64 lg:h-auto">
                  <img src={s.img} loading="lazy" decoding="async" className="w-full h-full object-cover" alt={s.title} />
                </div>
                <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`text-xs font-bold ${s.color} uppercase tracking-wider`}>Stage {s.num}</span>
                    <span className="text-xs text-gray-400">|</span>
                    <span className="text-xs text-gray-500">{s.age}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">{s.title}</h3>
                  <p className="text-gray-500 mb-6">{s.sub}</p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    {s.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <svg className={`w-4 h-4 ${s.checkColor} mt-0.5 flex-shrink-0`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm font-medium text-gray-900">목표: <span className="text-gray-500 font-normal">{s.goal}</span></p>
                  </div>
                  {s.num === 5 && (
                    <details className="mt-5 border-t pt-4 text-sm leading-relaxed break-keep [text-wrap:pretty]">
                      <summary className="cursor-pointer font-semibold text-purple-700 py-1">AI 프로젝트 예시 · 로봇의 정지 조건 설계</summary>
                      <h4 className="font-semibold mt-4 mb-1">먼저 학생이 정합니다</h4>
                      <p className="text-gray-600">센서가 10cm를 읽었을 때도 정지 명령을 보낼지 먼저 정합니다. 그런 다음 입력값과 원하는 결과를 적습니다.</p>
                      <h4 className="font-semibold mt-4 mb-1">학생이 직접 쓰는 프롬프트</h4>
                      <p className="text-gray-600">“거리(cm)를 입력받아 10 이하면 STOP, 10보다 크면 GO를 반환하는 Python 함수를 작성해 줘. 9, 10, 11을 넣었을 때 결과와 이유를 표로 보여 줘.”</p>
                      <h4 className="font-semibold mt-4 mb-1">실행하고 다시 묻습니다</h4>
                      <p className="text-gray-600">예상한 결과는 STOP, STOP, GO입니다. 직접 실행해 비교한 뒤, 10에서 오류가 나면 “10일 때 어떤 조건이 거짓이 되는지 힌트만 줘”라고 요청합니다. 수정은 학생이 맡습니다.</p>
                    </details>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      ))}

      <p className="text-center text-xs text-gray-500 break-keep">사진은 과정 이해를 돕는 예시이며 메카코딩의 실제 수업 장면은 아닙니다.</p>
      <div className="text-center mt-12">
        <p className="text-gray-500 mb-6">학생의 경험과 목표에 맞는 과정을 상담에서 함께 검토합니다.</p>
        <Link href="/contact" className="hero-cta-btn hero-cta-btn--black">
          교육 상담 및 레벨 진단
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </Link>
      </div>
    </div>
  );
}
