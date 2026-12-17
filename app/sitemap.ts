import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["","/programs","/robotics-lab","/about","/contact"].map(p=>({url:"https://www.mechacoding.kr/en"+p, priority:0.8})),
    {url:"https://www.mechacoding.kr/robotics-lab", changeFrequency:"monthly", priority:0.9},
    {
      url: "https://www.mechacoding.kr",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://www.mechacoding.kr/about",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.mechacoding.kr/programs",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://www.mechacoding.kr/contact",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
