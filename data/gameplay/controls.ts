export type ControlPlatform =
  | "playstation"
  | "xbox"
  | "pc"
  | "unknown";

export interface GameControl {
  id: string;
  action: string;
  platform: ControlPlatform;
  input: string;
  description: string;
  verified: boolean;
  sources: string[];
}

export const gameControls: GameControl[] = [];