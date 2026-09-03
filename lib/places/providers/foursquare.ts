import type { Place, PlaceCategory } from "../types.ts";

// Foursquare Open Source Places (FSQ OS Places) — druhý provider (viz
// zadání bod 6B). Syrový záznam odpovídá veřejně zdokumentovanému
// schématu datasetu (fsq_place_id, name, latitude/longitude, adresní
// pole, fsq_category_labels jako hierarchický řetězec "Root > Sub >
// Leaf"). K datu implementace Foursquare přešel z veřejného S3
// bucketu na "Places Portal" s přístupovým tokenem (Iceberg katalog) —
// stahování proto vyžaduje FOURSQUARE_ACCESS_TOKEN (viz
// scripts/import-foursquare-places.ts a .env.example). Tahle
// normalizační vrstva na tom nezávisí — je čistá a testovatelná bez sítě.
export type FoursquarePlaceRecord = {
  fsq_place_id: string;
  name?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  address?: string | null;
  locality?: string | null;
  postcode?: string | null;
  tel?: string | null;
  website?: string | null;
  fsq_category_labels?: string[] | null;
  date_closed?: string | null;
};

/**
 * Mapování FSQ kategorických štítků (hierarchie "Dining and Drinking >
 * Bar > Pub") na naši interní kategorii — hledá nejspecifičtější shodu
 * (poslední úroveň), pak obecnější. Rozšiřuj jen o kategorie, které
 * appka skutečně používá (viz lib/places/categories.ts).
 */
const FOURSQUARE_LABEL_TO_CATEGORY: Record<string, PlaceCategory> = {
  Pub: "pub",
  "Beer Bar": "bar",
  "Beer Garden": "biergarten",
  Bar: "bar",
  Restaurant: "restaurant",
};

export function mapFoursquareCategoryLabels(labels: readonly string[] | null | undefined): PlaceCategory | null {
  if (!labels || labels.length === 0) return null;

  for (const label of labels) {
    const segments = label.split(">").map((s) => s.trim());
    for (let i = segments.length - 1; i >= 0; i--) {
      const mapped = FOURSQUARE_LABEL_TO_CATEGORY[segments[i]];
      if (mapped) return mapped;
    }
  }
  return null;
}

/**
 * `FoursquarePlaceRecord` -> `Place`. `null` = zahodit (chybějící
 * jméno/souřadnice, nemapovatelná kategorie, nebo `date_closed`
 * vyplněné — FSQ dataset drží i historicky zavřené podniky, ty do
 * appky nepatří). Stejný kontrakt jako `normalizeOsmElement` (viz
 * ../providers/osm.ts) — žádná deduplikace mezi providery zatím (viz
 * zadání "nemusíš zatím dělat komplikovanou deduplikaci").
 */
export function normalizeFoursquarePlace(record: FoursquarePlaceRecord): Place | null {
  const name = record.name?.trim();
  if (!name) return null;
  if (record.date_closed) return null;

  const category = mapFoursquareCategoryLabels(record.fsq_category_labels);
  if (!category) return null;

  const { latitude, longitude } = record;
  if (typeof latitude !== "number" || typeof longitude !== "number" || !Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }
  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;

  return {
    id: `foursquare:${record.fsq_place_id}`,
    source: "foursquare",
    sourceId: record.fsq_place_id,
    name,
    category,
    latitude,
    longitude,
    address: record.address ?? undefined,
    city: record.locality ?? undefined,
    postcode: record.postcode ?? undefined,
    website: record.website ?? undefined,
    phone: record.tel ?? undefined,
  };
}

export function normalizeFoursquarePlaces(records: readonly FoursquarePlaceRecord[]): Place[] {
  const places: Place[] = [];
  for (const record of records) {
    const place = normalizeFoursquarePlace(record);
    if (place) places.push(place);
  }
  return places;
}
