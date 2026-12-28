export type TrailerType =
  | "official-trailer"
  | "teaser"
  | "gameplay"
  | "commercial"
  | "other";

export interface OfficialTrailer {
  id: string;
  title: string;
  description: string;
  type: TrailerType;
  videoUrl: string;
  thumbnailUrl: string;
  publishedAt: string;
  sourceName: string;
  sourceUrl: string;
  creator?: string;
  license?: string;
  duration?: string;
  verified: boolean;
}

export const officialTrailers: OfficialTrailer[] = [];