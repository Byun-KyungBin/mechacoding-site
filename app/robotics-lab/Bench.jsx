import LabView from '@/app/projects/LabView'
import {useMotion} from './motion'
import {useState} from 'react'
import {pidRun,tip,gear} from './models'
const mint='#79f4cd',gold='#ffc457',round=n=>Math.round(n*100)/100
export function model(id,k,a,b){
 const pick=(...xs)=>xs[k]
 let controls,task,read,hint,ok,art,payload
 const pair=(x,y)=>controls=y?[x,y]:[x]
 const scale=(target,val,max)=> <g><rect x="30" y="125" width="420" height="40" fill="#314955" rx="10"/><rect x="30" y="125" width={420*val/max} height="40" fill={gold} rx="10"/><path d={'M'+(30+420*target/max)+' 96v96'} stroke={mint} strokeWidth="6"/></g>
 if(id===6){
 pair(['지름 (cm)',2,10],['회전 수',1,5])
 let t=pick(6,16,35),n=a*b
 task='약 '+round(t*Math.PI)+' cm 이동하세요. 한 바퀴는 지름의 약 3.14배예요.'
 read=round(n*Math.PI)+' cm 이동';ok=n===t;hint=n<t?'더 멀리 가려면 지름이나 회전 수를 늘려요.':'너무 멀어요. 더 작은 바퀴를 써 보세요.'
 art=<>{scale(t,n,50)}<circle cx={30+8.4*n} cy="90" r={a*3} fill="none" stroke="#fff" strokeWidth="5"/><path d={`M${30+8.4*n} 90l${a*3*Math.sin(2*Math.PI*b)} ${-a*3*Math.cos(2*Math.PI*b)}`} stroke="white" strokeWidth="3"/></>
 }else if(id===9){
 pair(['입력 톱니',12,36,6],['출력 톱니',12,36,6])
 let t=pick(2,1.5,3),r=b/a
 task='토크 '+t+'배 이상, 속도 '+60/t+' rpm 이상을 동시에 맞추세요. 입력은 60 rpm입니다.'
 read='힘'+' ×'+round(r)+' · '+round(60/r)+' rpm';ok=r===t;hint=r<t?'출력 기어 비율을 키워 힘을 늘려요.':'출력 기어 비율을 줄여 속도를 높여요.'
 art=[a,b].map((n,j)=><g className="gearc" key={j} transform={'translate('+(240+(j?a:-b)*2.7)+' 145) scale(.806)'}><polygon key={n} className="teeth" points={gear(n)} fill={j?mint:gold}><animateTransform attributeName="transform" type="rotate" from={'0'} to={j?'-360':'360'} dur={(j?r:1)*4+'s'} repeatCount="indefinite"/></polygon><circle r="12" fill="#15262d"/></g>)
 }else if(id===10){
 pair(['반복 횟수',3,8],['회전각 (°)',30,120,5])
 let t=pick(4,6,8),x=174,y=72,pts=[[x,y]]
 for(let j=0;j<a;j++){x+=66*Math.cos(j*b*Math.PI/180);y+=66*Math.sin(j*b*Math.PI/180);pts.push([x,y])}
 task='정'+t+'각형을 한 번만 그리세요. 매번 같은 거리만큼 전진하고 돌아요.'
 payload=pts;read=a+'회 × '+b+'° = '+a*b+'°';ok=a===t&&a*b===360;hint=a!==t?'변의 개수만큼 반복해요.':'회전각의 합을 360°로 맞춰요.'
 art=<g transform={"translate(240 145) scale("+Math.min(1,400/(Math.max(...pts.map(p=>p[0]))-Math.min(...pts.map(p=>p[0]))),245/(Math.max(...pts.map(p=>p[1]))-Math.min(...pts.map(p=>p[1]))))+") translate("+(-(Math.max(...pts.map(p=>p[0]))+Math.min(...pts.map(p=>p[0])))/2)+" "+(-(Math.max(...pts.map(p=>p[1]))+Math.min(...pts.map(p=>p[1])))/2)+")"}><circle cx="174" cy="72" r="15" stroke="white" fill="none" strokeWidth="2"/><polyline points={pts.join(' ')} fill="none" stroke={mint} strokeWidth="5"/><circle cx={x} cy={y} r="9" fill={gold}/></g>
 }else if(id===12||id===21){
 let arm=id===21
 if(arm)pair(['어깨 각도',0,90,5],['팔꿈치 굽힘',0,120,5]);else pair(['X',0,10],['Y',0,8])
 let [x,y]=arm?tip(a,b):[a,b],[u,v]=arm?tip(pick(30,55,70),pick(30,60,95)):[[4,3],[8,6],[3,7]][k],r=arm?6:24,X=n=>135+n*r,Y=n=>215-n*r
 if(arm)Y=n=>167-n*6
 task='집게를 ('+round(u)+', '+round(v)+')에 맞추세요.'+(arm?' 팔 길이는 15와 10, 허용 오차는 0.5입니다.':' 왼쪽 아래가 (0, 0)입니다.')
 payload=[x,y,u,v];let err=Math.hypot(x-u,y-v)
 ok=err<=.5;read='('+round(x)+', '+round(y)+') · 오차 '+round(err);hint=arm?'어깨는 두 팔을 함께 돌리고 팔꿈치는 끝부분을 아래로 굽혀요.':'오른쪽은 X 증가, 위쪽은 Y 증가예요.'
 art=<>{!arm&&Array.from({length:99},(_,i)=><circle key={i} cx={X(i%11)} cy={Y(Math.floor(i/11))} r="2" fill="#78909c"/>)}<path d={arm?"M135 5V215H430":"M135 5V215H430"} fill="none" stroke="#82949d"/><circle cx={X(u)} cy={Y(v)} r="14" fill="none" stroke={mint} strokeWidth="4"/><polyline points={[[135,Y(0)],arm?[X(15*Math.cos(a*Math.PI/180)),Y(15*Math.sin(a*Math.PI/180))]:[X(x),215],[X(x),Y(y)]].join(' ')} stroke="white" strokeWidth="7" fill="none"/><circle cx={X(x)} cy={Y(y)} r="9" fill={gold}/></>
 }else if(id===13){
 pair(['별 한 개 점수',1,8],['완주 보너스',0,4])
 let stars=k+3,t=pick(10,23,37),n=a*stars+b
 task='별 '+stars+'개와 보너스 한 번으로 '+t+'점을 만드세요.'
 read=stars+' × '+a+' + '+b+' = '+n+'점';ok=t===n;hint='별 점수를 먼저 곱하고 남은 점수를 보너스로 채워요.'
 art=<>{scale(t,n,44)}<text x="240" y="80" fill={gold} fontSize="36" textAnchor="middle">{'★'.repeat(stars)}</text></>
 }else if(id===15){
 pair(['더할 보정값 (cm)',-10,10])
 let t=pick(20,35,52),m=t+pick(4,-6,9)
 task='실제 거리 '+t+' cm, 센서 표시 '+m+' cm. 표시를 바로잡으세요.'
 ok=m+a===t;read='보정 후 '+(m+a)+' cm';hint='실제 거리에서 센서 표시값을 빼 보세요.'
 art=scale(t,m+a,75)
 }else if(id===17){
 pair(['P · 비례',1,20],['D · 미분',0,10])
 let pts=pidRun(a,.2,b),peak=Math.max(...pts),time=pick(3,2,1.3),err=Math.max(...pts.slice(time*100).map(x=>Math.abs(x-1)))
 task=time+'초 이후 오차 5% 이내, 최고 위치 1.10 이하로 맞추세요. 목표 1, I = 0.2.'
 payload=pts.filter((_,i)=>i%10===0);ok=peak<=1.1&&err<=.05;read='최고 '+round(peak)+' · 이후 최대 오차 '+round(err*100)+'%';hint=peak>1.1?'지나쳐요. D를 키워 진동을 줄여 보세요.':'P를 높이거나 D를 조정해 더 빨리 접근해 보세요.'
 art=<><rect x={20+time*440/6} y="92.5" width={440-time*440/6} height="15" fill={mint} opacity=".38"/><text x="23" y="25" fontSize="16" fill={mint}>±5% · {time}s</text><path d={'M20 100H460 M'+(20+time*440/6)+' 30V260'} stroke={mint} strokeDasharray="6 4" fill="none"/><polyline points={pts.map((x,j)=>[20+j*440/600,250-150*x]).join(' ')} fill="none" stroke={gold} strokeWidth="4"/></>
 }else if(id===18){
 pair(['오른쪽 힘 (N)',1,8],['축까지 거리 (m)',1,8])
 let t=pick(6,20,42),n=a*b
 task='왼쪽 '+t/2+' N × 2 m와 균형을 맞추세요.'
 read=t+' N·m  /  '+n+' N·m';ok=t===n;hint='오른쪽 힘과 거리의 곱을 왼쪽과 같게 만들어요.'
 art=<><path d="M240 146l-30 65h60Z" fill="white"/><g transform={'rotate('+Math.tanh((n-t)/3)*13+' 240 146)'}><path d="M45 146H435" stroke="white" strokeWidth="8"/><circle cx="196" cy={140-4*Math.sqrt(t/2)} r={4*Math.sqrt(t/2)} fill={mint}/><circle cx={240+22*b} cy={140-4*Math.sqrt(a)} r={4*Math.sqrt(a)} fill={gold}/></g></>
 }else if(id===19){
 pair(['밝기 기준',0,255,5])
 let low=pick(30,90,150),hi=pick(200,155,175)
 task='기준 이상인 픽셀만 켜서 오른쪽에 십자 모양을 만드세요. 배경 최대 '+low+', 물체 최소 '+hi+'.'
 ok=a>low&&a<=hi;read='밝기 ≥ '+a;hint=a<=low?'배경도 켜졌어요. 기준을 올리세요.':'물체의 어두운 부분이 빠졌어요.'
 art=[0,1].map(j=>Array.from({length:25},(_,i)=>{let n=i%5===2||Math.floor(i/5)===2?hi+i%3*10:low-i%3*10;if(j)n=n>=a?255:0;return <rect className="pixel" key={i} x={35+j*225+i%5*36} y={50+Math.floor(i/5)*36} width="34" height="34" fill={'rgb('+[n,n,n]+')'}/>} ))
 }else if(id===22){
 pair(['A 비중 (%)',0,100,5])
 let v=pick(1,4,1),w=pick(1,1,9),p=a/100
 task='A(10 m) 분산 '+v+', B(14 m) 분산 '+w+'. 두 센서가 독립이고 편향이 없을 때 분산을 최소화하세요.'
 ok=a===100*w/(v+w);read=round(14-4*p)+' m · 분산 '+round(v*p*p+w*(1-p)**2);hint='A 비중은 B 분산 ÷ 두 분산의 합이에요.'
 art=<><rect x="40" y="112" width="400" height="50" fill={gold}/><rect x="40" y="112" width={4*a} height="50" fill={mint}/><text x="40" y="90" fill="white" fontSize="22">A {a}%　 B {100-a}%</text></>
 }else{
 pair(['불량 판정 기준 (%)',0,100,5])
 let data=[10,25,40,55,70,85],truth=k===0?[0,0,0,1,1,1]:[0,0,1,0,1,1],fn=pick(1,4,1),fp=pick(1,1,5)
 let loss=t=>data.reduce((s,x,i)=>s+(x>=t?(truth[i]?0:fp):truth[i]*fn),0),best=Math.min(...data.map(loss),loss(100))
 task='기준 이상이면 불량. 불량 누락 비용 '+fn+', 정상 오판 비용 '+fp+'. 총비용을 '+best+'까지 줄이세요. 주황 막대가 실제 불량입니다.'
 ok=loss(a)===best;read='총비용 '+loss(a);hint='선 위와 선에 걸린 막대는 불량으로 판정해요. 틀린 막대마다 비용을 더하세요.'
 art=<>{data.map((n,j)=><g key={j}><rect x={40+j*70} y={235-n*2} width="40" height={n*2} fill={truth[j]?gold:mint}/>{(n>=a)!==Boolean(truth[j])&&<text x={60+j*70} y="44" textAnchor="middle" fill="#ff896f" fontSize="22">×</text>}<text x={48+j*70} y="263" fill="white" fontSize="19">{n}</text></g>)}<path stroke="white" strokeWidth="3" d={'M20 '+(235-2*a)+'H460'}/></>
 }
 return {controls,art,ok,read,task,hint,payload}
}


