'use client'
import {useEffect} from 'react'
import {usePathname} from 'next/navigation'

import {classify,recordVisit,Visit} from './attribution'
import {blocked,send,measure,interact,flush,activity,pause} from './measurement'
const key='mc.session.v1'
let memory:Visit={time:0,last:0,seen:[]}
function record(action:string,n=0){
  if(blocked())return
  let previous=memory
  try{
    const saved=JSON.parse(sessionStorage.getItem(key)||'null')
    if(Array.isArray(saved?.seen)&&saved.time>=memory.time)previous=saved
  }catch{}
  const entry=action==='visit'&&!memory.time?classify(location.search,document.referrer):'unknown'
  const {v,pending}=recordVisit(previous,Date.now(),entry,action,n)
  const batch=pending.slice()
  try{measure(v,batch,action,n,!!memory.time)}catch{batch.splice(pending.length)}
  memory=v
  try{sessionStorage.setItem(key,JSON.stringify(v))}catch{}
  if(pending.length)send(batch.join('.'))
}
export default function Interest(){
 const path=usePathname()
 useEffect(()=>{
  if(blocked())return
  function visit(){if(document.hidden)flush();else record('visit')}
  function click(e:MouseEvent){
    if(!e.isTrusted||!(e.target instanceof Element))return
    const item=e.target.closest('a,button,summary,input')
    if(!item)return
    if(document.hidden||blocked())return
    if(Date.now()-memory.time>=1800000||Math.floor((Date.now()+32400000)/86400000)!==Math.floor((memory.time+32400000)/86400000))record('visit')
    interact(item)
    const href=item.getAttribute('href')||''
    const number=href.replace(/[^0-9]/g,'')
    if(href.startsWith('tel:')){
      if(number==='0318955774')record('gp')
      if(number==='0312922697')record('hp')
    }else if(href.startsWith('https://talk.naver.com/WDB4QP1'))record('gt')
    else if(href.startsWith('https://talk.naver.com/W4AS88'))record('ht')
    else if(/(?:^|\/programs)#stage-[1-7]$/.test(href))record('pick',Number(href.slice(-1)))
    else if(item.hasAttribute('data-course'))record('pick',Number(item.getAttribute('data-course')))
    else if(item.closest('.stage-card')&&!item.closest('.mcHighlight')){
      const id=item.closest('.stage-card')!.id
      if(item.matches('button[aria-pressed],summary,button[aria-expanded=false]'))record('trial',Number(id.slice(-1)))
    }
  }
  function change(e:Event){
    if(e.isTrusted&&e.target instanceof HTMLInputElement&&e.target.closest('.workText'))interact(e.target)
    if(e.isTrusted&&e.target instanceof HTMLSelectElement&&e.target.matches('.courseSelect'))record('pick',Number(e.target.value)+1)
  }
  const signals=['pointerdown','keydown','scroll','touchstart']
  for(const k of signals)window.addEventListener(k,activity,{passive:true})
  window.addEventListener('pagehide',flush)
  window.addEventListener('pageshow',visit)
  visit()
  document.addEventListener('visibilitychange',visit)
  document.addEventListener('click',click,true)
  document.addEventListener('change',change,true)
  return ()=>{
    pause()
    for(const k of signals)window.removeEventListener(k,activity)
    window.removeEventListener('pagehide',flush)
    window.removeEventListener('pageshow',visit)
    document.removeEventListener('visibilitychange',visit)
    document.removeEventListener('click',click,true)
    document.removeEventListener('change',change,true)
  }
 },[path])
 return null
}
