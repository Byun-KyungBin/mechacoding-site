const assert=require('node:assert/strict')
const ts=require('typescript'),fs=require('fs'),jose=require('jose')
function load(name,mocks={}){
 const code=ts.transpileModule(fs.readFileSync('app/'+name+'.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText
 const exports={}
 new Function('exports','require',code)(exports,id=>mocks[id]||require(id))
 return exports
}
async function main(){
 const a=load('api/academy-report/access')
 const req=new Request('https://www.mechacoding.kr/admin',{headers:{host:'www.mechacoding.kr'}})
 assert.equal(a.login(new Request('https://mechacoding.kr/admin',{headers:{host:'mechacoding.kr'}})).headers.get('location'),req.url)
 delete process.env.REPORT_GOOGLE_CLIENT_ID
 assert.equal(a.login(req).status,503)
 const sub=process.env.REPORT_GOOGLE_SUB='123456789012345678901'
 const aud=process.env.REPORT_GOOGLE_CLIENT_ID='123-test.apps.googleusercontent.com'
 const screen=a.login(req)
 const cookie=screen.headers.get('set-cookie').split(';')[0]
 const nonce=cookie.split('=')[1]
 assert.ok((await screen.text()).includes('data-nonce="'+nonce+'"'))
 const {privateKey,publicKey}=await jose.generateKeyPair('RS256')
 const now=Math.floor(Date.now()/1000)
 const origin='https://www.mechacoding.kr'
 let reads=0
 const breakdown=load('api/academy-report/breakdown',{'../../attribution':load('attribution')})
 const att=load('attribution')
 const metrics=load('metrics',{'./attribution':att})
 const dashboard=load('api/academy-report/dashboard',{'../../attribution':att,'../../metrics':metrics,'./breakdown':breakdown})
 const route=load('api/academy-report/route',{'./access':{...a,authorized:req=>a.authorized(req,async()=>publicKey)},'./dashboard':dashboard,'@vercel/blob':{list:async({prefix})=>{
  reads++
  const day=new Date(Date.now()+32400000).toISOString().slice(0,10)
  return {blobs:('counts/'+day).startsWith(prefix)?[{pathname:'counts/'+day+'/visit.pick1.contact.firstg1/id'}]:[]}
 }}})
 async function post(extra={},csrf='token',site=origin,key=privateKey){
  const credential=await new jose.SignJWT({sub,aud,nonce,email_verified:true,iss:'https://accounts.google.com',iat:now,exp:now+600,...extra}).setProtectedHeader({alg:'RS256'}).sign(key)
  const body=new URLSearchParams({credential,g_csrf_token:csrf}).toString()
  return route.POST(new Request(origin+'/api/academy-report',{method:'POST',headers:{origin:site,cookie:cookie+'; g_csrf_token=token','content-type':'application/x-www-form-urlencoded','content-length':String(body.length)},body}))
 }
 for(const x of [{sub:'other'},{aud:'other'},{azp:'other'},{iss:'other'},{email_verified:false},{nonce:'other'},{exp:now-5},{iat:now-400}])assert.equal((await post(x)).status,403)
 assert.equal((await post({},'bad')).status,403)
 assert.equal((await post({},'token','https://example.org')).status,403)
 assert.equal((await post({},'token',origin,(await jose.generateKeyPair('RS256')).privateKey)).status,403)
 assert.equal((await route.POST(new Request(origin,{method:'POST',body:'key=test&check=1'}))).status,403)
 assert.equal(reads,0)
 const report=await post()
 assert.equal(report.status,200)
 assert.match(report.headers.get('set-cookie'),/Max-Age=0/)
 const cookies=report.headers.getSetCookie()
 assert.equal(cookies.length,4)
 assert(cookies.some(c=>/^mc_off=1; Path=\/; Secure; SameSite=Lax; Domain=mechacoding.kr; Max-Age=31536000$/.test(c)))
 for(const key of ['mc_day','mc_first'])assert(cookies.some(c=>c.startsWith(key+'=;')&&c.endsWith('Max-Age=0')))
 assert(!(await post({sub:'other'})).headers.has('set-cookie'))
 assert.equal((await report.text()).match(/전체 방문<\/b><strong>1회/g).length,3)
 console.log('PASS 12 denied before reads, fail closed, owner-only opt-out on both domains, 1/7/30 day report with mock store')
}
main().catch(e=>{console.error(e);process.exitCode=1})
