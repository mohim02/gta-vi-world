import en from "./en";
import bn from "./bn";
import es from "./es";
import ptBR from "./pt-BR";
import fr from "./fr";
import de from "./de";
import it from "./it";
import ru from "./ru";
import ja from "./ja";
import ko from "./ko";
import zhCN from "./zh-CN";
import zhTW from "./zh-TW";
import pl from "./pl";
import ar from "./ar";
import hi from "./hi";
import tr from "./tr";

import type { SupportedLanguage, TranslationDictionary } from "./types";

export const translations: Record<SupportedLanguage, TranslationDictionary> = {
  en,
  bn,
  es,
  "pt-BR": ptBR,
  fr,
  de,
  it,
  ru,
  ja,
  ko,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  pl,
  ar,
  hi,
  tr,
};

export function getDictionary(
  language: SupportedLanguage,
): TranslationDictionary {
  return translations[language] ?? translations.en;
}

export { languages } from "./languages";
export { detectLanguage } from "./detect-language";

export type {
  SupportedLanguage,
  TranslationDictionary,
  LanguageMetadata,
} from "./types";