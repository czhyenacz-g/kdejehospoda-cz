import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { haversineDistanceMeters } from "../lib/geo/distance.ts";

describe("haversineDistanceMeters", () => {
  test("stejný bod má vzdálenost 0", () => {
    const point = { lat: 50.087, lon: 14.421 };
    assert.equal(haversineDistanceMeters(point, point), 0);
  });

  test("známá vzdálenost Praha - Brno (~185 km, tolerance 5 km)", () => {
    const prague = { lat: 50.0755, lon: 14.4378 };
    const brno = { lat: 49.1951, lon: 16.6068 };
    const distance = haversineDistanceMeters(prague, brno);
    assert.ok(Math.abs(distance - 185_000) < 5_000, `distance was ${distance}`);
  });

  test("je symetrická (from->to == to->from)", () => {
    const a = { lat: 50.1, lon: 14.4 };
    const b = { lat: 50.2, lon: 14.5 };
    assert.equal(haversineDistanceMeters(a, b), haversineDistanceMeters(b, a));
  });

  test("krátká vzdálenost (desítky metrů) je přiměřeně přesná", () => {
    // ~0.0009 stupně zeměpisné šířky odpovídá přibližně 100 m.
    const a = { lat: 50.0, lon: 14.0 };
    const b = { lat: 50.0009, lon: 14.0 };
    const distance = haversineDistanceMeters(a, b);
    assert.ok(distance > 90 && distance < 110, `distance was ${distance}`);
  });
});
