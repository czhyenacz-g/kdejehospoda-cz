import placesDatasetJson from "../../data/places.json" with { type: "json" };
import type { PlacesDataset } from "./types.ts";

// Statický import build-time snapshotu (viz scripts/import-places.ts) —
// stejný vzor jako ostatní "KdeJe…" projekty (žádný live dotaz na
// Overpass/Foursquare při každém pageview, viz zadání bod 7). Refresh
// dat = spustit import znovu a commitnout nový data/places.json, appka
// se nemusí měnit.
export const placesDataset = placesDatasetJson as PlacesDataset;
