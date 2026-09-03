import { mapOsmAmenityToCategory } from "../categories.ts";
import type { Place } from "../types.ts";

// Syrový tvar prvku z Overpass API odpovědi (`out center tags;`) — node
// má lat/lon přímo, way/relation mají `center` (Overpass dopočítá,
// nemusíme stahovat celou geometrii, viz scripts/import-osm-places.ts).
export type OverpassElement = {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

const METADATA_TAG_KEYS = ["cuisine", "outdoor_seating", "brewery", "microbrewery", "wheelchair", "smoking"] as const;

function buildAddress(tags: Record<string, string>): string | undefined {
  const street = tags["addr:street"];
  const houseNumber = tags["addr:housenumber"];
  if (street && houseNumber) return `${street} ${houseNumber}`;
  return street ?? undefined;
}

function buildMetadata(tags: Record<string, string>): Record<string, unknown> | undefined {
  const metadata: Record<string, unknown> = {};
  for (const key of METADATA_TAG_KEYS) {
    if (tags[key] !== undefined) metadata[key] = tags[key];
  }
  return Object.keys(metadata).length > 0 ? metadata : undefined;
}

/**
 * `OverpassElement` -> `Place` (obecný typ, viz lib/places/types.ts).
 * `null` = položka se má zahodit (viz zadání "odstraň nesmyslné
 * položky") — chybějící/neplatné jméno nebo souřadnice, případně
 * `amenity` mimo naši mapovanou množinu (lib/places/categories.ts).
 * Čistá funkce bez síťového volání, aby šla samostatně testovat (viz
 * test/osm-normalize.test.ts) — samotné stahování je ve
 * scripts/import-osm-places.ts.
 */
export function normalizeOsmElement(element: OverpassElement): Place | null {
  const tags = element.tags ?? {};

  const name = tags.name?.trim();
  if (!name) return null;

  const category = mapOsmAmenityToCategory(tags.amenity);
  if (!category) return null;

  const latitude = element.type === "node" ? element.lat : element.center?.lat;
  const longitude = element.type === "node" ? element.lon : element.center?.lon;
  if (typeof latitude !== "number" || typeof longitude !== "number" || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;

  return {
    id: `osm:${element.type}/${element.id}`,
    source: "osm",
    sourceId: `${element.type}/${element.id}`,
    name,
    category,
    latitude,
    longitude,
    address: buildAddress(tags),
    city: tags["addr:city"],
    postcode: tags["addr:postcode"],
    openingHours: tags.opening_hours,
    website: tags.website ?? tags["contact:website"],
    phone: tags.phone ?? tags["contact:phone"],
    metadata: buildMetadata(tags),
  };
}

/** Namapuje a rovnou odfiltruje neplatné/zahozené prvky (viz normalizeOsmElement). */
export function normalizeOsmElements(elements: readonly OverpassElement[]): Place[] {
  const places: Place[] = [];
  for (const element of elements) {
    const place = normalizeOsmElement(element);
    if (place) places.push(place);
  }
  return places;
}
