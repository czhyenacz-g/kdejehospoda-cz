import type { Locale } from "./types.ts";

// Jednoduchý typovaný slovník cs/en/de/uk — stejný vzor jako
// KdeJeMetro.cz (lib/i18n/dictionary.ts), žádná těžká i18n knihovna.
// Jména podniků/adres se sem NIKDY nedávají, ty se nepřekládají.
export type Dictionary = {
  header: {
    languageMenuLabel: string;
    vulgarAriaLabelOn: string;
    vulgarAriaLabelOff: string;
  };
  finder: {
    /** Stabilní H1 — NIKDY se nemění vulgárním režimem (viz zadání/KdeJeMetro.cz: jen CTA tlačítko je "vtipné", nadpis zůstává stabilní pro SEO). */
    heading: string;
    subtitle: string;
    cta: string;
    /** Vulgární varianta textu CTA tlačítka — jediné místo, které 18+ režim mění (stejný vzor jako KdeJeMetro.cz getMainHeading). */
    ctaVulgar: string;
    ctaLocating: string;
    privacyNote: string;
    status: {
      denied: string;
      unavailable: string;
      timeout: string;
      unsupported: string;
    };
    loading: string;
    error: string;
    empty: string;
    resultsHeading: string;
  };
  categories: {
    /** Jednotné číslo, pro popisek na kartě podniku. */
    pub: string;
    bar: string;
    biergarten: string;
    /** Množné číslo + emoji, pro přepínací chips. */
    pubChip: string;
    barChip: string;
  };
  place: {
    googleMapsAriaLabel: (name: string) => string;
    appleMapsAriaLabel: (name: string) => string;
    mapyComAriaLabel: (name: string) => string;
    openingUnknown: string;
    openingOpen: string;
    openingClosed: string;
  };
  footer: {
    dataLabel: string;
  };
  /** Malý odkaz na sesterskou appku KdeJeMetro.cz (stejný "otázka + odkaz" vzor jako FAQ v KdeJeMetro.cz, viz README). */
  crossLink: {
    question: string;
    answer: string;
    linkLabel: string;
  };
  /** Banner úplně dole na stránce, zvoucí majitele podniků k inzerci — `email` je stejný ve všech jazycích. */
  adBanner: {
    text: string;
    email: string;
  };
  /** "Přidat na plochu" (viz components/pwa/InstallPrompt.tsx) — texty putují do jinak brand-neutrální komponenty jako props, ne natvrdo zapsané uvnitř ní. */
  pwa: {
    title: string;
    subtitle: string;
    installCta: string;
    dismissAriaLabel: string;
    iosTitle: string;
    /** 2 kroky: klepnout na Sdílet, pak zvolit Přidat na plochu — žádný fake instalační krok. */
    iosSteps: [string, string];
    iosCloseLabel: string;
  };
};

