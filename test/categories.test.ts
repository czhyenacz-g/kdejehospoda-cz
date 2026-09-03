import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { mapOsmAmenityToCategory, DEFAULT_CATEGORIES } from "../lib/places/categories.ts";

describe("mapOsmAmenityToCategory", () => {
  test("amenity=pub/bar/biergarten se mapují 1:1 (zadání bod 6A)", () => {
    assert.equal(mapOsmAmenityToCategory("pub"), "pub");
    assert.equal(mapOsmAmenityToCategory("bar"), "bar");
    assert.equal(mapOsmAmenityToCategory("biergarten"), "biergarten");
  });

  test("nepodporovaná/neznámá hodnota vrátí null", () => {
    assert.equal(mapOsmAmenityToCategory("fast_food"), null);
    assert.equal(mapOsmAmenityToCategory("nonsense"), null);
  });

  test("chybějící hodnota vrátí null, nespadne", () => {
    assert.equal(mapOsmAmenityToCategory(undefined), null);
  });
});

describe("DEFAULT_CATEGORIES", () => {
  test("výchozí kategorie pro homepage jsou přesně pub/bar/biergarten (zadání bod 14)", () => {
    assert.deepEqual(DEFAULT_CATEGORIES, ["pub", "bar", "biergarten"]);
  });
});
