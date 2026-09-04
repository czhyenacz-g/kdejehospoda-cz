"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getDictionary } from "../../lib/i18n/dictionary.ts";
import { VULGAR_STORAGE_KEY, type Locale } from "../../lib/i18n/types.ts";
import { getBrowserLocalStorage, safeGet, safeSet } from "../../lib/storage/safe-storage.ts";
import { I18nContext } from "./I18nContext.ts";

/**
 * Převzato z KdeJeMetro.cz (components/i18n/I18nProvider.tsx) — `locale`
 * je povinný prop odvozený serverem z routy, nikdy z
 * `navigator.language`/`localStorage` (žádný hydration mismatch,
 * žádné "stará uložená preference přepne jazyk zpět"). `vulgar` je
 * jediný stav uložený v `localStorage`, nezávisle na jazyce — server i
 * první klientský render vrací `false`, `useEffect` po mountu stav
 * případně opraví.
 */
export default function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const [vulgar, setVulgar] = useState(false);

  useEffect(() => {
    const storedVulgar = safeGet(getBrowserLocalStorage(), VULGAR_STORAGE_KEY);
    if (storedVulgar === "true") setVulgar(true);
  }, []);

  const toggleVulgar = useCallback(() => {
    setVulgar((prev) => {
      const next = !prev;
      safeSet(getBrowserLocalStorage(), VULGAR_STORAGE_KEY, String(next));
      return next;
    });
  }, []);

  const value = useMemo(() => ({ locale, dict: getDictionary(locale), vulgar, toggleVulgar }), [locale, vulgar, toggleVulgar]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
