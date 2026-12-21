const assert=require('node:assert/strict'),ts=require('typescript'),fs=require('fs'),path=require('path'),jose=require('jose')
let reads=0,fail=false
const mocks={jose,'@vercel/blob':{list:async({prefix,cursor})=>{
 reads++
 if(fail)throw Error('not for client')
 return cursor?{blobs:[],hasMore:false}:{blobs:[{pathname:prefix+'visit.src_ig/id'}],hasMore:true,cursor:'next'}
}}}
function load(name){
 const file=path.resolve(name)
 if(mocks[file])return mocks[file]
 const mod=mocks[file]={}
 const code=ts.transpileModule(fs.readFileSync(file+'.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText
 new Function('exports','require',code)(mod,id=>mocks[id]||load(path.resolve(path.dirname(file),id)))
 return mod
}
async function run(){
 const sub=process.env.REPORT_GOOGLE_SUB='123456789012345678901'
 const aud='755120666350-okftoai7au5hjmhvcl9jcvrn688i7h3i.apps.googleusercontent.com'
 const d=load('app/api/daily-summary/daily'),check=d.allowed
 const pair=await jose.generateKeyPair('RS256')
 d.allowed=req=>check(req,async()=>pair.publicKey)
 const {POST}=load('app/api/daily-summary/route')
 const now=Math.floor(Date.now()/1000)
 async function post(extra={}){
 const t=await new jose.SignJWT({sub,aud,iss:'https://accounts.google.com',iat:now,exp:now+3600,...extra}).setProtectedHeader({alg:'RS256'}).sign(pair.privateKey)
 return POST(new Request('https://www.mechacoding.kr/api/daily-summary',{method:'POST',headers:{authorization:'Bearer '+t}}))
 }
 for(const x of [{aud:'web'},{sub:'other'},{exp:now-2},{iss:'other'},{azp:'wrong'}])assert.equal((await post(x)).status,403)
 assert.equal(reads,0)
 const result=await post()
 assert.equal(result.status,200);assert.equal(reads,2)
 assert.match(result.headers.get('cache-control'),/no-store/)
 assert.match((await result.json()).text,/인스타그램/)
 fail=true;assert.equal((await post()).status,503)
 const stamp=Date.UTC(2026,11,21,23),day=Math.floor(stamp/86400000)
 const rows=['visit.src_ig.start_ig_none_m_30_k/abc','visit.src_pgg.start_pgg_none_p_0_k/id','firsth2.channelht.contact/id','firstg0.channelgp.contact/id','sample/'+('a'.repeat(24))+'_'+day+'_1_ig_none_0_75-x-x-x-x-x_z.txt'].map(k=>'counts/2026-12-21/'+k)
 const report=d.digest(rows,stamp)
 assert.equal(report.attention,false)
 for(const value of ['1분 15초','1명','플레이스 광교','톡톡 1','전화 1'])assert(report.text.includes(value))
 assert(!report.html.includes('a'.repeat(24)))
 assert(d.digest([],stamp).attention)
 assert(d.digest(rows.concat('counts/2026-12-21/contact/id'),stamp).attention)
 console.log('PASS owner, rejected claims, pagination, store failure, daily totals, missing records, anomalies')
}
run().catch(e=>{console.error(e);process.exitCode=1})
