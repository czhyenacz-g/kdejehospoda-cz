import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { PlacesDataset } from "../lib/places/types.ts";

// Ověřuje skutečný importovaný dataset (data/places.json), ne fixture —
// zachytí regresi v importu (např. prázdný/poškozený soubor po
// budoucím npm run import:places).
const dataset = JSON.parse(readFileSync(fileURLToPath(new URL("../data/places.json", import.meta.url)), "utf-8")) as PlacesDataset;

describe("data/places.json — reálný importovaný dataset", () => {
  test("obsahuje smysluplný počet míst (celá ČR, ne jen pár testovacích záznamů)", () => {
    assert.ok(dataset.totalPlaces > 1000, `totalPlaces was ${dataset.totalPlaces}`);
  });

  test("totalPlaces odpovídá skutečné délce pole places", () => {
    assert.equal(dataset.totalPlaces, dataset.places.length);
  });

  test("obsahuje OSM jako zdroj", () => {
    assert.ok(dataset.sources.includes("osm"));
  });

  test("každé místo má neprázdné jméno a platné souřadnice", () => {
    for (const place of dataset.places) {
      assert.ok(place.name.trim().length > 0, `place ${place.id} has empty name`);
      assert.ok(Number.isFinite(place.latitude) && place.latitude >= -90 && place.latitude <= 90, `place ${place.id} has invalid latitude`);
      assert.ok(Number.isFinite(place.longitude) && place.longitude >= -180 && place.longitude <= 180, `place ${place.id} has invalid longitude`);
    }
  });

  test("id je napříč datasetem unikátní (žádné duplicity po importu)", () => {
    const ids = new Set(dataset.places.map((p) => p.id));
    assert.equal(ids.size, dataset.places.length);
  });

  test("obsahuje jen kategorie pub/bar/biergarten (MVP frontend, viz zadání bod 14)", () => {
    const categories = new Set(dataset.places.map((p) => p.category));
    for (const category of categories) {
      assert.ok(["pub", "bar", "biergarten"].includes(category), `unexpected category ${category}`);
    }
  });

  test("souřadnice reálně leží v okolí České republiky (hrubá kontrola, ne přesná hranice)", () => {
    for (const place of dataset.places) {
      assert.ok(place.latitude > 48.3 && place.latitude < 51.5, `place ${place.id} latitude ${place.latitude} outside CZ range`);
      assert.ok(place.longitude > 11.8 && place.longitude < 19, `place ${place.id} longitude ${place.longitude} outside CZ range`);
    }
  });
});
