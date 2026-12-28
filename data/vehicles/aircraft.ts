export type AircraftCategory =
  | "helicopter"
  | "plane"
  | "jet"
  | "propeller"
  | "other"
  | "unknown";

export interface GameAircraft {
  id: string;
  name: string;
  manufacturer: string;
  category: AircraftCategory;
  description: string;
  image?: string;
  verified: boolean;
  sources: string[];
}

export const aircraft: GameAircraft[] = [];