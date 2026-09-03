// Převzato z KdeJeMetro.cz (lib/metro/navigation-links.ts) — stejný
// bezpečný vzorec (validace souřadnic, URL + URLSearchParams, nikdy
// ruční konkatenace řetězců), zobecněný z "vstup do metra" na
// libovolný Place. Pěší navigace — pro MVP dává smysl (nejbližší
// hospoda bývá pár set metrů), stejně jako u KdeJeMetro.
import type { Coordinates } from "./distance.ts";

function assertValidCoordinates(coords: Coordinates, label: string): void {
  const { lat, lon } = coords;

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new RangeError(`${label}: souřadnice musí být konečná čísla (lat=${lat}, lon=${lon}).`);
  }
  if (lat < -90 || lat > 90) {
    throw new RangeError(`${label}: lat musí být v rozsahu -90 až 90 (dostal jsem ${lat}).`);
  }
  if (lon < -180 || lon > 180) {
    throw new RangeError(`${label}: lon musí být v rozsahu -180 až 180 (dostal jsem ${lon}).`);
  }
}

/** Google Maps — pořadí souřadnic "lat,lon". */
export function buildGoogleMapsWalkingUrl(origin: Coordinates, destination: Coordinates): string {
  assertValidCoordinates(origin, "origin");
  assertValidCoordinates(destination, "destination");

  const url = new URL("https://www.google.com/maps/dir/");
  url.search = new URLSearchParams({
    api: "1",
    origin: `${origin.lat},${origin.lon}`,
    destination: `${destination.lat},${destination.lon}`,
    travelmode: "walking",
  }).toString();

  return url.toString();
}

/** Apple Maps — "lat,lon", `dirflg=w` = pěší trasa. */
export function buildAppleMapsWalkingUrl(origin: Coordinates, destination: Coordinates): string {
  assertValidCoordinates(origin, "origin");
  assertValidCoordinates(destination, "destination");

  const url = new URL("https://maps.apple.com/");
  url.search = new URLSearchParams({
    saddr: `${origin.lat},${origin.lon}`,
    daddr: `${destination.lat},${destination.lon}`,
    dirflg: "w",
  }).toString();

  return url.toString();
}

/** Mapy.com — pořadí souřadnic OPAČNÉ, "lon,lat". Žádný API klíč potřeba. */
export function buildMapyComWalkingUrl(origin: Coordinates, destination: Coordinates): string {
  assertValidCoordinates(origin, "origin");
  assertValidCoordinates(destination, "destination");

  const url = new URL("https://mapy.com/fnc/v1/route");
  url.search = new URLSearchParams({
    start: `${origin.lon},${origin.lat}`,
    end: `${destination.lon},${destination.lat}`,
    routeType: "foot_fast",
    navigate: "true",
  }).toString();

  return url.toString();
}
