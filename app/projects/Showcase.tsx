import Experiment from './Experiment'
import Binary from './Binary'

const works = [
  {photo:'binary',reel:'DXZbp4xkqOF',area:'BINARY',y:55,
    title:['0과 1로 세는 회전판','A rotating binary display'],
    what:['숫자판 네 개를 나란히 달아 회전할 때마다 0과 1이 바뀌는 장치입니다. 네 자리만으로 0부터 15까지 표현할 수 있습니다.','Four rotating panels display zeros and ones. Together, those four digits can represent every number from 0 to 15.'],
    how:['왼쪽부터 각 자리에 8, 4, 2, 1을 배정합니다. 3에서 4로 넘어갈 때는 0011이 0100으로 바뀝니다. 이때 달라지는 세 자리의 판만 돌리면 됩니다.','Assign the positions weights of 8, 4, 2 and 1. Counting from 3 to 4 changes 0011 to 0100. Only the three panels whose digits change need to turn.']},
  {photo:'edge',reel:'DGo2mwKTtaX',area:'SENSING',y:38,
    title:['책상 끝에서 멈추는 자동차','A car that detects the edge'],
    what:['벽이 없는 책상 위에서 달리는 자동차입니다. 바퀴가 책상 끝을 넘어가기 전에 바닥이 사라지는 순간을 알아내야 합니다.','On a tabletop there is no wall ahead. The car needs to detect the missing surface before its wheels reach the edge.'],
    how:['앞바퀴보다 앞에 센서를 달아 아래를 보게 합니다. 책상까지의 거리가 갑자기 길어지거나 표면을 찾지 못하면 모터를 멈춥니다. 센서와 바퀴 사이에 제동할 거리를 남기는 것이 핵심입니다.','Place a downward-facing sensor ahead of the front wheels. Stop the motors if the surface suddenly gets farther away or disappears. Leave enough space between the sensor and wheels for braking.']},
  {photo:'relay',reel:'DDv8U60zc85',area:'RAPID RELAY',y:50,
    title:['공을 모으는 경기 로봇','A ball-handling competition robot'],
    what:['앞쪽의 긴 프레임 사이로 공을 받아 로봇 안쪽으로 보냅니다. 입구가 너무 좁으면 공이 어디에 걸릴까요?','A long front frame guides balls toward the robot. Where does the ball get stuck if the opening is too narrow?'],
    how:['입구를 공보다 넓게 만들고 양쪽 가이드로 공이 옆으로 빠지지 않게 합니다. 주행 속도에 맞춰 롤러가 공을 안으로 끌어들이도록 회전 방향과 속도를 조정합니다.','Make the opening wider than the ball and use side rails to keep it on track. Tune the roller direction and speed so the ball feeds inward as the robot drives forward.']},
  {photo:'game',reel:'DKTTFJtzLN8',area:'MECHANISMS',y:46,
    title:['회전하는 비행기 게임','A rotating airplane game'],
    what:['중앙의 긴 팔이 회전하면서 비행기가 여러 사람 앞을 차례로 지나갑니다. 각자 앞에 놓인 장치로 비행기를 튕겨 올리는 게임입니다.','A rotating arm carries a plane past each player. Players time a paddle stroke to lift the plane as it passes.'],
    how:['중심축은 팔을 수평으로 돌리고, 별도의 관절은 팔이 위아래로 움직이게 합니다. 체험에서는 파란 받침이 비행기를 자동으로 튕겨 올립니다. 회전 속도를 높이면 같은 위치로 돌아오는 시간이 짧아져 게임이 어려워집니다.','A central shaft turns the arm horizontally. A second joint lets it rise and fall. In the simulation, the blue paddle lifts the plane automatically. Faster rotation gives players less time to react on each pass.']},
  {photo:'fan',reel:'C4SDxCJL0kY',area:'CONTROL',y:47,
    title:['버튼 하나로 조절하는 3단 선풍기','One button, three fan speeds'],
    what:['버튼은 하나인데 바람의 세기는 세 단계입니다. 같은 버튼을 눌러도 다음 속도가 달라지는 이유는 무엇일까요?','One button controls three fan speeds. How can the same input give a different result each time?'],
    how:['현재 단계를 변수에 저장합니다. 버튼이 눌리는 순간에만 한 단계씩 올리고, 3단 다음에는 정지로 돌아가게 할 수 있습니다. 길게 눌러도 여러 번 입력되지 않도록 손을 뗀 뒤 다음 입력을 받습니다.','Store the current speed in a variable. Advance once per press and return to off after speed three. Wait for release before accepting another press so holding the button does not skip speeds.']},
  {photo:'shot',reel:'C3wR4ykPNVW',area:'LAUNCHER',y:57,
    title:['골대를 겨냥하는 공 발사대','A launcher for a basketball target'],
    what:['공을 올려놓은 팔을 움직여 떨어진 골대에 공을 보냅니다. 발사 각도는 그대로 두고 속도만 바꾸면 공은 어디에 떨어질까요?','A swinging arm launches a ball toward a basket. How does launch speed change where the ball lands at a fixed angle?'],
    how:['공을 놓는 위치와 팔이 출발하는 각도를 먼저 고정합니다. 그다음 팔의 속도만 바꾸며 착지 지점을 기록하면 어떤 설정에서 골대에 가까워지는지 비교할 수 있습니다.','Keep the ball position and starting angle fixed. Change only the arm speed and record where the ball lands to see which setting brings it closest to the basket.']}
]

export default function Showcase({en,children}:{en:boolean,children:React.ReactNode}){
  const i=en?1:0
  return <section className="robotArchive" aria-label={en?'Student builds':'학생 작품'}>
    <p className="mcModelNote">{en?"Tap a photo to see the original build in action. Distances and speeds in the simulations are illustrative.":"사진을 누르면 학생이 만든 작품의 시연 영상을 볼 수 있어요. 체험에 나오는 거리와 속도는 원리를 설명하기 위한 예시입니다."}</p>
    {works.map(({title,photo,reel,area,y,what,how},index)=>
      <article id={photo} key={photo} className={index?'workItem':'workLead'}>
        <a className="workPhoto" href={'https://www.instagram.com/mecha_coding/reel/'+reel+'/'} target="_blank" rel="noopener noreferrer" aria-label={title[i]+(en?' — Watch on Instagram':' 시연 영상 보기')}>
          <img src={'/images/projects/'+photo+'.jpg'} alt={title[i]} style={{objectPosition:'center '+y+'%'}}/>
          <span>▶　{en?'Watch demo':'시연 보기'}　↗</span>
        </a>
        <div className="workText">
          <span className="tag">0{index+1}　 /　 {area}</span>
          <h2>{title[i]}</h2><p>{what[i]}</p>
          {!index?<Binary en={en}/>:<Experiment kind={photo} en={en}/>}
          <details><summary>{en?'How it could work':'구현 방법 예시'}</summary><p>{how[i]}</p></details>
        </div>
      </article>)}
  {children}</section>
}
