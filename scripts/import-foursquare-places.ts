// Import z Foursquare Open Source Places — druhý provider (zadání bod
// 6B). Normalizační vrstva (lib/places/providers/foursquare.ts) je
// hotová a otestovaná (test/foursquare-normalize.test.ts), ale SAMOTNÉ
// STAHOVÁNÍ vyžaduje přístup, který k datu implementace už NENÍ veřejně
// dostupný bez účtu:
//
//   - Starý veřejný S3 bucket (fsq-os-places-us-east-1) byl zrušen —
//     Foursquare přešel na "Places Portal" (https://places.foursquare.com/)
//     s Iceberg katalogem. Konkrétní připojovací snippet (DuckDB/PyIceberg/
//     Spark) portál vygeneruje AŽ po přihlášení a je vázaný na konkrétní
//     účet/token — Foursquare ho nezveřejňuje jako stabilní obecné API.
//   - Zrcadlo na Hugging Face (huggingface.co/datasets/foursquare/fsq-os-places)
//     je taky "gated" — vyžaduje HF účet, odsouhlasení podmínek a
//     přístupový token (HUGGINGFACE_TOKEN).
//
// Tenhle import proto zatím BEZPEČNĚ SKONČÍ bez chyby, pokud
// FOURSQUARE_ACCESS_TOKEN není nastavený (viz .env.example) — appka i
// zbytek importního pipeline (scripts/import-places.ts) fungují dál jen
// s OSM daty. Jakmile má KdeJeHospoda.cz vlastní Places Portal účet,
// doplň sem skutečné volání podle připojovacího snippetu z portálu
// (typicky DuckDB `ATTACH` na Iceberg REST katalog) — zbytek pipeline
// (normalizace, validace, merge) se měnit nemusí.
import { normalizeFoursquarePlaces, type FoursquarePlaceRecord } from "../lib/places/providers/foursquare.ts";
import type { Place } from "../lib/places/types.ts";

export class FoursquareNotConfiguredError extends Error {
  constructor() {
    super(
      "FOURSQUARE_ACCESS_TOKEN není nastavený — Foursquare Open Source Places dnes vyžaduje účet na " +
        "https://places.foursquare.com/ (Places Portal, Iceberg katalog). Viz komentář v " +
        "scripts/import-foursquare-places.ts pro detaily a jak import doplnit."
    );
  }
}

/**
 * Stáhne Foursquare místa pro ČR (kategorie pub/bar/biergarten) a
 * normalizuje je přes lib/places/providers/foursquare.ts. Bez
 * nakonfigurovaného přístupu vyhodí `FoursquareNotConfiguredError`
 * (viz scripts/import-places.ts, kde se to bezpečně zachytává).
 */
export async function fetchFoursquarePlaces(): Promise<Place[]> {
  const token = process.env.FOURSQUARE_ACCESS_TOKEN;
  if (!token) {
    throw new FoursquareNotConfiguredError();
  }

  // TODO: až bude token k dispozici, doplň sem skutečné dotazování
  // Places Portal Iceberg katalogu (DuckDB/PyIceberg) podle
  // připojovacího snippetu z konkrétního účtu — Foursquare ho negeneruje
  // jako univerzální veřejné API, viz komentář výš. `records` níže je
  // jen typová kotva, aby zbytek souboru zůstal typově konzistentní.
  const records: FoursquarePlaceRecord[] = [];
  return normalizeFoursquarePlaces(records);
}

async function main() {
  console.log("Stahuji Foursquare Open Source Places pro ČR...");
  const places = await fetchFoursquarePlaces();
  console.log(`Hotovo: ${places.length} platných míst po normalizaci/validaci.`);

  const fs = await import("node:fs/promises");
  const path = await import("node:path");
  const outPath = path.join(import.meta.dirname, "..", "data", "foursquare-places.json");
  await fs.writeFile(outPath, JSON.stringify(places, null, 2) + "\n", "utf-8");
  console.log(`Uloženo do ${outPath}.`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    if (error instanceof FoursquareNotConfiguredError) {
      console.warn(error.message);
      process.exitCode = 0;
      return;
    }
    console.error("Import Foursquare dat selhal:", error);
    process.exitCode = 1;
  });
}
