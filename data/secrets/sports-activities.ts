export type SecretSportsCategory =
  | "racing"
  | "water-sports"
  | "team-sports"
  | "individual-sports"
  | "fitness"
  | "other"
  | "unknown";

export interface SecretSportsActivity {
  id: string;
  name: string;
  category: SecretSportsCategory;
  description: string;
  location?: string;
  protagonists?: ("Jason" | "Lucia" | "Both" | "Unknown")[];
  verified: boolean;
  sources: string[];
}

export const secretSportsActivities: SecretSportsActivity[] = [];