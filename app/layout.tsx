
import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import CookieConsent from "@/components/layout/CookieConsent";
import LocaleHtmlLang from "@/components/i18n/LocaleHtmlLang";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://gta-vi-world.vercel.app";

const locales = [
  "en", "bn", "es", "pt-BR", "fr", "de", "it", "ru",
  "ja", "ko", "zh-CN", "zh-TW", "pl", "ar", "hi", "tr",
];

const openGraphLocales: Record<string, string> = {
  en: "en_US",
  bn: "bn_BD",
  es: "es_ES",
  "pt-BR": "pt_BR",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
  ru: "ru_RU",
  ja: "ja_JP",
  ko: "ko_KR",
  "zh-CN": "zh_CN",
  "zh-TW": "zh_TW",
  pl: "pl_PL",
  ar: "ar_SA",
  hi: "hi_IN",
  tr: "tr_TR",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();

  const locale = requestHeaders.get("x-gta-locale") || "en";
  const pathname = requestHeaders.get("x-gta-pathname") || "/";

  const canonicalPath = `/${locale}${pathname === "/" ? "" : pathname}`;

  const languageAlternates = Object.fromEntries(
    locales.map((language) => [
      language,
      `${siteUrl}/${language}${pathname === "/" ? "" : pathname}`,
    ])
  );

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "GTA VI WORLD | Explore. Discover. Master the World.",
      template: "%s | GTA VI WORLD",
    },
    description:
      "Explore the world of Grand Theft Auto VI with character profiles, locations, maps, missions, vehicles, gameplay guides, news and more.",
    applicationName: "GTA VI WORLD",
    keywords: [
      "GTA VI",
      "GTA 6",
      "Grand Theft Auto VI",
      "GTA VI guide",
      "GTA VI characters",
      "GTA VI map",
      "GTA VI missions",
      "GTA VI vehicles",
    ],
    alternates: {
      canonical: canonicalPath,
      languages: {
        ...languageAlternates,
        "x-default": `${siteUrl}/en${pathname === "/" ? "" : pathname}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: "GTA VI WORLD",
      title: "GTA VI WORLD",
      description:
        "Explore. Discover. Master the World. Your fan-made GTA VI information and gameplay guide.",
      locale: openGraphLocales[locale] || "en_US",
      images: ["/images/gta-vi-featured.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: "GTA VI WORLD",
      description:
        "Explore the world of GTA VI with guides, characters, locations and more.",
      images: ["/images/gta-vi-featured.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

async function MetadataConnection() {
  await connection();
  return null;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
  lang="en"
  suppressHydrationWarning
  className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
            <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const savedTheme = localStorage.getItem("gta-vi-world-theme");
                document.documentElement.setAttribute(
                  "data-theme",
                  savedTheme === "light" ? "light" : "dark"
                );
              const savedTextSize =
  localStorage.getItem("gta-vi-world-text-size") || "medium";

document.documentElement.setAttribute("data-text-size", savedTextSize);

const savedReducedMotion =
  localStorage.getItem("gta-vi-world-reduced-motion") === "true";

document.documentElement.setAttribute(
  "data-reduced-motion",
  String(savedReducedMotion)
);
                } catch {}
            `,
          }}
        />

                <Suspense fallback={null}>
          <ToastProvider>
            <LocaleHtmlLang />
            <MetadataConnection />

            {children}

            <CookieConsent />
          </ToastProvider>
        </Suspense>
      </body>
    </html>
  );
}