const cs: Dictionary = {
  header: {
    languageMenuLabel: "Vybrat jazyk",
    vulgarAriaLabelOn: "Vypnout vulgární režim",
    vulgarAriaLabelOff: "Zapnout vulgární režim",
  },
  finder: {
    heading: "Kde je hospoda?",
    subtitle: "Najdi nejbližší hospodu podle své aktuální polohy.",
    cta: "Najít nejbližší hospodu",
    ctaVulgar: "Kde je do prdele nejbližší hospoda?!",
    ctaLocating: "Hledám polohu…",
    privacyNote: "Vaše poloha slouží pouze k nalezení nejbližších podniků a nikam se neukládá.",
    status: {
      denied: "Přístup k poloze byl zamítnutý. Povol ho v nastavení prohlížeče (obvykle ikona zámku/lokace vedle adresního řádku) a zkus to znovu.",
      unavailable: "Polohu se nepodařilo zjistit. Zkontroluj, že máš zapnuté GPS/lokaci, a zkus to znovu.",
      timeout: "Zjišťování polohy trvalo příliš dlouho. Zkus to prosím znovu.",
      unsupported: "Tento prohlížeč geolokaci nepodporuje.",
    },
    loading: "Hledám podniky poblíž…",
    error: "Nepodařilo se načíst hospody poblíž. Zkus to prosím znovu.",
    empty: "V okolí se nepodařilo najít žádný podnik.",
    resultsHeading: "Hospody poblíž",
  },
  categories: {
    pub: "Hospoda",
    bar: "Bar",
    biergarten: "Zahrádka / biergarten",
    pubChip: "🍺 Hospody",
    barChip: "🍸 Bary",
  },
  place: {
    googleMapsAriaLabel: (name) => `Navigovat do ${name} v Google Maps`,
    appleMapsAriaLabel: (name) => `Navigovat do ${name} v Apple Maps`,
    mapyComAriaLabel: (name) => `Navigovat do ${name} v Mapy.com`,
    openingUnknown: "Otevírací doba není ověřena",
    openingOpen: "Otevřeno",
    openingClosed: "Zavřeno",
  },
  footer: {
    dataLabel: "Data: OpenStreetMap přispěvatelé (ODbL).",
  },
  crossLink: {
    question: "Hledáte nejbližší metro?",
    answer: "To KdeJeHospoda.cz neřeší — použijte sesterskou aplikaci KdeJeMetro.cz, která stejným způsobem podle vaší polohy najde nejbližší vstup do pražského metra.",
    linkLabel: "KdeJeMetro.cz",
  },
  adBanner: {
    text: "Máš hodně hustou knajpu? Chceš aby o ní věděli i ostatní? Napiš na",
    email: "ads@kdejehospoda.cz",
  },
  pwa: {
    title: "Mějte hospody vždy po ruce",
    subtitle: "Přidejte si KdeJeHospoda.cz na plochu telefonu.",
    installCta: "Přidat na plochu",
    dismissAriaLabel: "Zavřít nabídku instalace",
    iosTitle: "Přidání na plochu",
    iosSteps: ["Klepněte na ikonu Sdílet v liště Safari.", "Vyberte „Přidat na plochu“."],
    iosCloseLabel: "Zavřít návod",
  },
};

const en: Dictionary = {
  header: {
    languageMenuLabel: "Choose language",
    vulgarAriaLabelOn: "Disable crude mode",
    vulgarAriaLabelOff: "Enable crude mode",
  },
  finder: {
    heading: "Where is the pub?",
    subtitle: "Find the nearest pub based on your current location.",
    cta: "Find the nearest pub",
    ctaVulgar: "Where's the fucking pub?!",
    ctaLocating: "Locating…",
    privacyNote: "Your location is only used to find nearby venues and is never stored.",
    status: {
      denied: "Location access was denied. Enable it in your browser settings (usually the lock/location icon next to the address bar) and try again.",
      unavailable: "We couldn't determine your location. Check that GPS/location is turned on and try again.",
      timeout: "Locating took too long. Please try again.",
      unsupported: "This browser doesn't support geolocation.",
    },
    loading: "Looking for nearby venues…",
    error: "Couldn't load nearby pubs. Please try again.",
    empty: "No venues found nearby.",
    resultsHeading: "Pubs nearby",
  },
  categories: {
    pub: "Pub",
    bar: "Bar",
    biergarten: "Beer garden",
    pubChip: "🍺 Pubs",
    barChip: "🍸 Bars",
  },
  place: {
    googleMapsAriaLabel: (name) => `Navigate to ${name} in Google Maps`,
    appleMapsAriaLabel: (name) => `Navigate to ${name} in Apple Maps`,
    mapyComAriaLabel: (name) => `Navigate to ${name} in Mapy.com`,
    openingUnknown: "Opening hours not verified",
    openingOpen: "Open",
    openingClosed: "Closed",
  },
  footer: {
    dataLabel: "Data: OpenStreetMap contributors (ODbL).",
  },
  crossLink: {
    question: "Looking for the nearest metro?",
    answer: "That's not something KdeJeHospoda.cz covers — use our sister app KdeJeMetro.cz, which finds the nearest Prague Metro entrance based on your location the same way.",
    linkLabel: "KdeJeMetro.cz",
  },
  adBanner: {
    text: "Got a really great pub? Want others to know about it too? Email us at",
    email: "ads@kdejehospoda.cz",
  },
  pwa: {
    title: "Keep pubs one tap away",
    subtitle: "Add KdeJeHospoda.cz to your home screen.",
    installCta: "Add to Home Screen",
    dismissAriaLabel: "Dismiss install prompt",
    iosTitle: "Add to Home Screen",
    iosSteps: ["Tap the Share icon in Safari's toolbar.", 'Choose "Add to Home Screen".'],
    iosCloseLabel: "Close instructions",
  },
};

