export type RumourStatus =
  | "unverified"
  | "disputed"
  | "confirmed"
  | "debunked"
  | "unknown";

export type RumourCategory =
  | "gameplay"
  | "characters"
  | "locations"
  | "vehicles"
  | "release"
  | "other"
  | "unknown";

export interface GameRumour {
  id: string;
  title: string;
  category: RumourCategory;
  summary: string;
  details: string;
  status: RumourStatus;
  firstReportedAt?: string;
  sources: string[];
  disclaimer: string;
}

export const gameRumours: GameRumour[] = [];