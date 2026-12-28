export type EquipmentLocationCategory =
  | "city"
  | "indoor"
  | "outdoor"
  | "shop"
  | "other"
  | "unknown";

export interface EquipmentLocation {
  id: string;
  equipmentId: string;
  equipmentName: string;
  locationName: string;
  category: EquipmentLocationCategory;
  description: string;
  verified: boolean;
  sources: string[];
}

export const equipmentLocations: EquipmentLocation[] = [];