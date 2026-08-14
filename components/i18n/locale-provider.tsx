"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { t, type Locale } from "@/lib/i18n/labels";

type TranslationContextValue = { locale: Locale; setLocale: (locale: Locale) => void; tr: (key: string, values?: Record<string, string | number>) => string; };
const TranslationContext = createContext<TranslationContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const setLocale = (nextLocale: Locale) => { setLocaleState(nextLocale); document.documentElement.lang = nextLocale; };
  const value = useMemo(() => ({ locale, setLocale, tr: (key: string, values?: Record<string, string | number>) => t(key, locale, values) }), [locale]);
  return <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>;
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) throw new Error("useTranslation must be used inside LocaleProvider");
  return context;
}
