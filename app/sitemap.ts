import type { MetadataRoute } from "next";
import { SITE_URL } from "./config/site.ts";

// Všechny čtyři indexovatelné jazykové varianty homepage (stejný vzor
// jako KdeJeMetro.cz) — klíče jsou hreflang kódy (uk, ne ua), hodnoty
// jsou skutečné URL (/ua).
const CS_URL = SITE_URL;
const EN_URL = `${SITE_URL}/en`;
const DE_URL = `${SITE_URL}/de`;
const UA_URL = `${SITE_URL}/ua`;
const LANGUAGES = { cs: CS_URL, en: EN_URL, de: DE_URL, uk: UA_URL };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: CS_URL, changeFrequency: "weekly", priority: 1, alternates: { languages: LANGUAGES } },
    { url: EN_URL, changeFrequency: "weekly", priority: 0.9, alternates: { languages: LANGUAGES } },
    { url: DE_URL, changeFrequency: "weekly", priority: 0.9, alternates: { languages: LANGUAGES } },
    { url: UA_URL, changeFrequency: "weekly", priority: 0.9, alternates: { languages: LANGUAGES } },
    { url: `${SITE_URL}/mcp`, changeFrequency: "monthly", priority: 0.4 },
  ];
}
