import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { getDictionary, getCtaLabel, dictionaries } from "../lib/i18n/dictionary.ts";
import { LOCALES } from "../lib/i18n/types.ts";

describe("getDictionary", () => {
  test("vrátí slovník pro všechny 4 podporované jazyky", () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      assert.ok(dict.finder.heading.length > 0, `${locale} má prázdný heading`);
    }
  });

  test("žádný text v žádném jazyce není prázdný řetězec", () => {
    for (const locale of LOCALES) {
      const dict = dictionaries[locale];
      assert.notEqual(dict.finder.heading.trim(), "");
      assert.notEqual(dict.finder.cta.trim(), "");
      assert.notEqual(dict.finder.ctaVulgar.trim(), "");
      assert.notEqual(dict.finder.subtitle.trim(), "");
      assert.notEqual(dict.footer.dataLabel.trim(), "");
    }
  });
});

describe("getCtaLabel — 18+ režim mění JEN text CTA tlačítka", () => {
  test("bez vulgárního režimu vrátí normální text (stejný jako dict.finder.cta)", () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      assert.equal(getCtaLabel(locale, false), dict.finder.cta);
    }
  });

  test("s vulgárním režimem vrátí odlišný text (dict.finder.ctaVulgar)", () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      assert.equal(getCtaLabel(locale, true), dict.finder.ctaVulgar);
      assert.notEqual(dict.finder.ctaVulgar, dict.finder.cta);
    }
  });

  test("heading (H1) je stejný bez ohledu na vulgar flag — getCtaLabel na něj vůbec nesahá", () => {
    // Zámek proti regresi: kdyby někdo omylem změnil getCtaLabel tak, aby
    // vracel `heading`/`headingVulgar`, tenhle test by to odhalil.
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      assert.notEqual(getCtaLabel(locale, false), dict.finder.heading);
      assert.notEqual(getCtaLabel(locale, true), dict.finder.heading);
    }
  });
});

describe("crossLink — odkaz na sesterskou appku KdeJeMetro.cz", () => {
  test("žádný text (otázka/odpověď/popisek odkazu) není prázdný v žádném jazyce", () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      assert.notEqual(dict.crossLink.question.trim(), "");
      assert.notEqual(dict.crossLink.answer.trim(), "");
      assert.notEqual(dict.crossLink.linkLabel.trim(), "");
    }
  });

  test("odpověď zmiňuje KdeJeMetro.cz jako čitelný text (i mimo samotný odkaz)", () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      assert.match(dict.crossLink.answer, /KdeJeMetro\.cz/);
    }
  });
});

describe("adBanner — banner pro majitele podniků", () => {
  test("text není prázdný v žádném jazyce, email je stejný napříč jazyky", () => {
    for (const locale of LOCALES) {
      const dict = getDictionary(locale);
      assert.notEqual(dict.adBanner.text.trim(), "");
      assert.equal(dict.adBanner.email, "ads@kdejehospoda.cz");
    }
  });
});

describe("routeToLocale / localeToRoute — konzistence map", () => {
  test("localeToRoute a routeToLocale jsou vzájemně inverzní", async () => {
    const { localeToRoute, routeToLocale } = await import("../lib/i18n/types.ts");
    for (const locale of LOCALES) {
      const route = localeToRoute[locale];
      const routeKey = route === "/" ? "" : route.slice(1);
      assert.equal(routeToLocale[routeKey as keyof typeof routeToLocale], locale);
    }
  });
});
