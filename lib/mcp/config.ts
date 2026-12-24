import type { McpConfig } from "./core.ts";

// Jediný zdroj pravdy pro MCP server, /mcp, /llms.txt, /mcp.json a server.json.
// Po změně spusťte `node scripts/mcp-server-json.ts` a zvyšte `version`.
export const mcpConfig: McpConfig = {
  id: "kdejehospoda",
  visibility: "public",
  registryName: "com.darbujan/kdejehospoda",
  name: "KdeJeHospoda.cz",
  url: "https://kdejehospoda.cz",
  lang: "cs",
  country: "CZ",
  description: "Nejbližší hospody, bary a zahrádky v Česku podle polohy, s otevírací dobou tam, kde ji zná OpenStreetMap.",
  descriptionEn: "Nearest pubs, bars and beer gardens in Czechia for given coordinates, with opening hours where OpenStreetMap has them.",
  shortEn: "Nearest pubs, bars and beer gardens in Czechia for given coordinates.",
  problem: "Na neznámém místě v Česku není hned jasné, kam se dá v okolí zajít na pivo.",
  lead: "Asistent najde podle souřadnic nejbližší hospody, bary a zahrádky. Pokud to data dovolí, řekne i to, jestli mají zrovna otevřeno.",
  audience: ["výletníci", "turisté", "každý, kdo hledá hospodu poblíž"],
  topics: ["hospody", "bary", "pivní zahrádky", "Česko"],
  capabilities: ["nejbližší podniky podle polohy", "vyhledání podniku podle názvu"],
  categories: ["Travel", "Food & Drink"],
  keywords: ["Czech pubs", "beer", "bars", "beer garden", "nearby", "OpenStreetMap"],
  links: [
    { title: "Najít hospodu", description: "Hledání podle polohy telefonu.", url: "/", category: "hledání" },
    { title: "Find a pub (English)", description: "Anglická verze.", url: "/en", category: "hledání" },
    { title: "Kneipe finden (Deutsch)", description: "Německá verze.", url: "/de", category: "hledání" },
  ],
  examples: ["Kde je nejbližší hospoda od náměstí Svobody v Brně?", "Najdi pivní zahrádku poblíž Stromovky.", "Má zrovna otevřeno nějaký bar v centru Olomouce?"],
  examplesEn: ["Where is the nearest pub to náměstí Svobody in Brno?", "Find a beer garden near Stromovka park in Prague.", "Is any bar in central Olomouc open right now?"],
  dataNote: "Podniky pocházejí z OpenStreetMap (licence ODbL) a data se aktualizují ručním importem, datum je v každé odpovědi. U většiny podniků otevírací doba chybí, před cestou ji raději ověřte. Pořadí určuje jen vzdálenost vzdušnou čarou.",
  dataNoteEn: "Places come from OpenStreetMap (ODbL) and are updated by a manual import; every answer carries the date. Most places have no opening hours, so check before you go. Results are ordered only by straight-line distance.",
  version: "1.0.0",
};
