import type { Metadata } from "next";

const title = "수원 광교·호매실 캠퍼스 위치와 수강 상담 | 메카코딩학원";
const description = "광교 031-895-5774, 호매실 031-292-2697. 캠퍼스별 지도와 전화번호를 확인하고 아이의 나이와 경험에 맞는 첫 프로젝트를 상담하세요.";
const url = "https://www.mechacoding.kr/contact";
const images = ["https://www.mechacoding.kr/images/og-image.png"];
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, images, siteName: "메카코딩학원", type: "website" },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <>{children}</>;
}
