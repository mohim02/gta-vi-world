export type DrivingTutorialDifficulty =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "unknown";

export interface DrivingTutorial {
  id: string;
  title: string;
  summary: string;
  content: string;
  difficulty: DrivingTutorialDifficulty;
  vehicleTypes: (
    | "car"
    | "motorcycle"
    | "boat"
    | "aircraft"
    | "other"
  )[];
  verified: boolean;
  sources: string[];
}

export const drivingTutorials: DrivingTutorial[] = [];