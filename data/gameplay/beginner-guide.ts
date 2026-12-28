export type GameplayGuideStatus =
  | "verified"
  | "unverified"
  | "unknown";

export interface BeginnerGuide {
  id: string;
  title: string;
  summary: string;
  content: string;
  difficulty: "beginner";
  estimatedReadingTime?: number;
  status: GameplayGuideStatus;
  sources: string[];
}

export const beginnerGuides: BeginnerGuide[] = [];