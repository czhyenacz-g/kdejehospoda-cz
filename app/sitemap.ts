import type { MetadataRoute } from "next";
import { SITE_URL } from "./config/site.ts";

// Zatím jediná stránka (zadání bod 18 — nevyrábět stovky SEO landing
// pages v MVP).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 1 }];
}
