export type EasterEggCategory =
  | "reference"
  | "mystery"
  | "character"
  | "location"
  | "environmental"
  | "other"
  | "unknown";

export interface EasterEgg {
  id: string;
  title: string;
  category: EasterEggCategory;
  description: string;
  discoveryHint?: string;
  location?: string;
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const easterEggs: EasterEgg[] = [];