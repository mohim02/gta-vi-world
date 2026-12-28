export interface SideMission {
  id: string;
  title: string;
  description: string;
  category: string;
  associatedCharacter: "Jason" | "Lucia" | "Both" | "Unknown";
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const sideMissions: SideMission[] = [];