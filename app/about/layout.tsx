import type { Metadata } from "next";

const title = "변경빈 대표원장 소개와 로봇대회 지도 경험 | 메카코딩학원";
const description = "메카코딩학원의 교육 철학과 대표원장의 로보틱스 지도 경험을 소개합니다. 학생이 직접 설계하고 실험하며 문제를 해결하는 과정을 살펴보세요.";
const url = "https://www.mechacoding.kr/about";
const images = ["https://www.mechacoding.kr/images/og-image.png"];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, siteName: "메카코딩학원", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <>{children}</>;
}
