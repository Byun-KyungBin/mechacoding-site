// Translate text nodes and literal strings at build time. Keep a single source for the simulations.
const fs=require('fs'),path=require('path'),ts=require('typescript')
const root=path.resolve(__dirname,'..'),en=require('./en.json'),track=require('./track.json')
const read=f=>fs.readFileSync(path.join(root,f),'utf8').replace(/\r\n/g,'\n')
function write(f,data){
 const file=path.join(root,f)
 fs.mkdirSync(path.dirname(file),{recursive:true})
 if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==data)fs.writeFileSync(file,data)
}
function translate(file){
 let s=read('app/'+file),edits=[]
 const sf=ts.createSourceFile(file,s,ts.ScriptTarget.Latest,true)
 function visit(n){
  if((ts.isStringLiteralLike(n)||ts.isJsxText(n)||ts.isTemplateLiteralToken(n))&&/[가-힣]/.test(n.text)){
   const key=n.text.trim()
   if(!Object.hasOwn(en,key))throw Error(file+' missing translation: '+key)
   let value=n.text.replace(key,en[key])
   if(ts.isJsxText(n))edits.push([n.pos,n.end,value])
   else edits.push([n.getStart(sf),n.end,JSON.stringify(value)])
  }
  ts.forEachChild(n,visit)
 }
 visit(sf)
 for(const [a,b,v] of edits.reverse())s=s.slice(0,a)+v+s.slice(b)
 s=s.replace(/href="\/(contact|about|programs|robotics-lab)"/g,'href="/en/$1"')
   .replaceAll('"/programs#stage-"','"/en/programs#stage-"')
   .replace('href={"/programs"+origin}', 'href={"/en/programs"+origin}')
   .replace('src="/track.html"','src="/track-en.html"')
   .replace("import '../path.css'","import '../../app/path.css'")
   .replaceAll("from './motion'","from '../../app/robotics-lab/motion'")
   .replace("from './art'","from '../../app/robotics-lab/art'")
   .replace("from './robotics-lab/motion'","from '../app/robotics-lab/motion'")
 s=s.replaceAll('&hl=ko&output=embed','&hl=en&output=embed').replaceAll('en={false}', 'en={true}')
 if(file.endsWith('Journey.jsx'))s=s.replace('(k+1)+" complete!"','"Level "+(k+1)+" complete!"')
 write('generated-en/'+file,s)
}
for(const f of ['page.tsx','about/page.tsx','programs/page.tsx','contact/page.tsx','Arm.jsx',...['Journey.jsx','Bench.jsx','Lab.jsx','Scenes.jsx','Vision.jsx','courses.js','models.js'].map(x=>'robotics-lab/'+x)])translate(f)
const driving=read('public/track.html').replace('lang="ko"','lang="en"').replace(/[^<>'"\n]*[가-힣][^<>'"\n]*/g,m=>{
 if(!Object.hasOwn(track,m))throw Error('Missing track translation: '+m)
 return track[m]
})
write('public/track-en.html',driving)
