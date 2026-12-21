export function VisitSteps({en,contact=false}:{en:boolean,contact?:boolean}){
  const steps=en?[
    ['Book a consultation','Call your preferred campus or send a message via Naver Talk. Tell us your child’s current grade or year group, interests and previous experience.'],
    ['One-hour assessment','We watch how your child approaches a task, notices an issue and tries a different solution.'],
    ['Trial class','Your child joins a regular class for one project-based lesson.'],
    ['Program recommendation','We use observations from both sessions to suggest a starting program, a first project and a schedule.']
  ]:[
    ['상담 예약','원하는 캠퍼스에 전화나 네이버 톡톡으로 학생이 재학 중인 학년(한국 학년, Grade 또는 Year)과 관심 분야, 수업 경험을 알려 주세요.'],
    ['1시간 레벨 진단','학생이 과제를 어떻게 시작하고, 막힌 지점에서 무엇을 바꿔 다시 시도하는지 살펴봅니다.'],
    ['체험 수업','정규 수업과 같은 환경에서 학생이 직접 프로젝트 수업에 한 번 참여합니다.'],
    ['과정 안내','진단과 체험 수업에서 살펴본 내용을 바탕으로 시작 과정과 첫 프로젝트, 수업 일정을 제안합니다.']
  ]
  return <>{steps.map(([title,desc],i)=>contact?
    <div key={i} className="border-t border-black/10 pt-5">
      <span className="text-[11px] tracking-[0.24em] text-black/50">0{i+1}</span>
      <h3 className="mt-2 text-[15px] font-semibold">{title}</h3>
      <p className="mt-2 text-[14px] leading-[1.8] text-black/65">{desc}</p>
    </div>:
    <div key={i} className="trial-step">
      <div className="flex items-start gap-4">
        <span className="text-2xl font-bold text-black/40 flex-shrink-0 w-10">0{i+1}</span>
        <div><h3 className="text-lg font-bold mb-1">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p></div>
      </div>
    </div>)}</>
}

