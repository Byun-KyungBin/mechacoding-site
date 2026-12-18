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
 const [width,y,angle,pitch]=kind==='lab'?[320,12,0,.88]:settings[kind]
 const camera=new T.OrthographicCamera(-width/2,width/2,width*.29,-width*.29,.1,1200)
 const update=kind==='lab'?labRig(root):kind==='binary'?binary(root):kind==='edge'?edge(root):kind==='relay'?relay(root):kind==='shot'?shot(root):spin(root,kind==='fan')
 bake(root)
 scene.add(new T.HemisphereLight(0xfffdfa,0xb9c1ce,1.8))
 const sun=new T.DirectionalLight(0xfffaf0,2.25);sun.position.set(4,8,5);scene.add(sun)
 const rim=new T.DirectionalLight(0xd6efff,1.7);rim.position.set(-3,4,-5);scene.add(rim)
 const shadow=document.createElement('canvas');shadow.width=shadow.height=96
 const ctx=shadow.getContext('2d'),grad=ctx.createRadialGradient(48,48,0,48,48,48)
 grad.addColorStop(0,'#22344255');grad.addColorStop(1,'#22344200');ctx.fillStyle=grad;ctx.fillRect(0,0,96,96)
 const floor=new T.Mesh(new T.PlaneGeometry(width,width*.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}))
 floor.visible=kind!=='lab';floor.rotation.x=-pi/2;floor.position.y=kind==='edge'?-10:-.5;scene.add(floor)
 return {scene,camera,update,view(dx,dy){
  const a=angle+dx,b=Math.max(.07,Math.min(1.4,pitch+dy))
  camera.position.set(500*Math.sin(a)*Math.cos(b),y+500*Math.sin(b),500*Math.cos(a)*Math.cos(b))
  camera.zoom=1/Math.max(1,Math.sin(b)*(kind==="game"?1.55:kind==="edge"?1.42:kind==="shot"?1.39:1.23))
  if(kind==='lab')camera.zoom=Math.min(1,94/(Math.sin(b)*(100*Math.abs(Math.cos(a))+138*Math.abs(Math.sin(a)))+22*Math.cos(b)))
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

// Static geometry is cached while the rover moves. Only changed assemblies are rebuilt.
export function labRig(root){
 let last,animate
 const prev={}
 return ({data},dt,reduced)=>{
  const key=data.id===8?'drive':data.path?JSON.stringify([data.id,data.k,data.path,data.over]):JSON.stringify(data)
  if(last!==key){
   root.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
   root.clear()
   animate=labBuild(root,data,prev)
   bake(root)
   last=key
  }
  return animate?.(dt,reduced,data)
 }
}
const jade=0x00866d,ice=0xe4edf2
function labCar(g,scale=1){
 const car=group(g)
 car.scale.setScalar(scale)
 box(car,0,14,0,50,10,26,steel)
 box(car,0,21,0,42,6,25,blue)
 box(car,-3,25,0,11,2,4,white)
 drum(car,5,25,0,8,2,white,'y',3).rotation.y=pi/2
 const wheels=[]
 for(const s of sides){
  for(const x of [-15,15])wheels.push(wheel(car,x,s*18,10))
  drum(car,24,19,s*7,5,5,dark,'x')
  drum(car,27,19,s*7,3,2,yellow,'x')
 }
 car.roll=x=>wheels.forEach(w=>w.rotation.z=-x/(10*scale))
 return car
}
function labBuild(g,d,prev){
 const {id,k,a,b,num,choice:c,payload:p}=d
 const pad=(w,h)=>box(g,0,-4,0,w,8,h,dark)
 const ring=(x,z,r=14,color=yellow)=>{
  drum(g,x,1,z,r,2,color);drum(g,x,2,z,r*.7,1,dark);drum(g,x,3,z,r*.35,1,color)
 }
 function line(x,z,u,v,color,h=1,width=3){
  box(g,(x+u)/2,h,(z+v)/2,Math.hypot(u-x,v-z)||1,1,width,color).rotation.y=-Math.atan2(v-z,u-x)
 }
 function play(sec,fn){
  let time=0
  return (dt,reduce)=>{time=reduce?sec:Math.min(sec,time+dt);fn(time/sec);return time<sec}
 }
 if(d.path){
  const X=x=>38*x-95,Z=y=>38*y-76
  box(g,0,-7,0,234,6,196,dark)
  for(let i=0;i<30;i++){
   const x=X(i%6),z=Z(Math.floor(i/6))
   box(g,x,-2,z,36,4,36,id===20&&d.mud.includes(i)?0x9a5525:0x36495b)
   if(d.rocks.includes(i)){
    box(g,x,10,z,31,20,31,steel)
    for(const s of sides)box(g,x,21,z,22,2,4,dark).rotation.y=s*pi/4
   }
  }
  let x=X(0),z=Z(4)
  for(const [i,j] of d.path){
   const u=X(i),v=Z(j)
   for(let n=0;n<5;n++)drum(g,x+(u-x)*n/5,1,z+(v-z)*n/5,2,1,d.over?orange:0x58e9bc,'y',6)
   x=u;z=v
  }
  ring(X(d.end[0]),Z(d.end[1]))
  const car=labCar(g,.56)
  prev.x??=X(d.x);prev.z??=Z(d.y);prev.a??=0
  return (dt,reduce,s)=>{
   const f=reduce?1:1-Math.exp(-20*dt),dx=X(s.x)-prev.x,dz=Z(s.y)-prev.z
   const delta=-s.a*pi/2-prev.a,da=Math.atan2(Math.sin(delta),Math.cos(delta))
   prev.x+=dx*f;prev.z+=dz*f;prev.a+=da*f
   car.position.set(prev.x,2,prev.z);car.rotation.y=prev.a;prev.travel=(prev.travel||0)+Math.hypot(dx,dz)*f;car.roll(prev.travel)
   return !reduce&&Math.abs(dx)+Math.abs(dz)+Math.abs(da)>.01
  }
 }
 if(num===1){
  pad(248,158)
  for(const z of [-45,45])for(const x of [-65,0,65])drum(g,x,1,z,17,2,steel)
  line(-65,45,-65,-45,white);line(-65,-45,65,-45,white);line(-65,45,65,45,white)
  box(g,56,14,-45,46,28,39,ice)
  drum(g,56,35,-45,30,42,jade,'z',3).rotation.y=pi
  box(g,32,10,-45,2,20,14,dark)
  for(let i=-2;i<=2;i++)box(g,96,12,45+i*10,8,24,10,i%2?white:orange)
  const car=labCar(g,.86)
  return play(1.65,t=>{
   const u=c===1?Math.min(1,t*2.5):0,v=c<0?0:Math.max(0,(t-.6)*2.5)
   car.position.set(-65+v*(c?65:130),2,45-90*u)
   car.rotation.y=pi/2*(1-(c<0?0:Math.max(0,Math.min(1,(t-(c?.4:0))*5))))
   car.roll(90*u+v*(c?65:130))
  })
 }
 if(num===2||id===8){
  pad(280,110)
  for(const z of [-42,42])for(let x=-120;x<130;x+=22)box(g,x,1,z,12,1,2,white)
  const car=labCar(g)
  if(id===8){
   box(g,91,1,0,19,1,70,jade)
   for(const s of sides)box(g,113,17,s*32,6,34,6,dark)
   for(let j=-4;j<=4;j++)box(g,113,24,8*j,6,9,8,j%2?white:red)
   return (_,__,s)=>{car.position.x=82-1.9*s.distance;car.roll(car.position.x);return false}
  }
  drum(g,110,22,0,20,44,orange);drum(g,110,44,0,17,1,black)
  box(g,0,1,0,3,1,70,yellow)
  const beam=group(g,90,19,0);box(beam,-.5,0,0,1,2,2,c?orange:jade)
  const start=prev.x??-88
  return play(.42,t=>{prev.x=start+(62-[25,15,5][c]*6-start)*t;car.position.x=prev.x;beam.scale.x=62-prev.x;car.roll(prev.x)})
 }
 if(num===3||id===9){
  const m=num?12:a,n=num?12*(c+1):b,unit=116/(m+n),r=m*unit,s=n*unit
  const gear=(x,r,count,color,offset)=>{
   const h=group(g,x,8,0)
   drum(h,0,0,0,r-unit*.62,10,color,'y',48)
   for(let j=0;j<count;j++){
    const theta=(j+offset)*2*pi/count
    box(h,r*Math.cos(theta),0,r*Math.sin(theta),unit*1.8,10,unit*2.65,color).rotation.y=-theta
   }
   drum(h,0,6,0,r*.36,4,dark);drum(h,0,9,0,r*.16,3,steel)
   box(h,0,6,-r*.63,5,2,r*.5,white)
   return h
  }
  const l=gear(-s,r,m,blue,0),h=gear(r,s,n,jade,.5)
  return play(1.8,t=>{l.rotation.y=-2*pi*t;h.rotation.y=2*pi*t*m/n})
 }
 if(num===4){
  const arm=group(g,0,2,55)
  drum(g,0,0,55,25,6,dark)
  line(0,55,0,-65,jade,1,6);ring(0,-65)
  rail(arm,-60,8,0,120,blue);drum(arm,0,10,0,13,16,steel);drum(arm,-120,10,0,8,14,orange)
  return play(2.6,t=>{const i=Math.min(3,Math.floor(t*4)),q=[.5,0,-.5][c];arm.rotation.y=-pi/2*(1-q**i*(1-(1-q)*Math.min(1,(t*4-i)*1.6)))})
 }
 if(num===5){
  pad(264,172)
  for(let i=0;i<3;i++){
   const x=(i-1)*85,stop=i<=c
   const car=labCar(g,.92);car.rotation.y=pi/2;const gap=7*(9+i),front=gap-54.5
   car.position.set(x,0,front+28*.92)
   box(g,x,9,-59,68,18,9,steel)
   box(g,x,1,front-gap/2,4,2,gap,stop?red:jade)
   for(let j=0;j<9+i;j++)box(g,x+8,1,-51+j*7,5,2,1,white)
   drum(g,x,21,-59,10,8,stop?red:jade)
  }
  return
 }
 if(num===6){
  pad(170,124);drum(g,0,6,0,55,11,steel);drum(g,0,14,0,51,6,white)
  for(const s of sides)part(g,new T.SphereGeometry(24,24,18),s*9,39,0,red)
  box(g,0,64,0,4,17,4,dark);box(g,10,68,0,19,3,10,jade).rotation.z=.3
  const indicator=group(g,-54,4,57)
  box(g,0,1,57,108,3,8,dark);box(indicator,.5,1,0,1,3,8,c?jade:orange)
  const target=c?60:108,start=prev.reading??0
  return play(.46,t=>{prev.reading=indicator.scale.x=start+(target-start)*(1-(1-t)**3)})
 }
 if(num===7){
  pad(270,138);const zone=group(g);box(zone,0,1,0,24,2,126,jade)
  ;[[-1,0,1],[-6,2,4]].forEach((xs,i)=>xs.forEach(x=>drum(g,12*x,7,i*54-27,5,10,Math.abs(x)<=[10,5,1][c]?white:orange)))
  const start=prev.tol??10
  return play(.36,t=>{zone.scale.x=prev.tol=start+([10,5,1][c]-start)*t})
 }

 if(d.items){
  const colors=[red,0x1ab986,yellow]
  pad(242,96)
  if(id===3){
   g.position.y=-32
   d.items.forEach((v,i)=>{
    box(g,-60,10+i*19,0,87,17,50,colors[v])
    if(i<d.i)box(g,60,10+i*19,0,87,17,50,colors[v])
    if(i===d.i){
     for(const s of sides){
      box(g,60+43*s,10+i*19,0,3,2,50,white)
      box(g,60,10+i*19,25*s,88,2,3,white)
     }
    }
   });return
  }
  const shape=group(g),size=id===14&&!d.big?23:46
  if(d.j===2)box(shape,0,8,0,size*1.6,16,size*1.6,yellow)
  else drum(shape,0,8,0,size,16,colors[d.j],'y',d.j?3:32).rotation.y=pi
  return play(.28,t=>{shape.position.x=-70*(1-t)**3})
 }
 if(id===6){
  box(g,0,-4,40,270,8,65,dark)
  const tire=wheel(g,0,40,18),r=a*4.5/(2*pi)
  tire.scale.setScalar(r/18);tire.position.y=r;
  const detail=group(g,0,24,-32)
  detail.rotation.x=-.68
  const zoom=wheel(detail,0,0,18)
  zoom.position.y=0;zoom.scale.setScalar(1.4+a*.08)
  box(zoom,0,9,6.8,2,15,1,yellow)
  box(g,0,-4,-34,112,8,32,dark)
  const target=-112+4.5*[6,16,35][k]
  line(target,10,target,70,yellow)
  const path=group(g,-112,0,40)
  box(path,.5,1,0,1,1,5,yellow)
  return play(1.45,t=>{const dist=4.5*a*b*t;tire.position.x=dist-112;zoom.rotation.z=tire.rotation.z=-2*pi*b*t;path.scale.x=dist})
 }
 if(id===10){
  const xs=p.map(pt=>pt[0]),ys=p.map(pt=>pt[1])
  const mid=xs=>(Math.max(...xs)+Math.min(...xs))/2
  const scale=Math.min(210/(Math.max(...xs)-Math.min(...xs)),158/(Math.max(...ys)-Math.min(...ys)))
  const points=p.map(([x,y])=>[(x-mid(xs))*scale,(y-mid(ys))*scale])
  pad(250,184)
  points.slice(1).forEach(([x,y],i)=>line(...points[i],x,y,jade,1,4))
  ring(...points[0],10,white);drum(g,points[a][0],4,points[a][1],5,3,yellow)
  const car=labCar(g,.44)
  return play(2,t=>{
   const i=Math.min(a-1,Math.floor(t*a)),f=t*a-i
   const [x,y]=points[i],[u,v]=points[i+1]
   car.position.set(x+(u-x)*f,2,y+(v-y)*f);car.rotation.y=-(i+Math.max(0,5*f-4))*b*pi/180
   car.roll(t*a*66*scale)
  })
 }
 if(id===12||id===21){
  const [x,y,u,v]=p,arm=id===21,r=arm?5:20,X=n=>r*n-(arm?52:100),Z=n=>(arm?38:80)-r*n
  pad(250,195)
  if(!arm){
   for(let i=0;i<=10;i++)line(X(i),80,X(i),-80,steel,1,.8)
   for(let i=0;i<=8;i++)line(-100,Z(i),100,Z(i),steel,1,.8)
  }
  ring(X(u),Z(v),arm?8:10,0x20e0a1)
  const link=(l,h,color)=>{
   const rod=group(g)
   rail(rod,l/2,h,0,l,color);drum(rod,0,h,0,9,12,steel);drum(rod,0,h+7,0,5,3,dark)
   return rod
  }
  const first=arm&&link(90,13,blue),second=arm&&link(60,22,orange),head=group(g)
  if(arm){drum(g,X(0),6,Z(0),15,12,dark);line(X(0),Z(0),X(25),Z(0),steel);line(X(0),Z(0),X(0),Z(25),steel)}
  else{rail(head,0,23,0,220,blue);for(const s of sides)box(g,110*s,10,0,7,20,175,steel)}
  const tip=group(g)
  drum(tip,0,17,0,4,26,jade);drum(tip,0,31,0,7,6,yellow)
  const start=prev.joint||[a,b]
  return play(.32,t=>{
   const [m,n]=prev.joint=[a,b].map((end,i)=>end+(start[i]-end)*(1-t)**3)
   if(!arm){head.position.z=Z(n);tip.position.set(X(m),0,Z(n));return}
   first.position.set(X(0),0,Z(0));first.rotation.y=m*pi/180
   second.position.set(X(15*Math.cos(first.rotation.y)),0,Z(15*Math.sin(first.rotation.y)))
   second.rotation.y=(m-n)*pi/180
   tip.position.set(second.position.x+60*Math.cos(second.rotation.y),0,second.position.z-60*Math.sin(second.rotation.y))
  })
 }
 if(id===13||id===15){
  pad(260,108)
  const target=id===13?[10,23,37][k]:[20,35,52][k],step=id===13?5:3.1
  if(id===13){
   for(let i=0;i<a*(k+3)+b;i++)box(g,-117+i*step,6,0,4,12,32,i>=a*(k+3)?orange:Math.floor(i/a)%2?blue:jade)
  }else{
   const m=target+[4,-6,9][k]
   for(const [n,z] of [[m,-20],[m+a,20]])box(g,-120+n*step/2,5,z,n*step,10,24,z<0?steel:blue)
  }
  line(-120+step*target,-47,-120+step*target,47,yellow,13)
  return
 }
 if(id===17){
  pad(264,190)
  const z=n=>76-n*90
  const limit=[3,2,1.3][k]*40
  box(g,limit/2,.4,z(1),240-limit,.6,9,jade);line(limit-120,80,limit-120,-86,steel,1,1.5)
  for(let i=-120;i<120;i+=12)line(i,z(1),i+7,z(1),yellow)
  for(let i=1;i<p.length;i++)line(i*4-124,z(p[i-1]),i*4-120,z(p[i]),0x4be6cd,2)
  const motor=group(g);drum(motor,0,7,0,8,10,blue);drum(motor,0,14,0,4,6,white)
  return play(6,t=>{const i=Math.min(59,Math.floor(t*60));motor.position.set(240*t-120,0,z(p[i]+(p[i+1]-p[i])*(t*60-i)))})
 }
 if(id===18){
  const torque=[6,20,42][k]
  g.position.y=-37;pad(234,68)
  box(g,0,27,0,12,54,16,steel)
  const beam=group(g,0,54,0)
  rail(beam,0,0,0,220,blue)
  drum(beam,0,0,0,9,12,steel,'z')
  for(const [x,n,color] of [[-24,torque/2,orange],[12*b,a,jade]])
   for(let i=0;i<n;i++)box(beam,x,5+3*i,0,12,2.6,16,color)
  const end=Math.sign(torque-a*b)*.31,start=prev.angle||0
  return play(.45,t=>{prev.angle=beam.rotation.z=end+(start-end)*(1-t)**3})
 }
 if(id===19){
  const low=[30,90,150][k],hi=[200,155,175][k]
  pad(268,140)
  for(let i=0;i<25;i++){
   const value=i%5===2||Math.floor(i/5)===2?hi+i%3*10:low-i%3*10
   for(const s of sides){
    const v=s===1?(value>=a?255:0):value
    box(g,67*s+(i%5-2)*23,1+v/32,(Math.floor(i/5)-2)*23,22,2+v/16,22,v*65793)
   }
  }
  return
 }
 if(id===22){
  pad(260,100)
  for(const s of sides){
   const x=100*s
   drum(g,x,11,0,18,22,steel);drum(g,x,25,0,14,8,dark)
   drum(g,x,30,0,4+9*(s===1?1-a/100:a/100),3,s===1?orange:blue)
  }
  line(-100,0,100,0,white)
  const pointer=group(g);drum(pointer,0,14,0,7,28,jade);drum(pointer,0,30,0,10,5,yellow)
  const start=prev.x??100
  return play(.35,t=>{pointer.position.x=prev.x=start+(100-2*a-start)*t})
 }
 if(id===23){
  pad(260,180)
  const truth=k?[0,0,1,0,1,1]:[0,0,0,1,1,1]
  truth.forEach((bad,i)=>{
   const score=10+i*15
   if((score>=a)!==!!bad)for(const s of sides)box(g,-100+40*i,14,67,17,2,3,white).rotation.y=s*pi/4
   box(g,-100+40*i,6,80-score*.8,24,12,score*1.6,bad?orange:jade)
  })
  line(-124,80-1.6*a,124,80-1.6*a,white,14)
 }
}
