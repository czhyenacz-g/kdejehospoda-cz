// Obecný importér — spustí všechny nakonfigurované providery, sloučí
// výsledky a zapíše finální dataset appky (data/places.json, viz
// lib/places/load-places.ts). Zadání bod 7/9: appka při běhu nikdy
// nevolá Overpass/Foursquare přímo — jen čte tenhle build-time snapshot.
//
// Bez komplikované deduplikace mezi zdroji (zadání bod 6B) — pokud
// stejný podnik existuje v OSM i Foursquare, objeví se dvakrát. Budoucí
// vylepšení: deduplikace podle blízkosti + podobnosti jména.
import { fetchOsmPlaces } from "./import-osm-places.ts";
import { fetchFoursquarePlaces, FoursquareNotConfiguredError } from "./import-foursquare-places.ts";
import type { Place, PlaceSource, PlacesDataset } from "../lib/places/types.ts";

const MIN_EXPECTED_PLACES = 100;

async function main() {
  const allPlaces: Place[] = [];
  const sources: PlaceSource[] = [];

  console.log("== OpenStreetMap ==");
  const osmPlaces = await fetchOsmPlaces();
  console.log(`OSM: ${osmPlaces.length} míst.`);
  allPlaces.push(...osmPlaces);
  sources.push("osm");

  console.log("\n== Foursquare Open Source Places ==");
  try {
    const foursquarePlaces = await fetchFoursquarePlaces();
    console.log(`Foursquare: ${foursquarePlaces.length} míst.`);
    allPlaces.push(...foursquarePlaces);
    sources.push("foursquare");
  } catch (error) {
    if (error instanceof FoursquareNotConfiguredError) {
      console.warn(`Foursquare přeskočen: ${error.message}`);
    } else {
      throw error;
    }
  }

  if (allPlaces.length < MIN_EXPECTED_PLACES) {
    throw new Error(
      `Výsledný dataset má jen ${allPlaces.length} míst (očekáváno aspoň ${MIN_EXPECTED_PLACES}) — vypadá to na chybu importu, ne na skutečně prázdná data. Dataset se NEZAPISUJE.`
    );
  }

  const dataset: PlacesDataset = {
    generatedAt: new Date().toISOString(),
    sources,
    totalPlaces: allPlaces.length,
    places: allPlaces,
  };

  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const outPath = path.join(import.meta.dirname, "..", "data", "places.json");
  await fs.writeFile(outPath, JSON.stringify(dataset, null, 2) + "\n", "utf-8");

  console.log(`\nHotovo. Celkem ${dataset.totalPlaces} míst ze zdrojů: ${sources.join(", ")}.`);
  console.log(`Uloženo do ${outPath}.`);
}

main().catch((error) => {
  console.error("Import selhal:", error);
  process.exitCode = 1;
});
