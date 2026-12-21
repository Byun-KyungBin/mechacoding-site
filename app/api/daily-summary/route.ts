import {list} from '@vercel/blob'
import {allowed,digest} from './daily'
export const preferredRegion='icn1'
export const maxDuration=30
const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex','Referrer-Policy':'no-referrer'}
export async function POST(req:Request){
 if(!await allowed(req))return new Response(null,{status:403,headers})
 try{
   const now=Date.now()+32400000
   const prefix='counts/'+new Date(now).toISOString().slice(0,10)+'/'
   const rows:string[]=[]
   let cursor:string|undefined
   do{
     const page=await list({prefix,limit:1000,cursor})
     for(const b of page.blobs)rows.push(b.pathname)
     if(page.hasMore&&!page.cursor)throw Error('Incomplete listing')
     cursor=page.hasMore?page.cursor:undefined
   }while(cursor)
   return Response.json(digest(rows,now),{headers})
 }catch{return new Response(null,{status:503,headers})}
}
