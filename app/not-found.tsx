'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link';

export default function NotFound() {
  const en = usePathname()?.startsWith('/en/')
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 sm:py-32 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/40">404</p>
      <h1 className="mt-4 text-3xl sm:text-4xl font-bold break-keep">{en?'Page not found':'페이지를 찾을 수 없습니다'}</h1>
      <p className="mt-4 text-gray-500 break-keep">
        {en?'Check the address or choose a link below.':'주소가 바뀌었거나 입력한 주소에 오타가 있을 수 있습니다.'}
      </p>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link href={en?'/en':'/?lang=ko'} className="hero-cta-btn hero-cta-btn--black w-full sm:w-auto">{en?'Home':'홈으로'}</Link>
        <Link href={en?'/en/programs':'/programs'} className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-gray-300 px-8 py-4 text-sm font-medium hover:border-black transition-colors">{en?'Programs':'교육과정 보기'}</Link>
        <Link href={en?'/en/contact':'/contact'} className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-gray-300 px-8 py-4 text-sm font-medium hover:border-black transition-colors">{en?'Contact':'상담 문의'}</Link>
      </div>
    </div>
  );
}
