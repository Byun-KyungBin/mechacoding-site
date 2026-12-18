'use client'
import {useState} from 'react'
import Viewer from './Viewer'

const style=`
.labScene{margin:12px auto;width:100%;max-width:510px;min-width:0;text-align:center}
.labScene .mcView{position:relative;background:linear-gradient(165deg,#fafbfc,#dce6ec);border-radius:14px;overflow:hidden;padding:0;color:#163144}
.labScene .mcView canvas{display:block;width:100%;height:auto;aspect-ratio:50/29;touch-action:pan-y pinch-zoom;cursor:grab}
.labScene .mcView small{position:absolute;top:45%;left:0;width:100%}
.labScene .mcView>div{display:flex;justify-content:space-between;align-items:center;padding:0 8px 0 14px;font:600 12px system-ui;color:#294656}
.labScene.labScene button{font:600 12px system-ui;flex:none;min-height:42px;padding:4px 10px;margin:0;background:none;color:inherit;border:0;cursor:pointer;width:auto}
.stage .labScene.labScene{color:#f0f7fc}
.labScene .mcView>div button{color:#124942}
.labScene.labScene>button{color:inherit;text-decoration:underline;text-underline-offset:4px}
.labScene .mcView:not(.rendered){padding-bottom:42px}
.labScene .labLegend{font:600 13px/1.6 system-ui;margin:6px 2px 0;white-space:pre-wrap}
`
export default function LabView({data,en,children=null}){
 const [flat,set]=useState(false)
 const t=(ko,eng)=>en?eng:ko
 const {num,choice:c,id,k,a}=data
 const note= num===2?[25,15,5][c]+' cm · '+(c?t('정지','STOP'):t('전진','GO')):
 num===3?'12T   →   '+12*(c+1)+'T   ·   '+['1','½','⅓'][c]+t('회전',' turn'):
 num===4?['45° → 67.5° → 78.75°','90°','135° → 67.5° → 101.25°'][c]:
 num===5?'9 cm  STOP     10 cm  '+(c?'STOP':'GO')+'     11 cm  GO':
 num===6?(c?'270 − 120 = 150 g':'270 g'):
 num===7?'A   99 · 100 · 101 cm\nB   94 · 102 · 104 cm':
 id===19?t('원본     →     기준을 적용한 결과','Input     →     Threshold mask'):
 id===23?t('주황색은 실제 불량 · 가로선은 판정 기준','Orange = defective · Line = threshold'):
 id===22?'A   10 m     →     '+(14-4*a/100).toFixed(1)+' m     ←     B   14 m':
 id===17?t('점선은 목표 위치 · 왼쪽부터 6초간의 움직임','Dashed target · 6 seconds, left to right'):
 id===15?t('금색은 실제 거리 · 파란색은 보정값','Gold = actual · Blue = corrected'):
 id===6?t('위는 바퀴 확대 · 아래는 실제 이동 비율','Wheel detail above · Travel to scale below'):
 id===13?t('금색 선까지 맞춰 보세요','Aim for the gold line'):''
 return <div className="labScene"><style>{style}</style>
 {!flat?<Viewer kind="lab" data={data} en={en}>{children}</Viewer>:children}
 {!flat&&note&&<div className="labLegend">{note}</div>}
 {children&&<button type="button" onClick={()=>set(!flat)}>{flat?t('3D로 보기','View in 3D'):t('2D로 자세히 보기','Inspect in 2D')}</button>}
 </div>
}
