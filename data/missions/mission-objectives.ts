export interface MissionObjective {
  id: string;
  missionId: string;
  title: string;
  description: string;
  order: number;
  optional: boolean;
  verified: boolean;
}

export const missionObjectives: MissionObjective[] = [];