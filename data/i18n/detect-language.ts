import type { SupportedLanguage } from "./types";

const supportedLanguages: SupportedLanguage[] = [
  "en",
  "bn",
  "es",
  "pt-BR",
  "fr",
  "de",
  "it",
  "ru",
  "ja",
  "ko",
  "zh-CN",
  "zh-TW",
  "pl",
  "ar",
  "hi",
  "tr",
];

export function detectLanguage(
  browserLanguages?: readonly string[],
): SupportedLanguage {
  if (!browserLanguages || browserLanguages.length === 0) {
    return "en";
  }

  for (const browserLanguage of browserLanguages) {
    const normalized = browserLanguage.trim().replace(/_/g, "-");

    if (!normalized) continue;

    const exactMatch = supportedLanguages.find(
      (language) => language.toLowerCase() === normalized.toLowerCase(),
    );

    if (exactMatch) return exactMatch;

    const baseLanguage = normalized.split("-")[0].toLowerCase();

    if (baseLanguage === "zh") {
      if (normalized.toLowerCase().includes("tw") ||
          normalized.toLowerCase().includes("hk") ||
          normalized.toLowerCase().includes("hant")) {
        return "zh-TW";
      }

      return "zh-CN";
    }

    const languageMatch = supportedLanguages.find(
      (language) => language.toLowerCase() === baseLanguage,
    );

    if (languageMatch) return languageMatch;
  }

  return "en";
}