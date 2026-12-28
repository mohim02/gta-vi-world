export type HiddenLocationCategory =
  | "secret-area"
  | "underground"
  | "abandoned"
  | "remote"
  | "interior"
  | "other"
  | "unknown";

export interface HiddenLocation {
  id: string;
  name: string;
  category: HiddenLocationCategory;
  description: string;
  discoveryHint?: string;
  mapLocationId?: string;
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const hiddenLocations: HiddenLocation[] = [];