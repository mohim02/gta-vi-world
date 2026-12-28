export type WallpaperDevice = "desktop" | "mobile" | "tablet" | "all";

export interface Wallpaper {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  device: WallpaperDevice;
  resolution: string;
  sourceName: string;
  sourceUrl: string;
  creator?: string;
  license?: string;
  verified: boolean;
}

export const wallpapers: Wallpaper[] = [];