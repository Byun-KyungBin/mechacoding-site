'use client';

import { useState } from 'react';

const campuses = [
  { name: '광교 캠퍼스', short: '광교', phone: '031-895-5774', talk: 'https://talk.naver.com/WDB4QP1' },
  { name: '호매실 캠퍼스', short: '호매실', phone: '031-292-2697', talk: 'https://talk.naver.com/W4AS88' },
];
const grades = ['5~7세', '초1~3', '초4', '초5~6', '중1~3', '고1~3'];
const interests = ['로보틱스 · 코딩', 'VEX IQ 대회반', '소프트웨어 · AI', '아직 정하지 못했어요'];

export default function ContactPage() {
  const [campus, setCampus] = useState(0);
  const [grade, setGrade] = useState(1);
  const [interest, setInterest] = useState(0);
  const [trial, setTrial] = useState(true);
  const [copied, setCopied] = useState(false);

  const message = [
    '안녕하세요, 메카코딩학원 {campus}에 문의드립니다.',
    '학생은 {grade}이고, 관심 분야는 {interest}입니다.',
    ...(trial ? ['체험 수업과 레벨 진단을 희망합니다.'] : []),
    '편한 시간에 답장 주시면 감사하겠습니다.',
  ]
    .map(line => line.replace('{campus}', campuses[campus].name).replace('{grade}', grades[grade]).replace('{interest}', interests[interest]))
    .join('\n');

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      const el = document.createElement('textarea');
      el.value = message;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      try { document.execCommand('copy'); } catch {}
      el.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
      <div className="mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3">캠퍼스별 교육 상담</h1>
        <p className="text-black/50 text-base sm:text-lg">희망 캠퍼스를 선택하고 학생의 학년과 관심 분야를 알려주세요.</p>
        <div className="mt-6 grid gap-4 lg:grid-cols-2 lg:gap-8">
          <div className="grid gap-2 sm:grid-cols-2 text-center font-semibold text-sm">
            <a className="rounded-xl bg-black px-2 py-4 text-white hover:bg-gray-800" href="tel:031-895-5774">광교 전화 · 031-895-5774</a>
            <a href="https://talk.naver.com/WDB4QP1" target="_blank" rel="noopener noreferrer" className="rounded-xl flex px-2 py-3 items-center justify-center gap-2 bg-[#03C75A] font-bold text-black hover:underline focus-visible:outline-offset-2"><span className="inline-flex rounded-full bg-white p-1"><img src="/images/naver-talk.png" width="20" height="20" alt="" /></span>광교 네이버 톡톡</a>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 text-center font-semibold text-sm">
            <a className="rounded-xl bg-black px-2 py-4 text-white hover:bg-gray-800" href="tel:031-292-2697">호매실 전화 · 031-292-2697</a>
            <a href="https://talk.naver.com/W4AS88" target="_blank" rel="noopener noreferrer" className="rounded-xl flex px-2 py-3 items-center justify-center gap-2 bg-[#03C75A] font-bold text-black hover:underline focus-visible:outline-offset-2"><span className="inline-flex rounded-full bg-white p-1"><img src="/images/naver-talk.png" width="20" height="20" alt="" /></span>호매실 네이버 톡톡</a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Gwanggyo */}
        <div>
          <div className="h-64 lg:h-80 mb-6 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3174.270965216196!2d127.0474064!3d37.2887114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357b5b205391b75d%3A0x8e3b6d5486881a36!2z66mU7Lm07L2U65Sp7ZWZ7JuQIOq0keq1kOy6oO2NvOyKpA!5e0!3m2!1sko!2skr!4v1779355902771!5m2!1sko!2skr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold">광교 캠퍼스</h3>
            <a href="https://map.naver.com/v5/search/%EC%88%98%EC%9B%90%EC%8B%9C%20%EC%98%81%ED%86%B5%EA%B5%AC%20%EC%97%90%EB%93%80%ED%83%80%EC%9A%B4%EB%A1%9C%2084" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 flex items-center gap-1 hover:underline">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              네이버 지도에서 보기
            </a>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2 text-gray-600">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>수원시 영통구 에듀타운로 84, 세븐스퀘어 3층 304호</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <a href="tel:031-895-5774" className="text-red-600 font-bold text-base hover:text-red-700">031-895-5774</a>
            </div>
          </div>
        </div>

        {/* Homaesil */}
        <div>
          <div className="h-64 lg:h-80 mb-6 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3174.904549570512!2d126.95192317658163!3d37.27369047211598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357b439c89ce3ed7%3A0x7687bcfdef2cca39!2z66mU7Lm07L2U65Sp7ZWZ7JuQIO2YuOunpOyLpOy6oO2NvOyKpA!5e0!3m2!1sko!2skr!4v1779355952764!5m2!1sko!2skr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold">호매실 캠퍼스</h3>
            <a href="https://map.naver.com/v5/search/%EC%88%98%EC%9B%90%EC%8B%9C%20%EA%B6%8C%EC%84%A0%EA%B5%AC%20%EA%B8%88%EA%B3%A1%EB%A1%9C196%EB%B2%88%EA%B8%B8%2061" target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 flex items-center gap-1 hover:underline">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              네이버 지도에서 보기
            </a>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2 text-gray-600">
              <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>수원시 권선구 금곡로196번길 61, 에스지프라자 3층 304호</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-gray-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <a href="tel:031-292-2697" className="text-red-600 font-bold text-base hover:text-red-700">031-292-2697</a>
            </div>
          </div>
        </div>
      </div>

      {/* Before you visit */}
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          { title: '호수까지 확인하세요', desc: '광교는 세븐스퀘어 3층 304호, 호매실은 에스지프라자 3층 304호입니다.' },
          { title: '30분 레벨 진단', desc: '처음 오시면 30분 레벨 진단과 체험 수업으로 시작합니다.' },
          { title: '만든 작품이 있다면', desc: '직접 만든 작품이나 작성한 코드를 가져오시면 과정을 정하는 데 도움이 됩니다.' },
        ].map((item, i) => (
          <div key={i} className="rounded-xl border border-gray-200 p-5">
            <p className="text-sm font-bold mb-1.5">{item.title}</p>
            <p className="text-[13px] text-gray-500 leading-relaxed [text-wrap:pretty]">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Inquiry composer */}
      <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 lg:p-10">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gray-900 text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
          </span>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">밤이나 새벽에 보셨다면</h2>
            <p className="mt-2 text-sm sm:text-base text-gray-500">전화 연결이 어려운 시간에도 문의를 남겨 두실 수 있게 준비했습니다.</p>
            <p className="mt-1 text-sm text-gray-500">캠퍼스와 학년을 고르면 문의 문장이 완성됩니다. 복사해서 네이버 톡톡으로 보내 주세요.</p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
          <div className="space-y-7">
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500 mb-3">캠퍼스</legend>
              <div className="flex flex-wrap gap-2">
                {campuses.map((c, i) => (
                  <button key={c.short} type="button" aria-pressed={campus === i} onClick={() => setCampus(i)}
                    className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${campus === i ? 'border-black bg-black text-white' : 'border-gray-300 text-gray-700 hover:border-black'}`}>
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500 mb-3">학생 학년</legend>
              <div className="flex flex-wrap gap-2">
                {grades.map((g, i) => (
                  <button key={g} type="button" aria-pressed={grade === i} onClick={() => setGrade(i)}
                    className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${grade === i ? 'border-black bg-black text-white' : 'border-gray-300 text-gray-700 hover:border-black'}`}>
                    {g}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500 mb-3">관심 분야</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((it, i) => (
                  <button key={it} type="button" aria-pressed={interest === i} onClick={() => setInterest(i)}
                    className={`rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${interest === i ? 'border-black bg-black text-white' : 'border-gray-300 text-gray-700 hover:border-black'}`}>
                    {it}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="flex items-start gap-2.5 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" checked={trial} onChange={e => setTrial(e.target.checked)} className="mt-0.5 h-[18px] w-[18px] accent-black" />
              <span>체험 수업과 레벨 진단도 함께 문의합니다</span>
            </label>
          </div>

          <div className="flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">문의 문장 미리보기</p>
            <p aria-live="polite" className="flex-1 whitespace-pre-line text-sm leading-[1.75] text-gray-800 break-keep select-text">{message}</p>
            <div className="mt-5 space-y-2">
              <button type="button" onClick={copyMessage}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-gray-800">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                {copied ? '복사했어요' : '문의 문장 복사'}
              </button>
              <a href={campuses[campus].talk} target="_blank" rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#03C75A] px-4 py-3 text-sm font-bold text-black transition-opacity hover:opacity-90">
                <span className="inline-flex rounded-full bg-white p-0.5"><img src="/images/naver-talk.png" width="16" height="16" alt="" /></span>
                {campuses[campus].short} 네이버 톡톡 열기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <div className="mt-16 bg-gray-50 rounded-2xl p-8 lg:p-12 text-center">
        <h3 className="text-xl sm:text-2xl font-bold mb-3">과정 선택을 위한 상담 안내</h3>
        <p className="text-gray-500 mb-2 text-sm sm:text-base">처음 시작하는 학생은 관심 분야를, 경험이 있는 학생은 직접 만든 작품이나 작성한 코드를 소개해 주세요.</p>
        <p className="text-gray-500 text-sm mb-8">5세부터 고등학생까지, 학생의 경험에 맞춰 첫 프로젝트를 안내합니다.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="tel:031-895-5774" className="inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition-colors w-full sm:w-auto justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            <div className="text-left">
              <div className="text-xs text-white/60">광교 캠퍼스</div>
              <div className="text-base font-semibold">031-895-5774</div>
            </div>
          </a>
          <a href="tel:031-292-2697" className="inline-flex items-center gap-3 bg-white text-gray-900 border-2 border-gray-900 px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors w-full sm:w-auto justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            <div className="text-left">
              <div className="text-xs text-gray-500">호매실 캠퍼스</div>
              <div className="text-base font-semibold">031-292-2697</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
