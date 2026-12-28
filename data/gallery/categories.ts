export type GalleryCategoryId =
  | "official-screenshots"
  | "wallpapers"
  | "trailers"
  | "gameplay-videos"
  | "characters"
  | "locations"
  | "vehicles"
  | "fan-art";

export interface GalleryCategory {
  id: GalleryCategoryId;
  name: string;
  description: string;
  slug: string;
  mediaType: "image" | "video" | "mixed";
}

export const galleryCategories: GalleryCategory[] = [
  {
    id: "official-screenshots",
    name: "Official Screenshots",
    description: "Screenshots released through official sources.",
    slug: "screenshots",
    mediaType: "image",
  },
  {
    id: "wallpapers",
    name: "Wallpapers",
    description: "Desktop, mobile and tablet wallpapers.",
    slug: "wallpapers",
    mediaType: "image",
  },
  {
    id: "trailers",
    name: "Official Trailers",
    description: "Official GTA VI trailers and promotional videos.",
    slug: "trailers",
    mediaType: "video",
  },
  {
    id: "gameplay-videos",
    name: "Gameplay Videos",
    description: "Gameplay-related video collections.",
    slug: "videos",
    mediaType: "video",
  },
  {
    id: "characters",
    name: "Characters",
    description: "Character-focused visual collections.",
    slug: "characters",
    mediaType: "image",
  },
  {
    id: "locations",
    name: "Locations",
    description: "Visual collections of GTA VI locations.",
    slug: "locations",
    mediaType: "image",
  },
  {
    id: "vehicles",
    name: "Vehicles",
    description: "Vehicle-related visual collections.",
    slug: "vehicles",
    mediaType: "image",
  },
  {
    id: "fan-art",
    name: "Fan Art",
    description: "Community-created artwork, credited to its creators.",
    slug: "fan-art",
    mediaType: "image",
  },
];