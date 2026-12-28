import type { TranslationDictionary } from "./types";

const ko = {
  language: {
    name: "한국어",
    code: "ko",
  },
  navigation: {
    home: "홈",
    characters: "캐릭터",
    map: "지도",
    vehicles: "차량",
    guides: "가이드",
    news: "뉴스",
    profile: "프로필",
    search: "검색",
  },
  common: {
    explore: "탐색하기",
    learnMore: "자세히 알아보기",
    readMore: "더 읽기",
    viewAll: "모두 보기",
    comingSoon: "곧 공개됩니다",
    loading: "불러오는 중...",
    back: "뒤로",
    close: "닫기",
  },
  gallery: {
    title: "갤러리 및 미디어",
    description:
      "GTA VI의 스크린샷, 배경화면, 트레일러 및 다양한 시각 자료를 살펴보세요.",
    collections: "미디어 컬렉션",
    screenshots: "공식 스크린샷",
    wallpapers: "배경화면",
    trailers: "공식 트레일러",
    videos: "동영상 컬렉션",
  },
  attribution: {
    title: "미디어 출처 및 저작자 표시",
    official: "공식 미디어",
    fanMade: "팬 제작 콘텐츠",
    creator: "제작자",
    source: "출처",
    license: "라이선스",
  },
  languageStatus: {
    translated: "번역 완료",
    reviewed: "검토 완료",
    incomplete: "번역 미완료",
  },
} satisfies TranslationDictionary;

export default ko;