export type CarCategory =
  | "sedan"
  | "sports"
  | "supercar"
  | "muscle"
  | "suv"
  | "off-road"
  | "classic"
  | "other"
  | "unknown";

export interface GameCar {
  id: string;
  name: string;
  manufacturer: string;
  category: CarCategory;
  description: string;
  image?: string;
  verified: boolean;
  sources: string[];
}

export const cars: GameCar[] = [];