export type DiscoveryGuideCategory =
  | "secrets"
  | "easter-eggs"
  | "wildlife"
  | "collectibles"
  | "exploration"
  | "general";

export interface DiscoveryGuide {
  id: string;
  title: string;
  category: DiscoveryGuideCategory;
  summary: string;
  content: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "unknown";
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const discoveryGuides: DiscoveryGuide[] = [];