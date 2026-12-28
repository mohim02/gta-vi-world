import type { TranslationDictionary } from "./types";

const hi = {
  language: {
    name: "हिन्दी",
    code: "hi",
  },
  navigation: {
    home: "होम",
    characters: "किरदार",
    map: "नक्शा",
    vehicles: "वाहन",
    guides: "गाइड",
    news: "समाचार",
    profile: "प्रोफ़ाइल",
    search: "खोजें",
  },
  common: {
    explore: "एक्सप्लोर करें",
    learnMore: "और जानें",
    readMore: "और पढ़ें",
    viewAll: "सभी देखें",
    comingSoon: "जल्द आ रहा है",
    loading: "लोड हो रहा है...",
    back: "वापस",
    close: "बंद करें",
  },
  gallery: {
    title: "गैलरी और मीडिया",
    description:
      "GTA VI के स्क्रीनशॉट, वॉलपेपर, ट्रेलर और विज़ुअल संग्रह देखें।",
    collections: "मीडिया संग्रह",
    screenshots: "आधिकारिक स्क्रीनशॉट",
    wallpapers: "वॉलपेपर",
    trailers: "आधिकारिक ट्रेलर",
    videos: "वीडियो संग्रह",
  },
  attribution: {
    title: "मीडिया स्रोत और श्रेय",
    official: "आधिकारिक मीडिया",
    fanMade: "प्रशंसकों द्वारा बनाया गया कंटेंट",
    creator: "निर्माता",
    source: "स्रोत",
    license: "लाइसेंस",
  },
  languageStatus: {
    translated: "अनुवादित",
    reviewed: "समीक्षित",
    incomplete: "अनुवाद अधूरा है",
  },
} satisfies TranslationDictionary;

export default hi;