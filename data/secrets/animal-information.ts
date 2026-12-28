export type AnimalInformationStatus =
  | "verified"
  | "unverified"
  | "unknown";

export interface AnimalInformation {
  animalId: string;
  overview: string;
  habitatDetails?: string;
  behaviorDetails?: string;
  inGameAppearance?: string;
  notableFeatures?: string[];
  status: AnimalInformationStatus;
  sources: string[];
}

export const animalInformation: AnimalInformation[] = [];