'use client';

import { useState } from 'react';
import Activity from './Activity'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'HOME', page: 'main' },
    { href: '/programs', label: 'PROGRAMS', page: 'programs' },
    { href: '/robotics-lab', label: 'ROBOTICS LAB', page: 'lab' },
    { href: '/projects', label: 'PROJECTS', page: 'projects' },
    { href: '/about', label: 'ABOUT', page: 'about' },
    { href: '/contact', label: 'CONTACT', page: 'contact' },
  ];

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/5 transition-all" style={{ height: '80px' }}>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <button aria-label="메뉴 열기" className="lg:hidden p-2 hover:bg-black/5 rounded-lg" onClick={() => setMobileOpen(true)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="absolute left-1/2 transform -translate-x-1/2 lg:static lg:transform-none">
            <Link href="/">
              <img src="/images/MechaCoding-logo-black.png" alt="MechaCoding Academy" className="h-[72px] w-auto" />
            </Link>
          </div>
          <nav className="hidden lg:flex items-center space-x-8 ml-auto">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link text-sm font-medium hover:text-black ${pathname === link.href ? 'active text-black' : 'text-black/60'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="lg:hidden w-10" />
        </div>
      </header>

      {/* Mobile Menu */}
      <div style={{visibility:mobileOpen?'visible':'hidden'}} aria-hidden={!mobileOpen} className={`mobile-menu overflow-y-auto fixed inset-0 z-50 bg-white lg:hidden ${mobileOpen ? 'open' : ''}`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-12">
            <img src="/images/MechaCoding-logo-black.png" alt="MechaCoding Academy" className="h-16 w-auto" />
            <button aria-label="메뉴 닫기" className="p-2 hover:bg-black/5 rounded-lg" onClick={() => setMobileOpen(false)}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col space-y-6">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-2xl font-medium text-left" onClick={() => setMobileOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Page Content */}
      <main className="pt-[80px]">{children}</main>

      {/* Footer */}
      <footer className="footer-dark mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
            <div>
              <img src="/images/MechaCoding-logo-white.png" alt="MechaCoding Academy" className="h-16 w-auto mb-4 logo-white" />
              <p className="text-gray-400 text-sm leading-relaxed">성과와 실력으로 증명하는<br />로보틱스·소프트웨어·AI 전문 아카데미</p>
              <div className="flex gap-3 mt-6">
                <a href="https://www.instagram.com/mecha_coding/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-gray-700 rounded-lg flex items-center justify-center hover:border-gray-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.072 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="https://blog.naver.com/steamplus_suwon" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-gray-700 rounded-lg flex items-center justify-center hover:border-gray-500 transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16.273 12.845 7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845Z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-gray-500 text-sm font-medium mb-4 uppercase tracking-wider">Menu</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                {navLinks.map(link => (
                  <li key={link.href}><Link href={link.href} className="hover:text-white transition-colors">{link.label}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-gray-500 text-sm font-medium mb-4 uppercase tracking-wider">오시는 길</h4>
              <div className="space-y-4 text-sm text-gray-400">
                <div>
                  <p className="text-white font-medium mb-1">광교 캠퍼스</p>
                  <p>수원시 영통구 에듀타운로 84, 3층</p>
                  <a href="tel:031-895-5774" className="text-red-500 font-bold hover:text-red-400 transition-colors">031-895-5774</a>
                  <a href="https://talk.naver.com/WDB4QP1" target="_blank" rel="noopener noreferrer" className="mt-2 flex w-fit items-center gap-1.5 text-[13px] text-gray-300 hover:text-white hover:underline"><img src="/images/naver-talk.png" width="17" height="17" alt="" />광교 네이버 톡톡</a>
                </div>
                <div>
                  <p className="text-white font-medium mb-1">호매실 캠퍼스</p>
                  <p>수원시 권선구 금곡로196번길 61, 3층</p>
                  <a href="tel:031-292-2697" className="text-red-500 font-bold hover:text-red-400 transition-colors">031-292-2697</a>
                  <a href="https://talk.naver.com/W4AS88" target="_blank" rel="noopener noreferrer" className="mt-2 flex w-fit items-center gap-1.5 text-[13px] text-gray-300 hover:text-white hover:underline"><img src="/images/naver-talk.png" width="17" height="17" alt="" />호매실 네이버 톡톡</a>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col items-center gap-3">
            <p className="text-gray-500 text-sm">
              &copy; 2026 MechaCoding Academy. All rights reserved.
            </p>

            <p className="text-gray-400 text-sm text-center">
              메카코딩학원 광교·호매실
            </p>

            <p className="text-gray-600 text-sm text-center">
              초등·중등·고등 VEX Robotics · AI · Python 프로젝트 교육
            </p>

          </div>
        </div>
      <div className="max-w-7xl mx-auto px-6 pb-6"><Activity/></div></footer>

{pathname !== '/robotics-lab' && <>      <div className="lg:hidden" style={{height:"calc(100px + env(safe-area-inset-bottom))"}} />
      <nav aria-label="캠퍼스별 상담" className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-black text-white grid grid-cols-2 gap-px text-sm font-bold text-center" style={{paddingBottom:"env(safe-area-inset-bottom)"}}>
        <div className="grid">
          <a className="py-3" href="tel:031-895-5774">광교 전화 상담</a>
          <a href="https://talk.naver.com/WDB4QP1" target="_blank" rel="noopener noreferrer" className="flex py-2.5 items-center justify-center gap-2 bg-[#03C75A] font-bold text-black hover:underline focus-visible:outline-offset-2"><span className="inline-flex rounded-full bg-white p-1"><img src="/images/naver-talk.png" width="20" height="20" alt="" /></span>광교 네이버 톡톡</a>
        </div>
        <div className="grid">
          <a className="py-3" href="tel:031-292-2697">호매실 전화 상담</a>
          <a href="https://talk.naver.com/W4AS88" target="_blank" rel="noopener noreferrer" className="flex py-2.5 items-center justify-center gap-2 bg-[#03C75A] font-bold text-black hover:underline focus-visible:outline-offset-2"><span className="inline-flex rounded-full bg-white p-1"><img src="/images/naver-talk.png" width="20" height="20" alt="" /></span>호매실 네이버 톡톡</a>
        </div>
      </nav></>}
    </>
  );
}
