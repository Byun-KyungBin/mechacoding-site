import { MetadataRoute } from "next";

const pages = ["", "/programs", "/programs/lab", "/projects", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...pages.map((p, i) => ({
      url: "https://www.mechacoding.kr" + (p || "/?lang=ko"),
      lastModified,
      changeFrequency: i === 0 ? ("weekly" as const) : ("monthly" as const),
      priority: i === 0 ? 1 : p === "/programs/lab" ? 0.9 : 0.8,
      alternates: {
        languages: {
          ko: "https://www.mechacoding.kr" + (p || "/?lang=ko"),
          en: "https://www.mechacoding.kr/en" + p,
        },
      },
    })),
    ...pages.map(p => ({
      url: "https://www.mechacoding.kr/en" + p,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          ko: "https://www.mechacoding.kr" + (p || "/?lang=ko"),
          en: "https://www.mechacoding.kr/en" + p,
        },
      },
    })),
  ];
}
