export type ActivityGuideCategory =
  | "beginner"
  | "hobby"
  | "sports"
  | "business"
  | "collectibles"
  | "exploration"
  | "other";

export interface ActivityGuide {
  id: string;
  title: string;
  category: ActivityGuideCategory;
  summary: string;
  content: string[];
  relatedActivityIds: string[];
  verified: boolean;
  sources: string[];
}

export const activityGuides: ActivityGuide[] = [];