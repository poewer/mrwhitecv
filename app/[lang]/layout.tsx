import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { GITHUB_URL, LINKEDIN_URL, SITE_URL, metaDict, toLang } from "./metadata";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang = toLang(raw);
  const m = metaDict[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", pl: "/pl", "x-default": "/en" },
    },
    openGraph: {
      type: "profile",
      title: m.title,
      description: m.description,
      url: `/${lang}`,
      siteName: "Michał Białek",
      locale: m.locale,
      firstName: "Michał",
      lastName: "Białek",
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
    },
  };
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "pl" }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: rawLang } = await params;
  const lang: "en" | "pl" = rawLang === "pl" ? "pl" : "en";
  return (
    <html lang={lang}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Michał Białek",
              jobTitle: metaDict[lang].jobTitle,
              url: `${SITE_URL}/${lang}`,
              sameAs: [GITHUB_URL, LINKEDIN_URL],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <LanguageProvider initialLang={lang}>
          {children}
        </LanguageProvider>

      </body>
    </html>
  );
}
