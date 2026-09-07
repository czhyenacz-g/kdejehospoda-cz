import { ImageResponse } from "next/og";
import { HospodaIconGraphic } from "../../lib/pwa/icon-graphic.tsx";

const SIZE = 512;

// Viz app/pwa-icon-192/route.tsx pro vysvětlení vlastního route
// handleru a "force-static".
export const dynamic = "force-static";

export async function GET() {
  return new ImageResponse(<HospodaIconGraphic size={SIZE} />, { width: SIZE, height: SIZE });
}
