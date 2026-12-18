'use client'
import Stretch from '@/app/projects/Stretch'
import LabView from '@/app/projects/LabView'
import {useState} from 'react'
import styles from './Sample.module.css'

export default function Sample({num,en}:{num:number,en:boolean}) {
  const [open,show]=useState(false)
  return <div className={styles.preview}>
    <button type="button" className={styles.launch} aria-expanded={open} aria-controls={'lesson-'+num} onClick={()=>show(!open)}>
      {open?(en?'Close lesson':'수업 체험 닫기'):(en?'Start interactive lesson':'수업 예시 실행')} <span aria-hidden="true">{open?'−':'▶'}</span>
    </button>
    <div id={'lesson-'+num}>{open&&<Lesson num={num} en={en}/>}</div>
  </div>
}
function Lesson({num,en}:{num:number,en:boolean}){
  const [choice,set] = useState(num===1?-1:0)
  const [run,repeat] = useState(0)
  const t = (k:string,e:string)=>en?e:k
  const hints=[
    t('오른쪽으로 돌 시점을 고르세요','When should it turn right?'),
    t('처음 멈추는 거리를 고르세요','Pick the first stopping distance'),
    t('초록색 기어 크기를 골라 보세요','Choose a gear'),
    t('한 번에 얼마나 돌릴까요?','Choose a correction'),
    t('정지 조건을 바꿔 보세요','Change the stop rule'),
    t('두 측정값을 비교해 보세요','Compare the readings'),
    t('성공 구역을 좁혀 보세요','Narrow the target zone')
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
  if(num===1){
    concept=t('명령 순서','Sequence')
    question=t('언제 오른쪽으로 돌아야 집 앞에 도착할까요?','When should the robot turn right to reach the door?')
    task=t('로봇은 위를 보고 출발해요. 두 칸을 가는 동안 오른쪽으로 한 번만 돌 수 있어요.','Start facing up. Move two squares and make one right turn.')
    options=[t('출발하자마자','At the start'),t('한 칸 간 뒤','After one square')]
    const ready=choice<0, home=choice===1
    plot=<>
      <path d="M146 26H86V86H206" stroke="#d7e3e9" strokeWidth="10" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
      {[ [86,26],[146,26],[86,86],[146,86],[206,86] ].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="6" stroke="#91a8b4" strokeWidth="2" fill="white"/>)}
      <path d="M166 22L181 10 196 22V41H166Z" fill={green}/><path d="M166 26h8v12h-8Z" fill="white"/>
      {labels(222,31,t('집','Home'),green)}{labels(40,90,t('출발 ↑','Start ↑'))}
      <path d="M227 73V99" stroke={amber} strokeWidth="5" strokeLinecap="round"/>
      {!ready&&<path d={home?'M86 86V26H146':'M86 86H206'} stroke={home?green:amber} strokeDasharray="4 4" strokeWidth="2" fill="none"/>}
      {ready?rover(86,86,-90):<g key={run} className={home?styles.up:styles.right}>{rover(home?146:206,home?26:86)}</g>}
    </>
    result=ready?t('동그라미 하나에서 다음 동그라미까지가 한 칸이에요.','Each step takes you from one circle to the next.'):home?t('집 앞에 도착했어요! 위로 한 칸 간 뒤 오른쪽으로 돌아 한 칸 더 갔어요.','Home! The robot moved up one square, turned right and moved one more square.'):t('바로 돌면 오른쪽으로 두 칸 가서 벽 앞에 멈춰요.','Turning at the start takes the robot two squares to the right, up to the wall.')
  }else if(num===2){
    concept=t('거리 센서','Distance sensor')
    question=t("컵에 다가갈 때 처음 멈추는 거리는?","When does the robot first stop?")
    task=t("25cm에서 출발해요. 거리가 15cm 이하가 되는 순간 멈춥니다.","Start at 25 cm. Stop as soon as the distance is 15 cm or less.")
    options=['25 cm','15 cm','5 cm']
    const d=[25,15,5][choice],stop=d<=15
    plot=<>
      <rect x="48" y="34" width="120" height="52" fill="#ffead5"/>
      {labels(108,24,t('정지 구역','Stop zone'),amber)}
      <path d="M168 30v59" stroke={amber} strokeDasharray="3 3"/>
      {rover(35,60)}
      <g className={styles.slide} style={{transform:'translateX('+(48+d*8)+'px)'}}>
        <path d="M0 43h24l-4 34H4z" fill="#ac5622"/><path d="M-2 43h28" stroke="#713914" strokeWidth="4"/>
      </g>
      <path d="M48 60h200" className={styles.ray} style={{transform:'scaleX('+d/25+')'}} stroke={stop?amber:green} strokeWidth="2" strokeDasharray="4 2"/>
      {labels(140,105,d+' cm  →  '+(stop?t('정지','STOP'):t('전진','GO')),stop?amber:green)}
    </>
    result=[t('25cm는 15cm보다 멀어서 계속 전진해요.','The cup is outside the stop zone. Keep moving.'),t('딱 15cm도 포함해요. 여기서 모터에 정지 신호를 보냅니다.','Exactly 15 cm counts. Send the stop signal here.'),t('5cm도 정지 조건에 해당하지만, 다가오는 로봇은 이미 15cm에서 멈췄어요.','5 cm qualifies, but the approaching robot already stopped at 15 cm.')][choice]
  }else if(num===3){
    concept=t('기어비','Gear ratio')
    question=t("모터가 한 바퀴 돌 때 바퀴를 반 바퀴만 돌리려면?","How can one motor turn produce half a wheel turn?")
    task=t('왼쪽 톱니가 한 바퀴 돌 때, 초록색 톱니의 흰 선이 어디에서 멈추는지 보세요.','The left gear turns once. Watch where the white mark on the green gear stops.')
    options=[t('같은 크기','Same size'),t('2배 크기','Twice as big'),t('3배 크기','Triple size')]
    const gear=(x:number,k:number,c:string,sign:number)=><g transform={'translate('+x+' 42)'}>
      <g style={{transform:'rotate('+(sign*360/k)+'deg)'}} className={styles.spin}>
        <circle r={12*k-1} fill={c}/>
        {Array.from({length:12*k},(_,i)=><rect key={i} x={12*k-2} y="-1.4" width="4" height="2.8" transform={'rotate('+(i+ (sign<0?0.5:0))*30/k+')'} fill={c}/>)}
        <path d={'M0 0V-'+(12*k-4)} stroke="white" strokeWidth="3"/><circle r="3" fill="white"/>
      </g></g>

    const turns=['1','½','⅓'][choice]
    plot=<g key={run} transform="translate(0 3)">
      {gear(76,1,ink,1)}{gear(88+12*(choice+1),choice+1,green,-1)}
      {labels(74,98,t('모터 1바퀴','Motor · 1 turn'))}
      {labels(206,98,t('바퀴 '+turns+'회전','Wheel · '+turns+' turn'),green)}
      {labels(217,45,['360°','180°','120°'][choice],green)}
    </g>
    result=[t('양쪽 모두 톱니가 12개라서 한 바퀴씩 돌아요.','Both gears have 12 teeth, so each turns once.'),t('24개 중 12개만 지나갔어요. 바퀴는 절반만 돌아요.','Only 12 of 24 teeth pass the contact point. The wheel turns halfway.'),t('36개 중 12개만 지나갔어요. 같은 시간에 3분의 1만 돌아요.','Only 12 of 36 teeth pass. The wheel turns one third as far.')][choice]
  }else if(num===4){
    concept=t('비례 제어','Proportional control')
    question=t("한 번에 90°에 도착하려면 얼마나 돌려야 할까요?","Which setting reaches 90° in one move?")
    task=t('왼쪽을 향한 팔을 위로 돌려요. 매번 남은 각도의 얼마만큼 움직일지 골라 보세요.','Point the arm straight up from the left. Choose how much of the remaining angle to move each time.')
    options=[t('절반씩','Half'),t('1배씩','1 time'),t('1.5배씩','1.5 times')]
    const angles=[[-90,-45,-22.5,-11.25,-5.625],[-90,0,0,0,0],[-90,45,-22.5,11.25,-5.625]][choice]
    plot=<>
      <path d="M66 94a74 74 0 0 1 148 0" fill="none" stroke="#d0dde3" strokeWidth="6"/>
      {labels(140,14,t('목표 90°','Target 90°'),green)}
      {labels(38,98,'0°')}{labels(246,98,'180°')}
      <path d="M140 19V94" stroke={green} strokeWidth="3" strokeDasharray="3 3"/>
      <g key={run} className={styles.arm} style={{'--first':angles[1]+'deg','--second':angles[2]+'deg','--third':angles[3]+'deg','--end':angles[4]+'deg'} as React.CSSProperties}>
        <path d="M140 94V34" stroke={ink} strokeWidth="9" strokeLinecap="round"/>
        <circle cx="140" cy="34" r="7" fill={amber}/>
      </g>
      <circle cx="140" cy="94" r="10" fill={ink}/><circle cx="140" cy="94" r="4" fill="white"/>
    </>
    result=[t('첫 이동은 45°. 남은 각도의 절반씩 움직여 천천히 다가갑니다.','First move 45°. Each step halves the gap.'),t('첫 이동은 90°. 오차가 없는 이 모형에서는 한 번에 멈춥니다.','First move 90°. In this ideal model the arm stops in one step.'),t('첫 이동은 135°. 목표를 넘어서 되돌아오고, 다시 넘으며 흔들립니다.','First move 135°. The arm overshoots, swings back and crosses the target again.')][choice]
  }else if(num===5){
    concept=t('AI 코드 검증','Testing AI code')
    question=t("정확히 10cm에서도 멈추는 조건은?","Which rule stops the robot at exactly 10 cm too?")
    task=t("9cm와 10cm에서는 정지하고 11cm에서는 전진해야 합니다.","Stop at 9 and 10 cm. Keep moving at 11 cm.")
    options=[t('10cm 미만','Under 10 cm'),t('10cm 이하','10 cm or less')]
    plot=<>
      {[9,10,11].map((d,i)=><g key={d} transform={'translate('+(i*90+50)+' 0)'}>
        <rect x="-41" y="7" width="82" height="98" rx="9" fill={i===1&&!choice?'#ffead5':'#dbf2eb'}/>
        {labels(0,30,d+' cm')}
        {labels(0,59,d<10+choice?t('정지','STOP'):t('전진','GO'))}
        {labels(0,88,i===1&&!choice?t('오류','Error'):t('통과','Pass'),i===1&&!choice?amber:green)}
      </g>)}
    </>
    result=choice?t('세 값 모두 통과! 10을 포함하도록 < 를 ≤ 로 바꿨더니 10cm에서도 멈춰요.','All three pass. Changing < to ≤ stops the robot at 10 cm too.'):t('10 미만은 10을 빼놓아요. 그래서 딱 10cm일 때도 앞으로 갑니다.','Less than 10 leaves out 10 itself. The robot still moves at exactly 10 cm.')
  }  else if(num===6){
    concept=t('센서 보정','Sensor calibration')
    question=t("저울에 표시된 270g에서 사과 무게만 구하려면?","How can we weigh just the apple?")
    task=t("사과를 담은 접시를 올렸어요. 빈 접시의 무게는 120g입니다.","The scale reads 270 g with the apple and plate. The empty plate weighs 120 g.")
    options=[t('그대로 재기','With plate'),t('접시 무게 빼기','Subtract plate')]
    plot=<>
      <path d="M78 25q-16-12-20 5t14 23h14q18-6 13-23t-21-5" fill="#c94639"/>
      <path d="M78 24Q77 5 97 9Q93 23 78 24" fill={green}/>
      <path d="M31 52h96l-14 12H45Z" fill="#8ba4b5"/>
      <rect x="40" y="65" width="78" height="35" rx="6" fill={ink}/>
      {labels(79,87,choice?'150 g':'270 g','white')}
      {labels(196,40,t('사과 + 접시','Apple + plate'))}
      {labels(196,61,choice?t('− 접시 120g','− plate 120 g'):t('접시 포함','Plate included'),choice?green:amber)}
      {labels(196,87,choice?'270 − 120 = 150 g':'270 g')}
    </>
    result=choice?t('사과만 150g! 빈 접시를 올리고 영점을 맞추면 저울이 이 계산을 해 줍니다.','The apple weighs 150 g. Zeroing the scale with the empty plate does this for you.'):t('저울은 접시와 사과를 구분하지 못해요. 두 무게를 합쳐서 보여 줍니다.','The scale weighs everything on it, including the plate.')
  }else{
    concept=t('데이터 분석 · 반복 정밀도','Data analysis · Repeatability')
    question=t("A는 모두 성공하고 B는 모두 실패하는 범위는?","Which tolerance passes every A run and no B runs?")
    task=t('목표는 100cm. 점 하나가 한 번 멈춘 곳이에요. 초록 구역에 멈추면 성공입니다.','Both average 100 cm. Each dot is one stop. Stops inside the green zone count.')
    options=['±10 cm','±5 cm','±1 cm']
    const tol=[10,5,1][choice]
    plot=<>{labels(140,105,(100-tol)+" – "+(100+tol)+" cm",green)}<rect className={styles.zone} style={{transform:`scaleX(${tol/10})`}} x="50" y="21" width="180" height="66" rx="3" fill="#c7ecde"/>{labels(140,14,'100 cm')}{marker(140)}
      {[[99,100,101],[94,102,104]].map((ds,i)=><g key={i} transform={'translate(0 '+(36+i*35)+')'}>
        {labels(14,4,i?'B':'A')}<path d="M40 0H240" stroke="#94a3b8"/>
        {ds.map(d=><circle key={d} cx={140+(d-100)*9} r="4" fill={Math.abs(d-100)<=tol?green:amber}/>)}
        {labels(263,4,ds.filter(d=>Math.abs(d-100)<=tol).length+'/3')}
      </g>)}</>
    result=[
      t('평균은 둘 다 100cm. 90~110cm 범위에서는 둘 다 세 번 성공해요.','Both pass three times between 90 and 110 cm.'),
      t('B는 94cm에서 한 번 실패합니다. 목표에서 6cm 모자라요.','B misses once at 94 cm, falling 6 cm short.'),
      t('A는 99·100·101cm로 모두 성공하지만 B는 94·102·104cm로 모두 실패해요. 평균만으로는 차이가 보이지 않죠.','A passes at 99, 100 and 101 cm. B misses at 94, 102 and 104 cm. Both still average 100 cm.')
    ][choice]
  }
  const [attempted,mark]=useState(false)
  const correct=choice===[1,1,1,1,1,1,2][num-1]
  const [mission,title] = [
    [0,t('로봇 경로 설계','Plan a robot route')],
    [8,t('정지 거리 조절','Tune stopping distance')],
    [9,t('기어로 무게 들어 올리기','Lift a load with gears')],
    [17,t('PID 제어 조정','Tune a PID controller')],
    [16,t('Python 주행 명령','Drive with Python')],
    [15,t('거리 센서 보정','Calibrate a distance sensor')],
    [22,t('두 센서의 측정값 비교','Combine sensor readings')]
  ][num-1]
  return <section className={styles.sample} aria-label={concept}>
    <div className={styles.label}>{t('수업 체험','Try it')} · {concept}</div>
    <h4>{question}</h4>
    <p>{task}</p>
    <LabView en={en} data={{num,choice,run}}><svg viewBox="0 0 280 112" aria-hidden="true">{plot}</svg></LabView>
    <div className={styles.tools}>
      <span>{hints[num-1]}</span>
      <button type="button" onClick={()=>{mark(false);set(num===1?-1:0);repeat(run+1)}}>↺ {t('처음부터','Reset')}</button>
    </div>
    <div className={styles.buttons}>{(num===4?[0,2,1]:num===5||num===6?[1,0]:options.map((_,i)=>i)).map(i=><button type="button" key={options[i]} aria-pressed={attempted&&i===choice} onClick={()=>{mark(true);set(i);repeat(run+1)}}>{attempted&&i===choice&&correct&&<span aria-hidden="true">✓ </span>}{options[i]}</button>)}</div>
    <p aria-live="polite" aria-atomic="true" className={styles.feedback} data-answer={attempted?(correct?'yes':'no'):'ready'}>
      <span key={run} className={styles.answer}>{attempted?<><strong>{correct?t('정답입니다!','Correct!'):t('다시 생각해 보세요','Try again')}</strong> {result}</>:num===1?result:t('선택하면 결과와 이유를 확인할 수 있어요.','Choose an option to see what happens and why.')}</span>
    </p>
    {attempted&&correct&&num>=3&&<Stretch num={num} en={en}/>}
    <a className={styles.mission} href={(en?'/en':'')+'/programs/lab?stage='+num+'#course-'+mission}>
      <span>{t('실습 미션','Lab')} · {title}</span><span aria-hidden="true">→</span>
    </a>
  </section>
}
