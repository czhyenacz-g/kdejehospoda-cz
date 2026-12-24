import { z } from "zod";
import { placesDataset } from "../places/load-places.ts";
import { findNearestPlaces } from "../places/nearest-places.ts";
import { resolveOpeningStatus } from "../places/opening-hours.ts";
import type { Place } from "../places/types.ts";
import { defineTool, fold, type McpTool } from "./core.ts";

const kinds = ["pub", "bar", "biergarten"] as const;
const data = { source: "OpenStreetMap contributors (ODbL)", imported: placesDataset.generatedAt.slice(0, 10) };
const view = (p: Place) => ({
  name: p.name,
  type: p.category,
  ...(p.address && { address: p.address }),
  ...(p.city && { city: p.city }),
  latitude: p.latitude,
  longitude: p.longitude,
  open_now: resolveOpeningStatus(p.openingHours),
  ...(p.openingHours && { opening_hours: p.openingHours }),
  ...(p.website && { website: p.website }),
  navigation: `https://www.google.com/maps/dir/?api=1&destination=${p.latitude},${p.longitude}&travelmode=walking`,
});

export const mcpTools: McpTool[] = [
  defineTool({
    name: "find_nearest_pubs",
    title: "Nejbližší hospody",
    description: "Finds the nearest pubs, bars and beer gardens in Czechia for given coordinates. Distance is a straight line in metres. open_now is unknown for places without opening hours.",
    about: "Najde podle souřadnic nejbližší hospody, bary a zahrádky. Vzdálenost je vzdušnou čarou v metrech.",
    input: z.object({
      latitude: z.number().min(-90).max(90).describe("Zeměpisná šířka"),
      longitude: z.number().min(-180).max(180).describe("Zeměpisná délka"),
      type: z.enum(kinds).optional().describe("pub = hospoda, bar = bar, biergarten = zahrádka"),
      open_now: z.boolean().optional().describe("Jen podniky, které mají podle dat otevřeno"),
      limit: z.number().int().min(1).max(10).optional().describe("Počet podniků, 1 až 10, výchozí 5"),
    }),
    example: { latitude: 49.1951, longitude: 16.6068 },
    run: ({ latitude, longitude, type, open_now, limit }) => {
      const pool = open_now ? placesDataset.places.filter((p) => p.openingHours && resolveOpeningStatus(p.openingHours) === "open") : placesDataset.places;
      const found = findNearestPlaces(pool, { latitude, longitude, categories: type ? [type] : [...kinds], limit: limit ?? 5 });
      if (!found.length || found[0].distanceMeters > 50_000) return { found: false, reason: "No matching place within 50 km. The data covers only Czechia." };
      return { found: true, places: found.map((p) => ({ ...view(p), distance_m: Math.round(p.distanceMeters) })), data };
    },
  }),
  defineTool({
    name: "search_pubs",
    title: "Vyhledání podniku",
    description: "Searches Czech pubs, bars and beer gardens by name, optionally limited to a city. Returns at most 10.",
    about: "Najde podnik podle názvu, případně jen v jednom městě. Nejvýš 10 výsledků. Město u části podniků v datech chybí.",
    input: z.object({ name: z.string().trim().min(2).max(80).describe("Název podniku nebo jeho část"), city: z.string().trim().max(60).optional().describe("Město") }),
    example: { name: "U Zlatého" },
    run: ({ name, city }) => {
      const q = fold(name);
      const c = fold(city ?? "");
      const found = placesDataset.places.filter((p) => fold(p.name).includes(q) && (!c || fold(p.city ?? "").includes(c)));
      return { total: found.length, places: found.slice(0, 10).map(view), data };
    },
  }),
];
