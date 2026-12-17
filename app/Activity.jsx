'use client'
import {useEffect,useState} from 'react'
import {usePathname} from 'next/navigation'
export function activity(name){
 try{if(localStorage.getItem('mc-usage')==='yes')fetch('/api/activity',{method:'POST',headers:{'x-mc-action':name},credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})}catch{}
}
export default function Activity(){
 const path=usePathname(),[enabled,set]=useState(false)
 useEffect(()=>{
 try{set(localStorage.getItem('mc-usage')==='yes')}catch{}
 const visit=()=>{
 const m=location.hash.match(/^#course-([0-9]|1[0-9]|2[0-3])$/)
 if(path==='/robotics-lab'&&m)activity('start-'+m[1])
 else if(path==='/programs')activity('programs')
 }
 function click(e){
 const a=e.target.closest?.('a')
 if(!a)return
 const url=a.getAttribute('href')||''
 if(url.startsWith('tel:')||url.startsWith('https://talk.naver.com/'))activity((url.startsWith('tel:')?'phone-':'talk-')+(/5774|WDB4QP1/.test(url)?'gg':'hm'))
 }
 visit();window.addEventListener('hashchange',visit);document.addEventListener('click',click)
 return()=>{window.removeEventListener('hashchange',visit);document.removeEventListener('click',click)}
 },[path])
 return <details className="mt-5 text-xs text-gray-400"><summary className="cursor-pointer">사이트 이용 통계 설정</summary><p className="my-3">동의하면 교육과정 조회, 미션별 시작·완료, 캠퍼스별 전화·톡톡 링크 클릭을 서비스 개선용으로 전송합니다. 통계 항목은 호스팅 운영 로그에 기록됩니다. 상담 내용과 추천 답변은 전송하지 않습니다. 언제든 해제할 수 있습니다.</p><label><input type="checkbox" checked={enabled} onChange={e=>{try{localStorage.setItem('mc-usage',e.target.checked?'yes':'no');set(e.target.checked)}catch{}}}/> 이용 통계 전송 동의 (선택)</label></details>
}
