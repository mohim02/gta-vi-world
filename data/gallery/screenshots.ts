export interface OfficialScreenshot {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  publishedAt?: string;
  sourceName: string;
  sourceUrl: string;
  creator?: string;
  license?: string;
  verified: boolean;
}

export const officialScreenshots: OfficialScreenshot[] = [];