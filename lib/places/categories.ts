import type { PlaceCategory } from "./types.ts";

/**
 * Mapování `amenity=*` (a případně dalších OSM tagů v budoucnu) na naši
 * interní kategorii — jediné místo, které "rozumí" OSM tagům, viz
 * lib/places/providers/osm.ts. Rozšiřuj klidně o další OSM klíče
 * (`shop=chemist` -> pharmacy, `amenity=fuel` -> fuel, ...) až budou
 * skutečně potřeba pro další "KdeJe…" projekt — nevymýšlej mapování
 * dopředu bez reálného použití.
 */
export const OSM_AMENITY_TO_CATEGORY: Partial<Record<string, PlaceCategory>> = {
  pub: "pub",
  bar: "bar",
  biergarten: "biergarten",
  restaurant: "restaurant",
  toilets: "toilet",
  pharmacy: "pharmacy",
  fuel: "fuel",
  drinking_water: "drinking_water",
};

export function mapOsmAmenityToCategory(amenity: string | undefined): PlaceCategory | null {
  if (!amenity) return null;
  return OSM_AMENITY_TO_CATEGORY[amenity] ?? null;
}

/** Emoji pro UI — jazykově nezávislé, textové popisky jsou v lib/i18n/dictionary.ts (dict.categories). */
export const CATEGORY_EMOJI: Partial<Record<PlaceCategory, string>> = {
  pub: "🍺",
  bar: "🍸",
  biergarten: "🌳",
};

/** Výchozí sada kategorií pro homepage KdeJeHospoda.cz (zadání bod 14 — bez filtru appka hledá tohle). */
export const DEFAULT_CATEGORIES: PlaceCategory[] = ["pub", "bar", "biergarten"];
