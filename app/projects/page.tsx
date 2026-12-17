
export const metadata={title:'프로젝트와 대회 지도 기록 | 메카코딩학원',alternates:{canonical:'https://www.mechacoding.kr/projects'}}
const projects=[
 ['01　/　자율주행','정지 명령을 내렸는데 왜 더 갈까?',8,'차단기 15cm 앞에 멈추는 자동차를 설계합니다.','속도는 고정하고 브레이크를 작동시킬 거리만 바꿉니다.','예상한 정지 위치와 실제 위치를 표에 적고, 다음 시험에서 무엇을 바꿀지 설명합니다.'],
 ['02　/　기계 설계','무거운 물체를 안정적으로 들어 올리려면?',9,'같은 모터로 움직이는 리프트에 무거운 짐을 올려 봅니다.','출력 기어의 톱니 수를 늘려 토크와 회전 속도를 비교합니다.','여러 조합의 힘과 속도를 기록한 뒤 목표를 만족하는 조합을 고릅니다.'],
 ['03　/　컴퓨터 비전','조명이 바뀌어도 같은 물체를 찾을까?',19,'카메라로 밝은 십자 표시만 골라내는 검사 장치를 설계합니다.','조명이 변했을 때 배경이 표시로 잘못 잡히는 지점을 찾습니다.','물체의 가장 어두운 부분과 배경의 가장 밝은 부분을 비교해 판정 기준을 정합니다.']]
export default function Projects(){return <div className="projectsMC">
 <small>PROJECTS　/　MECHACODING</small><h1>아이디어가 움직이기까지</h1>
 <p>제작 과정에서 만나는 세 가지 질문입니다. 수업 프로젝트 예시를 펼쳐 실험 방법을 살펴보고, 직접 값을 바꿔 보세요.</p>
 <div className="splitMC"><img src="/images/studio.jpg" alt="메카코딩학원 수업 공간"/><div>{projects.map(([name,title,id,goal,test,result],i)=><details key={i} open={i===0}><summary><small>{name}</small>{title}</summary><p>{goal}</p><p><b>실험　</b>{test}</p><p><b>기록　</b>{result}</p><a href={'/robotics-lab#course-'+id}>관련 미션 해보기　↗</a></details>)}</div></div>
 <div className="splitMC"><div><small>COMPETITION　/　지도 기록</small><h2>세계대회까지 이어진 도전</h2><p>VEX Robotics World Championship</p><p><b>2023–2025　미국 댈러스</b><br/>변경빈 대표원장 출전 및 지도</p><p><b>2026　미국 세인트루이스</b><br/>변경빈 대표원장 출전 및 지도</p><a href="/about#note">원장의 수업 노트　→</a></div><img src="/images/arena.jpg" alt="대한민국 팀이 소개되는 대회 현장"/></div>
 <div className="actionsMC"><a className="ink" href="/programs#finder">우리 아이의 첫 프로젝트 찾기</a><a href="https://www.instagram.com/mecha_coding/">실제 수업과 대회 사진　↗</a></div></div>}
