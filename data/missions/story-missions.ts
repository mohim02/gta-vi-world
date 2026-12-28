export type MissionProtagonist =
  | "Jason"
  | "Lucia"
  | "Both"
  | "Unknown";

export type SpoilerLevel =
  | "none"
  | "minor"
  | "major";

export interface StoryMission {
  id: string;
  title: string;
  description: string;
  protagonists: MissionProtagonist;
  spoilerLevel: SpoilerLevel;
  order: number | null;
  verified: boolean;
  sources: string[];
}

export const storyMissions: StoryMission[] = [];