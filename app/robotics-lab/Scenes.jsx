import {useMotion} from './motion'
import {defs,chassis} from './art'
import {pathY,tip,goal,gear,rad} from './models'
const mint='#8bffd3',metal='url(#body)'
const curve=Array.from({length:350},(_,i)=>(30+2*i)+','+pathY(30+2*i)).join(' ')
function Cog({x,n,angle,accent}){
 const r=n*3.35;
 return <g transform={'translate('+x+' 155) rotate('+angle+')'}>
 <polygon points={gear(n)} fill={accent?mint:metal} stroke="#121820" strokeWidth="1"/>
 <circle r={r*.76} fill="#212831"/><circle r={r*.55} fill="none" stroke={accent?mint:'#bec5ce'} strokeWidth={r*.39} strokeDasharray={r*.288+' '+r*.288}/>
 <circle r={r*.32} fill={metal}/><circle r={r*.15} fill="#11151b"/><path d={'M'+(r*.7)+' 0h'+r*.28} stroke="#ff6748" strokeWidth="6"/>
 </g>
}
function joint(cx,cy,r){return <g><circle cx={cx} cy={cy} r={r} fill={metal}/><circle cx={cx} cy={cy} r={r*.66} fill="#23282d"/><circle cx={cx} cy={cy} r={r*.3} fill="#b7c0c7"/></g>}
export default function Scene({id,a,b,t,dist,f,points}){
 const eased=useMotion(id===3?a:0,id===3?b:0)
 if(id===3)[a,b]=eased
 const x=680-8*dist,rot=(x-200)/31/rad,center=380+(a-b)*3.35;
 const [u,v]=tip(a,b),X=350+u*6.3,Y=178-v*6.3,elbow=[350+94.5*Math.cos(a*rad),178-94.5*Math.sin(a*rad)]
 const hi=id===4?Math.max(2,Math.ceil(Math.max(...points)*2)/2):2,lo=id===4?Math.min(0,Math.floor(Math.min(...points)*2)/2):0
 const py=n=>295-250*(n-lo)/(hi-lo),idx=Math.min(600,Math.floor(t*100))
 return <svg className="diagram" viewBox="0 0 760 360" aria-hidden="true" fill="white" fontSize="19">
 <defs dangerouslySetInnerHTML={{__html:defs}}/><rect width="760" height="360" fill="url(#mesh)"/>
 {id===0&&<g transform="translate(0 28)">
 <rect y="230" width="760" height="70" fill="url(#floor)"/><path d="M0 230H760" stroke="#aaa"/>
 <rect x="680" y="46" width="36" height="184" fill="url(#stripes)"/><path d="M680 46V230" stroke="white" strokeWidth="3"/>
 <rect x="600" y="62" width="80" height="168" fill={mint} opacity=".06"/><path d="M600 63V230" stroke={mint} strokeWidth="2" strokeDasharray="5 5"/><text x="600" y="42" fill={mint} textAnchor="middle">목표 10cm</text>
 {Array.from({length:13},(_,i)=><g key={i} transform={'translate('+(680-i*40)+' 232)'}><path d={i%2?'M0 0v6':'M0 0v12'} stroke="#aaa"/>{i%2===0&&<text y="35" textAnchor="middle" fill="#c0c7ce">{i*5}</text>}</g>)}
 <path d={'M'+x+' 162H680'} stroke={mint} strokeDasharray="6 5" strokeWidth="2"/>
 <g transform={'translate('+x+' 0)'}><g dangerouslySetInnerHTML={{__html:chassis}}/>{[-119,-40].map(p=><use key={p} href="#tire" transform={'translate('+p+' 199) rotate('+rot+')'}/>)}</g>
 <path d={'M'+x+' 95v10m0 -5H680m0 -5v10'} fill="none" stroke="white"/><text x={(680+x)/2} y="84" textAnchor="middle">{dist.toFixed(0)} cm</text></g>}
 {id===1&&<g transform="translate(0 27)">
 <polyline points={curve} fill="none" stroke="#68727c" strokeWidth="19" strokeLinecap="round"/><polyline points={curve} fill="none" stroke="white" strokeWidth="4"/>
 <path d="M700 87v119" stroke={mint} strokeDasharray="6 4" strokeWidth="4"/><text x="700" y="70" textAnchor="middle" fill={mint}>FINISH</text>
 <g transform={'translate('+f.x+' '+f.y+') rotate('+f.a/rad+')'}>{[-23,13].map(j=><rect key={j} x="-21" y={j} width="38" height="10" rx="4" fill="#070809" stroke="#888"/>)}
 <rect x="-28" y="-17" width="56" height="34" rx="8" fill={metal}/><rect x="-18" y="-11" width="22" height="22" rx="5" fill="#15181c"/><path d="M10 -7L20 0L10 7Z" fill="#111"/><path d="M28 0H50" stroke={mint} strokeWidth="3"/></g>
 <path d={'M'+f.dx+' '+(f.dy-40)+'v80'} stroke={f.lost?'#ff8469':mint} strokeWidth="6"/><circle cx={f.dx} cy={pathY(f.dx)} r="6" fill="#fff"/>
 <text x="380" y="300" textAnchor="middle" fill={mint}>센서 범위 ±4 cm</text></g>}
 {id===2&&<><Cog x={center-a*3.35} n={a} angle={360*t}/><Cog x={center+b*3.35} n={b} angle={180+180/b-360*t*a/b} accent/>
 <text x="240" y="329" textAnchor="middle">입력　{a}T　↻</text><text x="520" y="329" textAnchor="middle" fill={mint}>출력　{b}T　↺</text></>}
 {id===3&&<><circle cx="350" cy="178" r="157.5" stroke="#999" fill="none" strokeDasharray="4 7"/><path d="M100 178H620M350 15V340" stroke="#ffffff44"/>
 <path d={'M350 178L'+elbow.join(' ')+'L'+X+' '+Y} stroke="#0d0f14" strokeWidth="31" fill="none"/><path d={'M350 178L'+elbow.join(' ')+'L'+X+' '+Y} stroke="#c4cbd1" strokeWidth="23" fill="none"/>
 {joint(350,178,31)}{joint(...elbow,21)}<g transform={'translate('+X+' '+Y+') rotate('+(b-a)+')'}><path d="M-8 0L0 -15H15M-8 0L0 15H15" fill="none" stroke="#dce2e9" strokeWidth="6"/><circle r="5" fill="#ff8e50"/></g>
 <circle cx={350+goal[0]*6.3} cy={178-goal[1]*6.3} r="10" fill="#8bffd329" stroke={mint} strokeWidth="3"/><text x="498" y="111" fill={mint}>목표</text><text x="48" y="310">15 cm + 10 cm</text></>}
 {id===4&&<><path d="M65 35V295H718" stroke="#afb8bf" fill="none"/><path d={'M65 '+py(1)+'H718'} stroke={mint} strokeDasharray="8 6" strokeWidth="2"/><text x="712" y={py(1)-12} fill={mint} textAnchor="end">목표 1</text>
 {[lo,1,hi].map(y=><text key={y} x="51" y={py(y)+6} textAnchor="end">{y}</text>)}{[0,1,2,3,4,5,6].map(j=><text key={j} x={65+107*j} y="327" textAnchor="middle">{j}s</text>)}
 <polyline points={points.slice(0,idx+1).map((n,i)=>(65+i*1.07)+','+py(n)).join(' ')} fill="none" stroke="#fff" strokeWidth="4"/><circle cx={65+1.07*idx} cy={py(points[idx])} r="7" fill={mint}/></>}
 </svg>
}
