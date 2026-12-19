import {known,short} from '../../attribution'

// Fixed local destination. No click writes on redirects or prefetch.
export function GET(_req:Request,{params}:{params:{code:string}}){
  const code=Object.prototype.hasOwnProperty.call(short,params.code)?short[params.code]:params.code
  if(!known(code)||['other','unknown'].includes(code))return new Response(null,{status:404})
  return new Response(null,{status:302,headers:{
    Location:'/?utm_source='+code,
    'Cache-Control':'no-store',
    'X-Robots-Tag':'noindex'
  }})
}
