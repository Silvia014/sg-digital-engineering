import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { siteCopy, type Language, type SiteCopy } from "@/lib/site-content";

type LanguageContextValue = {
  language: Language;
  copy: SiteCopy;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("sg-language");
      if (saved === "en" || saved === "es") setLanguageState(saved);
    } catch {
      // Language persistence is optional; the site still works without storage.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    try {
      window.localStorage.setItem("sg-language", nextLanguage);
    } catch {
      // Ignore storage restrictions; language switching remains available.
    }
  };

  const value = useMemo(
    () => ({ language, copy: siteCopy[language], setLanguage }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}