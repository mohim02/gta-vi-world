export type HandlingGuideCategory =
  | "general"
  | "cars"
  | "motorcycles"
  | "boats"
  | "aircraft"
  | "other";

export interface VehicleHandlingGuide {
  id: string;
  title: string;
  category: HandlingGuideCategory;
  summary: string;
  content: string;
  difficulty: "beginner" | "intermediate" | "advanced" | "unknown";
  verified: boolean;
  sources: string[];
}

export const vehicleHandlingGuides: VehicleHandlingGuide[] = [];