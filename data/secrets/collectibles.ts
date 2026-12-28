export type SecretCollectibleCategory =
  | "document"
  | "artifact"
  | "souvenir"
  | "hidden-object"
  | "special-item"
  | "other"
  | "unknown";

export interface SecretCollectible {
  id: string;
  name: string;
  category: SecretCollectibleCategory;
  description: string;
  discoveryHint?: string;
  location?: string;
  image?: string;
  spoilerLevel: "none" | "minor" | "major";
  verified: boolean;
  sources: string[];
}

export const secretCollectibles: SecretCollectible[] = [];