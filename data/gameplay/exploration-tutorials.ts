export type ExplorationCategory =
  | "map-navigation"
  | "location-discovery"
  | "landmarks"
  | "collectibles"
  | "environment"
  | "general";

export interface ExplorationTutorial {
  id: string;
  title: string;
  category: ExplorationCategory;
  summary: string;
  content: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "unknown";
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const explorationTutorials: ExplorationTutorial[] = [];