export function POST(request: Request){
 const name=request.headers.get('x-mc-action')||''
 if(request.headers.get('sec-fetch-site')!=='same-origin'||! /^(programs|(start|finish)-([0-9]|1[0-9]|2[0-3])|(phone|talk)-(gg|hm))$/.test(name))return new Response(null,{status:400})
 console.info('mc-usage',name)
 return new Response(null,{status:204})
}
