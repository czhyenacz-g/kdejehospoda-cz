import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { mapFoursquareCategoryLabels, normalizeFoursquarePlace, type FoursquarePlaceRecord } from "../lib/places/providers/foursquare.ts";

function record(overrides: Partial<FoursquarePlaceRecord> = {}): FoursquarePlaceRecord {
  return {
    fsq_place_id: "abc123",
    name: "Test Pub",
    latitude: 50.0,
    longitude: 14.0,
    fsq_category_labels: ["Dining and Drinking > Bar > Pub"],
    ...overrides,
  };
}

describe("mapFoursquareCategoryLabels", () => {
  test("nejspecifičtější úroveň (Pub) se namapuje na category 'pub'", () => {
    assert.equal(mapFoursquareCategoryLabels(["Dining and Drinking > Bar > Pub"]), "pub");
  });

  test("obecnější 'Bar' bez specifické podkategorie -> 'bar'", () => {
    assert.equal(mapFoursquareCategoryLabels(["Dining and Drinking > Bar"]), "bar");
  });

  test("neznámá kategorie vrátí null", () => {
    assert.equal(mapFoursquareCategoryLabels(["Retail > Clothing Store"]), null);
  });

  test("chybějící/prázdné labels vrátí null", () => {
    assert.equal(mapFoursquareCategoryLabels(null), null);
    assert.equal(mapFoursquareCategoryLabels([]), null);
  });
});

describe("normalizeFoursquarePlace", () => {
  test("validní záznam se namapuje na Place", () => {
    const place = normalizeFoursquarePlace(record());
    assert.ok(place);
    assert.equal(place?.source, "foursquare");
    assert.equal(place?.id, "foursquare:abc123");
    assert.equal(place?.category, "pub");
  });

  test("chybějící name vrátí null", () => {
    assert.equal(normalizeFoursquarePlace(record({ name: null })), null);
  });

  test("date_closed vyplněné (historicky zavřený podnik) vrátí null", () => {
    assert.equal(normalizeFoursquarePlace(record({ date_closed: "2025-01-01" })), null);
  });

  test("nemapovatelná kategorie vrátí null", () => {
    assert.equal(normalizeFoursquarePlace(record({ fsq_category_labels: ["Retail > Clothing Store"] })), null);
  });

  test("neplatné souřadnice vrátí null", () => {
    assert.equal(normalizeFoursquarePlace(record({ latitude: null })), null);
    assert.equal(normalizeFoursquarePlace(record({ latitude: 999 })), null);
  });
});
