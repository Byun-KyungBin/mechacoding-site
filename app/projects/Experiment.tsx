'use client'
import {brakeTravel,flight} from './projectMotion'
import Viewer from './Viewer'
import {useState,useEffect,useId} from 'react'

export default function Experiment({kind,en}:{kind:string,en:boolean}){
 const t=(k:string,e:string)=>en?e:k
 const id=useId()
 const [last,remember]=useState('')
 const [power,change]=useState(40)
 const [speed,launch]=useState(40)
 const fan=kind==='fan'
 const [step,setStep]=useState(-1)
 const [run,replay]=useState(0)
 const [p,progress]=useState(0)
 useEffect(()=>{
   if(!run||fan||kind==='game')return
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){progress(1);return}
   let id=0,start=performance.now()
   function tick(now:number){
     const f=Math.min(1,Math.max(0,(now-start)/1450))
     progress(f)
     if(f<1)id=requestAnimationFrame(tick)
   }
   id=requestAnimationFrame(tick)
   return ()=>cancelAnimationFrame(id)
 },[run,fan,kind])
 const n=Math.max(0,step)

 const metal='url(#'+id+'m)',ball='url(#'+id+'b)'
 const orange='#d66625',green='#147665',ink='#203546'
 let scene,question,options:string[]=[],result
 if(kind==='edge'){
   question=t('감지 후 3cm 더 달려요. 센서를 앞바퀴 축보다 얼마나 앞에 달까요?','The car rolls 3 cm after detection. How far ahead of the front axle should the sensor go?')
   options=['1 cm','3 cm','5 cm']
   const offset=step<0?30:10+20*n
   const car=88+brakeTravel(offset,p)
   const end=n===0?t('앞바퀴 축이 책상 끝을 2cm 지났어요.','The front axle went 2 cm past the edge.'):n===1?t('앞바퀴 축이 끝에 닿아 여유가 없어요.','Stopped right at the edge.'):t('성공! 2cm 여유가 있어요.','Success! 2 cm to spare.')
   result=end+t(' 감지 후에도 3cm 더 굴러가요.',' The car rolls 3 cm after detection.')
   scene=<><path d="M0 95H255V129" fill="none" stroke={ink} strokeWidth="5"/>
   <g transform={'translate('+car+' 80)'}>
   <rect x="-80" y="-34" width="90" height="34" rx="6" fill={metal}/><rect x="-62" y="-46" width="41" height="13" rx="3" fill={green}/><path d="M-55 -40h25" stroke="#acc6bc" strokeWidth="3"/>
   <path d={'M0 -18H'+offset} stroke={ink} strokeWidth="6"/>
   {[-60,0].map(i=><g key={i} transform={`translate(${i} 0) rotate(${(car-88)*180/(14*Math.PI)})`}><circle r="14" fill={ink} stroke="white" strokeWidth="2"/><circle r="9" fill={metal}/><path d="M0 -8V8M-8 0H8" stroke="#d5dfdb" strokeWidth="2"/></g>)}
   <rect x={offset-6} y="-26" width="12" height="17" rx="3" fill={orange}/>
   <path d={'M'+offset+' -7v'+(car+offset>=255?57:22)} stroke={orange} strokeWidth="3" strokeDasharray="4 3"/></g></>
 }else if(kind==='relay'){
   question=t('지름 10cm 공이 정면에서 들어와요. 어느 폭에서 통과할까요?','Choose an opening for a 10 cm ball.')
   options=['8 cm','12 cm','16 cm']
   const half=step<0?24:16+n*8
   const cx=step<0?40:n===0?40+98*Math.min(1,p*2)-Math.max(0,p-.5)*42:40+185*p
   result=n===0?t('공이 걸렸어요. 입구가 공보다 좁아요.','Blocked. The ball is wider than the opening.'):t('수집 성공! 양쪽에 각각 ','Collected! Clearance per side is ')+(n===1?1:3)+t('cm씩 여유가 있어요.',' cm.')
   scene=<><rect x="237" y="16" width="48" height="98" rx="8" fill={metal}/>
   {[-1,1].map(s=><g key={s}><rect x="150" y={65+s*(half+6)-6} width="110" height="12" rx="3" fill={green}/><circle cx="205" cy={65+s*46} r="9" fill={ink}/></g>)}
   <path d="M40 65H225" stroke="#9baea8" strokeDasharray="4 4"/><g transform={`translate(${cx} 65) rotate(${(cx-40)*2.86})`}><circle r="20" fill={ball}/><path d="M-19 0H19M0 -19Q18 0 0 19" stroke="#753318" fill="none"/></g></>
 }else if(kind==='game'){
   question=t('파란 받침이 한 바퀴마다 비행기를 튕겨요. 몇 초마다 돌아올까요?','The blue paddle lifts the plane once per lap. How long between lifts?')
   options=['15 rpm','30 rpm','60 rpm']
   const seconds=[4,2,1][n]
   result=t('1분에 ','')+[15,30,60][n]+t('바퀴. 한 바퀴에 ',' turns per minute. One lap takes ')+seconds+t('초가 걸려요.',seconds===1?' second.':' seconds.')
   scene=<><circle cx="160" cy="65" r="51" stroke="#99afa7" fill="none" strokeDasharray="4 4"/>
   <g className={run?'mcRotor':''} style={{animationDuration:seconds+'s'}}><path d="M160 65h51" stroke={ink} strokeWidth="5"/><path transform="translate(211 65)" d="M0 17L-4 5L-17 -3V-7L-4 -4L-2 -14H2L4 -4L17 -7V-3L4 5Z" fill={orange}/></g><circle cx="160" cy="65" r="9" fill={green}/></>
 }else if(fan){
   question=t('버튼을 네 번 눌러 1단부터 정지까지 확인해 보세요.','Press four times to cycle through low, medium, high and off.')
   const labels=en?['Off','Low','Medium','High']:['정지','1단','2단','3단']
   options=[t('버튼 누르기','Press button')]
   result=labels[n]+t(' · 다음에 누르면 ',' · Next press → ')+labels[(n+1)%4]
   scene=<><circle cx="160" cy="65" r="57" stroke={ink} strokeWidth="3" fill="white"/>
   <g className={n?'mcRotor':''} style={{animationDuration:[0,2,1,.5][n]+'s'}}>{[0,90,180,270].map(a=><path key={a} transform={'rotate('+a+' 160 65)'} d="M160 65Q120 19 160 15Q194 16 160 65" fill={green}/>)}</g><circle cx="160" cy="65" r="10" fill={orange}/><text x="241" y="71" fill={ink} fontSize="16">{labels[n]}</text></>
 }else{
   question=t('속도를 조절하고 발사를 눌러 골을 넣어 보세요.','Set the speed and launch the ball into the basket.')
   options=[t("발사","Launch")]
   const {x,y,outcome}=flight(speed,p)

   result=[t('짧아요. 속도를 높여 보세요.','Too short. Try more speed.'),t('골인! 공이 내려오면서 링을 통과했어요.','Scored! The ball drops through the hoop.'),t('골대를 넘었어요. 속도를 줄여 보세요.','Too far. Try less speed.')][outcome]
   scene=<><path d="M12 121H308M21 119L50 98" stroke={ink} strokeWidth="7"/>
   <path d="M218 77L226 103H250L258 77Z" fill="none" stroke="#94a49f" strokeWidth="2"/>
   <path d="M216 77H260" stroke={green} strokeWidth="5"/>
   <path d={'M50 98q'+x/2+' '+(-.7*x)+' '+x+' '+(37-y)} fill="none" stroke={orange} strokeDasharray="4 3"/>
   <circle cx={50+x} cy={135-y} r="9" fill={ball}/></>
 }
 const moving=run>0&&!fan&&kind!=='game'&&p<1
 return <div className="mcTry">
 <strong>{question}</strong>
 <Viewer kind={kind} en={en} step={step} run={run} speed={speed} p={p}><svg viewBox={kind==="shot"?"0 0 340 140":"0 0 320 130"} aria-hidden="true">
 <defs>
 <linearGradient id={id+'m'} x2="0" y2="1"><stop stopColor="#85969c"/><stop offset=".35" stopColor="#405563"/><stop offset="1" stopColor="#162933"/></linearGradient>
 <radialGradient id={id+'b'} cx=".32" cy=".27" r=".76"><stop stopColor="#ffcd80"/><stop offset=".58" stopColor="#ed8036"/><stop offset="1" stopColor="#ae4216"/></radialGradient>
 </defs>{scene}</svg></Viewer>
 {kind==='shot'&&<label className="mcPower">{t('발사 속도','Speed')} <input type="range" disabled={!!moving} min="35" max="57" value={power} onChange={e=>change(+e.target.value)}/><b>{(power/10).toFixed(1)} m/s</b></label>}
 <div>{options.map((label,i)=><button key={label} disabled={!!moving} type="button" aria-pressed={fan||kind==='shot'?undefined:step===i} onClick={()=>{if(run&&!moving)remember((fan?'':kind==='shot'?(speed/10).toFixed(1)+' m/s · ':options[n]+' · ')+result)
 launch(power);setStep(fan?(n+1)%4:i);progress(0);replay(v=>v+1)}}>{label}</button>)}</div>
 <aside><span role="status">{moving?t('실험 중…','Testing…'):run?(kind==='shot'?(speed/10).toFixed(1)+' m/s · '+result:result):t('원리 체험 · 버튼을 눌러 보세요.','Simulation · Try a setting.')}</span>
 <button type="button" onClick={()=>{remember("");change(40);launch(40);setStep(-1);replay(0);progress(0)}}>{t('초기화','Reset')}</button></aside>
 {last&&<div className="mcLast">{t('이전 실험','Previous')} · {last}</div>}
 </div>
}
