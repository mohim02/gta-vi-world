export type BusinessActivityCategory =
  | "property"
  | "service"
  | "investment"
  | "management"
  | "other"
  | "unknown";

export interface GameBusinessActivity {
  id: string;
  name: string;
  category: BusinessActivityCategory;
  description: string;
  location?: string;
  protagonists?: ("Jason" | "Lucia" | "Both" | "Unknown")[];
  verified: boolean;
  sources: string[];
}

export const businessActivities: GameBusinessActivity[] = [];