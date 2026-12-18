'use client'
import Viewer from './Viewer'
import {useRef,useState,useEffect} from 'react'

export default function Demo({en,title,reel,photo,children}:{photo:string,en:boolean,title:string,reel:string,children:React.ReactNode}){
  const modal=useRef<HTMLDialogElement>(null)
  const [open,setOpen]=useState(false)
  const url='https://www.instagram.com/reel/'+reel+'/'
  const video=useRef<HTMLVideoElement>(null)
  const box=useRef<HTMLDivElement>(null)
  const [playing,setPlaying]=useState(false)
  const [manual,setManual]=useState<boolean|null>(null)
  const game=photo==='game'
  useEffect(()=>{
    const media=video.current
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let visible=false,active=true
    function sync(){
      const on=visible&&!document.hidden&&!open&&(manual??!reduced.matches)
      if(!on){media?.pause();setPlaying(false);return}
      if(!media){setPlaying(true);return}
      if(!media.src)media.src='/images/projects/'+photo+'.mp4'
      media.play().catch(()=>{if(active&&media?.paused)setPlaying(false)})
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.2;sync()},{threshold:[0,.2]})
    observer.observe(box.current!)
    document.addEventListener('visibilitychange',sync)
    reduced.addEventListener('change',sync)
    return ()=>{active=false;observer.disconnect();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync)}
  },[manual,open,photo])
  const label=playing?(en?'Pause preview':'미리보기 일시 정지'):(en?'Play preview':'미리보기 재생')
  return <>
    <div ref={box} className="workPhoto">
      {children}
      {game?<div className="planeClip"><Viewer kind="game" en={en} preview run={1} paused={!playing} step={1}/><small>{en?'3D preview':'3D 미리보기'}</small></div>:
        <video ref={video} muted loop playsInline preload="none" aria-hidden="true" onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onLoadedData={e=>e.currentTarget.classList.add('ready')}/>}
      {game?<a className="fullDemo" href={url} target="_blank" rel="noopener noreferrer"><span>{en?'Full demo on Instagram':'인스타그램 전체 영상'} ↗</span></a>:
        <button type="button" className="fullDemo" aria-haspopup="dialog" aria-label={title+(en?' — Watch demo':' 시연 영상 보기')} onClick={()=>{modal.current?.showModal();setOpen(true)}}>
          <span>▶　{en?'Full demo':'전체 영상'}{photo==='shot'?(en?' · ½ speed preview':' · 미리보기 0.5배속'):''}</span>
        </button>}
      <button type="button" className="clipSwitch" aria-label={label} onClick={()=>setManual(!playing)}>{playing?'Ⅱ':'▶'}</button>
    </div>
    {!game&&    <dialog className="projectFilm" ref={modal} aria-label={title} onClose={()=>setOpen(false)} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
      <div>
        <header><strong>{title}</strong><button type="button" onClick={()=>modal.current?.close()} aria-label={en?'Close':'닫기'}>×</button></header>
        {open&&<iframe title={title} src={url+'embed/'} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen/>}
        <a href={url} target="_blank" rel="noopener noreferrer">{en?'Having trouble? Watch on Instagram ↗':'재생이 안 되면 인스타그램에서 보기 ↗'}</a>
      </div>
    </dialog>}
  </>
}
