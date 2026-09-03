// Obecný datový model "Places engine" — NENÍ specifický pro hospody.
// KdeJeHospoda.cz je první klient (categories = pub/bar/biergarten),
// ale stejný typ/engine má sloužit i budoucím projektům rodiny "KdeJe…"
// (WC, bankomaty, lékárny, parkování, pumpy, nabíječky, ...) — proto tu
// nikdy nepřidávej pole specifické jen pro pohostinství.

/** Zdroj dat pro daný Place — architektura počítá s víc providery zároveň. */
export type PlaceSource = "osm" | "foursquare";

/**
 * Otevřená, ale konečná množina kategorií — sdílená napříč budoucími
 * "KdeJe…" projekty. Přidávej sem novou hodnotu, jen když ji skutečně
 * podporuje aspoň jeden provider (viz lib/places/categories.ts).
 */
export type PlaceCategory =
  | "pub"
  | "bar"
  | "biergarten"
  | "restaurant"
  | "toilet"
  | "atm"
  | "pharmacy"
  | "parking"
  | "fuel"
  | "ev_charger"
  | "drinking_water";

/**
 * Připraveno pro budoucí placené zvýraznění (zadání bod 16) — V MVP se
 * nikdy nenastavuje (žádný platební systém zatím neexistuje) a hlavně:
 * i po zavedení smí `promotion` nejvýš PŘEROVNAT výsledky UVNITŘ
 * rozumně blízké množiny, nikdy nesmí vzdálený podnik předběhnout
 * mnohem bližší (viz lib/places/nearest-places.ts — řazení zůstává
 * primárně geografické). Sem nepatří žádná platební/fakturační data.
 */
export type PlacePromotion = {
  active: boolean;
  startsAt?: string;
  endsAt?: string;
  priority?: number;
  label?: string;
  text?: string;
  ctaUrl?: string;
};

/**
 * Připraveno pro budoucí ověření vlastnictví podniku (zadání bod 17) —
 * V MVP se nikde nenastavuje, žádný login/administrace zatím neexistuje.
 */
export type OwnerClaimStatus = "unclaimed" | "pending" | "verified";

export type Place = {
  /** Stabilní interní ID — `${source}:${sourceId}`, viz lib/places/providers/*.ts. */
  id: string;
  source: PlaceSource;
  /** ID v rámci zdroje (OSM "node/123", Foursquare fsq_place_id, ...). */
  sourceId: string;
  name: string;
  category: PlaceCategory;
  latitude: number;
  longitude: number;
  address?: string;
  city?: string;
  postcode?: string;
  /** Syrový řetězec zdroje (např. OSM `opening_hours` tag) — parsování viz lib/places/opening-hours.ts. */
  openingHours?: string;
  website?: string;
  phone?: string;
  /** Cokoliv navíc od providera (cuisine, outdoor_seating, brewery, wheelchair, ...) — nikdy vlastní byznys pole rovnou v Place. */
  metadata?: Record<string, unknown>;
  promotion?: PlacePromotion;
  ownerClaimStatus?: OwnerClaimStatus;
};

/** Dataset produkovaný importem (scripts/import-places.ts) — viz data/places.json. */
export type PlacesDataset = {
  generatedAt: string;
  sources: PlaceSource[];
  totalPlaces: number;
  places: Place[];
};
