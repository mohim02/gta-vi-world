import type { TranslationDictionary } from "./types";

const ru = {
  language: {
    name: "Русский",
    code: "ru",
  },
  navigation: {
    home: "Главная",
    characters: "Персонажи",
    map: "Карта",
    vehicles: "Транспорт",
    guides: "Руководства",
    news: "Новости",
    profile: "Профиль",
    search: "Поиск",
  },
  common: {
    explore: "Исследовать",
    learnMore: "Подробнее",
    readMore: "Читать далее",
    viewAll: "Показать всё",
    comingSoon: "Скоро",
    loading: "Загрузка...",
    back: "Назад",
    close: "Закрыть",
  },
  gallery: {
    title: "Галерея и медиа",
    description:
      "Исследуйте скриншоты, обои, трейлеры и визуальные коллекции GTA VI.",
    collections: "Медиаколлекции",
    screenshots: "Официальные скриншоты",
    wallpapers: "Обои",
    trailers: "Официальные трейлеры",
    videos: "Коллекция видео",
  },
  attribution: {
    title: "Источники и указание авторства",
    official: "Официальные материалы",
    fanMade: "Материалы, созданные фанатами",
    creator: "Автор",
    source: "Источник",
    license: "Лицензия",
  },
  languageStatus: {
    translated: "Переведено",
    reviewed: "Проверено",
    incomplete: "Перевод не завершён",
  },
} satisfies TranslationDictionary;

export default ru;