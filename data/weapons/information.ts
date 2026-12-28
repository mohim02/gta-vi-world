import type { WeaponCategory } from "./weapons";

export type WeaponInformationStatus =
  | "verified"
  | "unverified"
  | "unknown";

export interface WeaponInformation {
  weaponId: string;
  category: WeaponCategory;
  overview: string;
  inGameAppearance?: string;
  generalCharacteristics?: string[];
  status: WeaponInformationStatus;
  sources: string[];
}

export const weaponInformation: WeaponInformation[] = [];