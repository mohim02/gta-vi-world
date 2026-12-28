import type { TranslationDictionary } from "./types";

const it = {
  language: {
    name: "Italiano",
    code: "it",
  },
  navigation: {
    home: "Home",
    characters: "Personaggi",
    map: "Mappa",
    vehicles: "Veicoli",
    guides: "Guide",
    news: "Notizie",
    profile: "Profilo",
    search: "Cerca",
  },
  common: {
    explore: "Esplora",
    learnMore: "Scopri di più",
    readMore: "Leggi di più",
    viewAll: "Mostra tutto",
    comingSoon: "Prossimamente",
    loading: "Caricamento...",
    back: "Indietro",
    close: "Chiudi",
  },
  gallery: {
    title: "Galleria e contenuti multimediali",
    description:
      "Esplora screenshot, sfondi, trailer e raccolte visive di GTA VI.",
    collections: "Raccolte multimediali",
    screenshots: "Screenshot ufficiali",
    wallpapers: "Sfondi",
    trailers: "Trailer ufficiali",
    videos: "Raccolta video",
  },
  attribution: {
    title: "Fonti e attribuzioni dei contenuti multimediali",
    official: "Contenuti multimediali ufficiali",
    fanMade: "Contenuti creati dai fan",
    creator: "Autore",
    source: "Fonte",
    license: "Licenza",
  },
  languageStatus: {
    translated: "Tradotto",
    reviewed: "Revisionato",
    incomplete: "Traduzione incompleta",
  },
} satisfies TranslationDictionary;

export default it;