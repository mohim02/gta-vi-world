export type DiscoveryCategory =
  | "secret-location"
  | "easter-egg"
  | "hidden-area"
  | "environmental-detail"
  | "other"
  | "unknown";

export interface HiddenDiscovery {
  id: string;
  name: string;
  category: DiscoveryCategory;
  description: string;
  location?: string;
  discoveryHint?: string;
  verified: boolean;
  sources: string[];
}

export const hiddenDiscoveries: HiddenDiscovery[] = [];