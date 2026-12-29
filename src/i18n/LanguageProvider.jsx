import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { messages } from "./messages.js";

const LanguageContext = createContext(null);
const supportedLanguages = ["ru", "en", "kpv"];

function getInitialLanguage() {
  if (typeof window === "undefined") return "ru";

  try {
    const saved = window.localStorage.getItem("komi-world-language");
    return supportedLanguages.includes(saved) ? saved : "ru";
  } catch {
    return "ru";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const setLanguage = (nextLanguage) => {
    if (supportedLanguages.includes(nextLanguage)) {
      setLanguageState(nextLanguage);
    }
  };

  const t = (key) => messages[language]?.[key] ?? messages.ru[key] ?? key;

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t("document.title");

    try {
      window.localStorage.setItem("komi-world-language", language);
    } catch {
      // Language selection still works for this session if storage is unavailable.
    }
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, t }), [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
