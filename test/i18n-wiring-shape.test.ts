import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// "use client" komponenty se v tomhle projektu nedají přímo importovat
// do node:test (stejná konvence jako KdeJeMetro.cz) — ověřuje se
// zdrojový text.
function readSource(relativePath: string): string {
  return readFileSync(fileURLToPath(new URL(`../${relativePath}`, import.meta.url)), "utf-8");
}

describe("components/HomePage.tsx — pozadí obsahu a odkaz na KdeJeMetro.cz", () => {
  const source = readSource("components/HomePage.tsx");

  test("<main> má nastavené pozadí z public/hero-hospoda.webp", () => {
    assert.match(source, /bg-\[url\('\/hero-hospoda\.webp'\)\]/);
  });

  test("odkaz na kdejemetro.cz je skutečný <a href> s target=_blank a rel=noopener", () => {
    assert.match(source, /href="https:\/\/kdejemetro\.cz"/);
    assert.match(source, /target="_blank"/);
    assert.match(source, /rel="noopener noreferrer"/);
  });

  test("používá dict.crossLink texty, ne natvrdo zapsané", () => {
    assert.match(source, /\{dict\.crossLink\.question\}/);
    assert.match(source, /\{dict\.crossLink\.answer\}/);
    assert.match(source, /\{dict\.crossLink\.linkLabel\}/);
  });

  test("banner pro inzerci je mailto: odkaz s dict.adBanner texty, ne natvrdo zapsaný e-mail", () => {
    assert.match(source, /href=\{`mailto:\$\{dict\.adBanner\.email\}`\}/);
    assert.match(source, /\{dict\.adBanner\.text\}/);
    assert.doesNotMatch(source, /mailto:ads@kdejehospoda\.cz/);
  });
});

describe("components/i18n/VulgarToggle.tsx", () => {
  const source = readSource("components/i18n/VulgarToggle.tsx");

  test("je skutečné accessible tlačítko s aria-pressed", () => {
    assert.match(source, /aria-pressed=\{vulgar\}/);
    assert.match(source, /onClick=\{toggleVulgar\}/);
  });

  test("aria-label se mění podle stavu (zapnuto/vypnuto)", () => {
    assert.match(source, /vulgar \? dict\.header\.vulgarAriaLabelOn : dict\.header\.vulgarAriaLabelOff/);
  });
});

describe("components/HomeClient.tsx — 18+ režim mění jen CTA tlačítko, ne H1", () => {
  const source = readSource("components/HomeClient.tsx");

  test("H1 používá dict.finder.heading (stabilní), ne getCtaLabel", () => {
    assert.match(source, /<h1[^>]*>.*\{dict\.finder\.heading\}/);
  });

  test("CTA tlačítko používá getCtaLabel(locale, vulgar)", () => {
    assert.match(source, /getCtaLabel\(locale, vulgar\)/);
  });

  test("neimportuje neexistující getMainHeading (starý název funkce)", () => {
    assert.doesNotMatch(source, /getMainHeading/);
  });
});

describe("components/AppHeader.tsx — obsahuje jazykové menu i 18+ přepínač", () => {
  const source = readSource("components/AppHeader.tsx");

  test("vykresluje LanguageMenu a VulgarToggle", () => {
    assert.match(source, /<LanguageMenu/);
    assert.match(source, /<VulgarToggle/);
  });
});

describe("lib/i18n/types.ts — VULGAR_STORAGE_KEY je projektově specifický", () => {
  const source = readSource("lib/i18n/types.ts");

  test("localStorage klíč se nekříží s KdeJeMetro.cz", () => {
    assert.match(source, /VULGAR_STORAGE_KEY = "kdejehospoda_vulgar"/);
  });
});

describe("app/(cs)/layout.tsx, app/en/layout.tsx, app/de/layout.tsx, app/ua/layout.tsx — správný <html lang>", () => {
  test("každá jazyková route group nastavuje svůj vlastní <html lang>", () => {
    assert.match(readSource("app/(cs)/layout.tsx"), /<html lang="cs">/);
    assert.match(readSource("app/en/layout.tsx"), /<html lang="en">/);
    assert.match(readSource("app/de/layout.tsx"), /<html lang="de">/);
    assert.match(readSource("app/ua/layout.tsx"), /<html lang="uk">/);
  });
});

describe("next.config.ts — /uk přesměruje na /ua", () => {
  test("trvalé přesměrování, ne duplicitní indexovatelná cesta", () => {
    const source = readSource("next.config.ts");
    assert.match(source, /source: "\/uk"/);
    assert.match(source, /destination: "\/ua"/);
    assert.match(source, /permanent: true/);
  });
});

describe("app/sitemap.ts — 4 jazykové varianty s hreflang", () => {
  test("obsahuje přesně čtyři URL s obousměrnými alternates", () => {
    const source = readSource("app/sitemap.ts");
    assert.match(source, /CS_URL/);
    assert.match(source, /EN_URL/);
    assert.match(source, /DE_URL/);
    assert.match(source, /UA_URL/);
    assert.match(source, /alternates: \{ languages: LANGUAGES \}/);
  });
});
