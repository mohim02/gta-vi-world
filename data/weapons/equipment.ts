export type EquipmentCategory =
  | "clothing"
  | "accessory"
  | "utility"
  | "communication"
  | "other"
  | "unknown";

export type EquipmentStatus =
  | "verified"
  | "unverified"
  | "unknown";

export interface GameEquipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  description: string;
  image?: string;
  status: EquipmentStatus;
  sources: string[];
}

export const equipment: GameEquipment[] = [];