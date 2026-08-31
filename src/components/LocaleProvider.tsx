"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Lang = "es" | "en";
type LocaleContextValue = { lang: Lang; setLang: (lang: Lang) => void; toggle: () => void };

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");

  useEffect(() => {
    const saved = window.localStorage.getItem("torr-lang");
    if (saved === "en" || saved === "es") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("torr-lang", lang);
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, toggle: () => setLang((v) => (v === "es" ? "en" : "es")) }), [lang]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale debe usarse dentro de LocaleProvider");
  return value;
}
