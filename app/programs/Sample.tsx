'use client'
import {useState} from 'react'
import styles from './Sample.module.css'

export default function Sample({num,en}:{num:number,en:boolean}) {
  const [choice,set] = useState(num===5?1:0)
  const [inclusive,fix] = useState(false)
  const [run,repeat] = useState(0)
  const t = (k:string,e:string)=>en?e:k
  const hints=[
    t('명령 순서를 골라 보세요','Pick a sequence'),
    t('컵까지의 거리를 바꿔 보세요','Change the distance'),
    t('바퀴 쪽 톱니 수를 골라 보세요','Choose a gear'),
    t('한 번에 얼마나 고칠까요?','Choose a correction'),
    t('거리를 골라 코드를 시험해 보세요','Test a distance'),
    t('왼쪽부터 차례로 눌러 보세요','Try each step in order'),
    t('허용 범위를 좁혀 보세요','Narrow the target zone')
  ]
  const green='#08745f', amber='#b45309', ink='#193247'
  let question='', task='', result='', concept='', options:string[]=[], plot:React.ReactNode
  const labels=(x:number,y:number,text:string,c=ink)=><text x={x} y={y} textAnchor="middle" fill={c} fontSize="12" fontWeight={600}>{text}</text>
  const marker=(x:number)=><path d={'M'+x+' 23v52'} stroke={green} strokeDasharray="3 3" strokeWidth="2"/>
  const rover=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>
    <rect x="-11" y="-15" width="22" height="30" rx="5" fill={ink}/>
    <path d="M-11 -9h22M-11 9h22" stroke={ink} strokeWidth="6" strokeLinecap="round"/>
    <path d="M-4 -5L3 0 -4 5" stroke="white" strokeWidth="2" fill="none"/>
  </g>
  const axis=<path d="M20 65H260" stroke="#adc0ca" strokeWidth="2"/>
  if(num===1){
    concept=t('명령 순서','Sequence')
    question=t('집에 가려면 무엇부터 할까요?','Which step takes us home?')
    task=t('위쪽을 보는 로봇을 집까지 보내세요.','The robot faces up. Guide it home.')
    options=[t('돌고 → 전진','Turn → move'),t('전진 → 돌기','Move → turn')]
    plot=<>
      <path d="M75 16h38v15H75zM68 16l26-14 26 14" fill={green}/>
      <path d="M94 74V31M94 74H195" fill="none" stroke="#b1c3cc" strokeDasharray="4 4"/>
      <circle cx="94" cy="74" r="4" fill={ink}/>
      <g key={run} className={choice?styles.up:styles.right}>{rover(choice?94:195,choice?25:74)}</g>
      {labels(45,79,t('출발','Start'))}{labels(150,20,t('집','Home'),green)}
    </>
    result=choice?t('도착! 먼저 위로 한 칸 가서 집 앞에서 오른쪽을 봐요.','Home! Move up one square, then turn right.'):t('먼저 돌면 오른쪽으로 가서 집에 닿지 못해요.','Turn first and the robot moves right, away from home.')
  }else if(num===2||num===5){
    const ai=num===5,d=(ai?[9,10,11]:[25,15,5])[choice],limit=ai?10:15
    const stop=ai&&!inclusive?d<10:d<=limit
    concept=ai?t('AI 코드 검증','Testing AI code'):t('거리 센서','Distance sensing')
    question=ai?t('AI가 쓴 코드, 10cm에서도 멈출까요?','Will the AI code stop at 10 cm?'):t('컵에 얼마나 가까워지면 멈출까요?','How close is too close?')
    task=ai?t('AI에 “10cm 이하에서 멈춰”라고 했어요. 예시 코드에 세 거리를 넣어 보세요.','We asked AI to stop at 10 cm or less. Test three distances.'):t('컵까지 15cm 이하이면 정지하도록 코딩했어요. 센서값을 바꿔 보세요.','Stop at 15 cm or less. Change the sensor reading.')
    options=(ai?[9,10,11]:[25,15,5]).map(d=>d+' cm')
    const scale=ai?15:7,x=235-d*scale
    plot=<>{axis}{marker(235-limit*scale)}{labels(235-limit*scale,16,limit+' cm',green)}
      <path d="M235 31h22l-4 33h-14z" fill="#db8840"/>
      <line className={styles.beam} style={{transform:"scaleX("+((234-x)/200)+")"}} x1="34" y1="49" x2="234" y2="49" stroke={stop?amber:green} strokeWidth="2" strokeDasharray="4 2"/>
      <g className={styles.slide} style={{transform:`translateX(${x-13}px)`}}>{rover(0,49)}</g>{labels(140,87,d+' cm  ·  '+(stop?t('정지','STOP'):t('전진','GO')),stop?amber:green)}
    </>
    result=ai?(inclusive?t('이하(≤)는 10을 포함해요. 이제 9와 10에서 정지하고 11에서 전진해요.','Now 10 is included. Stop at 9 and 10, go at 11.'):d===10?t('10 미만에는 10이 빠져요. ‘이하’로 바꾸면 여기서 멈춥니다.','Less than excludes 10. Include 10 to stop here.'):t('이 값은 맞아요. 두 조건이 갈리는 10cm에서도 확인해 보세요.','This case passes. Test exactly 10 cm too.')):stop?t('15cm 이내예요. 모터에 정지 명령을 보냅니다.','Within 15 cm. Send the stop command.'):t('아직 15cm보다 멀어요. 앞으로 가며 거리를 다시 읽어요.','More than 15 cm away. Move forward and check again.')
  }else if(num===3){
    concept=t('기어비','Gear ratio')
    question=t('모터 한 바퀴에 바퀴는 몇 번 돌까요?','One motor turn. How many wheel turns?')
    task=t('모터 기어의 이는 12개예요. 맞물리는 바퀴 쪽 기어를 바꿔 보세요.','The motor gear has 12 teeth. Swap the wheel gear.')
    options=[12,24,36].map(v=>v+t('개',' teeth'))
    const gear=(x:number,k:number,c:string,sign:number)=><g transform={'translate('+x+' 42)'}>
      <g style={{transform:'rotate('+(sign*360/k)+'deg)'}} className={styles.spin}>
        <circle r={12*k-1} fill={c}/>
        {Array.from({length:12*k},(_,i)=><rect key={i} x={12*k-2} y="-1.4" width="4" height="2.8" transform={'rotate('+(i+ (sign<0?0.5:0))*30/k+')'} fill={c}/>)}
        <path d={'M0 0V-'+(12*k-4)} stroke="white" strokeWidth="3"/><circle r="3" fill="white"/>
      </g></g>
    plot=<g key={run}>{gear(82,1,ink,1)}{gear(94+12*(choice+1),choice+1,green,-1)}{labels(45,46,'12')}{labels(214,46,String(12*(choice+1)))}</g>
    result='12 ÷ '+12*(choice+1)+' = '+(choice?'1/'+(choice+1):'1')+t('바퀴. 큰 기어일수록 더 천천히 돌아요.',' turn. A larger driven gear turns more slowly at the same motor speed.')
  }else if(num===4){
    concept=t('비례 제어','Proportional control')
    question=t('90°에서 멈추려면 얼마나 돌려야 할까요?','How do we reach 90°?')
    task=t('점선이 목표예요. 50%라면 남은 각도의 절반씩 돕니다. 모터 오차는 없다고 가정해요.','Choose how much of the remaining angle to turn each step. Assume perfect motor response.')
    options=['50%','150%','200%']
    let angle=0
    const pts=[0,...options.concat('','').map(()=>angle+=(90-angle)*[.5,1.5,2][choice])]
    plot=<>{labels(22,16,'180°')}{labels(22,51,'90°',green)}{labels(22,87,'0°')}
      <path d="M45 47H260" stroke={green} strokeDasharray="4 3"/>
      <polyline key={run} pathLength="1" className={styles.draw} points={pts.map((a,i)=>(45+i*42)+','+(83-a*.4)).join(' ')} fill="none" stroke={ink} strokeWidth="3"/>
    </>
    result=choice===2?t('0°와 180°를 오갑니다. 오차를 두 배씩 보정하면 흔들림이 줄지 않아요.','It swings from 0° to 180°. Doubling the error never settles.'):choice?t('처음엔 135°까지 넘어가요. 반대쪽으로 돌아오며 흔들림이 줄어듭니다.','It overshoots to 135°, then swings back with smaller corrections.'):t('45° → 67.5° → 78.75°. 남은 각도를 절반씩 줄이며 90°에 다가갑니다.','45° → 67.5° → 78.75°. Each step halves the gap to 90°.')
  }
  else if(num===6){
    concept=t('센서 보정','Sensor calibration')
    question=t('빈 상자인데 왜 물건이 있다고 할까요?','Why does an empty box register as full?')
    task=t('받침까지 함께 재는 저울입니다. 100g 이상이면 불이 켜져요. 빈 받침의 무게를 빼 보세요.','The scale includes the tray. The light comes on at 100 g. Subtract the empty tray weight.')
    options=[t('빈 받침','Tray'),t('영점 맞추기','Zero'),t('물건 올리기','Add item')]
    const grams=[120,0,150][choice]
    plot=<>
      <rect x="42" y="52" width="130" height="34" rx="7" fill={ink}/>
      <rect x="32" y="41" width="150" height="10" rx="4" fill="#91a7b5"/>
      {choice===2&&<rect className={styles.drop} x="80" y="6" width="54" height="35" fill="#dc9654"/>}
      {labels(106,74,grams+' g','white')}
      <circle cx="224" cy="38" r="12" fill={grams>=100?green:'#cbd5e1'}/>
      {labels(224,72,grams>=100?'ON':'OFF')}
    </>
    result=[t('빈 받침만 120g이라 불이 켜졌어요.','The tray alone weighs 120 g and triggers the light.'),t('120 − 120 = 0g. 받침을 올린 상태를 기준으로 정합니다.','120 − 120 = 0 g. The tray is our new baseline.'),t('영점을 맞춘 뒤에는 270 − 120 = 150g. 물건 무게만으로 불이 켜져요.','After zeroing, 270 − 120 = 150 g. Only the item counts.')][choice]
  }else{
    concept=t('데이터 분석 · 반복 정밀도','Data analysis · Repeatability')
    question=t('평균이 같으면 두 로봇의 실력도 같을까요?','Same average. Same performance?')
    task=t('두 로봇 모두 평균 100cm를 달렸어요. 정지 허용 범위를 바꿔 세 번 중 몇 번 성공했는지 보세요.','Both average 100 cm. Change the tolerance and count successful stops in three trials.')
    options=['±10 cm','±5 cm','±1 cm']
    const tol=[10,5,1][choice]
    plot=<><rect className={styles.zone} style={{transform:`scaleX(${tol/10})`}} x="50" y="21" width="180" height="66" rx="3" fill="#c7ecde"/>{labels(140,14,'100 cm')}{marker(140)}
      {[[99,100,101],[94,102,104]].map((ds,i)=><g key={i} transform={'translate(0 '+(36+i*35)+')'}>
        {labels(14,4,i?'B':'A')}<path d="M40 0H240" stroke="#94a3b8"/>
        {ds.map(d=><circle key={d} cx={140+(d-100)*9} r="4" fill={Math.abs(d-100)<=tol?green:amber}/>)}
        {labels(263,4,ds.filter(d=>Math.abs(d-100)<=tol).length+'/3')}
      </g>)}</>
    result=[
      t('두 로봇 모두 세 번 성공했어요. 초록색 범위를 좁혀 보세요.','Both pass three times. Narrow the green band.'),
      t('B는 94cm에서 한 번 실패합니다. 목표에서 6cm 모자라요.','B misses once at 94 cm, falling 6 cm short.'),
      t('A는 99·100·101cm로 모두 성공하지만 B는 94·102·104cm로 모두 실패해요. 평균만으로는 차이가 보이지 않죠.','A passes at 99, 100 and 101 cm. B misses at 94, 102 and 104 cm. Both still average 100 cm.')
    ][choice]
  }
  return <section className={styles.sample} aria-label={concept}>
    <div className={styles.label}>{t('수업 체험','Try it')} · {concept}</div>
    <h4>{question}</h4>
    <p>{task}</p>
    <svg viewBox="0 0 280 94" aria-hidden="true">{plot}</svg>
    <div className={styles.tools}>
      <span>{hints[num-1]}</span>
      <button type="button" onClick={()=>{set(num===5?1:0);fix(false);repeat(run+1)}}>↺ {t('처음부터','Reset')}</button>
    </div>
    <div className={styles.buttons}>{options.map((o,i)=><button type="button" key={o} aria-pressed={i===choice} onClick={()=>{set(i);repeat(run+1)}}>{i===choice&&<span aria-hidden="true">✓ </span>}{o}</button>)}</div>
    {num===5&&<div className={styles.code}>
      <span>{t('정지 조건','Stop if')} <code>{inclusive?'≤ 10 cm':'< 10 cm'}</code></span>
      <button type="button" onClick={()=>{fix(!inclusive);set(1);repeat(run+1)}}>{inclusive?t('미만으로 복원','Restore <'):t('이하로 수정','Include 10')}</button>
    </div>}
    <p aria-live="polite"><span key={run} className={styles.answer}>{result}</span></p>
  </section>
}
