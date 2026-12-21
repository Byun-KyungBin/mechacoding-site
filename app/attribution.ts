// Only these coarse categories can leave the browser. Never forward URLs or query values.
export const sources = {
  kakao:'카카오',yt:'유튜브',threads:'Threads',bing:'빙',ig:'인스타그램', fb:'페이스북', blog:'네이버 블로그', place:'네이버 플레이스·지도',
  search:'네이버 검색', naver:'네이버 기타', google:'구글', carrot:'당근',
  dgg:'당근 광교',dhm:'당근 호매실',ggg:'구글 광교',ghm:'구글 호매실',
  pgg:'플레이스 광교',phm:'플레이스 호매실',qr:'오프라인 QR', other:'기타 외부', unknown:'직접·출처 미상'
}
export type Source = keyof typeof sources
export const known = (v:string):v is Source => Object.prototype.hasOwnProperty.call(sources,v)
export const short:Record<string,Source> = {
  'daangn-gg':'dgg','daangn-hm':'dhm','google-gg':'ggg','google-hm':'ghm','place-gg':'pgg','place-hm':'phm'
}
const aliases:Record<string,Source> = {
  ...short,kakaotalk:'kakao',youtube:'yt',instagram:'ig', facebook:'fb', naver_blog:'blog', naver_place:'place',
  naver_search:'search', daangn:'carrot', karrot:'carrot', google_business:'google'
}
export function classify(query:string,ref:string):Source {
  const tag=(new URLSearchParams(query).get('utm_source')||'').trim().toLowerCase()
  if(known(tag))return tag
  if(Object.prototype.hasOwnProperty.call(aliases,tag))return aliases[tag]
  if(!ref)return 'unknown'
  try {
    const host=new URL(ref).hostname.toLowerCase()
    const is=(domain:string)=>host===domain||host.endsWith('.'+domain)
    if(!host||is('mechacoding.kr'))return 'unknown'
    if(is('kakao.com')||is('kakao.co.kr'))return 'kakao'
    if(is('youtube.com')||is('youtu.be'))return 'yt'
    if(is('threads.com')||is('threads.net'))return 'threads'
    if(is('bing.com'))return 'bing'
    if(is('instagram.com'))return 'ig'
    if(is('facebook.com')||is('fb.com'))return 'fb'
    if(is('blog.naver.com'))return 'blog'
    if(is('map.naver.com')||is('place.naver.com'))return 'place'
    if(is('search.naver.com'))return 'search'
    if(is('naver.com')||is('naver.me'))return 'naver'
    if(is('google.com')||is('google.co.kr'))return 'google'
    if(is('daangn.com')||is('karrotmarket.com'))return 'carrot'
    return 'other'
  }catch{return 'unknown'}
}

export type Visit={time:number;last:number;seen:string[];source?:Source;campaign?:string}
const day=(t:number)=>Math.floor((t+32400000)/86400000)
export function recordVisit(previous:Visit,time:number,entry:Source,action:string,n=0){
  const fresh=!previous.seen.includes('visit')||time-previous.time>=1800000||day(time)!==day(previous.time)
  const v:Visit=fresh?{time,last:0,seen:[],source:entry}:previous
  const pending:string[]=[]
  const add=(code:string)=>{
    if(v.seen.includes(code))return false
    pending.push(code)
    v.seen.push(code)
    return true
  }
  if(add('visit'))add('src_'+v.source)
  if(Number.isInteger(n)&&n>=1&&n<=7){
    v.last=n
    add('pick'+n)
    if(action==='trial')add('trial'+n)
  }
  if(/^[gh][pt]$/.test(action)){
    const campus=action[0]
    if(!v.seen.some(c=>c.startsWith('first'+campus)))add('first'+campus+v.last)
    if(add('channel'+action)){
      // Older open tabs have no acquisition tag. Do not invent one.
      if(v.source&&known(v.source))add('via_'+v.source+'_'+action+v.last)
    }
    add('contact')
  }
  v.time=time
  return {v,pending}
}

export function validBatch(items:string[]){
  if(!items.length||items.length>6||new Set(items).size!==items.length)return false
  const legacy=items.filter(i=>/^(visit|pick[1-7]|trial[1-7]|contact|first[gh][0-7]|channel[gh][pt])$/.test(i))
  if(!legacy.length||legacy.length>4)return false
  const src=items.filter(i=>i.startsWith('src_'))
  const via=items.filter(i=>i.startsWith('via_'))
  if(src.length>1||via.length>1||src.length+via.length+legacy.length!==items.length)return false
  if(src.length&&(!items.includes('visit')||!known(src[0].slice(4))))return false
  if(via.length){
    const m=/^via_([a-z]+)_([gh][pt])([0-7])$/.exec(via[0])
    if(!m||!known(m[1])||!items.includes('channel'+m[2])||(src.length&&src[0]!=='src_'+m[1]))return false
  }
  return true
}
