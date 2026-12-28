export type CombatGuideCategory =
  | "game-mechanics"
  | "interface"
  | "character-system"
  | "general-overview"
  | "other";

export interface CombatGameplayGuide {
  id: string;
  title: string;
  category: CombatGuideCategory;
  summary: string;
  content: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "unknown";
  verified: boolean;
  sources: string[];
}

export const combatGameplayGuides: CombatGameplayGuide[] = [];