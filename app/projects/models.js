import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const dark=0x27313e,steel=0x8794a0,black=0x141b25,blue=0x1965cb,red=0xe6422e,
 yellow=0xffcb18,white=0xfafaf7,orange=0xff7128,pi=Math.PI
const sides=[-1,1]
function group(parent,x=0,y=0,z=0){
 const g=new T.Group()
 parent.add(g);g.position.set(x,y,z);return g
}
// Combine rigid parts once. A wheel, for instance, needs one draw call including its tread.
function bake(obj){
 const pieces=[]
 for(const m of [...obj.children]){
  if(!m.isMesh){bake(m);continue}
  m.updateMatrix()
  const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry
  geo.applyMatrix4(m.matrix);geo.deleteAttribute('uv')
  const color=new T.Color(m.userData.tint), count=geo.attributes.position.count
  const rgb=new Float32Array(count*3)
  for(let i=0;i<count;i++)color.toArray(rgb,i*3)
  geo.setAttribute('color',new T.BufferAttribute(rgb,3))
  pieces.push(geo);obj.remove(m)
 }
 if(pieces.length)obj.add(new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:.14})))
}
function part(g,geo,x,y,z,tint){
 const m=new T.Mesh(geo);m.userData.tint=tint;m.position.set(x,y,z);g.add(m);return m
}
const box=(g,x,y,z,w,h,d,c=steel)=>part(g,new T.BoxGeometry(w,h,d),x,y,z,c)
function drum(g,x,y,z,r,h,c,axis='y',segments=18){
 const m=part(g,new T.CylinderGeometry(r,r,h,segments),x,y,z,c)
 if(axis==='x')m.rotation.z=pi/2
 if(axis==='z')m.rotation.x=pi/2
 return m
}
function rail(g,x,y,z,length,c=steel,vertical=false){
 box(g,x,y,z,vertical?5:length,vertical?length:5,5,c)
 const count=Math.floor(length/6)
 for(let i=0;i<count;i++){
  const a=(i-(count-1)/2)*6
  drum(g,x+(vertical?0:a),y+(vertical?a:0),z+2.55,1.25,.25,black,'z',8)
 }
}
function base(g,w,d){
 box(g,0,2,0,w,4,d,dark)
 for(let x=5-w/2;x<w/2;x+=7)for(let z=4-d/2;z<d/2;z+=7)
  drum(g,x,4,z,1.45,.3,black,'y',7)
 for(const s of sides)for(const a of sides)drum(g,s*(w/2-4),4,a*(d/2-4),1.7,2,blue)
}
function wheel(g,x,z,r=13){
 const w=group(g,x,r,z)
 drum(w,0,0,0,r-1,10,black,'z',28)
 for(let i=0;i<22;i++){
  const a=i*pi/11
  box(w,Math.sin(a)*(r-1),Math.cos(a)*(r-1),0,2,2,11,dark).rotation.z=-a
 }
 for(const s of sides){
  drum(w,0,0,s*5,r*.65,1.5,steel,'z')
  drum(w,0,0,s*6,2.5,2,blue,'z')
  for(let i=0;i<6;i++)drum(w,Math.cos(i*pi/3)*r*.43,Math.sin(i*pi/3)*r*.43,s*6,1.4,1,dark,'z',8)
 }
 return w
}
function ball(g,r,c){
 const b=group(g)
 part(b,new T.SphereGeometry(r,26,16),0,0,0,c)
 if(c===orange)for(let i=0;i<3;i++)part(b,new T.TorusGeometry(r,.32,5,32),0,0,0,dark).rotation.y=i*pi/3
 return b
}
function binary(root){
 base(root,174,42)
 for(const s of sides)rail(root,s*73,35,0,66,steel,true)
 drum(root,0,62,0,2.6,159,black,'x')
 box(root,81,62,0,14,24,23,dark)
 const digits=[-48,-16,16,48].map(x=>{
  const d=group(root,x,62,0)
  box(d,0,0,0,26,36,22,steel)
  for(const s of sides){
   box(d,0,0,s*11.3,23,32,1,white)
   if(s===1)part(d,new T.TorusGeometry(6,1.1,6,24),0,0,12,dark).scale.y=1.74
   else box(d,0,0,-12,2,22,1,dark)
  }
  box(root,x,31,0,25,23,19,dark)
  drum(root,x,31,10,9,3,steel,'z');drum(root,x,31,12,4,3,black,'z')
  for(const s of sides)drum(root,x+s*10,23,10,1.6,2,blue,'z')
  return d
 })
 return ({value},dt,reduced)=>{
  let moving=false
  digits.forEach((d,i)=>{
   const delta=((value&(8>>i))?pi:0)-d.rotation.x
   d.rotation.x+=reduced?delta:delta*(1-Math.exp(-dt*15))
   moving||=Math.abs(delta)>.002
  })
  return moving
 }
}
function edge(root){
 box(root,-32,-4,0,254,8,86,0xc6bba7)
 box(root,94,-4,0,2,8,86,orange)
 const car=group(root),wheels=[]
 box(car,-30,15,0,73,10,39,dark)
 box(car,-32,26,0,40,14,32,steel)
 box(car,-32,33,0,27,1,18,black)
 for(const s of sides){
  rail(car,-30,21,s*19,71,blue)
  for(const x of [-60,0])wheels.push(wheel(car,x,s*26))
 }
 for(const s of sides){box(car,-30,34,s*13,36,2,3,dark);drum(car,-12,34,s*9,2,2,red)}
 const arm=group(car)
 rail(arm,-23,19,0,53)
 box(arm,0,13,0,10,10,13,dark)
 drum(arm,0,7,0,4,3,orange)
 for(const z of [-3,3])drum(arm,0,8,z,2,4,black)
 const beam=group(arm,0,6,0)
 drum(beam,0,-.5,0,.85,1,red)
 return ({step,p})=>{
  arm.position.x=step<0?30:10+20*step
  car.position.x=-72+(197-arm.position.x)*p*(1.14-.14*p)
  for(const w of wheels)w.rotation.z=-(car.position.x+72)/13
  beam.scale.y=car.position.x+arm.position.x>=95?32:6
 }
}
function relay(root){
 const bot=group(root,45,0,0)
 box(bot,0,12,0,60,6,84,dark)
 for(const s of sides){
  wheel(bot,15,s*45);wheel(bot,-20,s*45)
  rail(bot,13,46,s*33,76,yellow,true)
  rail(bot,-2,23,s*36,62,blue)
  rail(bot,-5,61,s*33,42,steel)
  const brace=group(bot,-4,40,s*33);brace.rotation.z=.92;rail(brace,0,0,0,55,dark)
 }
 for(const y of [81,57])box(bot,14,y,0,5,5,70,yellow)
 const guides=sides.map(s=>{
  const g=group(bot)
  rail(g,-68,14,0,82,blue)
  box(g,-106,14,0,9,6,6,red)
  return g
 })
 const b=ball(root,20,0xe0ea28)
 const roller=group(bot,-23,61,0)
 drum(roller,0,0,0,6,70,steel,'z')
 for(const z of [-23,0,23])box(roller,0,0,z,13,14,11,dark)
 return ({step,p})=>{
   const half=step<0?24:16+step*8
   guides.forEach((g,i)=>g.position.z=sides[i]*(half+3))
   const x=step===0?-128+53*Math.min(1,p*2)-Math.max(0,p-.5)*42:-128+154*p
   b.position.set(x,20+Math.max(0,Math.min(1,(x-2)/14))*15,0)
   b.rotation.z=-(128+x)/20;roller.rotation.z=p*15
 }
}
function spin(root,fan){
 const rotor=group(root,0,fan?57:36,0)
 if(fan){
  base(root,80,49)
  for(const s of sides)rail(root,s*10,30,-12,54,dark,true)
  box(root,0,57,-10,27,24,29,steel)
  box(root,0,57,4,18,17,4,black)
  drum(root,0,57,9,3,10,blue,'z')
  rotor.position.z=14
  for(let i=0;i<4;i++){
   const blade=group(rotor)
   blade.rotation.z=i*pi/2
   rail(blade,0,23,0,40,dark,true)
   box(blade,0,29,0,12,27,2,steel).rotation.y=.38
  }
  drum(rotor,0,0,0,7,9,dark,'z')
  drum(root,25,6,10,6,4,blue)
 }else{
  drum(root,0,3,0,96,5,0xe4dfd3,'y',64)
  for(let i=0;i<4;i++){
   const station=group(root)
   station.rotation.y=i*pi/2
   rail(station,42,11,0,78,dark)
   box(station,75,14,0,20,7,34,dark)
   box(station,71,19,0,16,4,23,[blue,red,yellow,0x783fa1][i]).rotation.z=.18
   for(let j=0;j<3;j++)drum(station,85,20,j*11-11,4,6,blue)
  }
  box(root,0,21,0,24,30,23,dark)
  rail(rotor,23,0,0,90,steel)
  box(rotor,-20,0,0,12,10,14,black)
  box(rotor,67,1,0,11,10,30,red)
  box(rotor,67,3,0,32,3,10,red)
  box(rotor,67,8,-12,3,10,6,red)
  drum(rotor,67,1,16,4,4,black,'z')
 }
 return ({step,run},dt,reduced)=>{
  const live=run&&(!fan||step>0)
  if(!live)rotor.rotation.set(0,0,0)
  else if(!reduced)rotor.rotation[fan?'z':'y']-=dt*2*pi/(fan?[0,2,1,.5][step]:[4,2,1][step])
  return live&&!reduced
 }
}
function shot(root){
 const stand=group(root,-128,0,0)
 base(stand,58,49)
 for(const s of sides)rail(stand,0,17,s*14,28,blue,true)
 drum(stand,0,23,0,4,38,dark,'z')
 box(stand,-12,12,0,22,15,18,steel);drum(stand,0,23,17,7,4,blue,"z")
 const arm=group(stand,0,23,0)
 rail(arm,9,0,0,39,steel)
 box(arm,18,3,0,17,4,19,blue)
 const b=ball(root,9,orange)
 const trail=group(root);for(let i=1;i<20;i++){const f=i/20;part(trail,new T.SphereGeometry(1.2,7,5),f*200,280*f*(1-f),0,0xd78544)}
 trail.position.set(-110,37,0)
 drum(root,78,2,0,25,4,black)
 drum(root,99,29,0,2.5,55,steel)
 for(const y of [37,58])part(root,new T.TorusGeometry(y===37?15:22,1.7,7,36),78,y,0,red).rotation.x=pi/2
 for(let i=0;i<12;i++){
  const post=group(root,78,47,0);post.rotation.y=i*pi/6
  box(post,18.5,0,0,1.8,22,1.8,red).rotation.z=-.31
 }
 return ({p,speed})=>{
  const u=Math.min(1,Math.max(0,(p-.14)/.76)),a=-.8*(1-Math.min(1,p/.14))+.52*Math.min(1,u*8)
  arm.rotation.z=a
  const distance=200*(speed/50)**2
  if(!u)b.position.set(-128+18*Math.cos(a)-14*Math.sin(a),23+18*Math.sin(a)+14*Math.cos(a),0)
  else b.position.set(-110+distance*u,37+distance*1.4*u*(1-u),0)
  trail.scale.set(distance/200,distance/200,1)
  const geo=trail.children[0].geometry;geo.setDrawRange(0,Math.min(19,Math.floor(u*20))*geo.attributes.position.count/19)
  if(p>.9){const fall=(p-.9)*10;const inside=speed===50||speed===51; b.position.y-=fall*fall*(inside?10:28);if(inside)b.position.x+=(78-b.position.x)*fall}
  b.rotation.z=-u*9
 }
}
const settings={
 binary:[216,40,.16,.22],edge:[370,23,-.24,.31],relay:[318,32,-.67,.71],
 game:[240,19,.5,.62],fan:[192,49,.36,.21],shot:[370,60,-.19,.23]
}
export function makeModel(kind){
 const scene=new T.Scene(),root=group(scene)
 const [width,y,angle,pitch]=settings[kind]
 const camera=new T.OrthographicCamera(-width/2,width/2,width*.29,-width*.29,.1,1200)
 const update=kind==='binary'?binary(root):kind==='edge'?edge(root):kind==='relay'?relay(root):kind==='shot'?shot(root):spin(root,kind==='fan')
 bake(root)
 scene.add(new T.HemisphereLight(0xfffdfa,0xb9c1ce,1.8))
 const sun=new T.DirectionalLight(0xfffaf0,2.25);sun.position.set(4,8,5);scene.add(sun)
 const rim=new T.DirectionalLight(0xd6efff,1.7);rim.position.set(-3,4,-5);scene.add(rim)
 const shadow=document.createElement('canvas');shadow.width=shadow.height=96
 const ctx=shadow.getContext('2d'),grad=ctx.createRadialGradient(48,48,0,48,48,48)
 grad.addColorStop(0,'#22344255');grad.addColorStop(1,'#22344200');ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const floor=new T.Mesh(new T.PlaneGeometry(width,width*.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}))
 floor.rotation.x=-pi/2;floor.position.y=kind==='edge'?-10:-.5;scene.add(floor)
 return {scene,camera,update,view(dx,dy){
  const a=angle+dx,b=Math.max(.07,Math.min(1.4,pitch+dy))
  camera.position.set(500*Math.sin(a)*Math.cos(b),y+500*Math.sin(b),500*Math.cos(a)*Math.cos(b))
  camera.zoom=1/Math.max(1,Math.sin(b)*(kind==="game"?1.55:kind==="edge"?1.42:kind==="shot"?1.39:1.23))
  camera.lookAt(0,y,0);camera.updateProjectionMatrix()
 },dispose(){root.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})
 floor.material.map.dispose();floor.material.dispose();floor.geometry.dispose()}}
}
let renderer
export function renderModel(model,canvas){
 if(!renderer)renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
 const width=Math.min(960,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,1.65)/8)*8)
 if(!width)return
 const height=Math.round(width*.58)
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
 if(renderer.domElement.width!==width)renderer.setSize(width,height,false)
 renderer.render(model.scene,model.camera)
 const ctx=canvas.getContext('2d')
 ctx.clearRect(0,0,width,height);ctx.drawImage(renderer.domElement,0,0)
}
