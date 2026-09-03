// Převzato z KdeJeMetro.cz (lib/metro/format-distance.ts) — přesně
// podle zadání: do 1000 m v metrech, nad 1000 m v km na jedno desetinné
// místo s českou desetinnou čárkou. Žádný odhad pěší doby (zadání bod
// 12 — nemáme routing data, jen vzdušnou vzdálenost).
export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  const km = meters / 1000;
  return `${km.toLocaleString("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km`;
}
