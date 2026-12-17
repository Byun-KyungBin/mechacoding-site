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
            설계의 출발점은<br />학생 스스로 던진 질문입니다.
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
      <div className="mb-20">
        <h3 className="text-2xl font-bold mb-8">Philosophy</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Standard-Centric', desc: "원장이 직접 학생의 설계와 코드를 검토하며, 어떤 판단이 결과에 영향을 주었는지 함께 짚습니다." },
            { title: 'Global Excellence', desc: "대회 준비 과정에서는 팀이 같은 조건에서 여러 전략을 시험하고, 기록을 근거로 경기 방식을 정합니다." },
            { title: 'Elite Path', desc: "프로젝트를 마칠 때는 초기 구상부터 최종 설계까지, 무엇을 왜 바꾸었는지 학생의 언어로 정리합니다." },
          ].map((item, i) => (
            <div key={i} className="why-card">
              <h4 className="text-lg font-bold mb-3">{item.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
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
