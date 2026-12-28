import type { TranslationDictionary } from "./types";

const pl = {
  language: {
    name: "Polski",
    code: "pl",
  },
  navigation: {
    home: "Strona główna",
    characters: "Postacie",
    map: "Mapa",
    vehicles: "Pojazdy",
    guides: "Poradniki",
    news: "Wiadomości",
    profile: "Profil",
    search: "Szukaj",
  },
  common: {
    explore: "Odkrywaj",
    learnMore: "Dowiedz się więcej",
    readMore: "Czytaj więcej",
    viewAll: "Zobacz wszystko",
    comingSoon: "Wkrótce",
    loading: "Ładowanie...",
    back: "Wstecz",
    close: "Zamknij",
  },
  gallery: {
    title: "Galeria i multimedia",
    description:
      "Odkrywaj zrzuty ekranu, tapety, zwiastuny i kolekcje materiałów wizualnych z GTA VI.",
    collections: "Kolekcje multimediów",
    screenshots: "Oficjalne zrzuty ekranu",
    wallpapers: "Tapety",
    trailers: "Oficjalne zwiastuny",
    videos: "Kolekcja filmów",
  },
  attribution: {
    title: "Źródła i informacje o autorach",
    official: "Oficjalne materiały",
    fanMade: "Treści stworzone przez fanów",
    creator: "Autor",
    source: "Źródło",
    license: "Licencja",
  },
  languageStatus: {
    translated: "Przetłumaczono",
    reviewed: "Sprawdzono",
    incomplete: "Tłumaczenie nieukończone",
  },
} satisfies TranslationDictionary;

export default pl;
