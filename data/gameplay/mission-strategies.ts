export type MissionStrategyCategory =
  | "mission-planning"
  | "objective-tracking"
  | "story-progression"
  | "spoiler-free"
  | "general";

export interface MissionStrategy {
  id: string;
  title: string;
  category: MissionStrategyCategory;
  summary: string;
  content: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "unknown";
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const missionStrategies: MissionStrategy[] = [];