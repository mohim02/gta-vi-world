import type { WeaponCategory } from "./weapons";

export interface WeaponCategoryInfo {
  id: WeaponCategory;
  name: string;
  description: string;
}

export const weaponCategories: WeaponCategoryInfo[] = [
  {
    id: "melee",
    name: "Melee",
    description: "Close-range weapon category in the game database.",
  },
  {
    id: "handgun",
    name: "Handguns",
    description: "Handgun category in the game database.",
  },
  {
    id: "shotgun",
    name: "Shotguns",
    description: "Shotgun category in the game database.",
  },
  {
    id: "smg",
    name: "Submachine Guns",
    description: "Submachine gun category in the game database.",
  },
  {
    id: "rifle",
    name: "Rifles",
    description: "Rifle category in the game database.",
  },
  {
    id: "sniper",
    name: "Sniper Rifles",
    description: "Sniper rifle category in the game database.",
  },
  {
    id: "heavy",
    name: "Heavy Weapons",
    description: "Heavy weapon category in the game database.",
  },
  {
    id: "other",
    name: "Other",
    description: "Other documented weapon classifications.",
  },
  {
    id: "unknown",
    name: "Unclassified",
    description: "Items awaiting reliable classification.",
  },
];