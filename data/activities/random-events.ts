export type RandomEventCategory =
  | "encounter"
  | "emergency"
  | "social"
  | "discovery"
  | "other"
  | "unknown";

export interface GameRandomEvent {
  id: string;
  name: string;
  category: RandomEventCategory;
  description: string;
  location?: string;
  protagonists?: ("Jason" | "Lucia" | "Both" | "Unknown")[];
  verified: boolean;
  sources: string[];
}

export const randomEvents: GameRandomEvent[] = [];