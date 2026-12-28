import type { TranslationDictionary } from "./types";

const fr = {
  language: {
    name: "Français",
    code: "fr",
  },
  navigation: {
    home: "Accueil",
    characters: "Personnages",
    map: "Carte",
    vehicles: "Véhicules",
    guides: "Guides",
    news: "Actualités",
    profile: "Profil",
    search: "Rechercher",
  },
  common: {
    explore: "Explorer",
    learnMore: "En savoir plus",
    readMore: "Lire la suite",
    viewAll: "Tout voir",
    comingSoon: "Bientôt disponible",
    loading: "Chargement...",
    back: "Retour",
    close: "Fermer",
  },
  gallery: {
    title: "Galerie et médias",
    description:
      "Explorez les captures d’écran, fonds d’écran, bandes-annonces et collections visuelles de GTA VI.",
    collections: "Collections multimédias",
    screenshots: "Captures d’écran officielles",
    wallpapers: "Fonds d’écran",
    trailers: "Bandes-annonces officielles",
    videos: "Collection de vidéos",
  },
  attribution: {
    title: "Sources et crédits des médias",
    official: "Médias officiels",
    fanMade: "Contenu créé par les fans",
    creator: "Créateur",
    source: "Source",
    license: "Licence",
  },
  languageStatus: {
    translated: "Traduit",
    reviewed: "Vérifié",
    incomplete: "Traduction incomplète",
  },
} satisfies TranslationDictionary;

export default fr;