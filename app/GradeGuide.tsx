// Comparison bands only. The program filter and recommendation rules remain independent.
type Band = readonly [string, string, string, string]
const early: Band = ['5~7세', 'Ages 5–7', 'Pre-K–K', 'Early Years / Y1']
const middle: Band = ['중1~3', 'KR Middle 1–3', 'G7–9', 'Y8–10']
const upper: Band = ['고1~3', 'KR High 1–3', 'G10–12', 'Y11–13']
const secondary: Band = ['중1~고3', 'KR Middle 1–High 3', 'G7–12', 'Y8–13']
const senior: Band = ['초5~고3', 'KR Primary 5–High 3', 'G5–12', 'Y6–13']

const filters: Band[] = [
  ['전체','All','',''], early,
  ['초1~3','KR Primary 1–3','G1–3','Y2–4'],
  ['초4','KR Primary 4','G4','Y5'],
  ['초5~6','KR Primary 5–6','G5–6','Y6–7'], middle, upper
]
const programs: Band[] = [
  early,
  ['초1~3 · 초4 입문','KR Primary 1–3, plus beginners in Primary 4','G1–4','Y2–5'],
  ['초1~중3','KR Primary 1–Middle 3','G1–9','Y2–10'],
  secondary, senior, senior, secondary
]

export function gradeName(index:number, en:boolean) {
  const band = filters[index]
  return [band[en ? 1 : 0], band[2], band[3]].filter(Boolean).join(' · ')
}

export function GradeLabel({index,en,course=false}:{index:number,en:boolean,course?:boolean}) {
  const band = (course ? programs : filters)[index]
  return <span className="gradeBand">
    <span>{band[en ? 1 : 0]}</span>
    {band[2] && <span className="gradePair"><span>{band[2]}</span> · <span>{band[3]}</span></span>}
    {course && index===1 && <span>{en ? 'G4 / Y5 for beginners' : 'G4 / Y5는 입문자 대상'}</span>}
  </span>
}

export function GradeGuide({en}:{en:boolean}) {
  return <aside className="gradeGuide">
    <strong>{en ? 'KR · Korean school system' : '한국 학년'}</strong>
    <span>{en ? 'G · US Grade' : 'G · 미국식 Grade'}</span>
    <span>{en ? 'Y · Year (England)' : 'Y · 영국식 Year'}</span>
    <p>{en
      ? 'Use your child’s current grade or year group as a guide. School calendars and entry cutoffs vary, so the ranges may not match exactly, especially in the early years.'
      : '현재 학교의 학년으로 찾아보세요. 학제별 표기는 참고용입니다. 국가와 학교마다 학기 시작일과 입학 기준일이 달라 특히 유아 단계는 차이가 날 수 있습니다.'}</p>
  </aside>
}
