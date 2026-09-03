import { haversineDistanceMeters, type Coordinates } from "../geo/distance.ts";
import type { Place, PlaceCategory } from "./types.ts";

export type PlaceWithDistance = Place & { distanceMeters: number };

export type FindNearestPlacesInput = {
  latitude: number;
  longitude: number;
  /** Chybí/prázdné = bez omezení na kategorii (napříč celým datasetem). */
  categories?: PlaceCategory[];
  limit: number;
};

/**
 * Obecný "nejbližší místo" engine — NENÍ specifický pro hospody.
 * Frontend KdeJeHospoda.cz jen určí `categories: ['pub', 'bar',
 * 'biergarten']` (viz lib/places/categories.ts, DEFAULT_CATEGORIES);
 * budoucí "KdeJe…" projekty použijí stejnou funkci s jinými kategoriemi
 * (['toilet'], ['atm'], ['pharmacy'], ...) beze změny týhle vrstvy
 * (zadání bod 26).
 *
 * Řazení je VŽDY primárně podle skutečné vzdušné vzdálenosti
 * (Haversine, viz lib/geo/distance.ts) — žádné promo/placené zvýraznění
 * (Place.promotion, viz lib/places/types.ts) nesmí tohle pořadí změnit
 * tak, aby vzdálený podnik předběhl mnohem bližší. V MVP se `promotion`
 * vůbec nečte — je to jen datová příprava na budoucnost (zadání bod 16).
 */
export function findNearestPlaces(places: readonly Place[], input: FindNearestPlacesInput): PlaceWithDistance[] {
  const origin: Coordinates = { lat: input.latitude, lon: input.longitude };
  const categorySet = input.categories && input.categories.length > 0 ? new Set(input.categories) : null;

  const candidates = categorySet ? places.filter((place) => categorySet.has(place.category)) : places;

  return candidates
    .map((place) => ({ ...place, distanceMeters: haversineDistanceMeters(origin, { lat: place.latitude, lon: place.longitude }) }))
    .sort((a, b) => a.distanceMeters - b.distanceMeters)
    .slice(0, input.limit);
}
