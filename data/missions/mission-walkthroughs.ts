export interface WalkthroughStep {
  id: string;
  title: string;
  description: string;
  order: number;
  image?: string;
  verified: boolean;
}

export interface MissionWalkthrough {
  id: string;
  missionId: string;
  title: string;
  introduction: string;
  steps: WalkthroughStep[];
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
}

export const missionWalkthroughs: MissionWalkthrough[] = [];