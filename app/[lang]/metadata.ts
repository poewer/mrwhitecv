export type Lang = "en" | "pl";

export const SITE_URL = "https://misterwhite.pl";
export const GITHUB_URL = "https://github.com/poewer";
export const LINKEDIN_URL = "https://www.linkedin.com/in/michal-bialek-a48891267/";

export const metaDict = {
  en: {
    title: "Michał Białek – Python & AI Engineer",
    jobTitle: "Python & AI Engineer",
    description:
      "Portfolio of Michał Białek: Python and AI engineer building backends, automations (n8n) and LLM-based solutions. Projects, skills and contact.",
    locale: "en_US",
  },
  pl: {
    title: "Michał Białek – inżynier Python i AI",
    jobTitle: "Inżynier Python i AI",
    description:
      "Portfolio Michała Białka: inżynier Python i AI tworzący backendy, automatyzacje (n8n) i rozwiązania oparte o LLM. Projekty, umiejętności i kontakt.",
    locale: "pl_PL",
  },
} as const;

export function toLang(raw: string): Lang {
  return raw === "pl" ? "pl" : "en";
}
