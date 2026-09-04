import type { Metadata } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "../config/site.ts";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

// Route "/ua" (kód země, ne jazyka) mapuje na interní locale "uk" — viz
// lib/i18n/types.ts.
export default function UaRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uk">
      <body className="bg-beer-50 text-gray-900 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
