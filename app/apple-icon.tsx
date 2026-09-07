import { ImageResponse } from "next/og";
import { HospodaIconGraphic } from "../lib/pwa/icon-graphic.tsx";

// Next.js file-convention ikona — automaticky vygeneruje <link
// rel="apple-touch-icon"> ve všech čtyřech jazykových "root" layoutech
// (žádné ruční metadata.icons). 180×180 = doporučená velikost Apple
// touch icon; Apple sám aplikuje zaoblení rohů, proto stejná
// "full-bleed" grafika jako obyčejná (nemaskable) PWA ikona.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<HospodaIconGraphic size={180} />, { ...size });
}
