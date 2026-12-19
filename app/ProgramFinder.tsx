'use client'
import {gradeName as describeGrade} from './GradeGuide'
import Link from 'next/link'
import {useRef,useState} from 'react'

const names=['','Discovery','Foundation','VEX IQ Competition','VEX V5 Competition','Software & AI','Maker & Innovation','Future Ready']

// Grade bands follow the existing program cards. Interest in a team alone never implies readiness.
export function startingStage(grade:number,build:number,code:number,interest:number,team:number){
 if(grade===1)return 1
 if(team===1&&build>0&&code>0)return grade===6||(grade===5&&build===2&&code===2)?4:3
 if(grade<=3)return 2
 if(grade>=5&&interest===2&&(build===2||code===2))return 7
 if(interest===1)return 5
 if(interest===0)return 6
 return code>build?5:6
}

export default function ProgramFinder({grade,en}:{grade:number,en:boolean}){
 const t=(ko:string,eng:string)=>en?eng:ko
 const [answers,setAnswers]=useState<number[]>([])
 const [step,go]=useState(-1)
 const panel=useRef<HTMLDivElement>(null)
 const prefix=en?'/en':''
 const questions:[string,string[]][]=[
  [t('로봇 조립은 어디까지 해 봤나요?','What has your child built?'),en?['New to building','Followed instructions','Designed or modified a build']:['처음이에요','설명서를 보고 조립했어요','직접 설계하거나 구조를 바꿨어요']],
  [t('코딩은 어느 정도 해 봤나요?','What coding has your child tried?'),en?['New to coding','Block coding','Written code such as Python']:['처음이에요','블록 코딩을 해 봤어요','파이썬 등으로 코드를 써 봤어요']],
  [t('어떤 활동에 가장 관심이 있나요?','What sounds most interesting?'),en?['Design and build a device','Control a robot with code or AI','Run experiments and document results','Still exploring']:['직접 설계하고 만들기','코딩과 AI로 로봇 제어하기','실험하고 연구 기록 남기기','아직 잘 모르겠어요']],
  [t('팀으로 대회에 도전하고 싶나요?','Is your child interested in team competitions?'),en?['Focus on projects','Interested in competing','Undecided']:['프로젝트에 집중할래요','대회에 도전하고 싶어요','아직 고민 중이에요']]
 ]
 if(grade===1)questions[2]=en?
  ['What would your child like to try?',['Build a car','Guide a robot home','Measure how far a robot goes','Still exploring']]:
  ['아이가 가장 해 보고 싶어 하는 활동은 무엇인가요?',['자동차 만들기','로봇을 집까지 움직이기','로봇이 간 거리 재기','아직 잘 모르겠어요']]
 const count=grade===1?1:4
 const current=grade===1?2:step
 const gradeName=describeGrade(grade,en)
 function move(next:number){
  go(next)
  requestAnimationFrame(()=>{
   const el=panel.current
   if(!el || (document.activeElement!==document.body && !el.contains(document.activeElement)))return
   el.focus({preventScroll:true})
   const rect=el.getBoundingClientRect()
   if(rect.top<85||rect.bottom>window.innerHeight-85)el.scrollIntoView({block:'start'})
  })
 }
 if(!grade)return <p className="finderHint">{t('학년을 선택하면 ‘맞춤 과정 찾기’가 열립니다.','Select a grade above to get a recommendation based on experience and interests.')}</p>
 const [build,code,interest,team]=answers
 const stage=startingStage(grade,build,code,interest,team)
 const examples=en?['','Arrange motion blocks and test a route home.','Build a car and use a distance sensor to stop before a cup.','Compare two driving routes for speed and consistency.','Change a gear ratio and measure how much the robot can lift.','Test an AI-generated stop rule at 9, 10 and 11 cm.','Build a device that reacts when an object approaches.','Measure repeated runs and explain the spread in stopping distances.']:
 ['','명령 블록의 순서를 바꿔 로봇이 집까지 가는 길을 찾습니다.','자동차를 조립하고 거리 센서를 연결해 컵 앞에서 멈추게 합니다.','두 경로로 로봇을 달려 주행 시간과 성공률을 비교합니다.','기어비를 바꾸며 로봇이 들어 올릴 수 있는 무게를 측정합니다.','AI가 만든 정지 조건에 9, 10, 11cm를 넣어 예상대로 작동하는지 확인합니다.','물체가 다가오면 반응하는 센서 장치를 직접 만듭니다.','로봇을 반복 주행하고 매번 멈추는 거리가 다른 이유를 실험 기록으로 설명합니다.']
 if(stage<=2&&interest!==undefined){
  if(interest===0)examples[stage]=stage===1?t('바퀴를 달아 작은 자동차를 만들고 앞으로 움직여 봅니다.','Build a small car and make it move forward.'):t('바퀴를 한쪽씩 돌려 보며 차체에 걸리는 부분을 찾아 고칩니다.','Spin each wheel and adjust the frame so it rolls freely.')
  if(interest===1)examples[stage]=stage===1?t('앞으로 가기와 회전 블록을 연결해 로봇을 집까지 보냅니다.','Link movement and turn blocks to guide a robot home.'):t('센서가 컵을 감지하면 멈추도록 블록 코드를 만듭니다.','Use block code to stop the robot when its sensor detects a cup.')
  if(interest===2)examples[stage]=stage===1?t('같은 명령을 한 번, 두 번 실행하고 어디까지 갔는지 표시해 봅니다.','Run a command once and twice, then mark where the robot stops.'):t('멈추는 거리를 세 번 재고 달라진 점을 기록합니다.','Measure stopping distance three times and record what changes.')
 }
 const reasons=en?['','At this age, seeing a command turn into movement makes sequencing easier to grasp.','This course connects building with simple control before team challenges.','Your child has tried both building and coding and wants to compete. A team challenge brings those skills together.','Team competition gives students a chance to test engineering choices under match conditions.','A coding project lets students see a change in logic turn into a change in movement.','A sensor project connects hands-on design with a visible response.','Your child has tried designing a build or writing code. A research project builds on that experience through experiments.']:
 ['','이 연령에는 명령을 하나씩 바꿔 보며 순서와 움직임을 연결하는 활동이 잘 맞아요.','조립한 로봇을 직접 움직이며 구조와 코딩의 관계를 익히기 좋은 과정이에요.','조립과 코딩을 모두 경험했고 팀 대회에 관심이 있어, 두 기술을 함께 쓰는 경기 과제를 추천해요.','팀 대회에 관심이 있고 조립과 코딩을 경험해, 경기 조건에 맞춰 설계를 검증하는 과정을 추천해요.','코드를 바꾸면 로봇의 움직임이 어떻게 달라지는지 직접 확인할 수 있어요.','직접 만든 장치가 센서에 반응하는 과정을 보며 구조와 코딩을 함께 익힐 수 있어요.','직접 설계하거나 코드를 써 본 경험을 바탕으로, 관심 있는 질문을 실험으로 검증해 볼 수 있어요.']
 const contest=stage===3||stage===4
 const note=contest?t('대회별 참가 자격과 팀 구성, 연습 일정은 상담에서 확인합니다.','Eligibility, team availability and practice schedules are reviewed at consultation.'):
 team===1?t('대회가 목표라면 조립과 코딩의 기초를 먼저 익힌 뒤 팀 참가를 검토해 보세요.','Build a foundation first, then discuss joining a team.'):
 t('첫 상담과 레벨 진단, 체험 수업을 거쳐 시작 과정을 함께 정합니다.','We confirm the starting point after consultation, assessment and a trial lesson.')
 return <div className="mcFinder" ref={panel} tabIndex={-1} role="region" aria-label={t('맞춤 과정 추천','Program finder')}>
 {step<0?<div className="finderIntro">
 <div><strong>{t('우리 아이는 어디서 시작하면 좋을까요?','Where should my child start?')}</strong>
 <p>{t('질문 '+count+'개에 답하면 첫 프로젝트를 추천해 드려요.', count===1?'Choose an interest to see a first project.':'Answer four questions to find a first project.')}</p></div>
 <button className="finderPrimary" onClick={()=>move(0)}>{t('맞춤 과정 찾기','Find a program')} →</button>
 </div>:<>
 <div className="finderRow"><small>{gradeName}　·　{step<count?(step+1)+' / '+count:t('추천 과정','Suggested program')}</small>
 <button onClick={()=>{setAnswers([]);move(-1)}}>{t('닫기','Close')} ×</button></div>
 {step<count?<div key={step}>
 <h3 aria-live="polite">{questions[current][0]}</h3>
 <div className="finderChoices">{questions[current][1].map((choice,i)=>
 <button key={choice} aria-pressed={answers[current]===i} onClick={()=>{const next=answers.slice();next[current]=i;setAnswers(next);move(step+1)}}>{choice}<span aria-hidden="true">{answers[current]===i?'✓':'→'}</span></button>)}</div>
 {step>0&&<button className="finderBack" onClick={()=>move(step-1)}>← {t('이전 질문','Previous question')}</button>}
 </div>:<div className="finderResult" aria-live="polite">
 <h3>{names[stage]}</h3><p>{reasons[stage]}</p>
 {grade>1&&<p className="finderSummary">{t('조립','Building')} · {questions[0][1][build]}<br/>{t('코딩','Coding')} · {questions[1][1][code]}</p>}
 <strong>{t('첫 프로젝트 예시','First project example')}</strong><p>{examples[stage]}</p>
 <p>{note}</p>
 <div className="finderLinks"><Link className="finderPrimary" href={prefix+'/programs#stage-'+stage}>{t('수업 체험하기','Try a lesson')} ↗</Link>
 <Link data-course={stage} href={prefix+'/contact'}>{t('캠퍼스별 상담','Contact a campus')} ↗</Link></div>
 <div className="finderRow"><button onClick={()=>move(count-1)}>← {t('답변 수정','Edit answers')}</button>
 <button onClick={()=>{setAnswers([]);move(0)}}>{t('처음부터','Start over')} ↺</button></div>
 </div>}
 </>}
 </div>
}
