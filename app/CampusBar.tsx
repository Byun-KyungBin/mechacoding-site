'use client'
import {useRef,useState,useEffect} from 'react'

const campuses=[
 {ko:'광교',en:'Gwanggyo',phone:'031-895-5774',talk:'WDB4QP1',address:'수원시 영통구 에듀타운로 84',building:'세븐스퀘어 3층 304호',english:'Suite 304, 3F, Seven Square, 84 Edutown-ro, Yeongtong-gu, Suwon'},
 {ko:'호매실',en:'Homaesil',phone:'031-292-2697',talk:'W4AS88',address:'수원시 권선구 금곡로196번길 61',building:'에스지프라자 3층 304호',english:'Suite 304, 3F, SG Plaza, 61 Geumgok-ro 196beon-gil, Gwonseon-gu, Suwon'}
]
export default function CampusBar({en}:{en:boolean}){
 const sheet=useRef<HTMLDialogElement>(null)
 const [index,set]=useState(0)
 const c=campuses[index]
 function close(){
   const el=sheet.current
   if(!el?.open)return
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.close();return}
   el.classList.add('leaving')
   setTimeout(()=>{el.close();el.classList.remove('leaving')},170)
 }
 useEffect(()=>{
   const mq=matchMedia('(min-width:1024px)')
   function hide(){if(mq.matches)sheet.current?.close()}
   mq.addEventListener('change',hide)
   return ()=>mq.removeEventListener('change',hide)
 },[])
 return <div className="campusMobile">
 <nav aria-label={en?'Contact a campus':'캠퍼스별 상담'}>{campuses.map((v,j)=><button key={v.en} aria-haspopup="dialog" onClick={()=>{set(j);sheet.current?.showModal()}}>{en?v.en+' Campus':v.ko+'캠퍼스 상담'}<span aria-hidden="true">⌃</span></button>)}</nav>
 <dialog ref={sheet} aria-labelledby="campusName" onClick={e=>{if(e.target===sheet.current)close()}} onCancel={e=>{e.preventDefault();close()}}>
 <section>
 <button className="closeSheet" onClick={close} aria-label={en?'Close':'닫기'}>×</button>
 <small>{en?'MECHACODING':c.en.toUpperCase()+' CAMPUS'}</small>
 <h2 id="campusName">{en?c.en+' Campus':c.ko+'캠퍼스'}</h2>
 <p>{en?c.english:c.address+' '+c.building}</p>
 <a href={'tel:'+c.phone}>{en?'Call':'전화 상담'}<span>{c.phone}　↗</span></a>
 <a href={'https://talk.naver.com/'+c.talk} target="_blank" rel="noopener noreferrer"><span><img width="20" height="20" src="/images/naver-talk.png" alt=""/>{en?'Naver Talk':'네이버 톡톡'}</span>↗</a>
 <a href={'https://map.naver.com/v5/search/'+encodeURIComponent(c.address)} target="_blank" rel="noopener noreferrer">{en?'Open in Naver Map':'오시는 길'}<span>↗</span></a>
 </section></dialog></div>
}
