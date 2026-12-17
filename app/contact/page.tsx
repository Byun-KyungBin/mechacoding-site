const campuses = [
  {
    index: '01',
    name: '광교 캠퍼스',
    en: 'Yeongtong-gu',
    phone: '031-895-5774',
    talk: 'https://talk.naver.com/WDB4QP1',
    address: '수원시 영통구 에듀타운로 84',
    detail: '세븐스퀘어 3층 304호',
    map: 'https://maps.google.com/maps?q=37.2887114,127.0474064&z=16&hl=ko&output=embed',
    mapLink: 'https://map.naver.com/v5/search/%EC%88%98%EC%9B%90%EC%8B%9C%20%EC%98%81%ED%86%B5%EA%B5%AC%20%EC%97%90%EB%93%80%ED%83%80%EC%9A%B4%EB%A1%9C%2084',
  },
  {
    index: '02',
    name: '호매실 캠퍼스',
    en: 'Gwonseon-gu',
    phone: '031-292-2697',
    talk: 'https://talk.naver.com/W4AS88',
    address: '수원시 권선구 금곡로196번길 61',
    detail: '에스지프라자 3층 304호',
    map: 'https://maps.google.com/maps?q=37.2736905,126.9519232&z=16&hl=ko&output=embed',
    mapLink: 'https://map.naver.com/v5/search/%EC%88%98%EC%9B%90%EC%8B%9C%20%EA%B6%8C%EC%84%A0%EA%B5%AC%20%EA%B8%88%EA%B3%A1%EB%A1%9C196%EB%B2%88%EA%B8%B8%2061',
  },
];

const beforeVisit = [
  { num: '01', title: '호수까지 확인해 주세요', desc: '광교는 세븐스퀘어 3층 304호, 호매실은 에스지프라자 3층 304호입니다.' },
  { num: '02', title: '1시간 레벨 진단', desc: '처음 오시면 1시간 레벨 진단과 체험 수업으로 시작합니다.' },
  { num: '03', title: '만든 작품이 있다면', desc: '직접 만든 작품이나 작성한 코드를 가져오시면 과정을 정하는 데 도움이 됩니다.' },
];

