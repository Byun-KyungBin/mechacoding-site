import {randomBytes} from 'node:crypto'
import {createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey} from 'jose'

const origin='https://www.mechacoding.kr'
const keys=createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'))
const cookie='__Host-report'
const flags='; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='
export const expire=cookie+'='+flags+'0'
const headers={
  'Cache-Control':'private, no-store',
  'Content-Type':'text/html; charset=utf-8',
  'X-Robots-Tag':'noindex',
  'Referrer-Policy':'strict-origin',
  'Cross-Origin-Opener-Policy':'same-origin-allow-popups',
  'Content-Security-Policy':"default-src 'none'; img-src data:; base-uri 'none'; frame-ancestors 'none'; form-action 'self'; script-src https://accounts.google.com/gsi/client; connect-src https://accounts.google.com/gsi/; frame-src https://accounts.google.com/gsi/; style-src 'unsafe-inline' https://accounts.google.com/gsi/style"
}

function config(){
  const client=process.env.REPORT_GOOGLE_CLIENT_ID
  const owner=process.env.REPORT_GOOGLE_SUB
  if(client && /^[0-9]+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(client)
    && owner && /^\d{10,24}$/.test(owner)) return {client,owner}
}

export function login(req:Request){
  if(req.headers.get('host')==='mechacoding.kr')
    return Response.redirect(origin+'/admin',307)
  const cfg=config()
  if(!cfg) return new Response('통계 로그인이 설정되지 않았습니다.',{status:503,headers})
  const nonce=randomBytes(32).toString('hex')
  const html=`<!doctype html><html lang="ko"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>통계 로그인 | 메카코딩</title>
  <style>body{font:16px/1.6 system-ui;margin:0;background:#f8f7f3;color:#102333}main{margin:15vh auto;padding:24px;max-width:360px}small{letter-spacing:.12em}p{margin-bottom:28px}</style>
  <script src="https://accounts.google.com/gsi/client" async defer></script></head>
  <body><main><small>MECHA CODING / PRIVATE</small><h1>캠퍼스 통계</h1>
  <p>등록된 원장님 Google 계정으로 로그인해 주세요. 통계를 다 보신 후에는 탭을 닫아 주세요.</p>
  <p>${/(?:^|;\s*)mc_off=1(?:;|$)/.test(req.headers.get('cookie')||'')?'이 브라우저는 방문 통계에서 제외 중입니다.':'로그인에 성공하면 이 브라우저의 방문을 통계에서 제외합니다.'}</p>
  <div id="g_id_onload" data-client_id="${cfg.client}" data-login_uri="${origin}/api/academy-report" data-nonce="${nonce}" data-auto_prompt="false" data-ux_mode="popup"></div>
  <div class="g_id_signin" data-size="large"></div>
  <noscript>로그인하려면 JavaScript를 켜 주세요.</noscript></main></body></html>`
  return new Response(html,{headers:{...headers,'Set-Cookie':cookie+'='+nonce+flags+'300'}})
}

export async function authorized(req:Request, getKey:JWTVerifyGetKey=keys){
  const cfg=config()
  const length=Number(req.headers.get('content-length'))
  if(!cfg || req.headers.get('origin')!==origin || !(length>0 && length<=16384)
    || req.headers.get('content-type')?.split(';')[0]!=='application/x-www-form-urlencoded') return false
  try{
    const cookies=new Map((req.headers.get('cookie')||'').split(/;\s*/).map(c=>c.split('=',2) as [string,string]))
    const nonce=cookies.get(cookie)
    const csrf=cookies.get('g_csrf_token')
    const data=new URLSearchParams(await req.text())
    if(!nonce || !/^[a-f0-9]{64}$/.test(nonce) || !csrf || csrf!==data.get('g_csrf_token')) return false
    const {payload}=await jwtVerify(data.get('credential')||'',getKey,{
      issuer:['accounts.google.com','https://accounts.google.com'], audience:cfg.client,
      algorithms:['RS256'],subject:cfg.owner,requiredClaims:['exp','iat'],maxTokenAge:'5m'
    })
    return payload.nonce===nonce && payload.email_verified===true &&
      payload.aud===cfg.client && (!payload.azp || payload.azp===cfg.client)
  }catch{return false}
}
