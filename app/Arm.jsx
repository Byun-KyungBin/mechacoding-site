'use client'
import {useState} from 'react'
import {useMotion} from './robotics-lab/motion'
export default function Arm(){
 const [yaw,rotate]=useState(-25),[lift,raise]=useState(48)
 const [y,l]=useMotion(yaw,lift,190),r=Math.PI/180
 function project(d,h){
 const z=d*Math.sin(y*r),s=670/(670-z)
 return [126+d*Math.cos(y*r)*s,230-(h-.27*z)*s]
 }
 const elbow=project(92*Math.cos(l*r),36+92*Math.sin(l*r))
 const hand=project(92*Math.cos(l*r)+111,36+92*Math.sin(l*r)-25)
 const base=project(0,36)
 return <div className="armMC">
 <svg viewBox="0 0 420 300" role="img" aria-label="회전 로봇팔의 관절과 집게">
 <defs><linearGradient id="alloy"><stop stopColor="#667a83"/><stop offset=".4" stopColor="white"/><stop offset="1" stopColor="#809098"/></linearGradient><pattern id="floorMC" width="32" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)"><path d="M0 16V0H32" fill="none" stroke="#44635f"/></pattern></defs>
 <rect y="175" width="420" height="125" fill="url(#floorMC)"/>
 <ellipse cx="126" cy="238" rx="73" ry="15" fill="#071317"/>
 <path d="M68 212Q126 190 184 212V232Q126 250 68 232Z" fill="url(#alloy)"/><ellipse cx="126" cy="212" rx="58" ry="10" fill="#526169"/>
 {[[base,elbow],[elbow,hand]].map(([a,b],i)=><g key={i}>
 {[38,30,12].map((w,j)=><line key={w} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={['#081319','url(#alloy)','#263741'][j]} strokeWidth={w} strokeLinecap="round"/>)}
 {[24,18,12,5].map((w,j)=><circle key={w} cx={a[0]} cy={a[1]} r={w} fill={['#0a171b','url(#alloy)','#263741','#77f7cc'][j]}/>)}</g>)}
 <g transform={'translate('+hand.join(' ')+')'}><path d="M-6 8L-19 25V42M6 8L19 25V42" fill="none" stroke="#c4d2d3" strokeWidth="9"/><circle r="15" fill="#79f4cd"/><circle r="7" fill="#102525"/></g>
 </svg>
 <div><label>받침 회전　{yaw}°<input type="range" min="-60" max="54" value={yaw} onChange={e=>rotate(+e.target.value)}/></label><label>어깨 각도　{lift}°<input type="range" min="25" max="78" value={lift} onChange={e=>raise(+e.target.value)}/></label></div>
 </div>
}
