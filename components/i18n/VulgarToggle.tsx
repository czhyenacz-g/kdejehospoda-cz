"use client";

import { useI18n } from "./I18nContext.ts";

// Převzato z KdeJeMetro.cz (components/i18n/VulgarToggle.tsx) beze
// změny logiky — mění POUZE hlavní hlášku (lib/i18n/dictionary.ts,
// getMainHeading), žádná kontrola věku, jen textový humor.
export default function VulgarToggle() {
  const { vulgar, dict, toggleVulgar } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleVulgar}
      aria-pressed={vulgar}
      aria-label={vulgar ? dict.header.vulgarAriaLabelOn : dict.header.vulgarAriaLabelOff}
      title={vulgar ? dict.header.vulgarAriaLabelOn : dict.header.vulgarAriaLabelOff}
      className={`flex h-11 min-w-[44px] shrink-0 items-center justify-center rounded-full border px-2 text-sm font-extrabold shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beer-700 ${
        vulgar ? "motion-safe:animate-[vulgar-pop_420ms_ease-out] border-red-600 bg-red-600 text-white" : "border-beer-100 bg-white text-beer-900/60 hover:bg-beer-50"
      }`}
    >
      18+
    </button>
  );
}
