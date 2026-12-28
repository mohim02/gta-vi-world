export type TutorialDifficulty =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "unknown";

export interface MovementTutorial {
  id: string;
  title: string;
  summary: string;
  content: string;
  difficulty: TutorialDifficulty;
  platform: "playstation" | "xbox" | "pc" | "all" | "unknown";
  verified: boolean;
  sources: string[];
}

export const movementTutorials: MovementTutorial[] = [];