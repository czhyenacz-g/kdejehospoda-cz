// Sdílená grafika pro všechny "přidat na plochu" ikony (192, 512,
// maskable 512, Apple touch icon) — jednoduchá silueta piva se pěnou ve
// vlastní "hospodské" paletě (tailwind.config.ts colors.beer), žádné
// převzaté logo. Vykresluje se přes `next/og` ImageResponse (satori),
// proto jen inline styly s dlouhými tvary vlastností (borderRadius jako
// číslo), žádné Tailwind třídy ani CSS zkratky (satori je nezná
// spolehlivě) — stejný přístup jako KdeJeMetro.cz lib/pwa/icon-graphic.tsx.
//
// `maskable=true` zmenší sklenici na cca 65 % běžné velikosti (uvnitř
// bezpečné zóny ~80 % podle W3C maskable icons spec), aby Android
// adaptivní ikona nic neoříznula. Bez `maskable` (běžná ikona i Apple
// touch icon) je pozadí "full-bleed" čtverec BEZ zaobleného rohu —
// zaoblení/masku si aplikuje sám systém (iOS squircle, Android
// launcher).
const BACKGROUND = "#4A2E0F"; // beer-900 — stejná tmavá barva jako banner pro majitele podniků (HomePage.tsx)
const FOAM = "#FFF8EB"; // beer-50
const GLASS = "#C97F1E"; // beer-600 — stejná barva jako hlavní CTA tlačítko

export function HospodaIconGraphic({ size, maskable = false }: { size: number; maskable?: boolean }) {
  const scale = maskable ? 0.68 : 1;
  const glassWidth = Math.round(size * 0.34 * scale);
  const glassHeight = Math.round(size * 0.32 * scale);
  const glassRadius = Math.round(size * 0.05 * scale);
  const foamWidth = Math.round(glassWidth * 1.22);
  const foamHeight = Math.round(size * 0.13 * scale);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BACKGROUND,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            width: foamWidth,
            height: foamHeight,
            borderRadius: foamHeight / 2,
            background: FOAM,
          }}
        />
        <div
          style={{
            width: glassWidth,
            height: glassHeight,
            borderRadius: glassRadius,
            background: GLASS,
            marginTop: -Math.round(foamHeight * 0.35),
          }}
        />
      </div>
    </div>
  );
}
