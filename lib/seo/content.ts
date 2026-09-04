import type { Locale } from "../i18n/types.ts";

// Stejný vzor jako KdeJeMetro.cz (lib/seo/content.ts), ale mnohem menší
// rozsah (žádné FAQ/rozcestník — MVP má jen jednu stránku na jazyk).
export type SeoContent = {
  title: string;
  description: string;
  ogLocale: "cs_CZ" | "en_US" | "de_DE" | "uk_UA";
};

const cs: SeoContent = {
  title: "Kde je hospoda? – Najdi nejbližší hospodu",
  description: "Najdi nejbližší hospodu, bar nebo pivnici podle své aktuální polohy a spusť navigaci jedním kliknutím.",
  ogLocale: "cs_CZ",
};

const en: SeoContent = {
  title: "Where is the pub? – Find the nearest pub",
  description: "Find the nearest pub, bar or beer garden based on your current location and start navigation with one click.",
  ogLocale: "en_US",
};

const de: SeoContent = {
  title: "Wo ist die Kneipe? – Nächste Kneipe finden",
  description: "Finden Sie die nächste Kneipe, Bar oder den nächsten Biergarten anhand Ihres Standorts und starten Sie die Navigation mit einem Klick.",
  ogLocale: "de_DE",
};

const uk: SeoContent = {
  title: "Де паб? – Знайти найближчий паб",
  description: "Знайдіть найближчий паб, бар чи пивний сад за вашим місцезнаходженням і запустіть навігацію одним кліком.",
  ogLocale: "uk_UA",
};

const SEO_CONTENT: Record<Locale, SeoContent> = { cs, en, de, uk };

export function getSeoContent(locale: Locale): SeoContent {
  return SEO_CONTENT[locale];
}
