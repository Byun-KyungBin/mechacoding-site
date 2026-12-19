import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
      <div className="academyIntro mb-12">
        <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">About</p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">메카코딩의 교육 철학</h1>
        <p className="text-black/50 text-base sm:text-lg">학생이 직접 설계하고 실험합니다. 왜 그렇게 만들었는지 스스로 설명합니다.</p>
      </div>

      {/* Director Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
        <div>
          <img src="/images/director.jpg" alt="변경빈 대표원장" width={854} height={889} className="director-photo" />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-black/40 uppercase tracking-[0.3em] mb-3">Director</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">변경빈 대표원장</h2>
          <p className="text-gray-500 mb-6">메카코딩학원 대표원장 · 로보틱스 수석 코치</p>
          <blockquote className="text-xl sm:text-2xl font-bold leading-snug mb-8 border-l-4 border-black pl-6">
            시간이 걸려도,<br />학생의 몫은 학생에게 남겨둡니다.
          </blockquote>
          <p className="text-gray-500 leading-relaxed mb-6">
            변경빈 원장은 메카코딩의 커리큘럼과 수업 기준을 직접 설계하고 관리합니다. 국제학교 로보틱스 팀과 KAIST 로보틱스 캠프에서 학생들을 지도했고, 네 차례 VEX 세계대회에서 팀을 이끌었습니다. 수업은 전담 코치와 함께 운영하며, 학생이 설계 의도를 설명하고 실험 결과에 따라 다음 시도를 스스로 정하도록 지도합니다.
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
            '2023–2025 VEX Robotics World Championship (Dallas, Texas) 출전 및 지도',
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
        <p className="text-gray-600 leading-relaxed mb-8 text-center [text-wrap:balance]">우리는 학생의 로봇을 대신 만들어 주지 않습니다.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "직접 만듭니다", desc: "원리는 제가 설명합니다. 부품을 조립하고 코드를 작성하고 고치는 일은 학생이 합니다." },
            { title: "기록을 남깁니다", desc: "지난번과 같은 문제가 생기면 공책부터 펼칩니다. 무엇을 바꿨고 결과가 어땠는지 확인합니다." },
            { title: "이유를 설명합니다", desc: "로봇이 움직여도 수업은 끝나지 않습니다. 학생은 직접 작성한 코드가 왜 그렇게 작동하는지 설명합니다." },
          ].map((item, i) => (
            <div key={i} className="why-card [text-wrap:pretty]">
              <h4 className="text-lg font-bold mb-3">{item.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <article className="max-w-2xl mx-auto [text-wrap:pretty] [overflow-wrap:anywhere]">
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">“재미없어”라는 말만 듣고 그만두기로 결정하지 마세요.</h4>
          <p className="text-gray-700 leading-[1.85] mb-4">로봇을 처음 움직인 날은 신이 납니다. 그런데 정해진 선에 멈추는 연습을 열 번씩 반복하는 날도 있습니다. 모든 수업이 재미있을 수는 없습니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">아이가 재미없다고 하면 먼저 물어봐 주세요.</p>
          <blockquote className="border-l-4 border-black pl-4 sm:pl-6 my-6 text-lg font-semibold leading-relaxed [text-wrap:balance]">“뭘 해 보려고 했어? 어디서부터 잘 안 됐어?”</blockquote>
          <p className="text-gray-700 leading-[1.85] mb-4">흥미가 달라졌다면 다른 관심사를 함께 살펴보세요. 해내고 싶은데 자꾸 실패해서 지쳤다면, 어른이 먼저 도울 일은 아이가 다시 해볼 수 있도록 과제를 줄여 주는 겁니다.</p>
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">제가 답을 고쳐 주면, 다음에도 제가 필요합니다.</h4>
          <p className="text-gray-700 leading-[1.85] mb-4">로봇이 정지선을 넘었습니다. 제가 숫자 하나를 고치면 금방 해결될 수도 있습니다. 하지만 다음에 속도가 달라지면 학생은 또 저를 찾게 됩니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">그래서 저는 정지 명령을 내려도 로봇이 조금 더 움직이는 이유를 설명합니다. 그다음에는 학생이 직접 거리를 재고 공책에 적습니다.</p>
          <blockquote className="border-l-4 border-black pl-4 sm:pl-6 my-6 text-lg font-semibold leading-relaxed [text-wrap:balance]">“세 번 모두 선을 넘었다. 3cm, 5cm, 4cm. 다음에는 속도는 그대로 두고 지금보다 4cm 일찍 정지 명령을 내려 보자.”</blockquote>
          <p className="text-gray-700 leading-[1.85] mb-4">4cm는 학생이 세운 예상입니다. 맞는지는 다시 달려 봐야 압니다. 예상과 다르면 그 차이를 적고 다음 시도를 정합니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">수학도 마찬가지입니다. 틀린 문제 옆에 정답만 적으면 다음에 어디를 고쳐야 할지 모릅니다. 내 풀이에서 처음 틀린 줄을 찾고, 그 이유를 적고, 다시 풀어 봐야 합니다.</p>
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">그만두는 순간에도 아이는 배웁니다.</h4>
          <p className="text-gray-700 leading-[1.85] mb-4">제가 걱정하는 건 학원 한 곳을 그만두는 일이 아닙니다. 어려워질 때마다 어른이 먼저 “그럼 그만하자”고 결정해 주는 일이 반복되는 겁니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">그럴 때마다 아이는 방법을 바꿔 다시 시도하거나, 필요한 도움을 구하거나, 자기 결정을 직접 설명할 기회를 잃습니다.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">수업 방식이 맞지 않으면 제가 먼저 바꾸겠습니다. 그래도 그만두는 게 옳다면, 마무리까지 아이와 함께해 주세요.</p>
          <p className="text-gray-700 leading-[1.85] mb-4">대회를 준비하던 팀에서 빠지면 남은 친구들이 그 역할을 나눠 맡아야 합니다. 가능한 범위에서 학생이 직접 팀원에게 알리고, 완성한 코드와 아직 해결하지 못한 문제를 설명하도록 지도합니다.</p>
          <h4 className="text-xl sm:text-2xl font-bold leading-snug mb-5 mt-12 sm:mt-16 [text-wrap:balance]">로봇과 코딩은 도구입니다.</h4>
          <p className="text-gray-700 leading-[1.85] mb-4">“오늘 뭐 만들었어?”에 한마디만 더 보태 주세요.</p>
          <blockquote className="border-l-4 border-black pl-4 sm:pl-6 my-6 text-lg font-semibold leading-relaxed [text-wrap:balance]">“잘 안 됐을 때 네가 직접 바꿔 본 건 뭐야?”</blockquote>
          <p className="text-gray-700 leading-[1.85] mb-4">모르는 것을 적고, 막힌 이유를 찾고, 자기 힘으로 다시 풀어 보는 습관. 제가 학생들에게 가르치고 싶은 건 이렇게 스스로 공부하는 법입니다.</p>
          <footer className="mt-8 pt-5 border-t border-gray-200 text-right text-sm font-medium text-gray-600">변경빈 대표원장 · 메카코딩학원</footer>
        </article>
      </section>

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
              <p className="mt-5 text-sm text-gray-600">변경빈 대표원장 · 메카코딩학원</p>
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
