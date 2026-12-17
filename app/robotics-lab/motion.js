import {useState,useEffect,useRef} from 'react'

// Interpolate display values only. Scoring always uses the requested settings.
export function useMotion(a,b=0,ms=240){
 const [shown,set]=useState([a,b])
 const current=useRef(shown)
 useEffect(()=>{
  const start=current.current
  if(a===start[0]&&b===start[1])return
  let frame
  const begin=performance.now()
  function tick(now){
   const t=Math.max(0,Math.min(1,(now-begin)/ms)),r=(1-t)**3
   current.current=[a+(start[0]-a)*r,b+(start[1]-b)*r]
   set(current.current)
   if(t<1)frame=requestAnimationFrame(tick)
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)tick(begin+ms)
  else frame=requestAnimationFrame(tick)
  return ()=>cancelAnimationFrame(frame)
 },[a,b,ms])
 return shown
}
