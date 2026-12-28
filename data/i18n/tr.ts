import type { TranslationDictionary } from "./types";

const tr = {
  language: {
    name: "Türkçe",
    code: "tr",
  },
  navigation: {
    home: "Ana Sayfa",
    characters: "Karakterler",
    map: "Harita",
    vehicles: "Araçlar",
    guides: "Rehberler",
    news: "Haberler",
    profile: "Profil",
    search: "Ara",
  },
  common: {
    explore: "Keşfet",
    learnMore: "Daha Fazla Bilgi",
    readMore: "Devamını Oku",
    viewAll: "Tümünü Gör",
    comingSoon: "Çok Yakında",
    loading: "Yükleniyor...",
    back: "Geri",
    close: "Kapat",
  },
  gallery: {
    title: "Galeri ve Medya",
    description:
      "GTA VI ekran görüntülerini, duvar kâğıtlarını, fragmanlarını ve görsel koleksiyonlarını keşfedin.",
    collections: "Medya Koleksiyonları",
    screenshots: "Resmî Ekran Görüntüleri",
    wallpapers: "Duvar Kâğıtları",
    trailers: "Resmî Fragmanlar",
    videos: "Video Koleksiyonu",
  },
  attribution: {
    title: "Medya Kaynakları ve Atıflar",
    official: "Resmî Medya",
    fanMade: "Hayran Yapımı İçerik",
    creator: "İçerik Üreticisi",
    source: "Kaynak",
    license: "Lisans",
  },
  languageStatus: {
    translated: "Çevrildi",
    reviewed: "İncelendi",
    incomplete: "Çeviri Tamamlanmadı",
  },
} satisfies TranslationDictionary;

export default tr;