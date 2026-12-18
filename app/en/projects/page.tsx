import Projects from '../../projects/Projects'
export const metadata = {
  "title": "Student Projects & Competitions | MechaCoding Academy",
  "description": "From first builds to competition, see how MechaCoding students solve problems together.",
  "alternates": {
    "canonical": "https://www.mechacoding.kr/en/projects",
    "languages": {
      "ko": "https://www.mechacoding.kr/projects",
      "en": "https://www.mechacoding.kr/en/projects"
    }
  },
  "openGraph": {
    "title": "Student Projects & Competitions | MechaCoding Academy",
    "description": "From first builds to competition, see how MechaCoding students solve problems together.",
    "url": "https://www.mechacoding.kr/en/projects",
    "images": [
      "https://www.mechacoding.kr/images/og-image.png"
    ]
  }
}
export default function Page(){return <Projects en={true} />}
