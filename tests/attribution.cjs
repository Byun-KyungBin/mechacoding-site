// node tests/attribution.cjs — no network, no storage and no production credentials.
const assert=require('node:assert/strict')
const ts=require('typescript'),fs=require('node:fs'),path=require('node:path')
const modules={}
function load(file){
  const id=path.resolve(file)
  if(modules[id])return modules[id]
  const output=ts.transpileModule(fs.readFileSync(id+'.ts','utf8'),{
    compilerOptions:{target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.CommonJS}
  }).outputText
  const result=modules[id]={}
  new Function('exports','require',output)(result,s=>{
    if(!s.startsWith('.'))throw Error('Unexpected dependency '+s)
    return load(path.resolve(path.dirname(id),s))
  })
  return result
}
const {recordVisit,classify,validBatch,short,sources}=load('app/attribution')
const {breakdown}=load('app/api/academy-report/breakdown')
const {GET}=load('app/go/[code]/route')
const go=code=>GET(null,{params:{code}})
for(const [code,key] of Object.entries(short)){
  assert.equal(classify(go(code).headers.get('Location').slice(1),''),key)
}
assert.equal(go('https://example.com').status,404)
assert.equal(go('constructor').status,404)
assert.equal(classify('?utm_source=instagram','https://m.blog.naver.com'),'ig')
assert.equal(classify('','https://m.blog.naver.com/a?name=x'),'blog')
assert.equal(classify('','https://m.search.naver.com/'),'search')
assert.equal(classify('','https://www.mechacoding.kr/contact'),'unknown')
assert.equal(classify('','https://notinstagram.com'),'other')
assert.equal(classify('?utm_source=not-a-name',''),'unknown')
assert.equal(validBatch(['visit','src_custom']),false)
assert.equal(validBatch(['via_ig_gp2']),false)
assert.equal(validBatch(['channelgp','via_ig_ht1']),false)
assert.equal(validBatch(['visit','src_ig','channelgp','via_blog_gp1']),false)
assert.equal(validBatch(['visit','pick1','trial1']),true)
const init=()=>({seen:[],last:0,time:0})
const start=Date.UTC(2026,11,19,0)
let cases=0
for(const src of Object.keys(sources))for(let i=0;i<=7;i++)for(const ch of ['gp','gt','hp','ht']){
  let v=init()
  if(i)v=recordVisit(v,start,src,'trial',i).v
  const {pending}=recordVisit(v,start,src,ch)
  // A fresh visit returns a new value.
  assert(validBatch(pending))
  assert(pending.join('.').length<=90)
  assert(pending.includes('via_'+src+'_'+ch+i))
  cases++
}
const stats={}
let visit=init()
function event(action,n=0,t=start){
  const {v,pending}=recordVisit(visit,t,'ig',action,n)
  visit=v
  if(pending.length)assert(validBatch(pending))
  pending.forEach(k=>stats[k]=(stats[k]||0)+1)
  return pending
}
event('visit');event('pick',2);event('gp');event('pick',5)
assert.deepEqual(event('gp'),[])
event('gt');event('ht')
assert.equal(stats.firstg2,1)
assert.equal(stats.via_ig_gp2,1)
assert.equal(stats.via_ig_gt5,1)
assert.equal(stats.via_ig_ht5,1)
assert.equal(stats.contact,1)
const markup=breakdown(stats,['','1','2','3','4','5','6','7'])
assert(markup.includes('인스타그램</td><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td>'))
assert(breakdown({visit:9,channelgp:1},['']).includes('분류 제외 9회'))
assert(event('gp',0,start+1800000).includes('via_ig_gp0'))
const midnight=Date.UTC(2026,11,19,15)
event('pick',3,midnight-1)
assert(event('ht',0,midnight).includes('via_ig_ht0'))
console.log('PASS',cases,'source/course/channel combinations, redirects, old records, duplicates, clock and validation')

