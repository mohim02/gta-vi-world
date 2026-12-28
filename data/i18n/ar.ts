import type { TranslationDictionary } from "./types";

const ar = {
  language: {
    name: "العربية",
    code: "ar",
  },
  navigation: {
    home: "الرئيسية",
    characters: "الشخصيات",
    map: "الخريطة",
    vehicles: "المركبات",
    guides: "الأدلة",
    news: "الأخبار",
    profile: "الملف الشخصي",
    search: "بحث",
  },
  common: {
    explore: "استكشف",
    learnMore: "اعرف المزيد",
    readMore: "اقرأ المزيد",
    viewAll: "عرض الكل",
    comingSoon: "قريبًا",
    loading: "جارٍ التحميل...",
    back: "رجوع",
    close: "إغلاق",
  },
  gallery: {
    title: "المعرض والوسائط",
    description:
      "استكشف لقطات الشاشة والخلفيات والإعلانات التشويقية ومجموعات الصور الخاصة بـ GTA VI.",
    collections: "مجموعات الوسائط",
    screenshots: "لقطات الشاشة الرسمية",
    wallpapers: "الخلفيات",
    trailers: "الإعلانات التشويقية الرسمية",
    videos: "مجموعة الفيديوهات",
  },
  attribution: {
    title: "مصادر الوسائط ونسب الحقوق",
    official: "وسائط رسمية",
    fanMade: "محتوى من إنشاء المعجبين",
    creator: "المنشئ",
    source: "المصدر",
    license: "الترخيص",
  },
  languageStatus: {
    translated: "تمت الترجمة",
    reviewed: "تمت المراجعة",
    incomplete: "الترجمة غير مكتملة",
  },
} satisfies TranslationDictionary;

export default ar;