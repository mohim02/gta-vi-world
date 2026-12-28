export type GameUpdateCategory =
  | "content"
  | "gameplay"
  | "performance"
  | "online"
  | "other"
  | "unknown";

export interface GameUpdate {
  id: string;
  title: string;
  version?: string;
  category: GameUpdateCategory;
  summary: string;
  details: string;
  publishedAt: string;
  officialUrl?: string;
  verified: boolean;
  sources: string[];
}

export const gameUpdates: GameUpdate[] = [];