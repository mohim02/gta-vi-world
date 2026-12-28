export interface MissionTip {
  id: string;
  missionId: string;
  title: string;
  description: string;
  category: "preparation" | "strategy" | "completion" | "general";
  verified: boolean;
}

export const missionTips: MissionTip[] = [];