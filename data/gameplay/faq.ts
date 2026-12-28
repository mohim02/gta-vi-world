export interface GameplayFAQ {
  id: string;
  question: string;
  answer: string;
  category:
    | "beginner"
    | "controls"
    | "missions"
    | "vehicles"
    | "exploration"
    | "general";
  verified: boolean;
  sources: string[];
}

export const gameplayFAQs: GameplayFAQ[] = [];