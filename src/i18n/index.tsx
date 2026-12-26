import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Locale, TranslationContent } from "./types";
import { pt } from "./pt";
import { en } from "./en";
import { zh } from "./zh";
import { ja } from "./ja";

const DICTIONARIES: Record<Locale, TranslationContent> = {
  "pt-BR": pt,
  en,
  "zh-CN": zh,
  ja,
};

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: TranslationContent;
}

const I18nContext = createContext<I18nContextValue | null>(null);
const STORAGE_KEY = "portfolio-locale";

function detectLocale(): Locale {
  if (typeof window === "undefined") return "pt-BR";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && stored in DICTIONARIES) return stored;
  } catch {
    // ignore storage errors
  }
  const nav = (window.navigator.language || "pt-BR").toLowerCase();
  if (nav.startsWith("zh")) return "zh-CN";
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("en")) return "en";
  return "pt-BR";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);
  const t = DICTIONARIES[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // ignore storage errors
    }
  }, [locale, t.meta.title]);

  const setLocale = (l: Locale) => setLocaleState(l);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
