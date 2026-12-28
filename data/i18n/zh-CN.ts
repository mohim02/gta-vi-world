import type { TranslationDictionary } from "./types";

const zhCN = {
  language: {
    name: "简体中文",
    code: "zh-CN",
  },
  navigation: {
    home: "首页",
    characters: "角色",
    map: "地图",
    vehicles: "载具",
    guides: "指南",
    news: "新闻",
    profile: "个人资料",
    search: "搜索",
  },
  common: {
    explore: "探索",
    learnMore: "了解更多",
    readMore: "阅读更多",
    viewAll: "查看全部",
    comingSoon: "即将推出",
    loading: "加载中...",
    back: "返回",
    close: "关闭",
  },
  gallery: {
    title: "图库与媒体",
    description: "探索 GTA VI 的截图、壁纸、预告片和视觉内容合集。",
    collections: "媒体合集",
    screenshots: "官方截图",
    wallpapers: "壁纸",
    trailers: "官方预告片",
    videos: "视频合集",
  },
  attribution: {
    title: "媒体来源与署名",
    official: "官方媒体",
    fanMade: "粉丝创作内容",
    creator: "创作者",
    source: "来源",
    license: "许可协议",
  },
  languageStatus: {
    translated: "已翻译",
    reviewed: "已审核",
    incomplete: "翻译未完成",
  },
} satisfies TranslationDictionary;

export default zhCN;