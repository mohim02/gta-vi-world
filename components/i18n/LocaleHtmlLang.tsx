"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const supportedLocales = [
  "en", "bn", "es", "pt-BR", "fr", "de", "it", "ru",
  "ja", "ko", "zh-CN", "zh-TW", "pl", "ar", "hi", "tr",
];

export default function LocaleHtmlLang() {
  const pathname = usePathname();

  useEffect(() => {
    const firstSegment = pathname.split("/")[1];

    const locale = supportedLocales.find(
      (item) => item.toLowerCase() === firstSegment?.toLowerCase()
    ) || "en";

    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [pathname]);

  return null;
}