type Pair = [string, string]
type Question = [Pair, Pair, string, Pair]
const courses: Pair = ['교육과정 비교하기','Compare programs']
const contact: Pair = ['캠퍼스별 상담 안내','Contact a campus']
const projects: Pair = ['학생 작품과 시연 보기','Explore student projects']
const topics: {name:Pair; rows:Question[]}[] = [
  {name:['시작과 과정 선택','Getting started'],rows:[
    [['코딩이 처음인데 타자를 잘 못 쳐도 될까요?','Can my child start before they can type?'],
     ['네. 블록을 순서대로 놓아 로봇을 움직이는 것부터 시작할 수 있습니다. 예를 들어 ‘앞으로 가기’와 ‘회전하기’의 순서를 바꿔 보고, 로봇이 어디에 도착하는지 비교해 봅니다.','Yes. Beginners can arrange blocks to control a robot. For example, your child might swap “move forward” and “turn” and see where the robot ends up.'],
     '/programs',courses],
    [['몇 살부터 시작할 수 있나요?','What’s the youngest age you accept?'],
     ['5세부터 시작할 수 있습니다. 5~7세를 위한 Discovery에서는 로봇을 직접 조립하고, 명령을 하나씩 바꾸며 움직임을 관찰합니다.','Children can start at age five. In Discovery, children aged 5–7 build a robot and see how its movements change as they try different commands.'],
     '/programs#stage-1',['Discovery 과정 보기','Explore Discovery']],
    [['초등학교 4학년 이후에 시작해도 늦지 않나요?','Is Grade 4 too late to start?'],
     ['늦지 않습니다. 초4(G4 · Y5) 입문자는 Foundation에서 조립과 센서 활용부터 배울 수 있습니다. 초5(G5 · Y6)부터는 코드를 직접 작성하는 Software & AI와 센서로 장치를 만드는 Maker & Innovation도 선택지입니다.','No. Beginners in Grade 4 (roughly Year 5) can start with robot building and sensors in Foundation. From Grade 5 (roughly Year 6), students can also explore programming in Software & AI or build sensor-based devices in Maker & Innovation.'],
     '/programs#stage-2',['Foundation부터 살펴보기','Explore Foundation']],
    [['국제학교에 다니면 어느 학년을 선택하나요?','Should I use my child’s Grade or Year?'],
     ['현재 학교에서 쓰는 Grade 또는 Year를 그대로 선택해 주세요. 한국 학년과의 비교는 참고용이며 학교마다 입학 기준과 학년 시작일이 다릅니다. 곧 진급한다면 상담 때 시기도 알려 주세요.','Use the Grade or Year your child’s school uses now. The Korean grade ranges are a guide because enrolment cutoffs and school calendars vary. If your child is moving up soon, tell us when.'],
     '/programs',['학년별 과정 안내','View grade ranges']]]
  },
  {name:['수업과 성장','In class'],rows:[
    [['아이가 막히면 선생님은 어떻게 도와주시나요?','How do coaches help when a child gets stuck?'],
     ['로봇이 정지선을 지나쳤다면 코치는 “선을 지날 때 센서에 어떤 값이 나왔어?”라고 묻습니다. 아이가 직접 멈추는 조건을 하나 바꿔 다시 달려 보고, 어디에서 멈췄는지 비교하도록 돕습니다.','If a robot rolls past a line, the coach might ask, “What did the sensor read as it crossed the line?” Your child then changes one setting, runs the robot again and compares where it stops.'],
     '/about#philosophy',['수업 철학 읽기','Read about our approach']],
    [['집에서 아이가 배운 내용을 어떻게 확인할까요?','How can I tell what my child has learned?'],
     ['작품을 보며 “처음엔 어떻게 움직였어?”, “어디를 바꿨어?”, “잘되는지 어떻게 확인했어?”라고 물어보세요. 어떤 작품과 기록을 함께 볼 수 있는지는 과정별로 상담 때 확인하실 수 있습니다.','Try asking, “What happened the first time? What did you change? How did you check that it worked?” Ask the campus which projects and records you can review for your child’s class.'],
     '/projects',projects],
    [['로봇을 배우려면 대회에도 나가야 하나요?','Does my child have to compete?'],
     ['아니요. 일반 과정에서는 대회에 나가지 않고도 프로젝트를 진행할 수 있습니다. 대회반을 희망하면 학생의 경험과 대회별 참가 자격, 팀 구성, 연습 일정을 함께 검토합니다.','No. Students can work on projects without competing. If your child is interested in joining a team, we’ll discuss their experience, event eligibility, team availability and practice schedule.'],
     '/programs#stage-3',['로보틱스 대회 과정 보기','Explore competition programs']],
    [['영어로 수업을 받을 수 있나요?','Can my child take classes in English?'],
     ['희망 캠퍼스에 과정과 가능한 요일, 시간대를 알려 주시고 영어로 수업을 진행할 수 있는지 먼저 확인해 주세요.','Please check with your preferred campus before booking. Tell the team which program you’re considering and the days and times that work for you so they can confirm whether instruction in English is available.'],
     '/contact',contact]]
  },
  {name:['체험과 등록','Trial & schedule'],rows:[
    [['레벨 진단과 체험 수업은 어떻게 다른가요?','How does the assessment differ from a trial class?'],
     ['1시간 레벨 진단에서는 아이가 과제를 어떻게 시작하고 막힐 때 무엇을 바꾸는지 살펴봅니다. 체험 수업에서는 정규 수업에 한 번 참여해 프로젝트를 진행합니다. 두 경험을 바탕으로 시작 과정과 첫 프로젝트, 일정을 제안합니다.','During the one-hour assessment, we observe how your child tackles a task and what they try when they get stuck. In the trial, they join a regular class for one project lesson. We use both sessions to recommend a program, a first project and a schedule.'],
     '/contact',contact],
    [['주 몇 회 수업하고 한 반에 몇 명인가요?','How often do classes meet, and how big are they?'],
     ['일반 과정은 주 1~2회입니다. 대회반은 시즌에 따라 연습 일정이 달라집니다. 희망 캠퍼스에 과정과 요일을 알려 주시면 해당 반의 정원과 수업 시간을 확인할 수 있습니다.','Regular classes meet once or twice a week. Competition practice varies by season. Ask your preferred campus about class size, lesson length and available times for the program and day you have in mind.'],
     '/contact',contact],
    [['광교와 호매실의 교육과정이 다른가요?','Do both campuses teach the same curriculum?'],
     ['두 캠퍼스의 교육과정은 같습니다. 통학하기 편한 곳을 고른 뒤 희망하는 과정과 요일, 시간대를 전화나 네이버 톡톡으로 문의해 주세요.','Yes. Gwanggyo and Homaesil follow the same curriculum. Choose the campus that’s easier to reach, then call or use Naver Talk to check when your preferred program meets.'],
     '/contact',['두 캠퍼스 위치 보기','See both locations']],
    [['결석 예정인데 보강은 어떻게 문의하나요?','What if my child needs to miss a class?'],
     ['수강 중인 캠퍼스에 과정명과 결석 예정일을 알려 주세요. 언제까지 미리 연락해야 하는지, 해당 반에서 보강이 가능한지 함께 확인해 주세요.','Contact your campus with the class name and the date your child will miss. Ask how much notice is needed and whether a make-up lesson is available for that class.'],
     '/contact',contact]]
  }
]

export function parentQuestions(en:boolean){
  const i = en ? 1 : 0
  return topics.map(({name,rows})=>({
    name:name[i],
    rows:rows.map(([q,a,path,label])=>({q:q[i],a:a[i],href:(en?'/en':'')+path,label:label[i]}))
  }))
}
