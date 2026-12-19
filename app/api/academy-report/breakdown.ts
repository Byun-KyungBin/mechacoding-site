import {sources,Source} from '../../attribution'
type Totals=Record<string,number>
export function breakdown(m:Totals,names:string[]){
 const ids=Object.keys(sources) as Source[]
 const count=(key:string)=>m[key]||0
 const all=names.map((_,i)=>i)
 const channels=['gp','gt','hp','ht']
 const cells=(keys:Source[],courses:number[])=>channels.map(ch=>keys.reduce((s,k)=>
    s+courses.reduce((a,i)=>a+count('via_'+k+'_'+ch+i),0),0))
 const row=(title:string,values:number[])=>'<tr><td>'+title+'</td>'+values.map(x=>'<td>'+x+'</td>').join('')+'</tr>'
 const table=(content:string,withVisit=false)=>`<div class="scroll"><table><thead><tr><th rowspan="2">${withVisit?'유입 경로':'직전 선택 과정'}</th>${withVisit?'<th rowspan="2">방문</th>':''}<th colspan="2">광교</th><th colspan="2">호매실</th></tr>
 <tr><th>전화</th><th>톡톡</th><th>전화</th><th>톡톡</th></tr></thead><tbody>${content}</tbody></table></div>`
 const courses=(keys:Source[])=>table([...all.slice(1),0].map(i=>row(names[i]||'선택 없음',cells(keys,[i]))).join(''))
 const visits=ids.reduce((a,k)=>a+count('src_'+k),0)
 const active=ids.filter(k=>count('src_'+k)||cells([k],all).some(Boolean))
 const total=cells(ids,all)
 return `<div data-attribution="${visits}"><h3>유입 경로별 전화·톡톡</h3>
 <p>분류 대상 ${visits}회 · 이전 방식 등 분류 제외 ${Math.max(0,count('visit')-visits)}회</p>
 ${active.length?table(active.map(k=>row(sources[k],[count('src_'+k),...cells([k],all)])).join('')+row('합계',[visits,...total]),true):'<p>새 집계 방식으로 기록된 방문이 아직 없습니다.</p>'}
 <h3>과정별 전화·톡톡</h3>
 <p>새 집계 대상만 표시합니다. 같은 방문에서 각 캠퍼스의 전화와 톡톡은 각각 최초 한 번만 세고, 누르기 직전의 과정을 연결합니다.</p>
 ${courses(ids)}
 ${active.length?'<h3>경로별 과정 상세</h3>':''}
 ${active.map(k=>'<details><summary>'+sources[k]+' · 방문 '+count('src_'+k)+'회</summary>'+(cells([k],all).some(Boolean)?courses([k]):'<p>상담 클릭 없음</p>')+'</details>').join('')}</div>`
}
