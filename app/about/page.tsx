import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
      <div className="mb-12">
        <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">About</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">메카코딩의 교육 철학</h1>
        <p className="text-black/50 text-base sm:text-lg">학생이 설계하고, 실험하고, 자신의 선택을 설명하는 수업</p>
      </div>

      {/* Director Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
        <div>
          <img src="/images/director.png" alt="변경빈 대표원장" className="director-photo" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Director</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">변경빈 대표원장</h2>
          <p className="text-gray-500 mb-6">메카코딩학원 대표원장 · 로보틱스 수석 코치</p>
          <blockquote className="text-xl sm:text-2xl font-bold leading-snug mb-8 border-l-4 border-black pl-6">
            시간이 걸려도,<br />학생의 몫은 학생에게 남겨둡니다.
          </blockquote>
          <p className="text-gray-500 leading-relaxed mb-6">
            변경빈 원장은 국제학교 로보틱스 팀과 KAIST 로보틱스 캠프에서 학생들을 지도했습니다. 네 차례의 VEX 세계대회 지도 경험을 바탕으로, 학생이 설계 의도를 설명하고 실험 결과에 따라 다음 시도를 결정하도록 지도합니다.
          </p>
        </div>
      </div>

      {/* Career */}
      <div className="mb-20">
        <h3 className="text-2xl font-bold mb-8">Teaching and Coaching Experience</h3>
        <div className="space-y-4">
          {[
            '대한민국 공군(ROK Air Force) 정보통신학교 교관 전역 (ICT 교육 전담)',
            'Chadwick International (채드윅 송도국제학교) VEX Robotics Head Coach',
            'Dwight School Seoul (드와이트 외국인학교) VEX Robotics Head Coach',
            'MICA (Mastery Integrity Creativity Academy) VEX Robotics Head Coach',
            'KAIST VEX Robotics Camp 지도 강사 및 대표 코치',
          ].map((item, i) => (
            <div key={i} className="career-item py-4">
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-20">
        <h3 className="text-2xl font-bold mb-8">Competition Record</h3>
        <div className="space-y-4">
          {[
            "지도팀 4년 연속 국가대표 선발",
            '2023 - 2025 VEX Robotics World Championship (Dallas, Texas) 출전 및 지도',
            '2026 VEX Robotics World Championship (St. Louis, Missouri) 출전 및 지도',
            'VEX Robotics 한국 국가대표 선발전 다수 입상팀 배출',
          ].map((item, i) => (
            <div key={i} className="career-item py-4">
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Philosophy */}
      <section id="philosophy" className="mb-20 break-keep scroll-mt-24">
        <h3 className="text-2xl font-bold mb-3 text-center">원장의 교육 철학</h3>
        <p className="text-gray-600 leading-relaxed mb-8 text-center [text-wrap:balance]">로봇과 코딩은 도구입니다. 제가 가르치고 싶은 것은 스스로 공부하는 습관입니다.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "막힌 곳부터 찾습니다", desc: "“선생님, 안 돼요.” 그럴 때 저는 묻습니다. “어디까지는 네가 생각한 대로 움직였니?” 그 지점부터 함께 살펴봅니다." },
            { title: "실패한 실험도 적습니다", desc: "“실패”라고만 쓰면 다음 시간에 또 처음부터 시작해야 합니다. 바꾼 값과 실제 결과를 나란히 적으면 다음에 확인할 것이 보입니다." },
            { title: "자기 말로 설명합니다", desc: "로봇이 정확히 멈춰도 한 가지 더 묻습니다. “속도를 높이면 어디서 멈추라는 명령을 내려야 할까?” 답을 듣고 다시 달려 봅니다." },
          ].map((item, i) => (
            <div key={i} className="why-card [text-wrap:pretty]">
              <h4 className="text-lg font-bold mb-3">{item.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <article className="max-w-2xl mx-auto [text-wrap:pretty] [overflow-wrap:anywhere]">
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">“이제 재미없어.” 그다음에 어떤 질문을 건네시나요?</h4>
          <p className="text-gray-700 leading-[1.85] mb-4">처음엔 로봇을 움직이는 것만으로도 신이 납니다. 그런데 선 앞에 정확히 멈추는 과제가 주어지면 이야기가 달라집니다. 어제는 잘되던 로봇이 오늘은 자꾸 선을 넘습니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">이때 아이가 “재미없어”라고 말하면, 저는 그 말 뒤에 어떤 일이 있었는지부터 듣고 싶습니다.</p>
          <blockquote className="border-l-4 border-black pl-4 sm:pl-6 my-6 text-lg font-semibold leading-relaxed [text-wrap:balance]">“언제부터 그랬어? 그때 뭘 해 보려고 했는데?”</blockquote>
          <p className="text-gray-700 leading-[1.85] mb-4">로봇에 대한 관심이 달라진 아이와, 꼭 해내고 싶은데 같은 자리에서 몇 번이나 막힌 아이가 똑같은 말을 할 수 있습니다. 어른이 먼저 결론을 내리면 그 차이를 놓치기 쉽습니다.</p>
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">기다려 주는 동안, 선생님은 무엇을 할까요?</h4>
          <p className="text-gray-700 leading-[1.85] mb-4">제가 코드를 몇 줄 고치면 로봇은 금방 멈출지도 모릅니다. 그런데 다음 주에 바퀴가 바뀌면, 아이는 또 저를 불러야 합니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">그래서 먼저 공책을 펼칩니다. 예를 들어 ‘실패’라고 적은 옆에 ‘같은 속도로 세 번 주행. 정지선을 각각 3cm, 5cm, 4cm 지나침’이라고 써 봅니다.</p>
          <blockquote className="border-l-4 border-black pl-4 sm:pl-6 my-6 text-lg font-semibold leading-relaxed [text-wrap:balance]">“세 번 다 선을 넘었네. 다음엔 무엇을 하나 바꿔 볼까?”</blockquote>
          <p className="text-gray-700 leading-[1.85] mb-4">필요한 원리는 제가 설명합니다. 과제가 너무 크면 작은 단계로 나눕니다. 그러고 나서 어떤 값을 바꾸고 무엇을 확인할지는 학생이 직접 정하도록 기다립니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">수학 문제를 틀렸을 때도 마찬가지입니다. 풀이의 어느 줄부터 생각이 어긋났는지 찾아 표시해 두면, 다음 공부를 어디서 시작할지 스스로 알 수 있습니다.</p>
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">그만두는 순간에도 아이는 무언가를 배웁니다.</h4>
          <p className="text-gray-700 leading-[1.85] mb-4">어려워질 때마다 어른이 먼저 “그럼 그만하자”고 말한다면, 아이는 막힌 문제를 조금 다르게 풀어 볼 기회를 몇 번이나 가질 수 있을까요?</p>
          <p className="text-gray-700 leading-[1.85] mb-4">반대로 수업이 버거운 이유를 듣지 않고 끝까지 하라고만 한다면, 다음에도 아이가 힘들다고 솔직하게 말해 줄까요?</p>
          <p className="text-gray-700 leading-[1.85] mb-4">수업 방식이 맞지 않으면 제가 먼저 바꾸겠습니다. 충분히 이야기한 뒤 그만두기로 했다면, 마무리하는 과정에도 아이가 참여했으면 합니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">특히 대회를 준비하는 팀에서는 한 학생이 만든 코드에 다른 학생의 설계가 맞물려 있습니다. 그동안 해 본 방법과 아직 풀지 못한 문제를 적어 팀원에게 직접 설명하는 일도 책임을 배우는 기회입니다.</p>
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">오늘 수업이 끝나면, 이렇게 물어봐 주세요.</h4>
          <blockquote className="border-l-4 border-black pl-4 sm:pl-6 my-6 text-lg font-semibold leading-relaxed [text-wrap:balance]">“오늘 네가 직접 바꿔 본 건 뭐야? 그랬더니 어떻게 됐어?”</blockquote>
          <p className="text-gray-700 leading-[1.85] mb-4">아직 로봇이 선을 넘더라도, 아이가 공책을 펴고 “다음엔 이렇게 해 보려고”라고 말할 수 있다면 저는 그날의 수업에 분명히 남은 것이 있다고 생각합니다.</p>
          <footer className="mt-8 pt-5 border-t border-gray-200 text-right text-sm font-medium text-gray-600">변경빈 대표원장 · 메카코딩학원</footer>
        </article>
      </section>

      {/* CTA */}
      <div className="text-center bg-gray-50 rounded-2xl p-10">
        <h3 className="text-2xl font-bold mb-3">첫 수업을 위한 상담</h3>
        <p className="text-gray-500 mb-8">학생의 관심사와 프로젝트 경험을 바탕으로 수업의 출발점을 함께 정합니다.</p>
        <Link href="/contact" className="hero-cta-btn hero-cta-btn--black">
          교육 상담 문의
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
        </Link>
      </div>
    </div>
  );
}
