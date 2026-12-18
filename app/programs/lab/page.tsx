import Lab from '../../robotics-lab/Journey'; import '../../robotics-lab/journey.css';
import '../../robotics-lab/lab.css';
const title = '로봇 코딩 실험실 | 메카코딩학원 Robotics Lab';
const description = '연령별 24과목의 미션과 정지 거리, 라인 트레이싱, 기어비, 로봇팔, PID 제어, 이미지 분류를 직접 실험해 보세요.';
const url = 'https://www.mechacoding.kr/programs/lab';
const images = ['https://www.mechacoding.kr/images/og-image.png'];
export const metadata = { title, description, alternates:{canonical:url}, openGraph:{title,description,url,images}, twitter:{card:'summary_large_image',title,description,images} };
export default function Page(){return <Lab/>}
