'use client'
import {useState,useEffect} from 'react'
import {ages,courses} from './robotics-lab/courses'
const years=['5~7세','초1~2','초3','초4','초5~6','중학생','고등학생']
const experiences=['처음 시작해요','조립이나 코딩을 해봤어요','혼자서 프로젝트를 완성해 봤어요']
const likes=['만들고 움직이기','코딩과 문제 해결','로봇대회와 팀 활동','아직 탐색 중이에요']
const names=['과정 상담','DISCOVERY','FOUNDATION','VEX IQ COMPETITION','VEX V5 COMPETITION','SOFTWARE & AI','MAKER & INNOVATION','FUTURE READY']
const fields=[['지금 몇 학년인가요?',years],['어디까지 경험해 봤나요?',experiences],['무엇에 가장 관심이 있나요?',likes]]
export function recommend(y,e,l){
 const age=[0,1,2,2,3,4,5][y]
 const stage=y===0?1:l===2&&e>0?(y>=5?4:3):y<=2?2:y===3||l===2?0:l===0?6:y>=5&&e===2&&l===1?7:l===3&&e===0?0:5
 const order=[[3,0,1,2],[2,1,0,3],[1,3,0,2],[0,1,2,3],[2,0,1,3],[1,0,2,3]]
 const id=age*4+(l===3?(e===0?0:e===1?1:3):order[age][l])
 const reason=stage===0?'공개된 과정만으로 반을 정하기 어려워요. 먼저 체험한 뒤 학생에게 맞는 시작점을 원장과 함께 정해 보세요.':[
 '','순서와 방향을 놀이로 익히는 입문 과정이에요.','조립과 간단한 명령으로 로봇을 완성하는 기초 과정이에요.','팀과 함께 로봇을 설계하고 전략을 세우는 과정이에요. 참가 준비도는 별도로 확인해요.','기구 설계와 프로그래밍을 팀 경기에서 함께 활용하는 과정이에요.','코드를 작성하고 데이터를 해석하는 과정을 살펴보세요.','센서와 실제 부품을 조합해 아이디어를 구현하는 과정이에요.','개인 프로젝트 경험을 알고리즘 탐구와 포트폴리오로 확장해 보세요.'][stage]
 return {age,id,stage,reason}
}
export function Finder(){
 const [a,set]=useState([])
 useEffect(()=>{try{const saved=JSON.parse(sessionStorage.getItem('mc-route'));if(Array.isArray(saved)&&saved.length===3&&saved.every((v,i)=>Number.isInteger(v)&&fields[i][1][v]))set(saved)}catch{}},[])
 const current=fields[a.length],result=a.length===3?recommend(...a):null
 function choose(i){
 const next=[...a,i];set(next);try{sessionStorage.removeItem('mc-last')}catch{}
 if(next.length===3){try{sessionStorage.setItem('mc-route',JSON.stringify(next))}catch{}}
 }
 function back(n){set(a.slice(0,n));try{sessionStorage.removeItem('mc-route')}catch{}}
 return <section id="finder" className="pathbox">
 <div className="pathlead"><small>COURSE FINDER　 /　{current?a.length+1+' OF 3':'RESULT'}</small><h2>{current?'우리 아이의 첫 프로젝트 찾기':'추천하는 시작점'}</h2><p>{current?'학년과 경험, 관심사를 바탕으로 체험과 수업을 연결해 드려요.':'수업 배정은 체험 후 상담을 통해 정합니다.'}</p>
 {a.length>0&&<button onClick={()=>back(result?0:a.length-1)}>{result?'다시 찾기':'← 이전 질문'}</button>}</div>
 <div aria-live="polite" className="pathpick">
 {current?<><h3>{current[0]}</h3><div className="optiongrid">{current[1].map((s,i)=><button key={s} onClick={()=>choose(i)}>{s}</button>)}</div></>:<>
 <small>{years[a[0]]} · {experiences[a[1]]} · {likes[a[2]]}</small>
 <h3>{names[result.stage]}</h3><p>{result.reason}</p><p><b>{courses[result.id][0]}</b>　{courses[result.id][1]}</p>
 <div className="actionsMC"><a className="ink" href={'/robotics-lab#course-'+result.id}>추천 미션 시작　→</a><a href={result.stage?'/programs#stage-'+result.stage:'/contact'}>{result.stage?'추천 수업 보기':'과정 상담하기'} ↗</a></div></>}
 </div></section>
}
export function Consult(){
 const [msg,set]=useState(''),[status,notify]=useState('')
 useEffect(()=>{try{
 let a=JSON.parse(sessionStorage.getItem('mc-route')),last=Number(sessionStorage.getItem('mc-last')??-1),scores=JSON.parse(localStorage.getItem('mc-lab-1'))||{}
 let info=a?years[a[0]]+' 학생입니다. '+experiences[a[1]]+'. 관심 분야는 ‘'+likes[a[2]]+'’입니다. ':''
 let line=courses[last]?'로보틱스 랩에서 ‘'+courses[last][0]+'’ 미션을 '+(scores[last]?scores[last]+'단계까지 완료했어요. ':'살펴봤어요. '):''
 if(info||line)set('안녕하세요. '+info+line+'어떤 수업부터 시작하면 좋을까요? 체험 가능한 일정도 궁금합니다.')
 }catch{}},[])
 return msg?<div className="briefMC"><b>상담할 때 이렇게 말씀해 보세요</b><textarea aria-label="상담 문구" rows={4} value={msg} onChange={e=>set(e.target.value)}/><button onClick={async()=>{try{await navigator.clipboard.writeText(msg);notify('복사했어요. 원하는 캠퍼스 톡톡에 붙여 넣어 주세요.')}catch{notify('위 문구를 선택해 복사해 주세요.')}}}>문구 복사</button>　<span role="status">{status||'직접 보내기 전에는 학원에 전달되지 않아요.'}</span></div>:null
}
export function Record({scores,age}){
 const [status,set]=useState('')
 const list=courses.slice(age*4,age*4+4),nums=list.map((_,j)=>scores[age*4+j]||0),total=nums.reduce((x,y)=>x+y,0)
 let text='메카코딩 ROBOTICS LAB · '+ages[age]+' 체험 기록\n'+list.map(([n],i)=>n+' '+nums[i]+'/3').join('\n')
 async function share(){try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);set('기록을 복사했어요.')}}catch(e){if(e.name!=='AbortError')set('공유할 수 없는 환경입니다. 인쇄를 이용해 주세요.')}}
 return <div className="recordMC"><small>MY JOURNEY　 /　{ages[age]}</small><h2>{total===12?'로보틱스 랩 체험 완주증':'나의 체험 기록'}</h2>
 <progress value={total} max="12"/><p>{total} / 12단계　·　과목 배지 {nums.filter(n=>n===3).length} / 4</p>
 {list.map(([n,,lesson],j)=><a key={n} href={'#course-'+(age*4+j)}><b>{nums[j]===3?'★ ':'○ '}{n}　{nums[j]}/3</b><span>{lesson}</span></a>)}
 <div className="actionsMC"><button className="ink" onClick={()=>window.print()}>{total===12?'완주증':'체험 기록'} 인쇄 · PDF 저장</button><button onClick={share}>기록 공유</button>{status}</div>
 <p>이 브라우저의 체험 기록입니다. 정규 수업 수료나 실력 평가를 의미하지 않습니다.</p></div>
}
