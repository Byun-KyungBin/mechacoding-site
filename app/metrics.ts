import {known,readContext} from './attribution'
export const pages=['/','/programs','/projects','/about','/contact','/programs/lab']
export const works=['binary','edge','relay','mobile','fan','shot']
export const campaigns=['gg1','gg2','gg3','hm1','hm2','hm3','all1','all2','all3','paid','none']
export function campaign(query:string){
 const q=new URLSearchParams(query)
 const tag=(q.get('utm_campaign')||'').toLowerCase()
 return campaigns.includes(tag)?tag:/^(cpc|cpm|paid|paid_social|ppc|display|ad|social_paid)$/i.test(q.get('utm_medium')||'')?'paid':'none'
}
export const kday=(ms:number)=>Math.floor((ms+32400000)/86400000)
export function gap(prev:number,day:number){
 return prev>0&&prev<=day&&day-prev<30?day-prev:30
}
export function unique(g:number,offset:number){return g<=30&&g>offset}
export function elapsed(from:number,to:number,input:number,total:number){
 return Math.max(0,Math.min(to,input+60000,from+1800000-total)-from)
}
// Only fixed category codes and bounded totals. There are no free-text fields.
export function validExtras(x:string[],items:string[]){
 if(x.length===0)return true
  const ctx=x.filter(k=>k.startsWith('ctx_'))
  if(ctx.length){
    const rest=x.filter(k=>!k.startsWith('ctx_'))
    const data=readContext(ctx[0])
    if(ctx.length!==1||!data||!rest.some(k=>/^(start|camp)_/.test(k)))return false
    if(!validExtras(rest,items))return false
    const src=rest[0].split('_')[1]
    return (src==='unknown')===['empty','internal','resume'].includes(data.mode)
  }
 if(x.length>2)return false
 if(x.length===2)return x[0].startsWith('lead_')&&x[1].startsWith('camp_')&&x.every(k=>validExtras([k],items))
 const [type,src,ad,device,days,lang,...tail]=x[0].split('_')
 if(!known(src)||!campaigns.includes(ad)||tail.length)return false
 if(type==='camp')return /^[gh]$/.test(device)&&x[0]==='camp_'+src+'_'+ad+'_'+device&&items.some(i=>i.startsWith('first'+device))&&items.some(i=>i.startsWith('via_'+src+'_'+device))
 if(type==='start')return items.includes('visit')&&items.includes('src_'+src)&&/^[mp]$/.test(device)&&/^(?:[0-9]|[12][0-9]|3[01])$/.test(days)&&/^[ke]$/.test(lang||'')
 return type==='lead'&&!device&&x[0]==='lead_'+src+'_'+ad&&items.includes('contact')&&items.some(i=>i.startsWith('via_'+src+'_'))
}
export function summary(s:string){
 const [id,day,seq,src,ad,last,times,flags,...rest]=s.split('_')
 if(rest.length||!flags||!/^[0-9a-f]{24}$/.test(id)||!/^\d{5}$/.test(day)||! /^[1-3]$/.test(seq)||!known(src)||!campaigns.includes(ad)||! /^[0-5]$/.test(last))return
 const p=times.split('-')
 if(p.length!==6||p.some(v=>! /^(x|0|[1-9]\d{0,3})$/.test(v))||p[+last]==='x')return
 const seconds=p.map(v=>v==='x'?-1:+v)
 const total=seconds.reduce((a,b)=>a+Math.max(0,b),0)
 if(total>1800)return
 const actions=flags==='z'?[]:flags.split('-')
 if(actions.length>100||new Set(actions).size!==actions.length||actions.some(v=>! /^(?:g[1-6][0-7]|[wvd][0-5]|l[0-5]|c[1-7]|t|a|r[1-7]|b[gh]|f[1-7])$/.test(v)))return
 return {id,day:+day,seq:+seq,src,ad,last:+last,seconds,total,actions}
}
