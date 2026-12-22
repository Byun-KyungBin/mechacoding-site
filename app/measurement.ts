import {campaign,elapsed,gap,kday,pages,works,campaigns} from './metrics'
import {known,readContext,signals,type Visit} from './attribution'
export function blocked(){
 try{return navigator.doNotTrack==='1'||(navigator as any).globalPrivacyControl||navigator.webdriver||document.cookie.split('; ').includes('mc_off=1')}catch{return true}
}
const key='mc.summary.1'
type State={id:string;day:number;seq:number;seconds:number[];actions:string[];src:string;ad:string;grade:number;last:number}
let state:State, current=-1, tick=0, input=0, dirty=false
export function send(body:string){
 if(!blocked())fetch('/api/interest',{method:'POST',body,keepalive:true,credentials:'omit',referrerPolicy:'origin'}).catch(()=>{})
}
function previousDay(day:number){
 const m=document.cookie.match(/(?:^|; )mc_day=(\d{5})(?:;|$)/)
 document.cookie='mc_day='+day+'; Path=/; Max-Age=2592000; Secure; SameSite=Lax; Domain=mechacoding.kr'
 return document.cookie.split('; ').includes('mc_day='+day)?gap(Number(m?.[1]),day):31
}
function context(v:Visit,ad:string,resume:boolean){
 const src=v.source||'unknown'
 const {mode,app,mark,area}=signals(location.search,document.referrer||'',navigator.userAgent||'',resume,src,ad)
 let first='unknown',initial='u'
 try{
   // A fixed 30-day window, shared by www and the apex. Never store a click ID.
   const saved=document.cookie.match(/(?:^|; )mc_first=([a-z]+)_([ghu])(?:;|$)/)
   if(saved&&known(saved[1])&&!['unknown','other'].includes(saved[1])){
     first=saved[1];initial=saved[2]
   }else if(known(src)&&!['unknown','other'].includes(src)){
     first=src;initial=area
     document.cookie='mc_first='+first+'_'+initial+'; Path=/; Max-Age=2592000; Secure; SameSite=Lax; Domain=mechacoding.kr'
   }
 }catch{}
 return ['ctx',first,initial,mode,app,mark,area].join('_')
}
function advance(now:number){
 if(!state||current<0||!tick)return
 const ms=elapsed(tick,now,input,state.seconds.reduce((a,b)=>a+Math.max(0,b),0))
 if(ms){state.seconds[current]+=ms;dirty=true}
 tick=now
}
export function flush(){
 advance(Date.now())
 tick=0
 if(!state||!dirty||state.seq>=3||blocked())return
 const s=state
 const code=[s.id,s.day,++s.seq,s.src,s.ad,s.last,s.seconds.map(t=>t<0?'x':Math.floor(t/1000)).join('-'),s.actions.slice().sort().join('-')||'z'].join('_')
 dirty=false
 try{sessionStorage.setItem(key,JSON.stringify(s))}catch{}
 send('s.'+code)
}
export function measure(v:Visit,pending:string[],action:string,n:number,resume=false){
 const now=v.time,day=kday(now),fresh=pending.includes('visit')
 if(fresh){
   if(state)flush()
   const ad=v.campaign=resume?'none':campaign(location.search)
   const device=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent)?'m':'p'
   const lang=/^\/en(?:\/|$)/.test(location.pathname)?'e':'k'
   pending.push(['start',v.source,ad,device,previousDay(day),lang].join('_'))
   v.context=context(v,ad,resume)
   pending.push(v.context)
   state={id:Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join(''),day,seq:0,seconds:pages.map(()=>-1),actions:[],src:v.source!,ad,grade:0,last:0}
   dirty=true
 }else if(!state){
   try{const s=JSON.parse(sessionStorage.getItem(key)||'null');if(s?.day===day&&s.src===v.source&&s.ad===v.campaign)state=s}catch{}
 }
 if(!fresh&&v.source&&campaigns.includes(v.campaign!)){
   if(pending.includes('contact'))pending.push('lead_'+v.source+'_'+v.campaign)
   if(pending.some(k=>k.startsWith('first')))pending.push('camp_'+v.source+'_'+v.campaign+'_'+action[0])
   if(v.context&&readContext(v.context)&&pending.some(k=>k.startsWith('camp_')))pending.push(v.context)
 }
 advance(now)
 current=pages.indexOf(location.pathname.replace(/^\/en(?=\/|$)/,'')||'/')
 if(!state||current<0)return
 if(state.last!==current)dirty=true
 state.last=current
 state.seconds[current]=Math.max(0,state.seconds[current])
 if(!tick||action==='visit')input=now
 tick=now
 if(n>=1&&n<=7){
   flag('c'+n)
   if(state.grade)flag('g'+state.grade+n)
 }
 if(action==='trial')flag('t')
}
function flag(label:string){
 if(state&&!state.actions.includes(label)){state.actions.push(label);dirty=true}
}
export function interact(item:Element){
 const href=item.getAttribute('href')||''
 if(item.matches('.schoolGrades button')&&state){
   state.grade=item.getAttribute('aria-pressed')==='true'?0:Array.from(document.querySelectorAll('.schoolGrades button')).indexOf(item)+1
   if(state.grade)flag('g'+state.grade+'0')
 }
 if(item.matches('.finderPrimary') && /#stage-[1-7]$/.test(href))flag('r'+href.slice(-1))
 if(item.matches('.stage-card .mcHighlight button')&&/^(Play|재생)/.test(item.getAttribute('aria-label')||''))flag('f'+item.closest('.stage-card')!.id.slice(-1))
 const work=works.indexOf(item.closest('.robotArchive article')?.id||href.split('#')[1])
 if(work>=0){
   flag('w'+work)
   if(item.matches('.fullDemo')||item.matches('.clipSwitch')&&/^(Play|미리보기 재생)/.test(item.getAttribute('aria-label')||''))flag('v'+work)
   if(item.closest('.workText')&&item.matches('button,input'))flag('d'+work)
 }
 if(/^#course-\d+$/.test(href)&&item.closest('.journey'))flag('l'+Math.floor(+href.slice(8)/4))
 if(item.closest('.game')||item.matches('button.run'))flag('a')
 if(item.matches('.campusMobile nav button'))flag(item===document.querySelector('.campusMobile nav button')?'bg':'bh')
}
export function activity(){
 if(document.hidden||!tick)return
 const now=Date.now()
 advance(now)
 input=now
}
export function pause(){advance(Date.now());tick=0}
