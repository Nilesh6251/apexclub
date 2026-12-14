import { photo } from "@/lib/photo";

// =============================================================================
// LOVE STORIES & FLIP ALBUM SHARED DATA (4 couples x cover + 10 photos)
// Yahi data Love Stories aur Flip Album dono sections share karte hain.
// =============================================================================

export interface StoryItem {
  name: string;
  place: string;
  tag: "Wedding" | "Pre-Wedding" | "Maternity" | "Wedding & Baby";
  cover: string;
  photos: string[];
}

function makeCouplePhotos(coupleFolder: string, seedPrefix: string): string[] {
  return Array.from({ length: 10 }, (_, idx) => {
    const num = idx + 1;
    // REPLACE: /public/images/stories/{coupleFolder}/{num}.png (1200x1600)
    return photo(
      `/images/stories/${coupleFolder}/${num}.png`,
      `${seedPrefix}-${num}`,
      1200,
      1600
    );
  });
}

export const storiesData: StoryItem[] = [
  {
    name: "Aarav & Meera",
    place: "Udaipur Courtyard Wedding",
    tag: "Wedding",
    // REPLACE: /public/images/stories/c1/cover.png (800x1000)
    cover: photo("/images/stories/c1/cover.png", "apex-c1-cover", 800, 1000),
    // REPLACE: /public/images/stories/c1/1.png ... /public/images/stories/c1/10.png (1200x1600)
    photos: makeCouplePhotos("c1", "apex-c1"),
  },
  {
    name: "Rohan & Ananya",
    place: "Heritage Fort Pre-Wedding",
    tag: "Pre-Wedding",
    // REPLACE: /public/images/stories/c2/cover.png (800x1000)
    cover: photo("/images/stories/c2/cover.png", "apex-c2-cover", 800, 1000),
    // REPLACE: /public/images/stories/c2/1.png ... /public/images/stories/c2/10.png (1200x1600)
    photos: makeCouplePhotos("c2", "apex-c2"),
  },
  {
    name: "Sneha & Kunal",
    place: "Studio & Garden Maternity",
    tag: "Maternity",
    // REPLACE: /public/images/stories/c3/cover.png (800x1000)
    cover: photo("/images/stories/c3/cover.png", "apex-c3-cover", 800, 1000),
    // REPLACE: /public/images/stories/c3/1.png ... /public/images/stories/c3/10.png (1200x1600)
    photos: makeCouplePhotos("c3", "apex-c3"),
  },
  {
    name: "Kabir & Tanya",
    place: "Destination Haldi & Sangeet",
    tag: "Wedding & Baby",
    // REPLACE: /public/images/stories/c4/cover.png (800x1000)
    cover: photo("/images/stories/c4/cover.png", "apex-c4-cover", 800, 1000),
    // REPLACE: /public/images/stories/c4/1.png ... /public/images/stories/c4/10.png (1200x1600)
    photos: makeCouplePhotos("c4", "apex-c4"),
  },
];
