import { photo } from "@/lib/photo";

// =============================================================================
// PHOTO GALLERY DATA (24 items: Wedding 8, Pre-Wedding 6, Maternity 5, Baby 5)
// =============================================================================

export type GalleryCategory =
  | "Wedding"
  | "Pre-Wedding"
  | "Maternity"
  | "Baby & Newborn";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  width: number;
  height: number;
}

export const galleryCategories: Array<"All" | GalleryCategory> = [
  "All",
  "Wedding",
  "Pre-Wedding",
  "Maternity",
  "Baby & Newborn",
];

export const galleryData: GalleryItem[] = [
  {
    id: "wedding-01",
    // REPLACE: /public/images/gallery/wedding-01.png (1200x1600)
    src: photo("/images/gallery/wedding-01.png", "apex-wed-01", 1200, 1600),
    alt: "Bride smiling under floral phoolon ki chadar",
    category: "Wedding",
    width: 1200,
    height: 1600,
  },
  {
    id: "prewedding-01",
    // REPLACE: /public/images/gallery/prewedding-01.png (1600x1067)
    src: photo("/images/gallery/prewedding-01.png", "apex-pre-01", 1600, 1067),
    alt: "Couple walking hand in hand by lakeside at sunset",
    category: "Pre-Wedding",
    width: 1600,
    height: 1067,
  },
  {
    id: "maternity-01",
    // REPLACE: /public/images/gallery/maternity-01.png (1200x1600)
    src: photo("/images/gallery/maternity-01.png", "apex-mat-01", 1200, 1600),
    alt: "Expecting mother holding baby bump in flowing cream gown",
    category: "Maternity",
    width: 1200,
    height: 1600,
  },
  {
    id: "baby-01",
    // REPLACE: /public/images/gallery/baby-01.png (1600x1200)
    src: photo("/images/gallery/baby-01.png", "apex-baby-01", 1600, 1200),
    alt: "Newborn sleeping peacefully in woven basket prop",
    category: "Baby & Newborn",
    width: 1600,
    height: 1200,
  },
  {
    id: "wedding-02",
    // REPLACE: /public/images/gallery/wedding-02.png (1600x1067)
    src: photo("/images/gallery/wedding-02.png", "apex-wed-02", 1600, 1067),
    alt: "Groom tying mangalsutra during sacred pheras",
    category: "Wedding",
    width: 1600,
    height: 1067,
  },
  {
    id: "prewedding-02",
    // REPLACE: /public/images/gallery/prewedding-02.png (1200x1600)
    src: photo("/images/gallery/prewedding-02.png", "apex-pre-02", 1200, 1600),
    alt: "Pre-wedding portrait beneath heritage stone arches",
    category: "Pre-Wedding",
    width: 1200,
    height: 1600,
  },
  {
    id: "baby-02",
    // REPLACE: /public/images/gallery/baby-02.png (1200x1600)
    src: photo("/images/gallery/baby-02.png", "apex-baby-02", 1200, 1600),
    alt: "Parents cradling baby hands in soft window light",
    category: "Baby & Newborn",
    width: 1200,
    height: 1600,
  },
  {
    id: "maternity-02",
    // REPLACE: /public/images/gallery/maternity-02.png (1600x1067)
    src: photo("/images/gallery/maternity-02.png", "apex-mat-02", 1600, 1067),
    alt: "Couple maternity portrait with warm studio backlight",
    category: "Maternity",
    width: 1600,
    height: 1067,
  },
  {
    id: "wedding-03",
    // REPLACE: /public/images/gallery/wedding-03.png (1200x1600)
    src: photo("/images/gallery/wedding-03.png", "apex-wed-03", 1200, 1600),
    alt: "Joyful haldi celebration with marigold petals",
    category: "Wedding",
    width: 1200,
    height: 1600,
  },
  {
    id: "prewedding-03",
    // REPLACE: /public/images/gallery/prewedding-03.png (1200x1600)
    src: photo("/images/gallery/prewedding-03.png", "apex-pre-03", 1200, 1600),
    alt: "Pre-wedding dance on rooftop at twilight",
    category: "Pre-Wedding",
    width: 1200,
    height: 1600,
  },
  {
    id: "wedding-04",
    // REPLACE: /public/images/gallery/wedding-04.png (1600x1067)
    src: photo("/images/gallery/wedding-04.png", "apex-wed-04", 1600, 1067),
    alt: "Sangeet night couple entry under sparklers",
    category: "Wedding",
    width: 1600,
    height: 1067,
  },
  {
    id: "baby-03",
    // REPLACE: /public/images/gallery/baby-03.png (1200x1600)
    src: photo("/images/gallery/baby-03.png", "apex-baby-03", 1200, 1600),
    alt: "Six-month baby laughing during milestone session",
    category: "Baby & Newborn",
    width: 1200,
    height: 1600,
  },
  {
    id: "wedding-05",
    // REPLACE: /public/images/gallery/wedding-05.png (1200x1600)
    src: photo("/images/gallery/wedding-05.png", "apex-wed-05", 1200, 1600),
    alt: "Bridal mehendi detail with heirloom bangles",
    category: "Wedding",
    width: 1200,
    height: 1600,
  },
  {
    id: "maternity-03",
    // REPLACE: /public/images/gallery/maternity-03.png (1600x1067)
    src: photo("/images/gallery/maternity-03.png", "apex-mat-03", 1600, 1067),
    alt: "Maternity floral crown portrait in garden light",
    category: "Maternity",
    width: 1600,
    height: 1067,
  },
  {
    id: "prewedding-04",
    // REPLACE: /public/images/gallery/prewedding-04.png (1600x1200)
    src: photo("/images/gallery/prewedding-04.png", "apex-pre-04", 1600, 1200),
    alt: "Couple sharing candid laughter on vintage staircase",
    category: "Pre-Wedding",
    width: 1600,
    height: 1200,
  },
  {
    id: "baby-04",
    // REPLACE: /public/images/gallery/baby-04.png (1200x1600)
    src: photo("/images/gallery/baby-04.png", "apex-baby-04", 1200, 1600),
    alt: "Newborn curled up with soft knitted blanket",
    category: "Baby & Newborn",
    width: 1200,
    height: 1600,
  },
  {
    id: "wedding-06",
    // REPLACE: /public/images/gallery/wedding-06.png (1600x1067)
    src: photo("/images/gallery/wedding-06.png", "apex-wed-06", 1600, 1067),
    alt: "Varmala exchange amidst rose petal shower",
    category: "Wedding",
    width: 1600,
    height: 1067,
  },
  {
    id: "maternity-04",
    // REPLACE: /public/images/gallery/maternity-04.png (1200x1600)
    src: photo("/images/gallery/maternity-04.png", "apex-mat-04", 1200, 1600),
    alt: "Minimalist studio maternity silhouette portrait",
    category: "Maternity",
    width: 1200,
    height: 1600,
  },
  {
    id: "prewedding-05",
    // REPLACE: /public/images/gallery/prewedding-05.png (1600x1067)
    src: photo("/images/gallery/prewedding-05.png", "apex-pre-05", 1600, 1067),
    alt: "Pre-wedding boat ride during misty morning",
    category: "Pre-Wedding",
    width: 1600,
    height: 1067,
  },
  {
    id: "baby-05",
    // REPLACE: /public/images/gallery/baby-05.png (1600x1200)
    src: photo("/images/gallery/baby-05.png", "apex-baby-05", 1600, 1200),
    alt: "Sibling kissing newborn baby forehead",
    category: "Baby & Newborn",
    width: 1600,
    height: 1200,
  },
  {
    id: "wedding-07",
    // REPLACE: /public/images/gallery/wedding-07.png (1200x1600)
    src: photo("/images/gallery/wedding-07.png", "apex-wed-07", 1200, 1600),
    alt: "Emotional vidaai embrace between bride and father",
    category: "Wedding",
    width: 1200,
    height: 1600,
  },
  {
    id: "prewedding-06",
    // REPLACE: /public/images/gallery/prewedding-06.png (1200x1600)
    src: photo("/images/gallery/prewedding-06.png", "apex-pre-06", 1200, 1600),
    alt: "Sunset field pre-wedding couple embrace",
    category: "Pre-Wedding",
    width: 1200,
    height: 1600,
  },
  {
    id: "maternity-05",
    // REPLACE: /public/images/gallery/maternity-05.png (1600x1067)
    src: photo("/images/gallery/maternity-05.png", "apex-mat-05", 1600, 1067),
    alt: "Mother-to-be holding tiny baby shoes",
    category: "Maternity",
    width: 1600,
    height: 1067,
  },
  {
    id: "wedding-08",
    // REPLACE: /public/images/gallery/wedding-08.png (1600x1200)
    src: photo("/images/gallery/wedding-08.png", "apex-wed-08", 1600, 1200),
    alt: "Bride and groom evening reception portrait",
    category: "Wedding",
    width: 1600,
    height: 1200,
  },
];
