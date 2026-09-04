import type { Metadata } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "../config/site.ts";

// Vlastní root layout pro českou jazykovou routu "/" — Next.js "multiple
// root layouts" vzorec, stejně jako KdeJeMetro.cz: každá jazyková route
// group má vlastní <html lang>, žádný sdílený app/layout.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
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
