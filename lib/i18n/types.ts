// Převzato z KdeJeMetro.cz (lib/i18n/types.ts) — stejný vzor: URL je
// jediný zdroj pravdy pro jazyk (žádná detekce z navigator.language,
// žádné klientské přepnutí bez navigace).
export type Locale = "cs" | "en" | "de" | "uk";

export const LOCALES: readonly Locale[] = ["cs", "en", "de", "uk"];

export const VULGAR_STORAGE_KEY = "kdejehospoda_vulgar";

/** URL segment pod app/ (route group "(cs)" pro "" se na URL neprojeví). */
export type LocaleRoute = "" | "en" | "de" | "ua";

/** URL segment -> interní locale. Ukrajinská URL "/ua" (kód země) mapuje na jazykový locale "uk" (ISO 639-1), nikdy naopak. */
export const routeToLocale = {
  "": "cs",
  en: "en",
  de: "de",
  ua: "uk",
} as const satisfies Record<LocaleRoute, Locale>;

/** Locale -> absolutní cesta od kořene (bez domény) — jediné místo, které zná mapování zpět. */
export const localeToRoute = {
  cs: "/",
  en: "/en",
  de: "/de",
  uk: "/ua",
} as const satisfies Record<Locale, string>;
