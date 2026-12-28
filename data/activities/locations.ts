export type ActivityLocationCategory =
  | "city"
  | "indoor"
  | "outdoor"
  | "water"
  | "countryside"
  | "other"
  | "unknown";

export interface ActivityLocation {
  id: string;
  activityId: string;
  activityName: string;
  locationName: string;
  category: ActivityLocationCategory;
  description: string;
  mapLocationId?: string;
  verified: boolean;
  sources: string[];
}

export const activityLocations: ActivityLocation[] = [];