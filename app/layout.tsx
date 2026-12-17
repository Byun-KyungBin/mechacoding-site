import type { Metadata } from "next";
import "./globals.css";
import "./interactions.css";
import ClientLayout from "./ClientLayout";

const siteTitle =
  "메카코딩학원 | 수원 광교·호매실 로봇코딩·AI 교육";

const siteDescription =
  "수원 광교·호매실에서 5세부터 고등학생까지 직접 로봇을 설계하고 코딩합니다. 원장 지도 아래 진행하는 Python·AI 프로젝트와 로봇대회 준비 과정을 살펴보세요.";

const siteUrl = "https://www.mechacoding.kr";

export const metadata: Metadata = {
  title: siteTitle,

  description: siteDescription,

  keywords: [
    "메카코딩학원",
    "수원코딩학원",
    "로봇코딩",
    "VEX Robotics",
    "VEX IQ",
    "VEX V5",
    "AI교육",
    "Python교육",
    "초등코딩",
    "중등코딩",
    "고등코딩",
    "광교코딩학원",
    "호매실코딩학원",
    "권선구코딩학원",
    "로보틱스",
    "코딩대회",
    "대회준비반",
  ],

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "메카코딩학원",
    type: "website",
    images: [
      {
        url: `${siteUrl}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: "메카코딩학원",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteUrl}/images/og-image.png`],
  },

  verification: {
    google: "3qEYUIoNZEhr1uF-y-kP9cYK49gwqbSsHi7UQF1YFjA",
  },

  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="scroll-smooth">
      <head>
        <link rel="icon" href="/images/favicon.ico" />
        <link rel="apple-touch-icon" href="/images/favicon.ico" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>

      <body className="bg-white text-black antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
