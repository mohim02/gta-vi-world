export type AnnouncementCategory =
  | "release"
  | "development"
  | "platform"
  | "event"
  | "other"
  | "unknown";

export interface OfficialAnnouncement {
  id: string;
  title: string;
  category: AnnouncementCategory;
  summary: string;
  content: string;
  publishedAt: string;
  officialUrl?: string;
  verified: boolean;
  sources: string[];
}

export const officialAnnouncements: OfficialAnnouncement[] = [];