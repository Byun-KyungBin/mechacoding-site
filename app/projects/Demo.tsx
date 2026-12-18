'use client'
import {useRef,useState} from 'react'

export default function Demo({en,title,reel,children}:{en:boolean,title:string,reel:string,children:React.ReactNode}){
  const modal=useRef<HTMLDialogElement>(null)
  const [open,setOpen]=useState(false)
  const url='https://www.instagram.com/reel/'+reel+'/'
  // This reel's Instagram embed only offers an external link.
  if(reel==='DKTTFJtzLN8')return <a className="workPhoto" href={url} target="_blank" rel="noopener noreferrer">
    {children}
    <span>▶　{en?'Watch on Instagram':'인스타그램에서 보기'} ↗</span>
  </a>
  return <>
    <button type="button" className="workPhoto" aria-haspopup="dialog" aria-label={title+(en?' — Watch demo':' 시연 영상 보기')} onClick={()=>{modal.current?.showModal();setOpen(true)}}>
      {children}
      <span>▶　{en?'Watch demo':'시연 보기'}</span>
    </button>
    <dialog className="projectFilm" ref={modal} aria-label={title} onClose={()=>setOpen(false)} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
      <div>
        <header><strong>{title}</strong><button type="button" onClick={()=>modal.current?.close()} aria-label={en?'Close':'닫기'}>×</button></header>
        {open&&<iframe title={title} src={url+'embed/'} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen/>}
        <a href={url} target="_blank" rel="noopener noreferrer">{en?'Having trouble? Watch on Instagram ↗':'재생이 안 되면 인스타그램에서 보기 ↗'}</a>
      </div>
    </dialog>
  </>
}
