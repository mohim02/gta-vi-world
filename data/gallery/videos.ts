export type VideoCategory =
  | "official"
  | "gameplay"
  | "interview"
  | "community"
  | "documentary"
  | "other";

export interface GalleryVideo {
  id: string;
  title: string;
  description: string;
  category: VideoCategory;
  videoUrl: string;
  thumbnailUrl: string;
  creator: string;
  publishedAt?: string;
  duration?: string;
  sourceName: string;
  sourceUrl: string;
  license?: string;
  verified: boolean;
}

export const galleryVideos: GalleryVideo[] = [];