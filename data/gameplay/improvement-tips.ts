export type ImprovementTipCategory =
  | "game-awareness"
  | "progress-tracking"
  | "vehicle-control"
  | "exploration"
  | "accessibility"
  | "general";

export interface GameplayImprovementTip {
  id: string;
  title: string;
  category: ImprovementTipCategory;
  summary: string;
  content: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "unknown";
  verified: boolean;
  sources: string[];
}

export const gameplayImprovementTips: GameplayImprovementTip[] = [];