import {put} from '@vercel/blob'
import {validBatch} from '../../attribution'
import {validExtras,summary,kday} from '../../metrics'
export const preferredRegion='icn1'
export async function POST(req:Request){
 const origin=req.headers.get('origin')
 const size=Number(req.headers.get('content-length'))
 if(!['https://www.mechacoding.kr','https://mechacoding.kr'].includes(origin||'')||
    req.headers.get('sec-fetch-site')!=='same-origin'||!(size>0&&size<=512))return new Response(null,{status:403})
 if(process.env.VERCEL_ENV!=='production')return new Response(null,{status:204})
 const raw=await req.text()
 if(!/^[a-z0-9._-]+$/.test(raw)||raw.length>512)return new Response(null,{status:400})
 const now=Date.now()
 if(raw.startsWith('s.')){
   const code=raw.slice(2), data=summary(code)
   if(!data||data.day>kday(now)||data.day<kday(now)-1)return new Response(null,{status:400})
   const date=new Date(data.day*86400000).toISOString().slice(0,10)
   await put('counts/'+date+'/sample/'+code+'.txt','1',{access:'private',ttlDays:30})
 }else{
   const labels=raw.split('.')
   const extra=labels.filter(i=>/^(start|lead|camp|ctx)_/.test(i))
   const items=labels.filter(i=>!extra.includes(i))
   if(raw.length>150||!validBatch(items)||!validExtras(extra,items))return new Response(null,{status:400})
   await put('counts/'+new Date(now+32400000).toISOString().slice(0,10)+'/'+raw+'/'+crypto.randomUUID()+'.txt','1',{access:'private'})
 }
 return new Response(null,{status:204})
}
