import I18nProvider from "./i18n/I18nProvider.tsx";
import AppHeader from "./AppHeader.tsx";
import HomeClient from "./HomeClient.tsx";
import { getDictionary } from "../lib/i18n/dictionary.ts";
import type { Locale } from "../lib/i18n/types.ts";

/**
 * Sdílená homepage pro všechny 4 jazykové routy (stejný vzor jako
 * KdeJeMetro.cz components/HomePage.tsx) — Server Component, `locale`
 * je pevně dané routou.
 */
export default function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <I18nProvider locale={locale}>
      <div className="flex min-h-screen flex-col">
        <AppHeader />
        <main className="flex flex-1 flex-col">
          <HomeClient />
        </main>
        <footer className="mx-auto mt-auto w-full max-w-md px-4 pb-6 text-center text-xs text-gray-400">
          <p>{dict.footer.dataLabel}</p>
        </footer>
      </div>
    </I18nProvider>
  );
}
