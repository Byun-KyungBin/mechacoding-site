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
 global.location={pathname:'/en',search:'?utm_source=instagram&utm_campaign=gg1&email=private'}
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
 assert.equal(m.vis_first_ig,1)
 assert.equal(m.vis_initial_g,1)
 assert.equal(m.campusg_first_ig,1)
 assert.equal(m.leads_first_ig,1)
 assert.equal(m.vis_mode_tag,1)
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
 await sourcesTest()
 if(process.argv.includes('--preview'))fs.writeFileSync('../sample-dashboard.html',html.replace('<h1>','<h1>가상 예시 · '))
 console.log('PASS 984 simulated visits, 1/7/30 day uniques, consent, 3 flush cap, idle, campaign, TTL, validation')
}
async function sourcesTest(){
 const {signals}=att
 for(const [ua,expected] of [['KAKAOTALK 11','kakao'],['Instagram 312','ig'],['NAVER(inapp; search)','naver'],['[FBAN/FBIOS]','fb'],['UnrelatedBrowser','none']]){
   assert.equal(signals('','',ua,false,'unknown','none').app,expected)
 }
 for(const key of ['gclid','gbraid','wbraid','fbclid']){
   assert.equal(signals('?'+key+'=secret','','',false,'unknown','none').mark,key==='fbclid'?'meta':'google')
 }
 assert.equal(signals('?gclid=x&fbclid=y','','',false,'unknown','none').mark,'both')
 assert.equal(signals('','https://mechacoding.kr/','',false,'unknown','none').mode,'internal')
 assert.equal(signals('','https://instagram.com/','',false,'ig','none').mode,'ref')
 assert.equal(signals('?utm_content=campus_hm','','',false,'pgg','gg1').area,'g')
 const jar=new Map(),sent=[],events=[]
 global.document={referrer:'',get cookie(){return Array.from(jar).map(x=>x.join('=')).join('; ')},
   set cookie(value){const [k,v]=value.split(';')[0].split('=');jar.set(k,v)}}
 global.fetch=async(_,opt)=>sent.push(opt.body)
 const event=(v,act,entry,resume=false)=>{
   const {pending,v:next}=att.recordVisit(v,Date.now(),entry,act)
   measure.measure(next,pending,act,0,resume)
   if(pending.length)measure.send(pending.join('.'))
   return next
 }
 const fresh=()=>({time:0,seen:[],last:0})
 location.search='?utm_source=instagram&utm_content=campus_gg&fbclid=secret'
 let v=event(fresh(),'visit','ig')
 assert.equal(jar.get('mc_first'),'ig_g')
 v=event(v,'hp','unknown');v=event(v,'ht','unknown')
 v=event(v,'gt','unknown')
 location.search='?utm_source=naver&utm_content=campus_hm&gclid=secret'
 v=event(fresh(),'visit','naver')
 assert.equal(jar.get('mc_first'),'ig_g')
 v.time-=1800001
 v=event(v,'visit','unknown',true)
 assert.match(v.context,/^ctx_ig_g_resume_none_none_u$/)
 location.search=''
 v=event(fresh(),'visit','unknown')
 v=event(v,'gp','unknown')
 assert.equal(sent.filter(x=>!x.startsWith('s.')).length,8)
 assert(!sent.join('').includes('secret'))
 for(const x of sent.filter(x=>!x.startsWith('s.'))){
   assert.equal(await send(x),204,x)
   events.push(writes.at(-1).name)
 }
 const m=aggregate(events,day,1)
 for(const [k,n] of Object.entries({visit:4,vis_first_ig:4,vis_mark_google:1,vis_mark_meta:1,vis_link_g:1,vis_link_h:1,
   unknown_same:2,unknown_resume:1,unknown_empty:1,unknown_first_ig:2,leads_first_ig:2,campush_initial_g:1,campusg_initial_g:2,
   campush_route_ig_g:1,channelhp:1,channelht:1,contact:2}))assert.equal(m[k],n,k)
 const mixed=events.concat([base+'visit.src_unknown/id',base+'visit.src_unknown.start_unknown_none_p_1_k/id'])
 const mixedStats=aggregate(mixed,day,1)
 assert.equal(mixedStats.unknown_back,1);assert.equal(mixedStats.src_unknown,4)
 const old=mixed.map(row=>row.replace(/\.ctx_[a-z_]+/g,''))
 mocks.jose=require('jose')
 const daily=load('app/api/daily-summary/daily')
 const nowReport=daily.digest(mixed,day*86400000),legacy=daily.digest(old,day*86400000)
 assert.equal(nowReport.attention,legacy.attention)
 assert.equal(nowReport.text.split('\n\n직접·출처 미상 4회')[0],legacy.text.split('\n\n직접·출처 미상 4회')[0])
 assert(nowReport.text.includes('상세 기록  전체 6회 중 4회'))
 assert(legacy.text.includes('상세 기록  전체 6회 중 0회'))
 assert(nowReport.text.includes('첫 유입 단서  인스타그램 2회'))
 assert(nowReport.text.includes('광교 상담 경로  인스타그램 1회 · 직접·출처 미상 1회'))
 const b='visit.src_unknown.start_unknown_none_p_1_k.'
 for(const bad of ['ctx_foo_u_resume_none_none_u','ctx_ig_g_empty_none_fbclid_h','ctx_ig_g_tag_none_none_h','ctx_ig_g_empty_none_none_u.ctx_ig_g_empty_none_none_u','ctx_ig_g_resume_none_google_u']){
   assert.equal(await send(b+bad),400)
 }
 const html=dashboard(mixed,day*86400000)
 assert(!/undefined|NaN|secret/.test(html))
 assert(html.includes('직접·출처 미상 4회'))
 if(process.argv.includes('--check-html'))console.log('HTML:'+Buffer.from(html).toString('base64'))
 console.log('PASS visit sources, app/browser signals, duplicate prevention, privacy, campus links, first touch, old and new digest parity')
}
run().catch(e=>{console.error(e);process.exitCode=1})
