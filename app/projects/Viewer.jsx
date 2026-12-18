'use client'
import {useEffect,useRef,useState} from 'react'

export default function Viewer({kind,en,preview=false,children=null,...state}){
 const canvas=useRef(null),api=useRef(null),params=useRef(state)
 const [ready,show]=useState(false),[failed,fail]=useState(false)
 useEffect(()=>{params.current=state;api.current?.draw()})
 useEffect(()=>{
  const el=canvas.current
  let lib,model,visible=false,closed=false,frame=0,last=0,drag,dx=0,dy=0
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const draw=()=>{
   if(!frame&&visible&&!closed&&lib&&!document.hidden)frame=requestAnimationFrame(tick)
  }
  function tick(now){
   frame=0
   if(!visible||closed||document.hidden)return
   try{
    if(!model)model=lib.makeModel(kind)
    model.view(dx,dy)
    const moving=model.update(params.current,last?Math.min(.1,(now-last)/1000):1/60,preview?!!params.current.paused:reduced.matches)
    last=now
    lib.renderModel(model,el);show(true)
    if(moving)draw()
   }catch(error){console.warn('3D preview unavailable',error);closed=true;show(false);fail(true)}
  }
  const observe=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting
   if(!visible){last=0;return}
   if(lib)draw()
   else import('./models').then(m=>{lib=m;draw()}).catch(()=>{if(!closed)fail(true)})
  })
  const resize=new ResizeObserver(draw)
  observe.observe(el);resize.observe(el)
  document.addEventListener('visibilitychange',draw)
  api.current={draw,reset(){dx=dy=0;draw()},
   start(e){drag=[e.clientX,e.clientY,dx,dy];el.setPointerCapture(e.pointerId)},
   move(e){if(drag){dx=drag[2]-(e.clientX-drag[0])*5/el.clientWidth;dy=Math.max(-.55,Math.min(.65,drag[3]+(e.clientY-drag[1])*.006));draw()}},
   end(){drag=null},turn(dir){dx+=dir*.28;draw()}}
  return ()=>{closed=true;cancelAnimationFrame(frame);model?.dispose();observe.disconnect();resize.disconnect();document.removeEventListener('visibilitychange',draw)}
 },[kind])
 if(failed)return children
 if(preview)return <canvas aria-hidden="true" ref={canvas} width="500" height="290"/>
 return <section className={'mcView'+(ready?' rendered':'')}>
 <canvas ref={canvas} width="500" height="290" tabIndex={ready?0:-1}
 aria-label={en?'3D model. Use left and right arrow keys to rotate.':'3D 모형. 좌우 화살표 키로 회전합니다.'}
 onPointerDown={e=>api.current?.start(e)} onPointerMove={e=>api.current?.move(e)}
 onLostPointerCapture={()=>api.current?.end()} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();api.current?.turn(e.key==='ArrowLeft'?-1:1)}}}/>
 {!ready&&<small>{en?'Loading model…':'3D 모형 준비 중…'}</small>}
 {ready&&<div><span>{en?'3D · Drag to rotate':'3D · 좌우로 밀어 회전'}</span><button type="button" onClick={()=>api.current?.reset()}>{en?'Reset view':'시점 복원'} ↺</button></div>}
 </section>
}
