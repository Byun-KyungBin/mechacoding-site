import Projects from './Projects'
export const metadata = {
  "title": "학생 로봇 프로젝트와 대회 | 메카코딩학원",
  "description": "첫 로봇 조립부터 팀 프로젝트와 VEX IQ 대회까지, 메카코딩 학생들이 문제를 해결하는 과정을 만나보세요.",
  "alternates": {
    "canonical": "https://www.mechacoding.kr/projects",
    "languages": {
      "ko": "https://www.mechacoding.kr/projects",
      "en": "https://www.mechacoding.kr/en/projects"
    }
  },
  "openGraph": {
    "title": "학생 로봇 프로젝트와 대회 | 메카코딩학원",
    "description": "첫 로봇 조립부터 팀 프로젝트와 VEX IQ 대회까지, 메카코딩 학생들이 문제를 해결하는 과정을 만나보세요.",
    "url": "https://www.mechacoding.kr/projects",
    "images": [
      "https://www.mechacoding.kr/images/og-image.png"
    ]
  }
}
export default function Page(){return <Projects en={false} />}
