import type { TranslationDictionary } from "./types";

const zhTW = {
  language: {
    name: "繁體中文",
    code: "zh-TW",
  },
  navigation: {
    home: "首頁",
    characters: "角色",
    map: "地圖",
    vehicles: "載具",
    guides: "指南",
    news: "新聞",
    profile: "個人資料",
    search: "搜尋",
  },
  common: {
    explore: "探索",
    learnMore: "了解更多",
    readMore: "閱讀更多",
    viewAll: "查看全部",
    comingSoon: "即將推出",
    loading: "載入中...",
    back: "返回",
    close: "關閉",
  },
  gallery: {
    title: "圖庫與媒體",
    description: "探索 GTA VI 的截圖、桌布、預告片和視覺內容合集。",
    collections: "媒體合集",
    screenshots: "官方截圖",
    wallpapers: "桌布",
    trailers: "官方預告片",
    videos: "影片合集",
  },
  attribution: {
    title: "媒體來源與標示",
    official: "官方媒體",
    fanMade: "粉絲創作內容",
    creator: "創作者",
    source: "來源",
    license: "授權條款",
  },
  languageStatus: {
    translated: "已翻譯",
    reviewed: "已審核",
    incomplete: "翻譯未完成",
  },
} satisfies TranslationDictionary;

export default zhTW;