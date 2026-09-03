import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { findNearestPlaces } from "../lib/places/nearest-places.ts";
import type { Place } from "../lib/places/types.ts";

function place(overrides: Partial<Place>): Place {
  return {
    id: "test-1",
    source: "osm",
    sourceId: "node/1",
    name: "Test Place",
    category: "pub",
    latitude: 50.0,
    longitude: 14.0,
    ...overrides,
  };
}

const ORIGIN = { latitude: 50.0, longitude: 14.0 };

describe("findNearestPlaces — řazení podle vzdálenosti", () => {
  test("výsledky jsou seřazené od nejbližšího po nejvzdálenější", () => {
    const places = [
      place({ id: "far", latitude: 50.05, longitude: 14.05 }),
      place({ id: "near", latitude: 50.001, longitude: 14.001 }),
      place({ id: "mid", latitude: 50.01, longitude: 14.01 }),
    ];

    const result = findNearestPlaces(places, { ...ORIGIN, limit: 10 });
    assert.deepEqual(result.map((p) => p.id), ["near", "mid", "far"]);
  });

  test("každý výsledek má vypočtenou distanceMeters", () => {
    const places = [place({ id: "a", latitude: 50.001, longitude: 14.001 })];
    const result = findNearestPlaces(places, { ...ORIGIN, limit: 10 });
    assert.equal(typeof result[0].distanceMeters, "number");
    assert.ok(result[0].distanceMeters > 0);
  });
});

describe("findNearestPlaces — limit výsledků", () => {
  test("respektuje limit, i když je způsobilých míst víc", () => {
    const places = Array.from({ length: 10 }, (_, i) => place({ id: `p${i}`, latitude: 50.0 + i * 0.001 }));
    const result = findNearestPlaces(places, { ...ORIGIN, limit: 3 });
    assert.equal(result.length, 3);
  });

  test("vrátí méně výsledků, než je limit, pokud není dost míst", () => {
    const places = [place({ id: "only-one" })];
    const result = findNearestPlaces(places, { ...ORIGIN, limit: 3 });
    assert.equal(result.length, 1);
  });

  test("prázdný dataset vrátí prázdné pole, nespadne", () => {
    const result = findNearestPlaces([], { ...ORIGIN, limit: 3 });
    assert.deepEqual(result, []);
  });
});

describe("findNearestPlaces — filtrování podle kategorie", () => {
  test("vrátí jen místa v požadovaných kategoriích", () => {
    const places = [
      place({ id: "pub-1", category: "pub" }),
      place({ id: "bar-1", category: "bar" }),
      place({ id: "atm-1", category: "atm" }),
    ];

    const result = findNearestPlaces(places, { ...ORIGIN, categories: ["pub", "bar"], limit: 10 });
    assert.deepEqual(
      result.map((p) => p.id).sort(),
      ["bar-1", "pub-1"]
    );
  });

  test("bez zadaných kategorií vrátí místa napříč všemi kategoriemi", () => {
    const places = [place({ id: "pub-1", category: "pub" }), place({ id: "atm-1", category: "atm" })];
    const result = findNearestPlaces(places, { ...ORIGIN, limit: 10 });
    assert.equal(result.length, 2);
  });

  test("prázdné pole kategorií se chová jako 'bez omezení' (nevrátí nic zbytečně)", () => {
    const places = [place({ id: "pub-1", category: "pub" })];
    const result = findNearestPlaces(places, { ...ORIGIN, categories: [], limit: 10 });
    assert.equal(result.length, 1);
  });

  test("kategorie, pro kterou nic neexistuje, vrátí prázdné pole", () => {
    const places = [place({ id: "pub-1", category: "pub" })];
    const result = findNearestPlaces(places, { ...ORIGIN, categories: ["atm"], limit: 10 });
    assert.deepEqual(result, []);
  });
});

describe("findNearestPlaces — obecnost enginu (zadání bod 26)", () => {
  test("funguje stejně nad kategorií 'toilet' bez jakékoli speciální logiky pro hospody", () => {
    const places = [place({ id: "wc-1", category: "toilet" }), place({ id: "pub-1", category: "pub" })];
    const result = findNearestPlaces(places, { ...ORIGIN, categories: ["toilet"], limit: 10 });
    assert.deepEqual(result.map((p) => p.id), ["wc-1"]);
  });
});