const guide = [
  { term: '처음 시작하는 학생', desc: '관심 분야를 알려 주세요. 블록 명령의 순서부터 관찰하는 입문 과정에서 시작합니다.' },
  { term: '경험이 있는 학생', desc: '직접 만든 작품이나 작성한 코드를 소개해 주세요. 그 경험에 맞는 첫 프로젝트를 안내합니다.' },
  { term: '대회를 준비한다면', desc: '학년과 경기 경험을 함께 알려 주시면 VEX IQ 팀 구성과 시즌 일정을 확인해 드립니다.' },
  { term: '상담 방식', desc: '전화 또는 네이버 톡톡으로 문의하실 수 있습니다. 방문 상담은 캠퍼스에서 예약 후 진행합니다.' },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-20 lg:pb-32 lg:pt-28">
      {/* Editorial header */}
      <header>
        <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-black/35">Contact</p>
        <h1 className="mt-6 text-[34px] font-semibold leading-[1.12] tracking-[-0.02em] break-keep sm:text-[44px] lg:text-[52px]">
          캠퍼스 방문과 상담
        </h1>
        <p className="mt-7 max-w-[38em] text-[15px] leading-[1.85] text-black/55 break-keep">
          수원 광교와 호매실, 두 캠퍼스에서 같은 커리큘럼으로 수업합니다. 오시는 길과 상담 방법을 캠퍼스별로 정리했습니다.
        </p>
      </header>

      {/* Campuses */}
      <div className="mt-16 grid gap-x-16 gap-y-20 border-t border-black/10 pt-14 lg:mt-20 lg:grid-cols-2 lg:pt-16">
        {campuses.map(campus => (
          <section key={campus.name}>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[22px] font-semibold tracking-[-0.01em] text-black break-keep">
                <span className="mr-3 align-top text-[11px] font-medium tracking-[0.28em] text-black/30">{campus.index}</span>
                {campus.name}
              </h2>
              <span className="text-[11px] uppercase tracking-[0.28em] text-black/25">{campus.en}</span>
            </div>

            <div className="mt-6 aspect-[4/3] overflow-hidden border border-black/10 bg-gray-50">
              <iframe
                src={campus.map}
                title={campus.name + ' 위치'}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="mt-6 space-y-1">
              <p className="text-[14px] leading-relaxed text-black/75 break-keep">{campus.address}</p>
              <p className="text-[14px] leading-relaxed text-black/45 break-keep">{campus.detail}</p>
              <a
                href={campus.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-[12px] tracking-wide text-black/40 underline-offset-4 transition-colors hover:text-black hover:underline"
              >
                네이버 지도에서 보기
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M7 17L17 7M17 7h-7m7 0v7"/></svg>
              </a>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-px border-t border-black/10 pt-6 sm:grid-cols-2 sm:gap-3">
              <a
                href={`tel:${campus.phone}`}
                className="group flex items-center justify-between border border-black/15 px-4 py-3 transition-colors hover:border-black/50"
              >
                <span className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-black/35">Call</span>
                  <span className="mt-1 text-[14px] font-medium tracking-tight text-black">{campus.phone}</span>
                </span>
                <svg className="h-4 w-4 text-black/30 transition-transform group-hover:translate-x-0.5 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </a>
              <a
                href={campus.talk}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-black/15 px-4 py-3 transition-colors hover:border-black/50"
              >
                <span className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-[0.24em] text-black/35">Talk</span>
                  <span className="mt-1 text-[14px] font-medium tracking-tight text-black">네이버 톡톡</span>
                </span>
                <svg className="h-4 w-4 text-black/30 transition-transform group-hover:translate-x-0.5 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M7 17L17 7M17 7h-7m7 0v7"/></svg>
              </a>
            </div>
          </section>
        ))}
      </div>

      {/* Before you visit */}
      <section className="mt-20 border-t border-black/10 pt-14 lg:mt-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em] break-keep">방문 전 확인</h2>
          <p className="text-[11px] uppercase tracking-[0.32em] text-black/25">캠퍼스 공통</p>
        </div>
        <div className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-3">
          {beforeVisit.map(item => (
            <div key={item.num} className="border-t border-black/10 pt-5">
              <span className="text-[11px] tracking-[0.24em] text-black/25">{item.num}</span>
              <p className="mt-2 text-[15px] font-medium tracking-tight text-black break-keep">{item.title}</p>
              <p className="mt-2 text-[13px] leading-[1.8] text-black/45 break-keep [text-wrap:pretty]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Counseling guide */}
      <section className="mt-20 border-t border-black/10 pt-14 lg:mt-28">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.5fr] lg:gap-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.32em] text-black/25">Counseling</p>
            <h2 className="contact-guide-title mt-4 text-[26px] font-semibold leading-[1.25] tracking-[-0.015em] break-keep sm:text-[30px]">
              5세부터 고등학생까지,<br className="hidden sm:block" /> 경험에 맞춘 첫 상담
            </h2>
            <p className="mt-5 max-w-[24em] text-[14px] leading-[1.85] text-black/50 break-keep">
              상담은 캠퍼스에서 직접 진행합니다. 아래 내용을 미리 알려 주시면 상담이 짧아집니다.
            </p>
          </div>
          <dl className="divide-y divide-black/10 border-t border-black/10">
            {guide.map(item => (
              <div key={item.term} className="grid gap-1.5 py-6 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <dt className="text-[12px] font-medium tracking-[0.06em] text-black/40 break-keep">{item.term}</dt>
                <dd className="text-[14px] leading-[1.85] text-black/70 break-keep [text-wrap:pretty]">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-black/10 pt-8 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="text-[13px] leading-relaxed text-black/45 break-keep">문의는 두 캠퍼스 모두 전화와 네이버 톡톡으로 받습니다.</p>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <a href="tel:031-895-5774" className="group inline-flex items-baseline gap-2 text-[14px] text-black">
              <span className="text-[11px] uppercase tracking-[0.22em] text-black/30">광교</span>
              <span className="border-b border-black/20 pb-0.5 transition-colors group-hover:border-black">031-895-5774</span>
            </a>
            <a href="tel:031-292-2697" className="group inline-flex items-baseline gap-2 text-[14px] text-black">
              <span className="text-[11px] uppercase tracking-[0.22em] text-black/30">호매실</span>
              <span className="border-b border-black/20 pb-0.5 transition-colors group-hover:border-black">031-292-2697</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
