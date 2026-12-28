export type CommonMistakeCategory =
  | "beginner"
  | "navigation"
  | "missions"
  | "vehicles"
  | "progression"
  | "general";

export interface CommonGameplayMistake {
  id: string;
  title: string;
  category: CommonMistakeCategory;
  explanation: string;
  suggestedApproach: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "unknown";
  verified: boolean;
  sources: string[];
}

export const commonGameplayMistakes: CommonGameplayMistake[] = [];