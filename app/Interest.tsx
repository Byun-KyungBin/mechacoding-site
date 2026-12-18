'use client'
import {useEffect} from 'react'
import {usePathname} from 'next/navigation'

type Visit={time:number;last:number;seen:string[]}
const key='mc.session.v1'
let memory:Visit={time:0,last:0,seen:[]}
const day=(t:number)=>Math.floor((t+32400000)/86400000)
function record(action:string,n=0){
  const time=Date.now()
  let v=memory
  try{v=JSON.parse(sessionStorage.getItem(key)||'null')||memory}catch{}
  if(time-v.time>1800000||day(time)!==day(v.time))v={time,last:0,seen:[]}
  const pending:string[]=[]
  function add(code:string){
    if(!v.seen.includes(code)){v.seen.push(code);pending.push(code)}
  }
  add('visit')
  if(n>=1&&n<=7){
    v.last=n
    add('pick'+n)
    if(action==='trial')add('trial'+n)
  }
  if(/^[gh][pt]$/.test(action)){
    const campus=action[0]
    if(!v.seen.some(c=>c.startsWith('first'+campus)))add('first'+campus+v.last)
    if(!v.seen.some(c=>c.startsWith('channel'+action)))add('channel'+action)
    if(!v.seen.includes('contact'))add('contact')
  }
  v.time=time
  memory=v
  try{sessionStorage.setItem(key,JSON.stringify(v))}catch{}
  if(pending.length)fetch('/api/interest',{method:'POST',body:pending.join('.'),keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})
}
export default function Interest(){
 const path=usePathname()
 useEffect(()=>{
  if(navigator.doNotTrack==='1'||(navigator as any).globalPrivacyControl||navigator.webdriver)return
  function visit(){if(!document.hidden)record('visit')}
  function click(e:MouseEvent){
    if(!e.isTrusted||!(e.target instanceof Element))return
    const item=e.target.closest('a,button,summary')
    if(!item)return
    const href=item.getAttribute('href')||''
    const number=href.replace(/[^0-9]/g,'')
    if(href.startsWith('tel:')){
      if(number==='0318955774')record('gp')
      if(number==='0312922697')record('hp')
    }else if(href.startsWith('https://talk.naver.com/WDB4QP1'))record('gt')
    else if(href.startsWith('https://talk.naver.com/W4AS88'))record('ht')
    else if(/\/programs#stage-[1-7]$/.test(href))record('pick',Number(href.slice(-1)))
    else if(item.hasAttribute('data-course'))record('pick',Number(item.getAttribute('data-course')))
    else if(item.closest('.stage-card')&&!item.closest('.mcHighlight')){
      const id=item.closest('.stage-card')!.id
      if(item.matches('button[aria-pressed],summary,button[aria-expanded=false]'))record('trial',Number(id.slice(-1)))
    }
  }
  function change(e:Event){
    if(e.isTrusted&&e.target instanceof HTMLSelectElement&&e.target.matches('.courseSelect'))record('pick',Number(e.target.value)+1)
  }
  visit()
  document.addEventListener('visibilitychange',visit)
  document.addEventListener('click',click,true)
  document.addEventListener('change',change,true)
  return ()=>{
    document.removeEventListener('visibilitychange',visit)
    document.removeEventListener('click',click,true)
    document.removeEventListener('change',change,true)
  }
 },[path])
 return null
}
