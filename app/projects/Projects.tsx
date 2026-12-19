import Showcase from './Showcase'
import './projects.css'

export default function Projects({en=false}:{en?:boolean}) {
  const t=(ko:string,eng:string)=>en?eng:ko
  return <div className="studentProjects">
<div className="intro academyIntro">
<p>Projects</p>
<h1>{t("학생 작품과 로봇 대회","Student projects and competitions")}</h1>
</div>
<Showcase en={en}><figure>
<div>
<img loading="lazy" src="/images/projects/build.jpg" alt={t("작업대에서 부품을 조립하는 학생", "Student assembling a robot at a workbench")} />
</div>
<figcaption>
<span className="tag">07　 /　 BUILD</span>
<h2>{t("바퀴를 달았는데,", "Why won’t the")}{' '}{t("왜 안 구를까?", "wheels turn?")}</h2>
<p>{t("바퀴가 뻑뻑할 때, 모터부터 바꿔야 할까요? 손으로 바퀴를 돌려 보면 전원을 켜기 전에도 알 수 있는 게 있습니다.", "A wheel feels stiff. Should we replace the motor? Turning it by hand can tell us a lot before we even switch on the power.")}</p>
<details>
<summary>{t("수업에서 살펴보는 세 가지", "Three checks at the workbench")}</summary>
<p>{t("바퀴가 차체에 닿는지, 축이 양쪽 구멍을 곧게 지나는지, 부품을 너무 꽉 끼우지는 않았는지 확인합니다. 한 곳만 고치고 다시 돌려 보면 원인을 좁힐 수 있습니다.", "Does the wheel rub against the frame? Does the axle run straight through both holes? Are the parts pressed too tightly together? Change one thing at a time and spin the wheel again.")}</p>
</details>
</figcaption>
</figure></Showcase>
<div className="row section">
<small>TEAM PROJECTS</small>
<small>08 — 09</small>
</div>
<div className="grid">
<article>
<img loading="lazy" src="/images/projects/team.jpg" alt={t("로봇과 함께한 학생들", "MechaCoding students around the competition field")} />
<span className="tag">08　 /　 TEAMWORK</span>
<h2>{t("로봇은 왜 5cm 더 갔을까?", "Why did the robot overshoot by 5 cm?")}</h2>
<p>{t("바퀴가 미끄러졌을까요? 정지 명령이 늦었을까요? 팀원들이 주행 기록과 코드를 함께 보며 다음 실험을 설계합니다.", "Did the wheels slip, or did the stop command come too late? The team compares the run log with the code to plan the next test.")}</p>
</article>
<article>
<img loading="lazy" src="/images/projects/championship.jpg" alt={t("국내 로봇 대회 현장", "Students at the South Korea National Championship")} />
<span className="tag">09　 /　 COMPETITION</span>
<h2>{t("2026 VEX IQ 한국 내셔널 챔피언십", "2026 VEX IQ South Korea National Championship")}</h2>
<p>{t("한 팀의 로봇으로 실력을 겨루는 로봇 스킬과 두 팀이 힘을 합치는 팀워크 경기. 같은 로봇이라도 경기에 따라 전략이 달라집니다.", "In Robot Skills, one team takes the field. In a Teamwork match, two teams score together. The same robot needs a different strategy for each challenge.")}</p>
</article>
</div>
<footer className="row">
<b>Where Ideas Become Reality.</b>
<a href={en?"/en/programs":"/programs"}>{t("교육과정 보기　↗", "Explore programs ↗")}</a>
</footer>
</div>
}

