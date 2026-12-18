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
                  <Example num={s.num} color={s.color} />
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
                  <Example num={s.num} color={s.color} />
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

const lessons = [
  [
    "먼저 돌면 어디에 도착할까요?",
    "출발점에서 앞으로 한 칸 떨어진 곳에 집을 놓습니다. 아이가 손가락으로 집까지 가는 길을 그려 봅니다.",
    "‘앞으로 한 칸 → 오른쪽 돌기’를 실행한 뒤, 같은 자리에서 같은 방향을 보고 두 명령의 순서만 바꿔 봅니다.",
    "두 길을 손으로 짚으며 집에 도착하려면 어떤 명령을 먼저 써야 하는지 말해 봅니다."
  ],
  [
    "로봇이 종이컵을 밀지 않으려면?",
    "로봇 앞에 종이컵을 놓고, 컵에 닿기 전에 멈출 위치를 테이프로 표시합니다.",
    "센서가 컵까지의 거리를 계속 읽도록 합니다. 처음에는 15cm 이내에서, 다음에는 20cm 이내에서 정지 명령을 보냅니다.",
    "같은 속도로 달려 보고 실제로 멈춘 곳을 표시합니다. 어느 설정이 테이프에 더 가까웠는지 비교합니다."
  ],
  [
    "가장 짧은 길이 경기에서도 유리할까요?",
    "같은 목표물까지 급하게 꺾는 지름길과 완만하게 도는 길을 그립니다.",
    "한 명은 로봇을 조종하고 다른 한 명은 시간을 잽니다. 각 경로를 다섯 번씩 달리며 목표물을 놓친 횟수도 기록합니다.",
    "가장 빠른 한 번과 다섯 번의 성공 횟수를 나란히 놓고, 팀이 어떤 길을 선택할지 근거를 들어 설명합니다."
  ],
  [
    "90°를 돌렸는데 왜 선을 넘을까요?",
    "바닥에 직각을 표시하고 회전 센서가 90°를 가리키면 모터를 멈추도록 코드를 작성합니다.",
    "정지 명령을 내려도 로봇은 관성으로 더 돌 수 있습니다. 목표 각도에 가까워질 때 미리 속도를 줄여 봅니다.",
    "두 방식으로 여러 번 돌려 보고, 완전히 멈춘 각도가 90°에서 얼마나 벗어났는지 비교합니다."
  ],
  [
    "정확히 10cm일 때도 멈춰야 할까요?",
    "“10cm보다 가까우면 멈춰.” 이렇게 말하면 딱 10cm에서는 계속 갑니다. 이번에는 10cm도 정지 범위에 넣기로 합니다.",
    "AI에 이렇게 요청합니다. “거리를 cm로 받아 10 이하면 정지, 10보다 크면 전진을 알려 주는 파이썬 함수를 만들어 줘.”",
    "코드를 실행해 표의 예상 결과와 비교합니다. 10cm에서 전진한다면 ‘10 미만’으로 적힌 조건을 찾아 ‘10 이하’로 고치고 다시 시험합니다."
  ],
  [
    "손을 대지 않고 뚜껑을 열 수 있을까요?",
    "손을 가까이 대면 뚜껑이 열리는 작은 상자를 만듭니다. 옆을 지날 때는 열리지 않아야 합니다.",
    "센서를 고정할 받침을 설계해 3D 프린터로 만듭니다. 아두이노가 거리를 읽고 모터로 뚜껑을 열도록 연결합니다.",
    "손을 위에서 내밀 때와 옆으로 지나갈 때를 비교합니다. 엉뚱한 순간에 열리면 받침의 각도를 바꿔 다시 시험합니다."
  ],
  [
    "평균이 같으면 두 로봇의 실력도 같을까요?",
    "목표는 100cm입니다. 한 로봇은 99·100·101cm, 다른 로봇은 90·100·110cm를 달렸다고 해 봅시다.",
    "평균은 둘 다 100cm입니다. 이번에는 매번 목표에서 얼마나 벗어났는지 그래프에 표시합니다.",
    "가장 크게 빗나간 거리는 각각 1cm와 10cm입니다. 좁은 구역에 정차할 때 어떤 로봇을 선택할지 그래프와 함께 연구 노트에 남깁니다."
  ]
];

function Example({num,color}:{num:number; color:string}) {
  const [question, setup, test, result] = lessons[num-1];
  return (
    <details className="group mt-5 border-t border-gray-200 pt-4 text-sm leading-relaxed break-keep [text-wrap:pretty]">
      <summary className="cursor-pointer list-none py-1 [&::-webkit-details-marker]:hidden">
        <span className={`block text-xs font-semibold ${color}`}>수업 예시<span aria-hidden="true" className="float-right text-lg group-open:rotate-45">+</span></span>
        <span className="block mt-1 text-base font-semibold text-gray-900">{question}</span>
      </summary>
      <div className="space-y-4 mt-3 text-gray-600 leading-7">
        <p>{setup}</p>
        <p className="border-l-2 border-gray-200 pl-4">{test}</p>
        {num === 5 && (
          <div className="grid grid-cols-3 gap-1 text-center">
            {[9,10,11].map(cm => (
              <div key={cm} className={cm===10?'rounded-lg py-2 bg-purple-50 text-purple-800':'rounded-lg py-2 bg-gray-50'}>
                {cm} cm<strong className="block">{cm<=10?'정지':'전진'}</strong>
              </div>
            ))}
          </div>
        )}
        <p>{result}</p>
      </div>
    </details>
  );
}
