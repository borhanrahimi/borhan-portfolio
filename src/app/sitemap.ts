import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

// One page: Home, with About, Experience, Projects, and Contact as its sections (ADR 0023).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    {
      url: `${siteUrl}/Borhan_Rahimi_RESUME.pdf`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
