export type CollectibleCategory =
  | "item"
  | "document"
  | "artifact"
  | "hidden-object"
  | "other"
  | "unknown";

export interface GameCollectible {
  id: string;
  name: string;
  category: CollectibleCategory;
  description: string;
  location?: string;
  image?: string;
  verified: boolean;
  sources: string[];
}

export const collectibles: GameCollectible[] = [];