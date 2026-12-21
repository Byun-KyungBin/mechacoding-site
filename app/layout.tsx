import type { Metadata } from "next";
import "./globals.css";
import "./interactions.css";
import "./reading.css";
import "./flow.css";
import ClientLayout from "./ClientLayout";

const siteTitle =
  "메카코딩학원 | 수원 광교·호매실 로봇코딩·AI 교육";

const siteDescription =
  "수원 광교·호매실에서 5세부터 고등학생까지 로봇을 직접 설계하고 코딩합니다. 원장이 커리큘럼과 기준을 설계하고 전담 코치와 함께 이끄는 Python·AI 프로젝트와 로봇대회 준비 과정을 살펴보세요.";

const siteUrl = "https://www.mechacoding.kr";

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "메카코딩학원",
  alternateName: "MechaCoding Academy",
  url: siteUrl,
  logo: `${siteUrl}/images/MechaCoding-logo-black.png`,
  image: `${siteUrl}/images/og-image.png`,
  description: siteDescription,
  sameAs: [
    "https://www.instagram.com/mecha_coding/",
    "https://blog.naver.com/steamplus_suwon",
  ],
  department: [
    {
      "@type": "EducationalOrganization",
      name: "메카코딩학원 광교 캠퍼스",
      telephone: "+82-31-895-5774",
      url: `${siteUrl}/contact`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "에듀타운로 84, 세븐스퀘어 3층 304호",
        addressLocality: "수원시 영통구",
        addressRegion: "경기도",
        addressCountry: "KR",
      },
    },
    {
      "@type": "EducationalOrganization",
      name: "메카코딩학원 호매실 캠퍼스",
      telephone: "+82-31-292-2697",
      url: `${siteUrl}/contact`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "금곡로196번길 61, 에스지프라자 3층 304호",
        addressLocality: "수원시 권선구",
        addressRegion: "경기도",
        addressCountry: "KR",
      },
    },
  ],
};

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
    canonical: siteUrl + "/?lang=ko",
    languages: { ko: siteUrl + "/?lang=ko", en: siteUrl + "/en" },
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <link rel="stylesheet" href="/atelier.css" />
      </head>

      <body className="bg-white text-black antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
