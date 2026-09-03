import { buildAppleMapsWalkingUrl, buildGoogleMapsWalkingUrl, buildMapyComWalkingUrl } from "../lib/geo/navigation-links.ts";
import { formatDistance } from "../lib/geo/format-distance.ts";
import { CATEGORY_EMOJI, CATEGORY_LABEL_CS } from "../lib/places/categories.ts";
import { resolveOpeningStatus } from "../lib/places/opening-hours.ts";
import type { PlaceWithDistance } from "../lib/places/nearest-places.ts";

export type PlaceCardProps = {
  place: PlaceWithDistance;
  origin: { lat: number; lon: number };
};

/** Jedna karta výsledku — název, typ, vzdálenost, adresa (pokud je), otevírací stav (zadání bod 11). */
export default function PlaceCard({ place, origin }: PlaceCardProps) {
  const destination = { lat: place.latitude, lon: place.longitude };
  const openingStatus = resolveOpeningStatus(place.openingHours);

  return (
    <article className="rounded-2xl border border-beer-100 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-lg font-bold text-gray-900">{place.name}</p>
          <p className="mt-0.5 text-sm text-gray-500">
            {CATEGORY_EMOJI[place.category]} {CATEGORY_LABEL_CS[place.category] ?? place.category}
          </p>
          {place.address && <p className="mt-1 text-sm text-gray-500">{place.address}</p>}
        </div>
        <p className="shrink-0 text-xl font-bold text-beer-700">{formatDistance(place.distanceMeters)}</p>
      </div>

      <p className="mt-2 text-xs text-gray-400">
        {openingStatus === "unknown" && "Otevírací doba není ověřena"}
        {openingStatus === "open" && "Otevřeno"}
        {openingStatus === "closed" && "Zavřeno"}
      </p>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <a
          href={buildGoogleMapsWalkingUrl(origin, destination)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Navigovat do ${place.name} v Google Maps`}
          className="flex min-h-[44px] items-center justify-center rounded-xl bg-beer-600 px-2 text-center text-xs font-semibold text-white transition hover:bg-beer-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700"
        >
          Google Maps
        </a>
        <a
          href={buildMapyComWalkingUrl(origin, destination)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Navigovat do ${place.name} v Mapy.com`}
          className="flex min-h-[44px] items-center justify-center rounded-xl bg-beer-600 px-2 text-center text-xs font-semibold text-white transition hover:bg-beer-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700"
        >
          Mapy.com
        </a>
        <a
          href={buildAppleMapsWalkingUrl(origin, destination)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Navigovat do ${place.name} v Apple Maps`}
          className="flex min-h-[44px] items-center justify-center rounded-xl bg-beer-600 px-2 text-center text-xs font-semibold text-white transition hover:bg-beer-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700"
        >
          Apple Maps
        </a>
      </div>
    </article>
  );
}
