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
        <h3 className="text-2xl font-bold mb-3">원장의 교육 철학</h3>
        <p className="text-gray-600 leading-relaxed mb-8">로봇과 코딩은 도구입니다. 제가 가르치고 싶은 것은 스스로 공부하는 습관입니다.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "막힌 곳부터 찾습니다", desc: "“선생님, 안 돼요.” 그럴 때 저는 묻습니다. “어디까지는 네가 생각한 대로 움직였니?” 그 지점부터 함께 살펴봅니다." },
            { title: "실패한 실험도 적습니다", desc: "“실패”라고만 쓰면 다음 시간에 또 처음부터 시작해야 합니다. 바꾼 값과 실제 결과를 나란히 적으면 다음에 확인할 것이 보입니다." },
            { title: "자기 말로 설명합니다", desc: "로봇이 정확히 멈춰도 한 가지 더 묻습니다. “속도를 높이면 어디서 멈추라는 명령을 내려야 할까?” 답을 듣고 다시 달려 봅니다." },
          ].map((item, i) => (
            <div key={i} className="why-card">
              <h4 className="text-lg font-bold mb-3">{item.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="max-w-3xl mt-12">
          <h4 className="text-xl sm:text-2xl font-bold leading-snug border-l-4 border-black pl-6 mb-6">그만두는 순간에도 아이는 무언가를 배웁니다.</h4>
          <p className="text-gray-600 leading-relaxed mb-4">“이제 재미없어.” 이 말을 들으면 저는 먼저 묻고 싶습니다. “언제부터 재미가 없어졌니?”</p>
          <p className="text-gray-600 leading-relaxed mb-4">관심이 달라졌을 수도, 몇 번을 시도해도 풀리지 않는 문제에 지쳤을 수도 있습니다. 수업 방식이 맞지 않았다면 제가 먼저 바꾸겠습니다.</p>
          <p className="text-gray-600 leading-relaxed mb-4">결정을 내리기 전에 아이와 함께 한 가지를 정해 보세요. 다시 시도한다면 무엇을 바꿀지, 여기서 마친다면 팀원에게 어떤 기록을 남길지.</p>
          <p className="font-bold mt-6">스스로 내린 결정을 책임 있게 마무리하는 것까지가 배움입니다.</p>
          <p className="text-sm text-gray-500 mt-4">변경빈 대표원장 · 메카코딩학원</p>
        </div>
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
