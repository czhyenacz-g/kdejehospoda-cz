// Import z OpenStreetMap (Overpass API) — primární datový zdroj (zadání
// bod 6A). Stahuje amenity=pub/bar/biergarten pro celou Českou
// republiku (ISO3166-1=CZ), normalizuje přes
// lib/places/providers/osm.ts a vrací hotové Place[]. Samostatně
// spustitelné (`npm run import:osm`) i volané z scripts/import-places.ts.
import { normalizeOsmElements, type OverpassElement } from "../lib/places/providers/osm.ts";
import type { Place } from "../lib/places/types.ts";

const OVERPASS_URL = "https://overpass-api.de/api/interpreter";
const OVERPASS_TIMEOUT_S = 180;

// `out center tags` u way/relation dopočítá střed BEZ nutnosti stahovat
// celou geometrii uzlů — výrazně menší odpověď, pro "nejbližší podnik"
// nám přesná hranice budovy stejně nepomůže. `area["ISO3166-1"="CZ"]`
// je spolehlivý standardní vzorec pro "celá země" (na rozdíl od
// name-matchingu, který v Overpass dokáže omylem trefit stejnojmennou
// obec jinde).
function buildOverpassQuery(amenities: readonly string[]): string {
  const amenityRegex = amenities.join("|");
  return `[out:json][timeout:${OVERPASS_TIMEOUT_S}];
area["ISO3166-1"="CZ"][admin_level=2]->.cz;
(
  node["amenity"~"^(${amenityRegex})$"](area.cz);
  way["amenity"~"^(${amenityRegex})$"](area.cz);
);
out center tags;`;
}

async function runOverpassQuery(query: string): Promise<OverpassElement[]> {
  // Overpass API vrací 406 Not Acceptable bez explicitního User-Agent
  // (Apache mod_negotiation na overpass-api.de) — ověřeno živě, ne
  // teoreticky. Content-Type i Accept nastavené explicitně ze stejného
  // důvodu (undici default hlavičky serveru nestačí).
  const response = await fetch(OVERPASS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "*/*",
      "User-Agent": "kdejehospoda-cz-import/1.0 (+https://kdejehospoda.cz)",
    },
    body: `data=${encodeURIComponent(query)}`,
  });

  if (!response.ok) {
    throw new Error(`Overpass API vrátilo HTTP ${response.status}: ${await response.text()}`);
  }

  const body = (await response.json()) as { elements: OverpassElement[] };
  return body.elements;
}

/** Amenity hodnoty, které lib/places/categories.ts umí namapovat a které KdeJeHospoda.cz reálně chce (zadání bod 6A). */
const PUB_RELATED_AMENITIES = ["pub", "bar", "biergarten"];

export async function fetchOsmPlaces(): Promise<Place[]> {
  const elements = await runOverpassQuery(buildOverpassQuery(PUB_RELATED_AMENITIES));
  return normalizeOsmElements(elements);
}

async function main() {
  console.log(`Stahuji OSM data pro ČR (amenity: ${PUB_RELATED_AMENITIES.join(", ")})...`);
  const places = await fetchOsmPlaces();
  console.log(`Hotovo: ${places.length} platných míst po normalizaci/validaci.`);

  const byCategory = new Map<string, number>();
  for (const place of places) {
    byCategory.set(place.category, (byCategory.get(place.category) ?? 0) + 1);
  }
  for (const [category, count] of byCategory) {
    console.log(`  ${category}: ${count}`);
  }

  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const outPath = path.join(import.meta.dirname, "..", "data", "osm-places.json");
  await fs.writeFile(outPath, JSON.stringify(places, null, 2) + "\n", "utf-8");
  console.log(`Uloženo do ${outPath} (mezikrok — finální dataset staví scripts/import-places.ts).`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error("Import OSM dat selhal:", error);
    process.exitCode = 1;
  });
}
