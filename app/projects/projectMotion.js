// Each bar needs three seconds per turn. Stop the demonstration at t=3.
export function mobileAngle(index,step,p){
 return Math.max(0,3*p-index*Math.max(0,step)*.25)*120
}

// Scene coordinates. The axle starts 167 units from the edge, 10 units per cm.
export function brakeTravel(offset,p){
 const before=167-offset
 const travel=p*(before+60)
 if(travel<=before)return travel
 const t=(travel-before)/60
 return before+30*t*(2-t)
}

// Fixed launch angle. Test the descending crossing of the upper rim.
export function flight(speed,p){
 const range=200*(speed/50)**2
 const crossing=range/2*(1+Math.sqrt(1-60/range))
 const miss=crossing-188
 const outcome=Math.abs(miss)<=8?1:miss<0?0:2
 const u=Math.max(0,(p-.18)/.82)
 const x0=(range+Math.sqrt(range*range+80*range))/2
 const end=outcome===1?crossing:x0
 const dx=end*u
 let x=dx,y=37+1.4*dx*(1-dx/range)
 if(outcome===1){
  const t=Math.min(1,u/.83)
  x=crossing*t
  y=37+1.4*x*(1-x/range)
  if(u>.83){
   const f=(u-.83)/.17
   x-=miss*f
   y=58-12*f
  }
 }else if(Math.abs(miss)<32&&dx>crossing-10){
  const f=Math.min(1,(dx-crossing+10)/20)
  x=dx+(188+Math.sign(miss)*34-dx)*f
 }
 return {x,y,range,outcome,angle:.85*Math.max(0,1-(p/.18)**2)-.65*Math.min(1,u*8)}
}
