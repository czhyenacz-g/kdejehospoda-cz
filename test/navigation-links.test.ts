import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { buildGoogleMapsWalkingUrl, buildAppleMapsWalkingUrl, buildMapyComWalkingUrl } from "../lib/geo/navigation-links.ts";

const origin = { lat: 50.08, lon: 14.42 };
const destination = { lat: 50.09, lon: 14.43 };

describe("navigation-links", () => {
  test("Google Maps používá pořadí lat,lon", () => {
    const url = new URL(buildGoogleMapsWalkingUrl(origin, destination));
    assert.equal(url.searchParams.get("destination"), "50.09,14.43");
    assert.equal(url.searchParams.get("travelmode"), "walking");
  });

  test("Apple Maps používá pořadí lat,lon a dirflg=w", () => {
    const url = new URL(buildAppleMapsWalkingUrl(origin, destination));
    assert.equal(url.searchParams.get("daddr"), "50.09,14.43");
    assert.equal(url.searchParams.get("dirflg"), "w");
  });

  test("Mapy.com používá OPAČNÉ pořadí lon,lat", () => {
    const url = new URL(buildMapyComWalkingUrl(origin, destination));
    assert.equal(url.searchParams.get("end"), "14.43,50.09");
  });

  test("neplatné souřadnice vyhodí RangeError", () => {
    assert.throws(() => buildGoogleMapsWalkingUrl(origin, { lat: 999, lon: 14 }), RangeError);
    assert.throws(() => buildGoogleMapsWalkingUrl({ lat: Number.NaN, lon: 14 }, destination), RangeError);
  });
});
