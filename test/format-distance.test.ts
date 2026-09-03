import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { formatDistance } from "../lib/geo/format-distance.ts";

describe("formatDistance (zadání bod 12 — do 1000 m v metrech, nad 1000 m v km)", () => {
  test("pod 1000 m se zobrazí zaokrouhlené v metrech", () => {
    assert.equal(formatDistance(320), "320 m");
    assert.equal(formatDistance(45.6), "46 m");
  });

  test("nad 1000 m se zobrazí v km na jedno desetinné místo s českou čárkou", () => {
    assert.equal(formatDistance(1400), "1,4 km");
    assert.equal(formatDistance(2500), "2,5 km");
  });

  test("hraniční hodnota přesně 1000 m se zobrazí v km", () => {
    assert.equal(formatDistance(1000), "1,0 km");
  });

  test("nula metrů", () => {
    assert.equal(formatDistance(0), "0 m");
  });
});
