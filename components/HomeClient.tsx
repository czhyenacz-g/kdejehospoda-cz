"use client";

import { useEffect, useState } from "react";
import { LocateFixed } from "lucide-react";
import { useGeolocation } from "../hooks/useGeolocation.ts";
import { DEFAULT_CATEGORIES } from "../lib/places/categories.ts";
import { getCtaLabel } from "../lib/i18n/dictionary.ts";
import { useI18n } from "./i18n/I18nContext.ts";
import type { PlaceCategory } from "../lib/places/types.ts";
import type { PlaceWithDistance } from "../lib/places/nearest-places.ts";
import PlaceCard from "./PlaceCard.tsx";

const RESULT_LIMIT = 3;

type FetchState = { kind: "idle" } | { kind: "loading" } | { kind: "success"; places: PlaceWithDistance[] } | { kind: "error" };

/** Toggle: klik na kategorii zúží výběr jen na ni, druhý klik na tu samou vrátí "vše" (jednoduché chips, žádný komplikovaný filtr). */
function toggleCategory(current: PlaceCategory[], category: PlaceCategory): PlaceCategory[] {
  return current.length === 1 && current[0] === category ? DEFAULT_CATEGORIES : [category];
}

export default function HomeClient() {
  const { locale, dict, vulgar } = useI18n();
  const { status, locate } = useGeolocation();
  const [categories, setCategories] = useState<PlaceCategory[]>(DEFAULT_CATEGORIES);
  const [fetchState, setFetchState] = useState<FetchState>({ kind: "idle" });

  useEffect(() => {
    if (status.kind !== "success") return;

    let cancelled = false;
    setFetchState({ kind: "loading" });

    const query = new URLSearchParams({
      lat: String(status.lat),
      lon: String(status.lon),
      categories: categories.join(","),
      limit: String(RESULT_LIMIT),
    });

    fetch(`/api/nearest-places?${query.toString()}`)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<{ places: PlaceWithDistance[] }>;
      })
      .then((data) => {
        if (!cancelled) setFetchState({ kind: "success", places: data.places });
      })
      .catch(() => {
        if (!cancelled) setFetchState({ kind: "error" });
      });

    return () => {
      cancelled = true;
    };
  }, [status, categories]);

  const origin = status.kind === "success" ? { lat: status.lat, lon: status.lon } : null;

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      {/* Bílé pozadí za textem na hero ilustraci jen na mobilu (kde je vidět
          víc barevných okrajů obrázku, ne jeho světlý střed jako na
          desktopu) — od `sm:` výš zůstává text přímo na pozadí, beze změny. */}
      <div className="rounded-2xl bg-white/90 px-4 py-4 text-center shadow-sm sm:bg-transparent sm:px-0 sm:py-0 sm:shadow-none">
        <h1 className="text-3xl font-extrabold text-gray-900">🍺 {dict.finder.heading}</h1>
        <p className="mt-2 text-base text-gray-600">{dict.finder.subtitle}</p>
      </div>

      <button
        type="button"
        onClick={locate}
        disabled={status.kind === "locating"}
        className="mt-6 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl bg-beer-600 px-5 text-lg font-bold text-white transition hover:bg-beer-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700 focus-visible:ring-offset-2 disabled:opacity-60"
      >
        <LocateFixed aria-hidden="true" size={24} strokeWidth={2.25} />
        {status.kind === "locating" ? dict.finder.ctaLocating : getCtaLabel(locale, vulgar)}
      </button>

      <p className="mx-auto mt-3 w-fit rounded-full bg-white/90 px-3 py-1 text-center text-xs text-gray-400 shadow-sm sm:bg-transparent sm:px-0 sm:py-0 sm:shadow-none">
        {dict.finder.privacyNote}
      </p>

      {origin && (
        <div className="mt-6 flex justify-center gap-2">
          <CategoryChip label={dict.categories.pubChip} active={categories.length === 1 && categories[0] === "pub"} onClick={() => setCategories((c) => toggleCategory(c, "pub"))} />
          <CategoryChip label={dict.categories.barChip} active={categories.length === 1 && categories[0] === "bar"} onClick={() => setCategories((c) => toggleCategory(c, "bar"))} />
        </div>
      )}

      <div aria-live="polite" className="mt-4 flex flex-col gap-3">
        <StatusMessage statusKind={status.kind} />

        {fetchState.kind === "loading" && <p className="text-center text-sm text-gray-500">{dict.finder.loading}</p>}
        {fetchState.kind === "error" && <p className="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-800">{dict.finder.error}</p>}

        {fetchState.kind === "success" && fetchState.places.length === 0 && (
          <p className="rounded-xl bg-gray-50 p-3 text-center text-sm text-gray-600">{dict.finder.empty}</p>
        )}

        {fetchState.kind === "success" && fetchState.places.length > 0 && origin && (
          <>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">{dict.finder.resultsHeading}</h2>
            {fetchState.places.map((place) => (
              <PlaceCard key={place.id} place={place} origin={origin} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function CategoryChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold transition ${
        active ? "border-beer-700 bg-beer-700 text-white" : "border-beer-100 bg-white text-beer-900 hover:bg-beer-50"
      }`}
    >
      {label}
    </button>
  );
}

function StatusMessage({ statusKind }: { statusKind: string }) {
  const { dict } = useI18n();

  switch (statusKind) {
    case "denied":
      return (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-800">
          {dict.finder.status.denied}
        </p>
      );
    case "unavailable":
      return (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-800">
          {dict.finder.status.unavailable}
        </p>
      );
    case "timeout":
      return (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-800">
          {dict.finder.status.timeout}
        </p>
      );
    case "unsupported":
      return (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-center text-sm font-medium text-red-800">
          {dict.finder.status.unsupported}
        </p>
      );
    default:
      return null;
  }
}
