export type WeaponCategory =
  | "melee"
  | "handgun"
  | "shotgun"
  | "smg"
  | "rifle"
  | "sniper"
  | "heavy"
  | "other"
  | "unknown";

export interface GameWeapon {
  id: string;
  name: string;
  category: WeaponCategory;
  description: string;
  image?: string;
  verified: boolean;
  sources: string[];
}

export const weapons: GameWeapon[] = [];