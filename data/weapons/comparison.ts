import type { WeaponCategory } from "./weapons";

export interface WeaponComparison {
  id: string;
  title: string;
  weaponIds: string[];
  comparisonFields: {
    label: string;
    field:
      | "category"
      | "inGameAppearance"
      | "generalCharacteristics";
  }[];
  status: "verified" | "unverified" | "unknown";
  sources: string[];
}

export const weaponComparisons: WeaponComparison[] = [];