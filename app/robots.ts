import type { MetadataRoute } from "next";
const siteUrl = "https://deepak-portfolio-bice.vercel.app";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: siteUrl + "/sitemap.xml", host: siteUrl };
}
