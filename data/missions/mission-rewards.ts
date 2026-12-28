export interface MissionReward {
  id: string;
  missionId: string;
  name: string;
  description: string;
  rewardType: "money" | "item" | "unlock" | "other";
  value?: string | number;
  verified: boolean;
  sources: string[];
}

export const missionRewards: MissionReward[] = [];
