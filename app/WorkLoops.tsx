'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

export default function WorkLoops({en,children}:{en:boolean,children:ReactNode}){
  const grid=useRef<HTMLDivElement>(null)
  const [paused,setPaused]=useState(false)
  const syncPlayback=useRef<(on:boolean)=>void>(()=>{})

  useEffect(()=>{
    const videos=Array.from(grid.current!.querySelectorAll('video'))
    const visible=new Set<HTMLVideoElement>()
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let enabled=!reduced.matches
    let active=true
    const sync=()=>{
      for(const video of videos){
        if(!enabled||document.hidden||!visible.has(video)){
          video.pause()
          continue
        }
        if(!video.src)video.src=video.dataset.clip!
        video.muted=true
        video.play().catch(error=>{
          if(active&&error.name==='NotAllowedError'&&video.paused&&visible.has(video)){
            syncPlayback.current(false)
          }
        })
      }
    }
    syncPlayback.current=on=>{
      enabled=on
      setPaused(!on)
      sync()
    }
    const preference=()=>syncPlayback.current(!reduced.matches)
    preference()
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const video=entry.target as HTMLVideoElement
        if(entry.intersectionRatio>=.2)visible.add(video)
        else visible.delete(video)
      }
      sync()
    },{threshold:[0,.2]})
    videos.forEach(video=>observer.observe(video))
    document.addEventListener('visibilitychange',sync)
    window.addEventListener('pageshow',sync)
    reduced.addEventListener('change',preference)
    return ()=>{
      active=false
      observer.disconnect()
      videos.forEach(video=>video.pause())
      document.removeEventListener('visibilitychange',sync)
      window.removeEventListener('pageshow',sync)
      reduced.removeEventListener('change',preference)
    }
  },[])
  return <>
    <button type="button" className="workLoopsToggle" onClick={()=>syncPlayback.current(paused)}>
      <span aria-hidden="true">{paused?'▶':'Ⅱ'}</span>
      {paused?(en?'Play previews':'미리보기 재생'):(en?'Pause previews':'미리보기 일시 정지')}
    </button>
    <div className="mcCases" ref={grid}>{children}</div>
  </>
}
