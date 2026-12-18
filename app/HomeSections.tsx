import WorkLoops from './WorkLoops'
import Link from 'next/link'

export default function HomeSections({area,en}:{area:'work'|'growth'|'coach',en:boolean}){
 const t=(ko:string,eng:string)=>en?eng:ko
 const prefix=en?'/en':''
 if(area==='work')return <section className="mcStory mcWorks">
 <small>Student work</small>
 <h2>{t('학생이 만든 로봇을 직접 움직여 보세요.','Explore the robots our students built.')}</h2>
 <WorkLoops en={en}>
 {[
 ['binary',t('숫자판 네 개로 5를 만드는 법','Make five with four digits'),t('0과 1을 바꿔 가며 이진수의 규칙을 찾습니다.','Flip the digits to see how binary works.')],
 ['mobile',t('같은 속도인데 왜 부채처럼 펼쳐질까?','Same speed, different angles?'),t('브릭 모빌의 막대가 출발하는 시간 차이를 바꿔 봅니다.','Change the delay between the spinning arms of a brick mobile.')],
 ['shot',t('공을 얼마나 세게 쏴야 할까?','How fast should the ball leave the arm?'),t('발사 각도는 그대로 두고 속도만 바꿔 골대를 겨냥합니다.','Keep the angle fixed and adjust launch speed.')]
 ].map(([id,title,desc])=><Link key={id} href={prefix+'/projects#'+id}>
 <span className="workClip" data-id={id}>
 <img src={'/images/projects/'+id+'.jpg'} alt="" loading="lazy"/>
 <video data-clip={'/images/projects/'+id+'-home.mp4'} muted loop playsInline preload="none" aria-hidden="true" onPlaying={e=>e.currentTarget.classList.add('ready')} onError={e=>e.currentTarget.classList.remove('ready')}/>
 </span>
 <h3>{title} <span aria-hidden="true">↗</span></h3><p>{desc}</p></Link>)}
 </WorkLoops><Link className="mcNext" href={prefix+'/projects'}>{t('작품 6개와 실제 시연 보기','View all six projects and demos')} ↗</Link>
 </section>
 if(area==='growth')return <section className="mcInk"><div className="mcStory">
 <small>How students grow</small>
 <h2>{t('수업이 쌓이면, 질문이 달라집니다.','As students grow, their questions change.')}</h2>
 <p>{t('메카코딩이 수업에서 목표로 하는 변화를 예로 들었습니다.','These examples illustrate what we want students to learn.')}</p>
 {[
 [t('어떻게 만들어요?','How do I build it?'),t('먼저 제가 그린 설계를 보여드릴게요.','Let me show you my sketch first.')],
 [t('로봇이 안 멈춰요.','It won’t stop.'),t('센서가 읽은 거리부터 확인해 볼게요.','I’ll check the distance reading first.')],
 [t('어떤 방법이 맞아요?','Which way works?'),t('두 방법을 같은 조건에서 시험해 봤어요.','I tested both under the same conditions.')],
 [t('선생님이 해 주세요.','Can you do it for me?'),t('바퀴만 바꿔서 다시 해 볼게요.','I’ll change just the wheels and try again.')]
 ].map(([a,b])=><div className="mcChange" key={a}><span>{a}</span><i aria-hidden="true">→</i><strong>{b}</strong></div>)}
 </div></section>
 return <section className="mcProfile"><div className="mcStory">
 <div className="mcCoach"><img loading="lazy" src="/images/director.jpg" alt={t('변경빈 대표원장','Director Kyungbin Byun')}/>
 <div><small>Director &amp; Head Coach</small>
 <h2>{t('로봇을 고쳐 주면 오늘의 문제는 풀립니다.','Fixing a robot solves today’s problem.')}<br/>{t('다음 문제는 누가 풀까요?','Who solves the next one?')}</h2>
 <p>{t('바퀴가 뻑뻑하면 먼저 전원을 끄고 손으로 돌려 봅니다. 축이 기울었는지, 바퀴가 차체에 닿는지 학생이 직접 원인을 좁혀 갑니다.','If a wheel sticks, students switch off the power and turn it by hand. Is the axle tilted? Is the wheel rubbing against the frame? They learn how to narrow down the cause.')}</p>
 <h3>{t('변경빈 대표원장','Kyungbin Byun')}</h3>
 <p>{t('원장이 교육과정을 설계하고 전담 코치와 함께 수업을 이끕니다.','Our director designs the curriculum and teaches alongside our coaches.')}</p>
 <Link className="mcNext" href={prefix+'/about'}>{t('원장의 교육철학과 이력','Our philosophy and coaching experience')} ↗</Link></div></div>
 <div className="mcRecord"><img loading="lazy" src="/images/projects/championship.jpg" alt={t('국내 로봇 대회 현장','National robotics championship')}/>
 <div><small>Coaching record</small><h2>{t('교실에서 세계대회까지','From classroom to world stage')}</h2>
 <h3>{t('VEX 세계대회 4회 출전 및 지도','Four VEX World Championships')}</h3>
 <p>{t('2023–2025 미국 댈러스 · 2026 미국 세인트루이스','Dallas, 2023–2025 · St. Louis, 2026')}</p>
 <h3>{t('국제학교 로보틱스 팀 지도 이력','International school teams coached')}</h3>
 <p>Chadwick International · Dwight School Seoul · MICA</p>
 <h3>{t('KAIST VEX 로보틱스 캠프','KAIST VEX Robotics Camp')}</h3>
 <p>{t('지도 강사 및 대표 코치','Instructor and head coach')}</p></div></div>
 </div></section>
}
