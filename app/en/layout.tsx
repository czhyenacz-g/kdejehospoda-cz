import type { Metadata } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "../config/site.ts";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export default function EnRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-beer-50 text-gray-900 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
