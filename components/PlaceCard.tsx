"use client";

import { buildAppleMapsWalkingUrl, buildGoogleMapsWalkingUrl, buildMapyComWalkingUrl } from "../lib/geo/navigation-links.ts";
import { formatDistance } from "../lib/geo/format-distance.ts";
import { CATEGORY_EMOJI } from "../lib/places/categories.ts";
import { resolveOpeningStatus } from "../lib/places/opening-hours.ts";
import type { PlaceWithDistance } from "../lib/places/nearest-places.ts";
import { useI18n } from "./i18n/I18nContext.ts";

export type PlaceCardProps = {
  place: PlaceWithDistance;
  origin: { lat: number; lon: number };
};

/** Jedna karta výsledku — název, typ, vzdálenost, adresa (pokud je), otevírací stav. */
export default function PlaceCard({ place, origin }: PlaceCardProps) {
  const { dict } = useI18n();
  const destination = { lat: place.latitude, lon: place.longitude };
  const openingStatus = resolveOpeningStatus(place.openingHours);
  // dict.categories jen pokrývá pub/bar/biergarten — jediné kategorie v
  // aktuálním datasetu (viz test/places-dataset.test.ts). Budoucí "KdeJe…"
  // frontend s jinými kategoriemi (toilet, atm, ...) bude mít vlastní slovník.
  const categoryLabel = dict.categories[place.category as "pub" | "bar" | "biergarten"] ?? place.category;

  return (
    <article className="rounded-2xl border border-beer-100 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-lg font-bold text-gray-900">{place.name}</p>
          <p className="mt-0.5 text-sm text-gray-500">
            {CATEGORY_EMOJI[place.category]} {categoryLabel}
          </p>
          {place.address && <p className="mt-1 text-sm text-gray-500">{place.address}</p>}
        </div>
        <p className="shrink-0 text-xl font-bold text-beer-700">{formatDistance(place.distanceMeters)}</p>
      </div>

      <p className="mt-2 text-xs text-gray-400">
        {openingStatus === "unknown" && dict.place.openingUnknown}
        {openingStatus === "open" && dict.place.openingOpen}
        {openingStatus === "closed" && dict.place.openingClosed}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <a
          href={buildGoogleMapsWalkingUrl(origin, destination)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.place.googleMapsAriaLabel(place.name)}
          className="flex min-h-[44px] items-center justify-center rounded-xl bg-beer-600 px-2 text-center text-xs font-semibold text-white transition hover:bg-beer-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700"
        >
          Google Maps
        </a>
        <a
          href={buildMapyComWalkingUrl(origin, destination)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.place.mapyComAriaLabel(place.name)}
          className="flex min-h-[44px] items-center justify-center rounded-xl bg-beer-600 px-2 text-center text-xs font-semibold text-white transition hover:bg-beer-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700"
        >
          Mapy.com
        </a>
        <a
          href={buildAppleMapsWalkingUrl(origin, destination)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dict.place.appleMapsAriaLabel(place.name)}
          className="flex min-h-[44px] items-center justify-center rounded-xl bg-beer-600 px-2 text-center text-xs font-semibold text-white transition hover:bg-beer-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700"
        >
          Apple Maps
        </a>
      </div>
    </article>
  );
}
