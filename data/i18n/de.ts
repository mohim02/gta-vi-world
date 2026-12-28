import type { TranslationDictionary } from "./types";

const de = {
  language: {
    name: "Deutsch",
    code: "de",
  },
  navigation: {
    home: "Startseite",
    characters: "Charaktere",
    map: "Karte",
    vehicles: "Fahrzeuge",
    guides: "Anleitungen",
    news: "Nachrichten",
    profile: "Profil",
    search: "Suchen",
  },
  common: {
    explore: "Entdecken",
    learnMore: "Mehr erfahren",
    readMore: "Weiterlesen",
    viewAll: "Alle anzeigen",
    comingSoon: "Demnächst verfügbar",
    loading: "Wird geladen...",
    back: "Zurück",
    close: "Schließen",
  },
  gallery: {
    title: "Galerie und Medien",
    description:
      "Entdecke Screenshots, Hintergrundbilder, Trailer und visuelle Sammlungen zu GTA VI.",
    collections: "Mediensammlungen",
    screenshots: "Offizielle Screenshots",
    wallpapers: "Hintergrundbilder",
    trailers: "Offizielle Trailer",
    videos: "Videosammlung",
  },
  attribution: {
    title: "Medienquellen und Urhebernachweise",
    official: "Offizielle Medien",
    fanMade: "Von Fans erstellte Inhalte",
    creator: "Ersteller",
    source: "Quelle",
    license: "Lizenz",
  },
  languageStatus: {
    translated: "Übersetzt",
    reviewed: "Überprüft",
    incomplete: "Übersetzung unvollständig",
  },
} satisfies TranslationDictionary;

export default de;