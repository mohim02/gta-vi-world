export type SportsCategory =
  | "racing"
  | "water-sports"
  | "fitness"
  | "team-sports"
  | "individual-sports"
  | "other"
  | "unknown";

export interface GameSport {
  id: string;
  name: string;
  category: SportsCategory;
  description: string;
  location?: string;
  protagonists?: ("Jason" | "Lucia" | "Both" | "Unknown")[];
  verified: boolean;
  sources: string[];
}

export const sportsActivities: GameSport[] = [];