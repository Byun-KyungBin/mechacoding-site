import {put} from '@vercel/blob'
export const preferredRegion='icn1'
const allowed=/^(visit|pick[1-7]|trial[1-7]|contact|first[gh][0-7]|channel[gh][pt])$/
export async function POST(req:Request){
 const origin=req.headers.get('origin')
 if(!['https://www.mechacoding.kr','https://mechacoding.kr'].includes(origin||'')||
    req.headers.get('sec-fetch-site')!=='same-origin'||Number(req.headers.get('content-length')||999)>90)return new Response(null,{status:403})
 if(process.env.VERCEL_ENV!=='production')return new Response(null,{status:204})
 const items=(await req.text()).split('.')
 if(items.length>4||new Set(items).size!==items.length||!items.every(i=>allowed.test(i)))return new Response(null,{status:400})
 const date=new Date(Date.now()+32400000).toISOString().slice(0,10)
 await put('counts/'+date+'/'+items.join('.')+'/'+crypto.randomUUID()+'.txt','1',{access:'private'})
 return new Response(null,{status:204})
}
