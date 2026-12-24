import I18nProvider from "./i18n/I18nProvider.tsx";
import AppHeader from "./AppHeader.tsx";
import HomeClient from "./HomeClient.tsx";
import InstallPrompt from "./pwa/InstallPrompt.tsx";
import { getDictionary } from "../lib/i18n/dictionary.ts";
import type { Locale } from "../lib/i18n/types.ts";

/** Odkaz na stránku /mcp (napojení AI asistenta). Stránka je česky, popisek podle jazyka webu. */
const MCP_LABEL: Record<Locale, string> = { cs: "Pro AI (MCP)", en: "For AI (MCP)", de: "Für KI (MCP)", uk: "Для ШІ (MCP)" };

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
        {/* Ilustrace jako pozadí obsahu POD hlavičkou (stejná technika jako
            KdeJeMetro.cz HomePage.tsx) — začíná na horní hraně <main>,
            karty (bg-white) uvnitř ji místy překryjí. Od `md:` výš je
            pozadí `fixed` — na mobilu (hlavně iOS Safari) má
            `background-attachment: fixed` dlouhodobě problémy s
            výkonem/renderováním, proto tam zůstává výchozí `bg-scroll`. */}
        <main className="flex flex-1 flex-col bg-[url('/hero-hospoda.webp')] bg-top bg-no-repeat bg-[length:100%_auto] md:bg-fixed">
          <HomeClient />
          {/* Pod hlavní funkční částí (vyhledávač + výsledky), NE jako
              fullscreen popup/modal — nic tu nepřekrývá výsledky ani
              tlačítka výš. Barva CTA (beer-600) je jediné místo, kde
              tenhle konkrétní projekt "obarvuje" jinak brand-neutrální
              komponentu (viz InstallPrompt.tsx, převzato z
              KdeJeMetro.cz). */}
          <InstallPrompt texts={dict.pwa} ctaClassName="bg-beer-600 hover:bg-beer-700" />
          {/* Odkaz na sesterskou appku KdeJeMetro.cz — stejný "otázka +
              odpověď + odkaz" vzor jako FAQ v KdeJeMetro.cz (viz jeho
              lib/seo/content.ts, položka "Kde je nejbližší hospoda?"),
              jen jako jedna statická karta bez akordeonu (appka tu
              nemá plnou FAQ sekci). Server-rendered, žádné "use client". */}
          <div className="mx-auto mb-8 w-full max-w-md px-4">
            <div className="rounded-2xl border border-beer-100 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-gray-900">{dict.crossLink.question}</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-600">{dict.crossLink.answer}</p>
              <a
                href="https://kdejemetro.cz"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[36px] items-center text-sm font-semibold text-beer-700 underline underline-offset-2 hover:text-beer-900"
              >
                {dict.crossLink.linkLabel}
              </a>
            </div>
          </div>
        </main>
        <footer className="mx-auto mt-auto w-full max-w-md px-4 pb-6 text-center text-xs text-gray-400">
          <p>{dict.footer.dataLabel}</p>
          <p className="mt-2">
            <a href="/mcp" className="underline underline-offset-2 hover:text-beer-700">
              {MCP_LABEL[locale]}
            </a>
          </p>
        </footer>
        {/* Banner pro majitele podniků — úplně dole na stránce, pod
            patičkou s atribucí dat. `email` je stejný ve všech jazycích
            (viz lib/i18n/dictionary.ts adBanner). */}
        <div className="w-full bg-beer-900 px-4 py-4 text-center">
          <p className="mx-auto max-w-md text-sm text-beer-50">
            {dict.adBanner.text}{" "}
            <a href={`mailto:${dict.adBanner.email}`} className="font-semibold underline underline-offset-2 hover:text-white">
              {dict.adBanner.email}
            </a>
          </p>
        </div>
      </div>
    </I18nProvider>
  );
}
