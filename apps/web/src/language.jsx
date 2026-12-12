import { createContext, useContext, useEffect, useState } from "react";
import { messages } from "./messages.js";

const LanguageContext = createContext(null);
const storageKey = "mercure.language";

function initialLanguage() {
  try {
    return localStorage.getItem(storageKey) === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(storageKey, language);
    } catch {
      // La sélection reste active même si le navigateur refuse le stockage.
    }
  }, [language]);

  return (
    <LanguageContext
      value={{ language, setLanguage, text: messages[language] }}
    >
      {children}
    </LanguageContext>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
