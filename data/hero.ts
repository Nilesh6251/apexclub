import { photo } from "@/lib/photo";

// =============================================================================
// HERO BACKGROUND COLLAGE (8 frames, 3:4 portrait, 800x1067)
// Apni 8 vertical photos /public/images/hero-bg/1.png ... 8.png par rakhein.
// =============================================================================

export const heroBackground: string[] = [
  // REPLACE: /public/images/hero-bg/1.png (800x1067)
  photo("/images/hero-bg/1.png", "apex-herobg-1", 800, 1067),
  // REPLACE: /public/images/hero-bg/2.png (800x1067)
  photo("/images/hero-bg/2.png", "apex-herobg-2", 800, 1067),
  // REPLACE: /public/images/hero-bg/3.png (800x1067)
  photo("/images/hero-bg/3.png", "apex-herobg-3", 800, 1067),
  // REPLACE: /public/images/hero-bg/4.png (800x1067)
  photo("/images/hero-bg/4.png", "apex-herobg-4", 800, 1067),
  // REPLACE: /public/images/hero-bg/5.png (800x1067)
  photo("/images/hero-bg/5.png", "apex-herobg-5", 800, 1067),
  // REPLACE: /public/images/hero-bg/6.png (800x1067)
  photo("/images/hero-bg/6.png", "apex-herobg-6", 800, 1067),
  // REPLACE: /public/images/hero-bg/7.png (800x1067)
  photo("/images/hero-bg/7.png", "apex-herobg-7", 800, 1067),
  // REPLACE: /public/images/hero-bg/8.png (800x1067)
  photo("/images/hero-bg/8.png", "apex-herobg-8", 800, 1067),
];
