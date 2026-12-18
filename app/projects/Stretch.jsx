'use client'
import {useState} from 'react'

export default function Stretch({num,en}){
 const [v,set]=useState(null)
 const t=(ko,eng)=>en?eng:ko
 const [task,max,unit,answer,read]=({
  3:[t('12톱니 모터가 세 바퀴 돌 때 출력은 한 바퀴만 돌려 보세요.','Make three turns of a 12-tooth input produce one output turn.'),48,'T',36,(n)=>'36 ÷ '+n+' = '+Number((36/n).toFixed(2))+t('회전',' turns')],
  4:[t('45°에서 출발합니다. 남은 각도의 몇 %씩 두 번 움직이면 90°에 1.8° 모자랄까요? 매번 목표를 넘지 마세요.','Start at 45°. Close the same percentage of the gap twice to finish 1.8° short of 90°, without overshooting.'),100,'%',80,n=>[45,90-45*(1-n/100),90-45*(1-n/100)**2].map(x=>Number(x.toFixed(2))+'°').join(' → ')],
  5:[t('제동 중 3cm를 더 갑니다. 10cm를 남기려면 몇 cm 이하에서 제동해야 할까요?','Braking takes 3 cm. At what distance should braking start to leave 10 cm?'),20,'cm',13,n=>t('남은 거리 ','Clearance ')+(n-3)+' cm'],
  6:[t('빈 접시는 120g, 표시값은 실제 무게의 2배입니다. 540g이 표시되면 사과는 몇 g일까요?','The plate weighs 120 g. The display doubles the total. What apple weight gives a reading of 540 g?'),300,'g',150,n=>'('+n+' + 120) × 2 = '+(n+120)*2+' g'],
  7:[t('A는 세 번 모두 통과하고 B는 딱 두 번 통과하는 가장 작은 허용 오차를 찾으세요.','Find the narrowest tolerance that passes all three A runs and exactly two B runs.'),10,'cm',4,n=>'A   '+[1,0,1].filter(x=>x<=n).length+'/3     B   '+[6,2,4].filter(x=>x<=n).length+'/3']
 })[num]
 const min=num===3?12:num===5?3:0
 const n=v??min
 return <div style={{padding:14,background:'#edf5f3',borderRadius:12,marginBlock:12}}>
 <label style={{display:'block',fontSize:14,lineHeight:1.6}}><b>{t('한 단계 더','Next challenge')}</b><br/>{task}
 <input type="range" min={min} max={max} step={num===6?10:num===3?6:1} value={n} onChange={e=>set(+e.target.value)} style={{display:'block',width:'100%',height:40,accentColor:'#086752'}}/></label>
 <output style={{display:'block',fontSize:14,fontWeight:600}}>{num===7?'±':''}{n} {unit} · {read(n)}<br/>{v!==null&&(n===answer?t('✓ 정답입니다!','✓ Correct!'):t('값을 다시 조정해 보세요.','Try adjusting the value.'))}</output>
 </div>
}
