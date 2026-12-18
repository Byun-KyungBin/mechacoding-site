'use client'
import Viewer from './Viewer'
import {useState} from 'react'

export default function Binary({en}:{en:boolean}) {
  const [value,set]=useState(0)
  return <div className="bitDemo">
    <p>{en?'Use the buttons below to flip the panels. Can you make 5?':'아래 버튼으로 숫자판을 뒤집어 합이 5가 되게 해 보세요.'}</p>
    <Viewer kind="binary" en={en} value={value}/><div className="bitRow">
      {[8,4,2,1].map(weight=><button key={weight} type="button" aria-pressed={!!(value&weight)}
        aria-label={en?'Toggle weight '+weight:weight+'의 자리 바꾸기'} onClick={()=>set(v=>v^weight)}>
        <span>{value&weight?1:0}</span>{weight}
      </button>)}
      <output aria-live="polite">= {value}</output>
    </div>
    <div className="bitNote"><span role="status">{value===5?(en?'Correct! 0101 = 4 + 1.':'정답입니다! 0101은 4 + 1이에요.'):(en?'Add the weights under the 1s.':'1이 켜진 자리 아래의 수만 더하세요.')}</span>
      <button type="button" onClick={()=>set(0)}>{en?'Reset':'초기화'}</button>
    </div>
  </div>
}
