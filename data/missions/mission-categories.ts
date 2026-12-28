export type MissionCategoryId =
  | "main-story"
  | "side-mission"
  | "character"
  | "activity"
  | "unknown";

export interface MissionCategory {
  id: MissionCategoryId;
  name: string;
  description: string;
  verified: boolean;
}

export const missionCategories: MissionCategory[] = [
  {
    id: "main-story",
    name: "Main Story Missions",
    description: "Missions that progress the main storyline.",
    verified: false,
  },
  {
    id: "side-mission",
    name: "Side Missions",
    description: "Optional missions outside the main storyline.",
    verified: false,
  },
  {
    id: "character",
    name: "Character Missions",
    description: "Missions associated with individual protagonists.",
    verified: false,
  },
  {
    id: "activity",
    name: "Activities",
    description: "Optional activities and other gameplay content.",
    verified: false,
  },
  {
    id: "unknown",
    name: "Unclassified",
    description: "Content awaiting reliable classification.",
    verified: false,
  },
];