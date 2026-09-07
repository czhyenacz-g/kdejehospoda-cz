import type { Metadata, Viewport } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "../config/site.ts";
import { PWA_APPLE_WEB_APP_METADATA, PWA_VIEWPORT } from "../../lib/pwa/config.ts";

// Vlastní root layout pro českou jazykovou routu "/" — Next.js "multiple
// root layouts" vzorec, stejně jako KdeJeMetro.cz: každá jazyková route
// group má vlastní <html lang>, žádný sdílený app/layout.tsx.
//
// `viewport`/`appleWebApp` musí být v KAŽDÉM ze čtyř root layoutů zvlášť
// (stejně jako `metadataBase`) — sdílené hodnoty viz lib/pwa/config.ts.
export const viewport: Viewport = PWA_VIEWPORT;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  appleWebApp: PWA_APPLE_WEB_APP_METADATA,
};

export default function CsRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="cs">
      <body className="bg-beer-50 text-gray-900 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
