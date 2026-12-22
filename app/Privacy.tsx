'use client'
import {useEffect,useState} from 'react'
export default function Privacy({en}:{en:boolean}){
 const [off,set]=useState(false)
 useEffect(()=>{try{set(document.cookie.split('; ').includes('mc_off=1'))}catch{}},[])
 function toggle(){
   const domain='; Path=/; Secure; SameSite=Lax; Domain=mechacoding.kr; Max-Age='
   document.cookie='mc_off=1'+domain+(off?0:31536000)
   document.cookie='mc_day='+domain+'0'
   document.cookie='mc_first='+domain+'0'
   try{sessionStorage.removeItem('mc.session.v1');sessionStorage.removeItem('mc.summary.1')}catch{}
   location.reload()
 }
 return <details className="text-sm text-gray-300 text-center max-w-xl">
 <summary className="cursor-pointer py-2 underline">{en?'Site analytics & privacy':'방문 통계 및 개인정보 설정'}</summary>
 <p>{en?'We count visits, referral and in-app browser categories, campaign and link markers, device type, course and grade filter selections, interactions and contact clicks. First-party cookies remember the last visit day and first known source and campus for up to 30 days each. Active time and interactions are summarized under a random tab visit code in private Vercel Blob for about 30 days. Basic counts are kept separately. We do not add names, full URLs, search terms, raw browser strings or ad click IDs to these statistics. We honor DNT and GPC. Opting out saves your choice for one year.':'유입 경로·앱 브라우저 유형·광고 및 링크 표시·기기 유형·학년 필터·과정·체험·상담 클릭 등을 집계합니다. 직전 방문일과 처음 확인한 유입 경로·캠퍼스를 자체 쿠키로 각각 최대 30일간 기억합니다. 페이지별 유효 시간과 조작 요약은 탭 방문별 임시 난수와 함께 비공개 Vercel Blob에 약 30일 보관합니다. 기본 집계는 별도 보관하며 이름·전체 주소·검색어·브라우저 정보 원문·광고 클릭 ID는 통계에 담지 않습니다. 브라우저 DNT·GPC를 따르며 수집 거부 설정은 1년간 유지합니다.'}</p>
 <button className="underline p-3 text-white" type="button" onClick={toggle}>{off?(en?'Allow analytics':'통계 수집 다시 허용'):(en?'Opt out of analytics':'이 브라우저에서 통계 수집 거부')}</button>
 </details>
}
