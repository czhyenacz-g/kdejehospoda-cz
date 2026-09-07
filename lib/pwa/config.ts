import type { Metadata, Viewport } from "next";

// Jediné místo s brandingem pro "Přidat na plochu" (Web App Manifest,
// <meta name="theme-color">, Apple Web App metadata) — stejný vzor jako
// KdeJeMetro.cz (lib/pwa/config.ts). Barvy NEJSOU vymyšlené nanovo, jsou
// převzaté z tailwind.config.ts (beer-600 = barva hlavního CTA tlačítka
// "Najít nejbližší hospodu", beer-50 = skutečné pozadí <body>).
export const PWA_NAME = "KdeJeHospoda.cz";
export const PWA_SHORT_NAME = "Hospoda";
export const PWA_DESCRIPTION = "Najděte nejbližší hospodu, bar nebo biergarten podle své polohy. Teď i jako appka na ploše telefonu.";

/** = tailwind.config.ts colors.beer[600] — stejná barva jako hlavní CTA tlačítko (HomeClient.tsx). */
export const PWA_THEME_COLOR = "#C97F1E";
/** = tailwind.config.ts colors.beer[50], stejné pozadí <body> jako ve všech root layoutech. */
export const PWA_BACKGROUND_COLOR = "#FFF8EB";

export const PWA_VIEWPORT: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: PWA_THEME_COLOR,
};

/**
 * appleWebApp metadata — sdílené mezi všemi čtyřmi jazykovými "root"
 * layouty (app/(cs)/layout.tsx atd.), protože žádný sdílený
 * app/layout.tsx neexistuje (stejný "multiple root layouts" vzor jako
 * KdeJeMetro.cz). `title` je krátký název pod ikonou na ploše.
 */
export const PWA_APPLE_WEB_APP_METADATA: NonNullable<Metadata["appleWebApp"]> = {
  capable: true,
  statusBarStyle: "default",
  title: PWA_SHORT_NAME,
};
