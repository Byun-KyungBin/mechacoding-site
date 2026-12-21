const assert=require('node:assert/strict'),ts=require('typescript'),fs=require('fs'),path=require('path')
let writes=[]
const mocks={'@vercel/blob':{put:async(name,body,opts)=>writes.push({name,body,opts})}}
function load(name){
 const file=path.resolve(name)
 if(mocks[file])return mocks[file]
 const mod=mocks[file]={}
 const code=ts.transpileModule(fs.readFileSync(file+'.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText
 new Function('exports','require',code)(mod,id=>mocks[id]||load(path.resolve(path.dirname(file),id)))
 return mod
}
const met=load('app/metrics'),att=load('app/attribution')
const {aggregate,dashboard}=load('app/api/academy-report/dashboard')
const {POST}=load('app/api/interest/route')
const measure=load('app/measurement')
const day=met.kday(Date.now()),date=d=>new Date(d*86400000).toISOString().slice(0,10)
const base='counts/'+date(day)+'/'
process.env.VERCEL_ENV='production'
async function send(body,origin='https://www.mechacoding.kr'){
 const res=await POST(new Request(origin+'/api/interest',{method:'POST',body,headers:{origin,'sec-fetch-site':'same-origin','content-length':String(body.length)}}))
 return res.status
}
async function run(){
 assert.equal(met.campaign('?utm_campaign=test@email.com'),'none')
 assert.equal(met.campaign('?utm_campaign=GG2'),'gg2')
 assert.equal(met.elapsed(1000,90000,1000,0),60000)
 assert.equal(met.elapsed(1000,90000,1000,1799950),50)
 assert.equal(met.elapsed(90000,100000,1000,0),0)
 assert.equal(met.gap(day-30,day),30)
 const bad=['visit.src_ig.start_ig_abc_p_3_k','visit.start_ig_gg2_m_2_e','visit.src_ig.start_blog_gg1_p_0_k','pick2.lead_ig_gg2','s.name','s.'+'a'.repeat(24)+'_'+day+'_1_ig_none_0_1801-x-x-x-x-x_z','visit.src_ig.https://example.com/']
 for(const x of bad)assert.equal(await send(x),400)
 assert.equal(await send('visit','https://example.com'),403)
 assert.equal(writes.length,0)
 let clock=day*86400000,old=Date.now
 Date.now=()=>clock
 global.document={cookie:'',hidden:false}
 global.location={pathname:'/en',search:'?utm_campaign=gg1&email=private'}
 global.sessionStorage={setItem(){}}
 const payloads=[]
 global.fetch=async(url,opts)=>{assert.equal(opts.credentials,'omit');payloads.push(opts.body)}
 let v={time:0,seen:[],last:0}
 function event(kind,n=0){
   const next=att.recordVisit(v,clock,'ig',kind,n);v=next.v
   measure.measure(v,next.pending,kind,n)
   if(next.pending.length)measure.send(next.pending.join('.'))
 }
 event('visit')
 // Both the finder opener and its result link use .finderPrimary.
 for(const href of [null,'/en/programs#stage-2']){
   measure.interact({matches:s=>s==='.finderPrimary',closest:()=>null,getAttribute:key=>key==='href'?href:null})
 }
 clock+=15000;measure.pause();location.pathname='/programs';event('visit')
 event('trial',2);event('gp');event('gt')
 clock+=120000;measure.flush();measure.flush()
 clock+=40000;event('visit');clock+=15000;measure.flush()
 for(let i=0;i<4;i++){event('visit');clock+=1000;measure.flush()}
 assert.equal(payloads.filter(x=>x.startsWith('s.')).length,3)
 assert(!payloads.join('').includes('private'))
 for(const x of payloads)assert.equal(await send(x),204,x)
 assert.equal(writes.filter(w=>w.opts.ttlDays===30).length,3)
 assert(writes.every(w=>w.opts.access==='private'))
 const m=aggregate(writes.map(w=>w.name),day,7)
 assert.equal(m.actr2,1)
 for(const [key,value] of Object.entries({visit:1,contact:1,firstg2:1,channelgp:1,channelgt:1,nall:1,leadadgg1:1,togadgg1:1,samplesall:1,timeall:91,new:1,actt:1,seconds0:15,seconds1:76,last1:1}))assert.equal(m[key],value,key)
 document.cookie='mc_off=1';measure.send('visit');assert.equal(payloads.length,writes.length)
 Date.now=old
 const rows=[],prev=new Map(),expected=[]
 for(let d=day-40;d<=day;d++)for(let j=0;j<24;j++){
   const person=(j*7+d*9)%71
   const src=Object.keys(att.sources)[person%21]
   const ad=['gg1','hm2','none','all3'][person%4]
   const prefix='counts/'+date(d)+'/'
   const gap=met.gap(prev.get(person),d)
   prev.set(person,d);expected.push([person,d])
   rows.push(prefix+'visit.src_'+src+'.start_'+src+'_'+ad+'_m_'+gap+'_e/id')
   if(j%3===0)rows.push(prefix+'pick2.trial2/id')
   if(j%6===0)rows.push(prefix+'contact.firstg2.channelgp.via_'+src+'_gp2.lead_'+src+'_'+ad+'.camp_'+src+'_'+ad+'_g/id')
   const id=String(d*1000+j).padStart(24,'0')
   rows.push(prefix+'sample/'+id+'_'+d+'_1_'+src+'_'+ad+'_0_'+(j*9)+'-x-x-x-x-x_c2-g20-g22-t.txt')
 }
 for(const days of [1,7,30]){
   const stats=aggregate(rows,day,days)
   const uniq=new Set(expected.filter(([p,d])=>d>day-days).map(([p])=>p))
   assert.equal(stats.visit,24*days)
   assert.equal(stats.samplesall,stats.visit)
   assert.equal((stats.new||0)+(stats.return||0),uniq.size)
   assert.equal(stats.actg22,stats.visit)
   assert.equal(stats.leadall,4*days)
 }
 const html=dashboard(rows,day*86400000)
 assert(!html.includes('NaN')&&!html.includes('undefined'))
 assert(!dashboard([],day*86400000).includes('NaN'))
 if(process.argv.includes('--preview'))fs.writeFileSync('../sample-dashboard.html',html.replace('<h1>','<h1>가상 예시 · '))
 console.log('PASS 984 simulated visits, 1/7/30 day uniques, consent, 3 flush cap, idle, campaign, TTL, validation')
}
run().catch(e=>{console.error(e);process.exitCode=1})
