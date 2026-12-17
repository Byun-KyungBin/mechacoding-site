import type { Metadata } from "next";

const title = "로봇공학·Python·AI 교육과정과 로봇대회 준비 | 메카코딩학원";
const description = "로봇코딩 입문부터 VEX IQ·V5 대회 준비, Python과 AI 프로젝트까지 학생의 경험에 맞는 7단계 교육과정을 비교하세요.";
const url = "https://www.mechacoding.kr/programs";
const images = ["https://www.mechacoding.kr/images/og-image.png"];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, siteName: "메카코딩학원", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <>{children}</>;
}
