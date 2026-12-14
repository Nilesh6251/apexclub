import { photo } from "@/lib/photo";

// =============================================================================
// FILMS DATA
// Apne YouTube video ka 11-character ID (jaise "dQw4w9WgXcQ") `youtubeId` me daalein.
// =============================================================================

export interface FilmItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  alt: string;
  youtubeId: string;
  width: number;
  height: number;
}

export const filmsData: FilmItem[] = [
  {
    id: "film-1",
    title: "Aarav & Meera — Royal Heritage Wedding Film",
    category: "Wedding Film",
    duration: "04:18",
    // REPLACE: /public/images/films/film-1.png (1280x800)
    thumbnail: photo("/images/films/film-1.png", "apex-film-1", 1280, 800),
    alt: "Aarav and Meera wedding highlight film thumbnail",
    youtubeId: "REPLACE_ME",
    width: 1280,
    height: 800,
  },
  {
    id: "film-2",
    title: "Rohan & Ananya — Golden Hour Pre-Wedding Story",
    category: "Pre-Wedding",
    duration: "03:05",
    // REPLACE: /public/images/films/film-2.png (1280x800)
    thumbnail: photo("/images/films/film-2.png", "apex-film-2", 1280, 800),
    alt: "Rohan and Ananya pre-wedding cinema thumbnail",
    youtubeId: "REPLACE_ME",
    width: 1280,
    height: 800,
  },
  {
    id: "film-3",
    title: "Kabir & Tanya — Three Days of Colour & Laughter",
    category: "Wedding Teaser",
    duration: "02:42",
    // REPLACE: /public/images/films/film-3.png (1280x800)
    thumbnail: photo("/images/films/film-3.png", "apex-film-3", 1280, 800),
    alt: "Kabir and Tanya haldi and sangeet teaser thumbnail",
    youtubeId: "REPLACE_ME",
    width: 1280,
    height: 800,
  },
  {
    id: "film-4",
    title: "Waiting for Little Reyansh — Maternity & Newborn Film",
    category: "Maternity & Baby",
    duration: "02:55",
    // REPLACE: /public/images/films/film-4.png (1280x800)
    thumbnail: photo("/images/films/film-4.png", "apex-film-4", 1280, 800),
    alt: "Maternity and newborn family highlight film thumbnail",
    youtubeId: "REPLACE_ME",
    width: 1280,
    height: 800,
  },
];
