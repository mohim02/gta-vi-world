export type HobbyCategory =
  | "outdoor"
  | "indoor"
  | "recreational"
  | "competitive"
  | "other"
  | "unknown";

export interface GameHobby {
  id: string;
  name: string;
  category: HobbyCategory;
  description: string;
  location?: string;
  protagonists?: ("Jason" | "Lucia" | "Both" | "Unknown")[];
  verified: boolean;
  sources: string[];
}

export const hobbies: GameHobby[] = [];