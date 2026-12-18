'use client'
import {useEffect,useRef} from 'react'

export default function SelectionMark({value}:{value:string|number}){
  const ref=useRef<HTMLSpanElement>(null)
  useEffect(()=>{
    const mark=ref.current!
    const group=mark.parentElement!
    const active=group.querySelector<HTMLElement>('[aria-pressed=true],.nav-link.active')
    if(!active){mark.hidden=true;return}
    const update=()=>{
      mark.hidden=false
      mark.style.width=active.offsetWidth+'px'
      mark.style.height=active.offsetHeight+'px'
      mark.style.transform='translate('+active.offsetLeft+'px,'+active.offsetTop+'px)'
      group.dataset.marked='true'
    }
    update()
    const watcher=new ResizeObserver(update)
    watcher.observe(group)
    watcher.observe(active)
    return ()=>{watcher.disconnect();delete group.dataset.marked}
  },[value])
  return <span ref={ref} aria-hidden="true" className="selectionMark"/>
}
