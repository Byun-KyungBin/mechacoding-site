export function VisitSteps({en,contact=false}:{en:boolean,contact?:boolean}){
  const steps=en?[
    ['Book a consultation','Call or message your preferred campus on Naver TalkTalk. Tell us your child’s current grade or year group, interests and previous experience.'],
    ['One-hour assessment','We watch how your child approaches a task, notices an issue and tries a different solution.'],
    ['Trial class','Your child takes part in one project lesson in a regular classroom setting.'],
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

export function parentQuestions(en:boolean){
 const rows=en?[
  ['What is the youngest age you teach?','Children can start at age five. They assemble a robot, put commands in order and watch how the robot responds.'],
  ['Can my child start without typing or coding experience?','Yes. Beginners can arrange blocks to move a robot and check what happens. We consider previous experience during the assessment.'],
  ['Is Grade 4 (Year 5) or later too late to start?','No. A Grade 4 beginner can start with Foundation. From Grade 5 (Year 6), a student might explore coding in Software & AI or build a sensor device in Maker & Innovation.'],
  ['What happens when a student gets stuck?','If the robot overshoots a stop, the coach might ask what the sensor read. The student changes one setting, tests again and explains what changed.'],
  ['How can I tell what my child learned?','Ask your child to show what failed, what they changed and how they checked it. During your consultation, ask which project records you can review for that class.'],
  ['Does my child have to compete?','No. Students can focus on projects. For a competition team, we review experience, event eligibility, team availability and practice commitments together.'],
  ['How should international school families choose a grade?','Use the current Grade or Year at your child’s school. If a new school year is approaching, mention when your child will move up. If your child needs lessons in English, ask the campus to confirm availability for the program and time you want.'],
  ['What is the difference between the assessment and the trial?','The one-hour assessment looks at how your child solves problems. The trial is one project lesson. We use both to discuss a first project and schedule.'],
  ['How often do classes meet and how large are they?','General programs meet once or twice a week. Competition schedules vary by season. Check the class size, lesson length and available times with your preferred campus.'],
  ['What if we need to miss a class?','Contact the campus with the class name and date. Ask about notice requirements and make-up options for that class.'],
  ['Do the two campuses offer different curricula?','Gwanggyo and Homaesil follow the same curriculum. Choose based on travel time and confirm the schedule with the campus.']
 ]:[
  ['몇 살부터 시작할 수 있나요?','5세부터 참여할 수 있습니다. 직접 로봇을 조립하고 명령 순서를 바꿔 가며 움직임이 어떻게 달라지는지 살펴봅니다.'],
  ['아직 타자가 서툴고 코딩도 처음인데 괜찮을까요?','네. 처음에는 블록을 순서대로 놓아 로봇을 움직여 볼 수 있어요. 레벨 진단에서 아이가 혼자 해 본 활동을 살펴 시작점을 정합니다.'],
  ['초4(G4 · Y5) 이후에 시작해도 늦지 않나요?','초4 입문자는 Foundation에서 조립과 센서 제어부터 배울 수 있습니다. 초5(G5 · Y6)부터는 코드를 다루는 Software & AI와 센서 장치를 만드는 Maker & Innovation 중 관심사에 맞춰 살펴보세요.'],
  ['아이가 막히면 선생님은 어떻게 도와주시나요?','로봇이 정지선을 지나쳤다면 “센서에 어떤 숫자가 찍혔을까?”라고 묻습니다. 학생이 조건을 하나씩 바꿔 다시 달려 보고, 어떤 변화가 있었는지 설명하도록 돕습니다.'],
  ['부모가 아이의 배움을 어떻게 확인할 수 있을까요?','“처음에 안 됐던 게 뭐야?”, “무엇을 바꿔서 확인했어?”라고 물어보세요. 과정별로 어떤 작품과 기록을 함께 볼 수 있는지는 상담 때 확인해 주세요.'],
  ['대회에 꼭 참가해야 하나요?','일반 과정에서는 대회에 참가하지 않고도 프로젝트를 진행할 수 있습니다. 대회반을 희망하면 학생의 경험, 대회별 참가 자격, 팀 구성과 연습 일정을 함께 검토합니다.'],
  ['국제학교나 해외 학교에 다니면 어떤 학년을 선택하나요?','재학 중인 학교의 Grade 또는 Year를 기준으로 선택해 주세요. 학년이 바뀌는 시기라면 상담할 때 진급 시기도 알려 주세요. 영어 수업이 필요하면 희망 과정과 시간대를 알려 주시고, 해당 캠퍼스에 진행 가능 여부를 확인해 주세요.'],
  ['레벨 진단과 체험 수업은 어떻게 다른가요?','1시간 레벨 진단은 과제를 풀어 가는 방식을 살펴보는 시간입니다. 체험 수업에서는 프로젝트 수업에 한 번 참여합니다. 두 경험을 바탕으로 첫 프로젝트와 일정을 안내합니다.'],
  ['주 몇 회 수업하고 한 반에 몇 명인가요?','일반 과정은 주 1~2회이며 대회반은 시즌에 따라 연습 일정이 달라집니다. 희망 캠퍼스에 과정과 요일을 말씀해 주시면 해당 반의 정원과 수업 시간을 확인할 수 있습니다.'],
  ['결석할 때 보강은 어떻게 문의하나요?','수강 중인 캠퍼스에 과정명과 결석 예정일을 알려 주세요. 해당 반의 사전 연락 기준과 보강 가능 여부를 함께 확인해 주세요.'],
  ['광교와 호매실의 교육과정은 어떻게 다른가요?','두 캠퍼스는 같은 교육과정을 운영합니다. 통학하기 편한 곳을 고르고 희망 요일과 시간대에 수업이 가능한지 확인해 주세요.']
 ]
 return rows.map(([q,a])=>({q,a}))
}
