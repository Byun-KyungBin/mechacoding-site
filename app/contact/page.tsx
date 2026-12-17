'use client';

import { useState } from 'react';

const campuses = [
  { name: '광교 캠퍼스', short: '광교', phone: '031-895-5774', talk: 'https://talk.naver.com/WDB4QP1' },
  { name: '호매실 캠퍼스', short: '호매실', phone: '031-292-2697', talk: 'https://talk.naver.com/W4AS88' },
];
const grades = ['5~7세', '초1~3', '초4', '초5~6', '중1~3', '고1~3'];
const interests = ['로보틱스 · 코딩', 'VEX IQ 대회반', '소프트웨어 · AI', '아직 정하지 못했어요'];

function Choices({ label, options, value, onChange, cols }: { label: string; options: string[]; value: number; onChange: (i: number) => void; cols: string }) {
  return (
    <fieldset className="py-5">
      <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/45">{label}</legend>
      <div className={`mt-3 grid gap-px border border-gray-200 bg-gray-200 ${cols}`}>
        {options.map((option, i) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === i}
            onClick={() => onChange(i)}
            className={`h-12 whitespace-nowrap px-1.5 text-[12px] font-medium transition-colors sm:text-[13px] ${value === i ? 'bg-black text-white' : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-black'}`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function ContactPage() {
  const [campus, setCampus] = useState(0);
  const [grade, setGrade] = useState(1);
  const [interest, setInterest] = useState(0);
  const [trial, setTrial] = useState(true);
  const [copied, setCopied] = useState(false);

  const message = [
    '안녕하세요, 메카코딩학원 {campus}에 문의드립니다.',
    '학생은 {grade}이고, 관심 분야는 {interest}입니다.',
    ...(trial ? ['체험 수업과 1시간 레벨 진단을 희망합니다.'] : []),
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
        <p className="text-black/50 text-base sm:text-lg">희망 캠퍼스를 고르고, 학생의 학년과 관심 분야를 알려주세요.</p>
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
      <div className="mt-14 border-t border-gray-200 pt-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-black/40 mb-5">Before you visit</p>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          {[
            { title: '호수까지 확인하세요', desc: '광교는 세븐스퀘어 3층 304호, 호매실은 에스지프라자 3층 304호입니다.' },
            { title: '1시간 레벨 진단', desc: '처음 오시면 1시간 레벨 진단과 체험 수업으로 시작합니다.' },
            { title: '만든 작품이 있다면', desc: '직접 만든 작품이나 작성한 코드를 가져오시면 과정을 정하는 데 도움이 됩니다.' },
          ].map((item, i) => (
            <div key={i} className="border-t border-black/10 pt-4">
              <p className="text-[15px] font-semibold mb-1.5">{item.title}</p>
              <p className="text-[13px] text-gray-500 leading-relaxed [text-wrap:pretty]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Inquiry builder */}
      <section className="mt-14 border border-gray-200">
        <div className="grid lg:grid-cols-[1.12fr_1fr]">
          <div className="p-6 sm:p-9 lg:p-11">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-black/40">Inquiry Builder</p>
            <h2 className="mt-3 text-2xl sm:text-[28px] font-bold tracking-tight break-keep">방문 전, 간단한 문의 남기기</h2>
            <p className="mt-3 max-w-[36em] text-sm sm:text-[15px] text-gray-500 leading-relaxed break-keep">
              캠퍼스와 학년, 관심 분야를 고르면 문의 문장이 완성됩니다. 급하지 않은 문의라면 이 문장을 복사해 네이버 톡톡으로 남겨 주세요. 확인하는 대로 답변드립니다.
            </p>

            <div className="mt-7 divide-y divide-gray-200 border-t border-gray-200">
              <Choices label="01　캠퍼스" options={campuses.map(c => c.name)} value={campus} onChange={setCampus} cols="grid-cols-2" />
              <Choices label="02　학생 학년" options={grades} value={grade} onChange={setGrade} cols="grid-cols-3 sm:grid-cols-6" />
              <Choices label="03　관심 분야" options={interests} value={interest} onChange={setInterest} cols="grid-cols-2" />
              <label className="flex cursor-pointer items-center gap-3 py-5 text-sm text-gray-600">
                <input type="checkbox" checked={trial} onChange={e => setTrial(e.target.checked)} className="h-[18px] w-[18px] shrink-0 accent-black" />
                <span className="break-keep">체험 수업과 1시간 레벨 진단도 함께 문의합니다</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col border-t border-gray-200 bg-[#0a0a0a] p-6 text-white sm:p-9 lg:border-l lg:border-t-0 lg:p-11">
            <div className="flex items-baseline justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">문의 문장 미리보기</p>
              <span className="text-[11px] tracking-wide text-white/40">{campuses[campus].short}</span>
            </div>
            <p aria-live="polite" className="mt-6 whitespace-pre-line text-[15px] leading-[1.85] text-white/90 break-keep select-text">{message}</p>
            <div className="mt-auto pt-10">
              <p className="border-t border-white/10 pt-5 text-[12px] leading-relaxed text-white/45 break-keep">
                복사한 문장은 네이버 톡톡 대화창에 붙여 넣으면 됩니다. {campuses[campus].name} · {campuses[campus].phone}
              </p>
              <div className="mt-5 grid gap-2">
                <button type="button" onClick={copyMessage}
                  className="flex h-12 w-full items-center justify-center gap-2 bg-white px-4 text-sm font-semibold text-black transition-colors hover:bg-gray-200">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  {copied ? '복사했습니다' : '문의 문장 복사'}
                </button>
                <a href={campuses[campus].talk} target="_blank" rel="noopener noreferrer"
                  className="flex h-12 w-full items-center justify-center gap-2 border border-white/25 px-4 text-sm font-medium text-white transition-colors hover:border-white/70">
                  <span className="inline-flex rounded-full bg-white p-0.5"><img src="/images/naver-talk.png" width="16" height="16" alt="" /></span>
                  네이버 톡톡 열기
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <div className="mt-16 border border-gray-200 p-8 lg:p-12 text-center">
        <h3 className="text-xl sm:text-2xl font-bold mb-3">과정 선택을 위한 상담 안내</h3>
        <p className="text-gray-500 mb-2 text-sm sm:text-base">처음 시작하는 학생은 관심 분야를, 경험이 있는 학생은 직접 만든 작품이나 작성한 코드를 소개해 주세요.</p>
        <p className="text-gray-500 text-sm mb-8">5세부터 고등학생까지, 학생의 경험에 맞춰 첫 프로젝트를 안내합니다.</p>
        <div className="mx-auto mt-2 grid max-w-xl gap-3 sm:grid-cols-2">
          <a href="tel:031-895-5774" className="group flex items-center justify-between border border-gray-900 px-5 py-4 text-left transition-colors hover:bg-gray-900 hover:text-white">
            <span>
              <span className="block text-[11px] uppercase tracking-[0.18em] opacity-60">광교 캠퍼스</span>
              <span className="mt-1 block text-base font-semibold">031-895-5774</span>
            </span>
            <svg className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          </a>
          <a href="tel:031-292-2697" className="group flex items-center justify-between border border-gray-900 px-5 py-4 text-left transition-colors hover:bg-gray-900 hover:text-white">
            <span>
              <span className="block text-[11px] uppercase tracking-[0.18em] opacity-60">호매실 캠퍼스</span>
              <span className="mt-1 block text-base font-semibold">031-292-2697</span>
            </span>
            <svg className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          </a>
        </div>
      </div>
    </div>
  );
}
