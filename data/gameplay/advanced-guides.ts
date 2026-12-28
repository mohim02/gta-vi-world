export type AdvancedGuideCategory =
  | "game-systems"
  | "progression"
  | "exploration"
  | "vehicle-mastery"
  | "completion"
  | "general";

export interface AdvancedGameplayGuide {
  id: string;
  title: string;
  category: AdvancedGuideCategory;
  summary: string;
  content: string;
  difficulty: "advanced";
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const advancedGameplayGuides: AdvancedGameplayGuide[] = [];