const briefing={
 6:'바퀴를 키우거나 더 많이 돌려 노란 막대 끝을 세로선에 맞추세요.',
 9:'리프트가 무거운 짐을 들어야 합니다. 출력 기어가 커지면 힘은 늘지만 속도는 줄어듭니다.',
 10:'한 변을 그릴 때마다 같은 각도로 돌아요. 마지막에 흰 출발점으로 돌아오는지 확인하세요.',
 12:'왼쪽 아래에서 오른쪽으로 X칸, 위로 Y칸 이동합니다. 노란 점을 초록 원에 맞추세요.',
 13:'별을 하나 더 얻을 때마다 점수가 늘어납니다. 보너스는 마지막에 한 번만 더합니다.',
 15:'센서가 실제보다 크게 읽으면 빼고, 작게 읽으면 더합니다.',
 17:'목표를 조금 지나쳐도 괜찮습니다. P로 접근 속도를 높이고 D로 흔들림을 줄여 초록 띠 안에 머물게 하세요.',
 18:'받침점에서 멀수록 같은 힘으로도 더 크게 돌릴 수 있습니다. 양쪽의 힘 × 거리를 같게 맞추세요.',
 19:'왼쪽은 원본, 오른쪽은 카메라가 남긴 부분입니다. 밝기 기준을 바꿔 배경을 지워 보세요.',
 21:'팔꿈치를 굽혀 팔이 뻗는 거리를 맞춘 뒤 어깨를 돌려 노란 점을 초록 원의 중심에 맞추세요.',
 22:'분산은 측정값이 흩어진 정도입니다. 덜 흔들리는 센서에 더 큰 비중을 주고, 두 센서의 분산이 같으면 절반씩 섞으세요.',
 23:'공장 검사에서 ×는 잘못 판정한 제품입니다. 불량을 놓치는 비용과 정상 제품을 버리는 비용을 비교하세요.'
}
export function Bench({id,k,win}){
 const init=model(id,k,10,10).controls.map(([_,min])=>min)
 const [vals,set]=useState(init),[last,store]=useState(null),[help,toggle]=useState(false)
 const {controls,art:raw,ok,read,task,hint,payload}=model(id,k,...vals)
 const [a,b]=useMotion(vals[0],vals[1])
 const art=[9,19,23].includes(id)?raw:model(id,k,[10,13].includes(id)?vals[0]:a,b).art
 const [x,y]=vals
 const delta=(d)=>d>0?'+'+round(d):String(round(d))
 let metric=''
 if(id===6)metric='Δ '+delta((x*y-[6,16,35][k])*Math.PI)+' cm'
 if(id===9)metric='힘'+' '+(y/x>=[2,1.5,3][k]?'✓':'↓')+'   ·   '+'속도'+' '+(y/x<=[2,1.5,3][k]?'✓':'↓')
 if(id===10)metric='Δ '+delta(x*y-360)+'°'
 if(id===12)metric='X '+delta(x-[4,8,3][k])+'   Y '+delta(y-[3,6,7][k])
 if(id===13)metric='Δ '+delta((3+k)*x+y-[10,23,37][k])
 if(id===15)metric='Δ '+delta(x+[4,-6,9][k])+' cm'
 if(id===17)metric='P '+x+'   D '+y
 if(id===18)metric='Δ '+delta(x*y-[6,20,42][k])+' N·m'
 if(id===19)metric='기준'+' '+x
 if(id===21)metric='허용 오차'+' 0.5'
 if(id===22)metric='A '+x+'%   B '+(100-x)+'%'
 if(id===23)metric='불량 기준'+' ≥ '+x+'%'
 function adjust(i,n){set(vals.map((v,j)=>i===j?n:v))}
 return <><div className="stage">
 <div className="labHUD"><span>{'0'+(k+1)} / 03</span><strong>{metric}</strong></div>
 <LabView en={false} data={{id,k,a:x,b:y,payload}}><svg viewBox="0 0 480 290">{art}</svg></LabView><p aria-live="polite">{read}</p>
 {last&&<div className="labRef">A · {last.read}</div>}
 </div><div className="tools">
 <b>{task}</b>
 <div className="labExplain">{briefing[id]}</div>
 {controls.map(([name,min,max,step=1],i)=><div className="labDial" key={name}>
 <div>{name}<strong>{vals[i]}</strong></div>
 <div><button disabled={vals[i]<=min} aria-label={name+' −'+step} onClick={()=>adjust(i,vals[i]-step)}>−</button>
 <input type="range" aria-label={name} min={min} max={max} step={step} value={vals[i]} onChange={e=>adjust(i,+e.target.value)}/>
 <button disabled={vals[i]>=max} aria-label={name+' +'+step} onClick={()=>adjust(i,vals[i]+step)}>+</button></div></div>)}
 <output className="dialResult">{read}</output>
 <div className="labActions">
 <button onClick={()=>store({vals,read})}>{last?'기준 갱신':'비교값 저장'}</button>
 {last&&<button onClick={()=>set(last.vals)}>복원</button>}
 <button onClick={()=>{set(init);toggle(false)}}>초기화</button>
 </div>
 {last&&<small className="labCompare">A · {last.vals.join(' / ')} → {last.read}<br/>B · {vals.join(' / ')} → {read}</small>}
 <button className={ok?'go labReady':'go'} onClick={()=>ok?win():toggle(!help)}>{ok?'✓ 목표 달성 · 결과 보기':help?'힌트 닫기':'조정 방향 보기'}</button>
 {help&&!ok&&<div className="labExplain" role="status">{hint}</div>}
 </div></>
}
