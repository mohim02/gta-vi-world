export type TrailerCategory =
  | "official-trailer"
  | "gameplay-video"
  | "teaser"
  | "promotional"
  | "other"
  | "unknown";

export interface TrailerAnnouncement {
  id: string;
  title: string;
  category: TrailerCategory;
  description: string;
  publishedAt: string;
  videoUrl?: string;
  officialUrl?: string;
  verified: boolean;
  sources: string[];
}

export const trailerAnnouncements: TrailerAnnouncement[] = [];