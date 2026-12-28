import type { TranslationDictionary } from "./types";

const ja = {
  language: {
    name: "日本語",
    code: "ja",
  },
  navigation: {
    home: "ホーム",
    characters: "キャラクター",
    map: "マップ",
    vehicles: "乗り物",
    guides: "ガイド",
    news: "ニュース",
    profile: "プロフィール",
    search: "検索",
  },
  common: {
    explore: "探索する",
    learnMore: "詳しく見る",
    readMore: "続きを読む",
    viewAll: "すべて表示",
    comingSoon: "近日公開",
    loading: "読み込み中...",
    back: "戻る",
    close: "閉じる",
  },
  gallery: {
    title: "ギャラリー＆メディア",
    description:
      "GTA VIのスクリーンショット、壁紙、トレーラー、ビジュアルコレクションをご覧ください。",
    collections: "メディアコレクション",
    screenshots: "公式スクリーンショット",
    wallpapers: "壁紙",
    trailers: "公式トレーラー",
    videos: "動画コレクション",
  },
  attribution: {
    title: "メディアの出典とクレジット",
    official: "公式メディア",
    fanMade: "ファン制作コンテンツ",
    creator: "制作者",
    source: "出典",
    license: "ライセンス",
  },
  languageStatus: {
    translated: "翻訳済み",
    reviewed: "確認済み",
    incomplete: "翻訳未完了",
  },
} satisfies TranslationDictionary;

export default ja;