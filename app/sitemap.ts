import type { MetadataRoute } from "next";

const BASE = "https://misterwhite.pl";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${BASE}/en`, pl: `${BASE}/pl` };
  return ["en", "pl"].map((l) => ({
    url: `${BASE}/${l}`,
    lastModified: new Date(),
    alternates: { languages },
  }));
}
