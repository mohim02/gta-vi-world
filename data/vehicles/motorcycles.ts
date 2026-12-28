export type MotorcycleCategory =
  | "sport"
  | "cruiser"
  | "dirt"
  | "touring"
  | "scooter"
  | "other"
  | "unknown";

export interface GameMotorcycle {
  id: string;
  name: string;
  manufacturer: string;
  category: MotorcycleCategory;
  description: string;
  image?: string;
  verified: boolean;
  sources: string[];
}

export const motorcycles: GameMotorcycle[] = [];