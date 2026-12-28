export type BoatCategory =
  | "speedboat"
  | "yacht"
  | "fishing"
  | "sailboat"
  | "personal-watercraft"
  | "other"
  | "unknown";

export interface GameBoat {
  id: string;
  name: string;
  manufacturer: string;
  category: BoatCategory;
  description: string;
  image?: string;
  verified: boolean;
  sources: string[];
}

export const boats: GameBoat[] = [];