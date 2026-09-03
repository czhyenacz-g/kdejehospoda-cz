// Vrstva pro budoucí rozpoznání "otevřeno/zavřeno" z OSM `opening_hours`
// syntaxe (zadání bod 15). OSM opening_hours je vlastní mini-jazyk s
// mnoha okrajovými případy (svátky, "PH off", intervaly přes půlnoc,
// sezónnost) — vlastní neúplný/nekvalitní parser by snadno tvrdil
// špatný stav. Radši ČESTNĚ "neověřeno", dokud sem nepřibude opravdový
// parser (např. knihovna `opening_hours.js`), viz PlaceOpeningStatus.

export type PlaceOpeningStatus = "open" | "closed" | "unknown";

/**
 * Zatím VŽDY vrací "unknown" — struktura (vstup: syrový `opening_hours`
 * řetězec + čas, na který se ptáme) je ale připravená přesně tak, aby
 * šla implementace později doplnit BEZE ZMĚNY volajícího kódu
 * (components/PlaceCard.tsx čte jen `PlaceOpeningStatus`, nikdy syrový
 * řetězec přímo).
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars -- parametry jsou záměrně nepoužité, viz komentář výš (připravená signatura pro budoucí parser).
export function resolveOpeningStatus(openingHours: string | undefined, now?: Date): PlaceOpeningStatus {
  return "unknown";
}
