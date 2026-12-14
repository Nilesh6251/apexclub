import { storiesData } from "./stories";

// =============================================================================
// FLIP ALBUM DATA (shared with /data/stories.ts — 4 couples x 10 photos)
// =============================================================================

export interface AlbumCouple {
  name: string;
  place: string;
  photos: string[];
}

export const albumCouples: AlbumCouple[] = storiesData.map((story) => ({
  name: story.name,
  place: story.place,
  photos: story.photos,
}));
