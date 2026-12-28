export type MiniGameCategory =
  | "arcade"
  | "sports"
  | "recreational"
  | "skill-based"
  | "other"
  | "unknown";

export interface MiniGame {
  id: string;
  name: string;
  category: MiniGameCategory;
  description: string;
  location?: string;
  protagonists?: ("Jason" | "Lucia" | "Both" | "Unknown")[];
  verified: boolean;
  sources: string[];
}

export const miniGames: MiniGame[] = [];