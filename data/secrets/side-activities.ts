export type SideActivityCategory =
  | "recreation"
  | "social"
  | "exploration"
  | "challenge"
  | "other"
  | "unknown";

export interface SecretSideActivity {
  id: string;
  name: string;
  category: SideActivityCategory;
  description: string;
  location?: string;
  protagonists?: ("Jason" | "Lucia" | "Both" | "Unknown")[];
  verified: boolean;
  sources: string[];
}

export const secretSideActivities: SecretSideActivity[] = [];