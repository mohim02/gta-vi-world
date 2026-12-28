import type { WeaponCategory } from "./weapons";

export type WeaponGuideCategory =
  | "identification"
  | "game-lore"
  | "equipment"
  | "collection"
  | "other";

export interface WeaponGuide {
  id: string;
  title: string;
  category: WeaponGuideCategory;
  summary: string;
  content: string;
  relatedWeaponIds: string[];
  relatedCategories?: WeaponCategory[];
  status: "verified" | "unverified" | "unknown";
  sources: string[];
}

export const weaponGuides: WeaponGuide[] = [];