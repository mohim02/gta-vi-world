export type IndustryNewsCategory =
  | "gaming-company"
  | "game-release"
  | "technology"
  | "business"
  | "industry-event"
  | "other"
  | "unknown";

export interface IndustryNews {
  id: string;
  title: string;
  category: IndustryNewsCategory;
  summary: string;
  content: string;
  publisher: string;
  publishedAt: string;
  articleUrl: string;
  verified: boolean;
  sources: string[];
}

export const industryNews: IndustryNews[] = [];