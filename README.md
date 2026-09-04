# KdeJeHospoda.cz — MVP

Mobilní utilita: jedním klepnutím zjisti 3 nejbližší hospody/bary/zahrádky
podle své aktuální GPS polohy a spusť k nim navigaci v Google Maps, Mapy.com
nebo Apple Maps.

Extrémně jednoduché MVP — žádný katalog, recenze ani komplikované
vyhledávání. Cíl je rychlá odpověď na jedinou otázku: **"Kde je nejbližší
hospoda?"**

## Stack

Stejný moderní základ jako sesterský projekt [KdeJeMetro.cz](../prahametro-cz)
(a šablona `starter`): **Next.js 15 (App Router), React 19, TypeScript,
Tailwind CSS**, deploy na **Vercel**.

## Spuštění lokálně

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build / lint / typecheck / testy

```bash
npm run build
npm run lint
npm run typecheck
npm test
```

## Jazykové verze a 18+ režim

Stejný vzor jako [KdeJeMetro.cz](../prahametro-cz) — 4 samostatné,
serverově vykreslené a indexovatelné jazykové URL, URL je jediný zdroj
pravdy pro jazyk (žádná detekce z `navigator.language`, žádné klientské
přepnutí bez navigace):

| Jazyk | URL | `<html lang>` |
|---|---|---|
| Čeština | `/` | `cs` |
| English | `/en` | `en` |
| Deutsch | `/de` | `de` |
| Українська | `/ua` | `uk` |

`/uk` (ISO 639-1 kód jazyka) trvale přesměruje na `/ua` (viz
`next.config.ts`) — žádná duplicitní indexovatelná cesta.

- **`lib/i18n/`** — `types.ts` (Locale, route mapování), `dictionary.ts`
  (typovaný slovník, `getDictionary`, `getCtaLabel`).
- **`components/i18n/`** — `I18nProvider.tsx`/`I18nContext.ts`
  (`locale` je neměnný prop odvozený routou), `LanguageMenu.tsx`
  (skutečné `<a href>` odkazy mezi jazyky, ne JS-only přepínač),
  `VulgarToggle.tsx`.
