export type NewsCategoryId =
  | "official-announcements"
  | "game-updates"
  | "patch-information"
  | "trailers"
  | "industry-news"
  | "rumours"
  | "other";

export interface NewsCategory {
  id: NewsCategoryId;
  name: string;
  description: string;
  slug: string;
}

export const newsCategories: NewsCategory[] = [
  {
    id: "official-announcements",
    name: "Official Announcements",
    description: "Verified announcements from official sources.",
    slug: "announcements",
  },
  {
    id: "game-updates",
    name: "Game Updates",
    description: "Confirmed game updates and new features.",
    slug: "updates",
  },
  {
    id: "patch-information",
    name: "Patch Information",
    description: "Patch notes, fixes and version history.",
    slug: "patches",
  },
  {
    id: "trailers",
    name: "Trailers",
    description: "Official trailers, teasers and gameplay videos.",
    slug: "trailers",
  },
  {
    id: "industry-news",
    name: "Gaming Industry News",
    description: "Relevant gaming industry developments.",
    slug: "industry",
  },
  {
    id: "rumours",
    name: "Rumours & Speculation",
    description: "Unverified reports clearly labelled as rumours.",
    slug: "rumours",
  },
  {
    id: "other",
    name: "Other News",
    description: "Additional relevant news and updates.",
    slug: "other",
  },
];