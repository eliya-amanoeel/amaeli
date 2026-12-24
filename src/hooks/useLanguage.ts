import { useState } from "react";
import { en } from "../i18n/en";
import { sv } from "../i18n/sv";
import type { Translations } from "../i18n/types";

export type Lang = "en" | "sv";

const translations: Record<Lang, Translations> = { en, sv };

export function useLanguage() {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = localStorage.getItem("lang") as Lang | null;
    if (stored === "en" || stored === "sv") return stored;
    return navigator.language.startsWith("sv") ? "sv" : "en";
  });

  // Saved only when the visitor switches, as the privacy page says.
  const toggleLanguage = () => {
    const next = lang === "en" ? "sv" : "en";
    localStorage.setItem("lang", next);
    setLang(next);
  };

  return { lang, t: translations[lang], toggleLanguage };
}
