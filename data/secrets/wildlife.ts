export type WildlifeCategory =
  | "mammal"
  | "bird"
  | "reptile"
  | "fish"
  | "marine-life"
  | "other"
  | "unknown";

export interface WildlifeSpecies {
  id: string;
  name: string;
  category: WildlifeCategory;
  description: string;
  habitat?: string;
  behavior?: string;
  image?: string;
  verified: boolean;
  sources: string[];
}

export const wildlifeSpecies: WildlifeSpecies[] = [];