const de: Dictionary = {
  header: {
    languageMenuLabel: "Sprache auswählen",
    vulgarAriaLabelOn: "Derben Modus deaktivieren",
    vulgarAriaLabelOff: "Derben Modus aktivieren",
  },
  finder: {
    heading: "Wo ist die Kneipe?",
    subtitle: "Finden Sie die nächste Kneipe anhand Ihres aktuellen Standorts.",
    cta: "Nächste Kneipe finden",
    ctaVulgar: "Wo ist die verdammte Kneipe?!",
    ctaLocating: "Standort wird ermittelt…",
    privacyNote: "Ihr Standort wird nur zum Finden nahegelegener Lokale verwendet und nirgendwo gespeichert.",
    status: {
      denied: "Der Zugriff auf den Standort wurde verweigert. Aktivieren Sie ihn in den Browsereinstellungen (meist das Schloss-/Standortsymbol neben der Adressleiste) und versuchen Sie es erneut.",
      unavailable: "Ihr Standort konnte nicht ermittelt werden. Prüfen Sie, ob GPS/Standort aktiviert ist, und versuchen Sie es erneut.",
      timeout: "Die Standortermittlung hat zu lange gedauert. Bitte versuchen Sie es erneut.",
      unsupported: "Dieser Browser unterstützt keine Standortbestimmung.",
    },
    loading: "Suche Lokale in der Nähe…",
    error: "Kneipen in der Nähe konnten nicht geladen werden. Bitte versuchen Sie es erneut.",
    empty: "In der Nähe wurde kein Lokal gefunden.",
    resultsHeading: "Kneipen in der Nähe",
  },
  categories: {
    pub: "Kneipe",
    bar: "Bar",
    biergarten: "Biergarten",
    pubChip: "🍺 Kneipen",
    barChip: "🍸 Bars",
  },
  place: {
    googleMapsAriaLabel: (name) => `Navigation zu ${name} in Google Maps starten`,
    appleMapsAriaLabel: (name) => `Navigation zu ${name} in Apple Maps starten`,
    mapyComAriaLabel: (name) => `Navigation zu ${name} in Mapy.com starten`,
    openingUnknown: "Öffnungszeiten nicht bestätigt",
    openingOpen: "Geöffnet",
    openingClosed: "Geschlossen",
  },
  footer: {
    dataLabel: "Daten: OpenStreetMap-Mitwirkende (ODbL).",
  },
  crossLink: {
    question: "Suchen Sie die nächste U-Bahn-Station?",
    answer: "Das deckt KdeJeHospoda.cz nicht ab — nutzen Sie unsere Schwester-App KdeJeMetro.cz, die auf die gleiche Weise anhand Ihres Standorts den nächsten Eingang zur Prager Metro findet.",
    linkLabel: "KdeJeMetro.cz",
  },
  adBanner: {
    text: "Hast du eine richtig coole Kneipe? Möchtest du, dass auch andere davon erfahren? Schreib uns an",
    email: "ads@kdejehospoda.cz",
  },
  pwa: {
    title: "Kneipen immer griffbereit",
    subtitle: "Fügen Sie KdeJeHospoda.cz Ihrem Startbildschirm hinzu.",
    installCta: "Zum Startbildschirm hinzufügen",
    dismissAriaLabel: "Installationshinweis schließen",
    iosTitle: "Zum Startbildschirm hinzufügen",
    iosSteps: ["Tippen Sie in Safari auf das Symbol „Teilen“.", "Wählen Sie „Zum Home-Bildschirm“."],
    iosCloseLabel: "Anleitung schließen",
  },
};

