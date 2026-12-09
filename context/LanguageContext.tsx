"use client";
import { createContext, useContext, ReactNode } from "react";
import { useRouter } from "next/navigation";

type Lang = "en" | "pl";

type LanguageContextType = {
  lang: Lang;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  initialLang,
}: {
  children: ReactNode;
  initialLang: Lang;
}) {
  const router = useRouter();
  const lang = initialLang;

  const toggleLanguage = () => {
    const next: Lang = lang === "en" ? "pl" : "en";
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`;
    router.push(`/${next}${window.location.hash}`);
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
