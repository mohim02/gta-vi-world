export interface TranslationDictionary {
  language: {
    name: string;
    code: string;
  };
  navigation: {
    home: string;
    characters: string;
    map: string;
    vehicles: string;
    guides: string;
    news: string;
    profile: string;
    search: string;
  };
  common: {
    explore: string;
    learnMore: string;
    readMore: string;
    viewAll: string;
    comingSoon: string;
    loading: string;
    back: string;
    close: string;
  };
  gallery: {
    title: string;
    description: string;
    collections: string;
    screenshots: string;
    wallpapers: string;
    trailers: string;
    videos: string;
  };
  attribution: {
    title: string;
    official: string;
    fanMade: string;
    creator: string;
    source: string;
    license: string;
  };
  languageStatus: {
    translated: string;
    reviewed: string;
    incomplete: string;
  };
}

export type SupportedLanguage =
  | "en"
  | "bn"
  | "es"
  | "pt-BR"
  | "fr"
  | "de"
  | "it"
  | "ru"
  | "ja"
  | "ko"
  | "zh-CN"
  | "zh-TW"
  | "pl"
  | "ar"
  | "hi"
  | "tr";

export interface LanguageMetadata {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  direction: "ltr" | "rtl";
  translationStatus: "complete" | "incomplete";
}