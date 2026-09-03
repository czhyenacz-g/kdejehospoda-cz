// Převzato z KdeJeMetro.cz (lib/metro/haversine.ts) — čistá, obecná
// geodetická funkce beze změny, nezávislá na doméně "hospoda"/"metro".
const EARTH_RADIUS_M = 6_371_000;

export type Coordinates = { lat: number; lon: number };

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

/** Vzdušná vzdálenost mezi dvěma GPS body v metrech (Haversinova formule). Pro MVP stačí — žádná pěší route distance (viz zadání). */
export function haversineDistanceMeters(from: Coordinates, to: Coordinates): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLon = toRadians(to.lon - from.lon);
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);

  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_M * c;
}
