export type PatchCategory =
  | "bug-fix"
  | "performance"
  | "gameplay"
  | "stability"
  | "other"
  | "unknown";

export interface PatchInformation {
  id: string;
  title: string;
  version: string;
  category: PatchCategory;
  summary: string;
  changes: string[];
  releasedAt: string;
  officialUrl?: string;
  verified: boolean;
  sources: string[];
}

export const patchInformation: PatchInformation[] = [];