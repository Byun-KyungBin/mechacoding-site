import {useRef,useState,useEffect} from 'react'
const names=['원','삼각형','네모']
function pen(c){const p=c.getContext('2d',{willReadFrequently:true});p.lineWidth=11;p.lineCap=p.lineJoin='round';p.strokeStyle='white';return p}
function draw(c,i,angle=0){
 const p=pen(c);p.clearRect(0,0,240,240);p.save();p.translate(120,120);p.rotate(angle*Math.PI/180);p.beginPath()
 if(i===0)p.arc(0,0,86,0,2*Math.PI)
 if(i===1){p.moveTo(0,-84);p.lineTo(95,80);p.lineTo(-95,80);p.closePath()}
 if(i===2)p.rect(-81,-81,162,162)
 p.stroke();p.restore()
}
function pixels(c){
 const rgba=pen(c).getImageData(0,0,240,240).data;
 let l=240,r=0,t=240,b=0;
 for(let i=0;i<57600;i++)if(rgba[4*i+3]>40){let x=i%240,y=Math.floor(i/240);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
 if(r-l<14||b-t<14)return null
 const bins=new Float32Array(576)
 for(let y=t;y<=b;y++)for(let x=l;x<=r;x++)bins[Math.floor((x-l)*24/(r-l+1))+24*Math.floor((y-t)*24/(b-t+1))]+=rgba[(y*240+x)*4+3]/((b-t+1)*(r-l+1))*576/255
 return bins
}
export default function Vision(){
 const canvas=useRef(null),match=useRef(null),grid=useRef(null),sample=useRef(true),active=useRef(false)
 const [label,setLabel]=useState('대기'),[more,setMore]=useState(false)
 function update(){setLabel('대기');pen(match.current).clearRect(0,0,240,240);let data=pixels(canvas.current),p=grid.current.getContext('2d');p.clearRect(0,0,240,240);if(data)data.forEach((v,i)=>{p.fillStyle='rgba(139,255,211,'+v+')';p.fillRect(i%24*10,Math.floor(i/24)*10,9,9)})}
 useEffect(()=>{draw(canvas.current,1);update()},[])
 function stroke(e,start){
 if(!start&&!active.current)return
 const c=canvas.current,p=pen(c),r=c.getBoundingClientRect(),x=240*(e.clientX-r.left)/r.width,y=240*(e.clientY-r.top)/r.height
 if(start){if(sample.current){p.clearRect(0,0,240,240);sample.current=false}active.current=true;c.setPointerCapture(e.pointerId);p.beginPath();p.moveTo(x,y);update()}else{p.lineTo(x,y);p.stroke()}
 }
 function classify(){
 const input=pixels(canvas.current);if(!input){setLabel('다시 그려 주세요');return}
 let best=Infinity,winner,angle;const sample=document.createElement('canvas');sample.width=sample.height=240;
 names.forEach((_,i)=>{for(let deg of (more?[-45,-30,-15,0,15,30,45]:[0])){draw(sample,i,deg);const vector=pixels(sample);let diff=input.reduce((sum,v,j)=>sum+(vector[j]-v)**2,0);if(diff<best){best=diff;winner=i;angle=deg}}})
 draw(match.current,winner,angle);setLabel(names[winner])
 }
 return <><div className="field"><div className="between"><span><i className="lamp"/>그림 입력</span><span className="mono">24 × 24 PX</span></div>
 <div className="pads"><div><canvas ref={canvas} width="240" height="240" aria-label="여기에 도형 그리기" onPointerDown={e=>stroke(e,true)} onPointerMove={e=>stroke(e,false)} onLostPointerCapture={()=>{active.current=false;update()}}/>직접 그리기</div><div><canvas ref={grid} width="240" height="240"/>픽셀 변환</div><div><canvas ref={match} width="240" height="240"/>가장 가까운 예시</div></div>
 <div className="readout"><b aria-live="polite">{label}</b><p>예시와 다른 모양도 세 종류 중 하나로 판단할 수 있어요.</p></div></div>
 <div className="editor"><label>예시 불러오기</label><div className="controls">{names.map((s,i)=><button key={i} onClick={()=>{sample.current=true;draw(canvas.current,i,i===2?30:0);update()}}>{s}</button>)}</div>
 <small>NEAREST NEIGHBOR</small><code>image = resize(24, 24)<br/>label = nearest(image)</code>
 <label><input type="checkbox" checked={more} onChange={e=>{setMore(e.target.checked);update()}}/>회전한 예시도 비교</label>
 <p>그림을 지운 뒤 왼쪽 칸에 한 가지 모양의 윤곽선을 그려 보세요.</p>
 <div className="between"><button className="run" onClick={classify}>이미지 분류</button><button className="erase" onClick={()=>{pen(canvas.current).clearRect(0,0,240,240);update()}}>지우기</button></div></div></>
}
