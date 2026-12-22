import {dashboard} from './dashboard'
import {list} from '@vercel/blob'
import {authorized,expire,login} from './access'
export const dynamic='force-dynamic'
export const preferredRegion='icn1'
export const maxDuration=30
const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'"}
export function GET(req:Request){return login(req)}
export async function POST(req:Request){
 if(!await authorized(req)){
   return new Response('<meta charset="utf-8"><p>계정 또는 로그인 시간이 유효하지 않습니다.</p><a href="/admin">다시 로그인</a>',{status:403,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}})
 }
 const now=Date.now()+32400000
 const date=(i:number)=>new Date(now-i*86400000).toISOString().slice(0,10)
 const oldest=date(29),latest=date(0)
 const rows:string[]=[]
 const months=new Set(Array.from({length:30},(_,i)=>date(i).slice(0,7)))
 for(const month of Array.from(months)){
  let cursor:string|undefined
  do{
   const res=await list({prefix:'counts/'+month,limit:1000,cursor})
   for(const b of res.blobs){
    const day=b.pathname.split('/')[1]
    if(day>=oldest&&day<=latest)rows.push(b.pathname)
   }
   cursor=res.hasMore?res.cursor:undefined
  }while(cursor)
 }
 const html=dashboard(rows,now)
 const response=new Response(html,{headers:{...headers,'Set-Cookie':expire,'Content-Type':'text/html; charset=utf-8'}})
 // Reuse the public opt-out flag. It grants no privileges or identity.
 const scope='; Path=/; Secure; SameSite=Lax; Domain=mechacoding.kr; Max-Age='
 response.headers.append('Set-Cookie','mc_off=1'+scope+'31536000')
 for(const key of ['mc_day','mc_first'])response.headers.append('Set-Cookie',key+'='+scope+'0')
 return response
}