const uk: Dictionary = {
  header: {
    languageMenuLabel: "Вибрати мову",
    vulgarAriaLabelOn: "Вимкнути грубий режим",
    vulgarAriaLabelOff: "Увімкнути грубий режим",
  },
  finder: {
    heading: "Де паб?",
    subtitle: "Знайдіть найближчий паб за вашим поточним місцезнаходженням.",
    cta: "Знайти найближчий паб",
    ctaVulgar: "Де цей довбаний паб?!",
    ctaLocating: "Визначення місцезнаходження…",
    privacyNote: "Ваше місцезнаходження використовується лише для пошуку найближчих закладів і ніде не зберігається.",
    status: {
      denied: "Доступ до місцезнаходження заборонено. Дозвольте його в налаштуваннях браузера (зазвичай іконка замка/локації біля адресного рядка) і спробуйте ще раз.",
      unavailable: "Не вдалося визначити місцезнаходження. Перевірте, чи увімкнено GPS/локацію, і спробуйте ще раз.",
      timeout: "Визначення місцезнаходження тривало надто довго. Спробуйте, будь ласка, ще раз.",
      unsupported: "Цей браузер не підтримує геолокацію.",
    },
    loading: "Шукаю заклади поблизу…",
    error: "Не вдалося завантажити паби поблизу. Спробуйте, будь ласка, ще раз.",
    empty: "Поблизу не вдалося знайти жоден заклад.",
    resultsHeading: "Паби поблизу",
  },
  categories: {
    pub: "Паб",
    bar: "Бар",
    biergarten: "Пивний сад",
    pubChip: "🍺 Паби",
    barChip: "🍸 Бари",
  },
  place: {
    googleMapsAriaLabel: (name) => `Навігація до ${name} у Google Maps`,
    appleMapsAriaLabel: (name) => `Навігація до ${name} у Apple Maps`,
    mapyComAriaLabel: (name) => `Навігація до ${name} у Mapy.com`,
    openingUnknown: "Години роботи не підтверджені",
    openingOpen: "Відчинено",
    openingClosed: "Зачинено",
  },
  footer: {
    dataLabel: "Дані: учасники OpenStreetMap (ODbL).",
  },
  crossLink: {
    question: "Шукаєте найближче метро?",
    answer: "На жаль, KdeJeHospoda.cz цим не займається — скористайтеся спорідненим застосунком KdeJeMetro.cz, який так само за вашим місцезнаходженням знаходить найближчий вхід до празького метро.",
    linkLabel: "KdeJeMetro.cz",
  },
  adBanner: {
    text: "У вас класний паб? Хочете, щоб про нього дізналися й інші? Напишіть нам на",
    email: "ads@kdejehospoda.cz",
  },
  pwa: {
    title: "Паб завжди під рукою",
    subtitle: "Додайте KdeJeHospoda.cz на головний екран телефону.",
    installCta: "Додати на головний екран",
    dismissAriaLabel: "Закрити пропозицію встановлення",
    iosTitle: "Додати на головний екран",
    iosSteps: ["Натисніть значок «Поділитися» в Safari.", "Виберіть «Додати на головний екран»."],
    iosCloseLabel: "Закрити інструкцію",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { cs, en, de, uk };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Text CTA tlačítka — vulgar mode mění JEN tenhle jeden text, `<h1>` zůstává stabilní (stejné pravidlo jako KdeJeMetro.cz getMainHeading). */
export function getCtaLabel(locale: Locale, vulgar: boolean): string {
  const dict = getDictionary(locale);
  return vulgar ? dict.finder.ctaVulgar : dict.finder.cta;
}
