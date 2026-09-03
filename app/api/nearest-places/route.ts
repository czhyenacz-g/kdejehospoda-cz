import { NextResponse } from "next/server";
import { placesDataset } from "../../../lib/places/load-places.ts";
import { findNearestPlaces } from "../../../lib/places/nearest-places.ts";
import { DEFAULT_CATEGORIES } from "../../../lib/places/categories.ts";
import type { PlaceCategory } from "../../../lib/places/types.ts";

const VALID_CATEGORIES = new Set<string>([
  "pub",
  "bar",
  "biergarten",
  "restaurant",
  "toilet",
  "atm",
  "pharmacy",
  "parking",
  "fuel",
  "ev_charger",
  "drinking_water",
]);
const MAX_LIMIT = 20;

/**
 * Jediný server-side endpoint pro "nejbližší místa" (zadání bod 7/10) —
 * appka nikdy neposílá celý dataset (přes 6000 míst) do browseru, jen
 * dotaz na polohu/kategorie/limit a dostane zpátky pár nejbližších
 * výsledků. Poloha uživatele se nikam neukládá ani neloguje, jen se
 * použije k jednorázovému výpočtu (zadání bod 19).
 *
 * Obecné — `categories` je query parametr, ne natvrdo "pub". Frontend
 * KdeJeHospoda.cz volá s `categories=pub,bar,biergarten` (viz
 * components/HomeClient.tsx), budoucí "KdeJe…" projekty stejný endpoint
 * použijí jen s jinou kategorií (zadání bod 26).
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const latitude = Number(url.searchParams.get("lat"));
  const longitude = Number(url.searchParams.get("lon"));

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) || latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return NextResponse.json({ error: "Neplatné nebo chybějící souřadnice (lat/lon)." }, { status: 400 });
  }

  const categoriesParam = url.searchParams.get("categories");
  const requestedCategories = categoriesParam
    ? categoriesParam
        .split(",")
        .map((c) => c.trim())
        .filter((c): c is PlaceCategory => VALID_CATEGORIES.has(c))
    : DEFAULT_CATEGORIES;

  const limitParam = Number(url.searchParams.get("limit"));
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? Math.min(Math.trunc(limitParam), MAX_LIMIT) : 3;

  const results = findNearestPlaces(placesDataset.places, {
    latitude,
    longitude,
    categories: requestedCategories,
    limit,
  });

  return NextResponse.json({ places: results });
}