- **Struktura rout:** `app/(cs)/`, `app/en/`, `app/de/`, `app/ua/` —
  každá se svým vlastním root layoutem a `<html lang>` ("multiple root
  layouts" vzorec, stejně jako KdeJeMetro.cz).

**18+ režim** (`components/i18n/VulgarToggle.tsx`) je jen textový humor,
žádná kontrola věku ani jiný obsah — mění POUZE text CTA tlačítka
(`dict.finder.cta` → `dict.finder.ctaVulgar`, viz `getCtaLabel()`). `<h1>`
zůstává vždy stabilní (`dict.finder.heading`), nezávisle na režimu — kvůli
konzistentnímu SEO nadpisu. Stav se ukládá do `localStorage`
(`kdejehospoda_vulgar`), nezávisle na jazyce a nikdy neovlivňuje data o
podnicích.

## Pozadí obsahu, odkaz na KdeJeMetro.cz a banner pro inzerci

- **Pozadí:** `public/hero-hospoda.webp` — ilustrace nahraná do
  [Universal Content API](https://content-api.darbujan.com/media/52)
  (media systém sdílený s HowToFish.cz/Gembl.cz/KdeJeMetro.cz), staženo
  a uložené lokálně jako statický asset (appka za běhu content-api
  nevolá). Zdroj už byl ve formátu WebP, žádná další konverze nebyla
  potřeba. Vykreslené na `<main>` stejnou technikou jako
  KdeJeMetro.cz (`components/HomePage.tsx`) — `bg-top bg-no-repeat
  bg-[length:100%_auto]`, `fixed` jen od `md:` výš (mobilní Safari má
  s `background-attachment: fixed` výkonové problémy).
- **Odkaz na KdeJeMetro.cz:** malá karta pod hlavním obsahem (`dict.crossLink`
  v `lib/i18n/dictionary.ts`, ve všech 4 jazycích) — stejný "otázka +
  odpověď + odkaz" vzor jako FAQ položka "Kde je nejbližší hospoda?" v
  KdeJeMetro.cz, jen jako jedna statická karta (appka tu nemá plnou FAQ
  sekci).
- **Banner pro inzerci:** úplně dole na stránce (`dict.adBanner`), zve
  majitele podniků k napsání na `ads@kdejehospoda.cz` (stejná adresa ve
  všech jazycích, jen text kolem je přeložený). Čistě informační mailto
  odkaz, žádný formulář ani platební systém.

## Places engine — obecný datový model

**Nejdůležitější architektonické rozhodnutí projektu:** datový model a
"nejbližší místo" engine NEJSOU specifické pro hospody. `KdeJeHospoda.cz`
je jen PRVNÍ klient obecného `Place`/`PlaceCategory` modelu — architektura
počítá s tím, že stejný engine později poslouží dalším projektům rodiny
"KdeJe…" (KdeJeWC, KdeJeBankomat, KdeJeLékárna, KdeJeParkování,
KdeJePumpa, KdeJeNabíječka, ...) jen s jinou množinou kategorií, beze
změny geolokační/výběrové vrstvy.

```
lib/
  geo/                      # Obecné geo utility (převzato z KdeJeMetro.cz)
    distance.ts               Haversinova vzdušná vzdálenost
    geolocation-state.ts       Typovaný stav browser Geolocation API
    format-distance.ts         "320 m" / "1,4 km"
    navigation-links.ts        Google Maps / Apple Maps / Mapy.com URL
  places/
    types.ts                  Place, PlaceCategory, PlacePromotion, OwnerClaimStatus
    categories.ts              OSM tag -> PlaceCategory mapování, popisky/emoji, DEFAULT_CATEGORIES
    opening-hours.ts           Struktura pro budoucí "otevřeno/zavřeno" (zatím vždy "unknown")
    nearest-places.ts          findNearestPlaces({ latitude, longitude, categories, limit })
    load-places.ts             Načtení build-time datasetu (data/places.json)
    providers/
      osm.ts                   OpenStreetMap (Overpass) normalizace
      foursquare.ts             Foursquare Open Source Places normalizace
scripts/
  import-osm-places.ts        Stáhne + normalizuje OSM data (Overpass API)
  import-foursquare-places.ts  Stáhne + normalizuje Foursquare data (viz níže — blokováno na credentials)
  import-places.ts             Orchestrátor — spustí oba providery, sloučí, zapíše data/places.json
data/
  places.json                  Vygenerovaný dataset (viz "Jak spustit import" níže)
app/
  api/nearest-places/route.ts  Jediný server-side endpoint pro "nejbližší místa"
  page.tsx, layout.tsx, ...     Homepage, SEO metadata
components/
  HomeClient.tsx               Orchestrace geolokace + volání API + render
  PlaceCard.tsx                 Karta jednoho výsledku (název, vzdálenost, navigace)
```

### `findNearestPlaces` — jak přidat další "KdeJe…" projekt

```ts
findNearestPlaces(places, {
  latitude,
  longitude,
  categories: ["toilet"], // nebo ["atm"], ["pharmacy"], ["parking"], ...
  limit: 3,
});
```

Frontend nového projektu jen určí `categories` a zavolá stejnou funkci
(případně stejný `/api/nearest-places` endpoint s jiným `categories=`
parametrem) — žádná změna v `lib/geo/` ani `lib/places/nearest-places.ts`
není potřeba.

Řazení je **vždy primárně geografické** (skutečná vzdušná vzdálenost).
Datový model má připravené volitelné pole `Place.promotion` pro budoucí
placené zvýraznění — až bude implementováno, smí jen PŘEROVNAT výsledky
uvnitř rozumně blízké množiny, nikdy nesmí vzdálený podnik předběhnout
mnohem bližší. V MVP se `promotion` vůbec nečte (žádný platební systém
zatím neexistuje). Podobně `Place.ownerClaimStatus` je jen datová
příprava na budoucí ověření vlastnictví podniku — zatím bez loginu/administrace.

### Proč server-side endpoint, ne celý dataset v browseru

`/api/nearest-places` počítá nejbližší místa NA SERVERU a klientovi
vrátí jen pár výsledků — appka nikdy neposílá celých ~6000 míst do
browseru. Poloha uživatele se nikam neukládá ani neloguje, použije se
jen k jednorázovému výpočtu.

## Datové zdroje

### A) OpenStreetMap (primární, aktivní)

`scripts/import-osm-places.ts` — Overpass API dotaz na `amenity=pub`,
`amenity=bar`, `amenity=biergarten` pro **celou Českou republiku**
(`area["ISO3166-1"="CZ"]`). Mapování OSM tagů na `Place`:

| OSM tag | `Place` pole |
|---|---|
| `amenity` | `category` (viz `lib/places/categories.ts`) |
| `name` | `name` (povinné — bez něj se záznam zahodí) |
| `addr:street`+`addr:housenumber` | `address` |
| `addr:city` | `city` |
| `addr:postcode` | `postcode` |
| `opening_hours` | `openingHours` (syrový řetězec, neparsuje se — viz níže) |
| `website`/`contact:website` | `website` |
| `phone`/`contact:phone` | `phone` |
| `cuisine`, `outdoor_seating`, `brewery`, `microbrewery`, `wheelchair`, `smoking` | `metadata` |

Neplatné/nesmyslné záznamy (chybějící jméno, neplatné souřadnice,
nemapovatelná kategorie) se při normalizaci zahodí, ne že by appka
spadla nebo je zobrazila napůl.

### B) Foursquare Open Source Places (připraveno, dosud neaktivní)

Normalizační vrstva (`lib/places/providers/foursquare.ts`) je hotová a
otestovaná (`test/foursquare-normalize.test.ts`), ale **samotné
stahování je zablokované na externí credentials**, které nejde
self-service získat:

- Starý veřejný S3 bucket Foursquare zrušil — dataset se dnes distribuuje
  přes **Places Portal** (https://places.foursquare.com/), Iceberg
  katalog, vyžaduje účet + vygenerovaný přístupový token. Konkrétní
  připojovací snippet (DuckDB/PyIceberg/Spark) portál generuje až po
  přihlášení, není to stabilní veřejné API.
- Zrcadlo na Hugging Face (`huggingface.co/datasets/foursquare/fsq-os-places`)
  je taky "gated" — vyžaduje HF účet a odsouhlasení podmínek.

Jakmile bude k dispozici `FOURSQUARE_ACCESS_TOKEN` (viz `.env.example`)
a konkrétní připojovací snippet z vlastního Places Portal účtu, doplň
skutečné dotazování do `scripts/import-foursquare-places.ts`
(`fetchFoursquarePlaces()`) — zbytek pipeline (normalizace, validace,
merge do `data/places.json`) se měnit nemusí.

## Jak spustit import dat

```bash
npm run import:places   # OSM + Foursquare (pokud je nakonfigurovaný), zapíše data/places.json
npm run import:osm      # jen OSM, samostatně (debug/vývoj)
npm run import:foursquare  # jen Foursquare (bez tokenu bezpečně skončí bez chyby)
```

Aktuální `data/places.json` obsahuje **6141 míst** (4261 hospod, 1621
barů, 259 zahrádek/biergartenů) pro celou Českou republiku, staženo z
OSM. Appka žádný z těchto zdrojů nevolá za běhu (zadání "nedotazovat
veřejné API při každém pageview") — jen čte tenhle build-time snapshot.
Refresh dat = spustit import znovu a commitnout nový `data/places.json`.

## Otevírací doba

OSM `opening_hours` je vlastní mini-jazyk s mnoha okrajovými případy
(svátky, sezónnost, intervaly přes půlnoc) — vlastní neúplný parser by
snadno tvrdil špatný stav. `lib/places/opening-hours.ts::resolveOpeningStatus()`
proto ZATÍM vždy vrací `"unknown"` (appka poctivě ukáže "Otevírací doba
není ověřena") — struktura je ale připravená tak, aby šel později
doplnit skutečný parser (např. knihovna `opening_hours.js`) beze změny
volajícího kódu.

## Environment variables

Viz `.env.example`:

- `FOURSQUARE_ACCESS_TOKEN` — nepovinné, viz sekce "Foursquare" výš.
- `NEXT_PUBLIC_SITE_URL` — nepovinné, jinak se odvodí z Vercel URL (viz
  `app/config/site.ts`). Nastav po připojení domény `kdejehospoda.cz`.

## Deployment

Vercel, auto-deploy z `main` branche. Produkční doména `kdejehospoda.cz`
zatím nemusí být připojená — appka funguje i na `*.vercel.app` URL.

## Co MVP záměrně NEdělá

Registrace/login, recenze, hodnocení, komentáře, rezervace, platby,
business administrace, vlastní routing/mapa, mobilní aplikace, PWA,
komplikovaný design systém. Cíl je jednoduchý, funkční web nad
skutečnými daty — ne kompletní portál.

## Budoucí rozšíření

- Foursquare import (viz výš — čeká na Places Portal token).
- Deduplikace míst mezi OSM a Foursquare (blízkost + podobnost jména).
- Skutečný parser `opening_hours` (open/closed/unknown místo trvalého "unknown").
- Placené zvýraznění (`Place.promotion`) + platební systém.
- Ověřené vlastnictví podniku (`Place.ownerClaimStatus`) + login/administrace.
- Další "KdeJe…" projekty nad stejným `lib/places/` enginem.
