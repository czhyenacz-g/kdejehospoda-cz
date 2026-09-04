import type { Metadata } from "next";
import { getSeoContent } from "../../lib/seo/content.ts";
import HomePage from "../../components/HomePage.tsx";

const seo = getSeoContent("cs");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  alternates: {
    canonical: "/",
    languages: { cs: "/", en: "/en", de: "/de", uk: "/ua", "x-default": "/" },
  },
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    url: "/",
    siteName: "KdeJeHospoda.cz",
    locale: seo.ogLocale,
  },
  twitter: {
    card: "summary",
    title: seo.title,
    description: seo.description,
  },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <HomePage locale="cs" />;
}
