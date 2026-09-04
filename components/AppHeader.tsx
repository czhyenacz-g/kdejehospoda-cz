"use client";

import LanguageMenu from "./i18n/LanguageMenu.tsx";
import VulgarToggle from "./i18n/VulgarToggle.tsx";

// Malá hlavička nad hlavním nadpisem (stejný vzor jako
// components/AppHeader.tsx v KdeJeMetro.cz) — jen značka + jazykové
// menu + 18+ přepínač, žádný další obsah (žádná mapa/noční sekce zde).
export default function AppHeader() {
  return (
    <header className="px-4 pt-5 sm:pt-6">
      <div className="mx-auto flex w-full max-w-md items-center justify-between gap-2">
        <p className="truncate text-base font-extrabold tracking-tight text-beer-900">KdeJeHospoda.cz</p>
        <div className="flex shrink-0 items-center gap-1.5">
          <LanguageMenu />
          <VulgarToggle />
        </div>
      </div>
    </header>
  );
}
