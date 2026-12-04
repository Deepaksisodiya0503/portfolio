import type { MetadataRoute } from "next";
const siteUrl = "https://deepak-portfolio-bice.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
