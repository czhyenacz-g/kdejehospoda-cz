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

/** Popisky/emoji pro UI — jen pro kategorie, které KdeJeHospoda.cz v MVP skutečně nabízí (zadání bod 14). */
export const CATEGORY_LABEL_CS: Partial<Record<PlaceCategory, string>> = {
  pub: "Hospoda",
  bar: "Bar",
  biergarten: "Zahrádka / biergarten",
};

export const CATEGORY_EMOJI: Partial<Record<PlaceCategory, string>> = {
  pub: "🍺",
  bar: "🍸",
  biergarten: "🌳",
};

/** Výchozí sada kategorií pro homepage KdeJeHospoda.cz (zadání bod 14 — bez filtru appka hledá tohle). */
export const DEFAULT_CATEGORIES: PlaceCategory[] = ["pub", "bar", "biergarten"];
