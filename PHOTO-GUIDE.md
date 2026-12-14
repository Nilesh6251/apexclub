# Apex Photo Club — Photo Replacement Guide

Jab aapke paas studio ki asli photos taiyar ho jayein, to neeche di gayi table ke exact file names aur sizes ke hisab se `/public/images/` me rakhein. Uske baad `/data/site.ts` me `USE_PLACEHOLDERS = false` kar dein.

| Section | File path (`/public/...`) | Recommended Size (px) | Kitni photos |
| :--- | :--- | :--- | :--- |
| Hero background collage | `/images/hero-bg/1.png` … `8.png` | `800 × 1067` (3:4 portrait) | 8 |
| Hero slideshow | `/images/hero/hero-1.png` … `hero-6.png` | `1600 × 1000` | 6 |
| About studio | `/images/about/studio.png` | `1000 × 1250` (4:5) | 1 |
| Services cards | `/images/services/wedding.png`, `prewedding.png`, `maternity.png`, `baby.png` | `800 × 600` | 4 |
| Before & After | `/images/before-after/couple-before.png`, `couple-after.png`, `bride-before.png`, `bride-after.png`, `outdoor-before.png`, `outdoor-after.png` | `1600 × 1000` | 6 (3 pairs) |
| Photo Gallery — Wedding | `/images/gallery/wedding-01.png` … `wedding-08.png` | `1600` long side (portrait/landscape mix) | 8 |
| Photo Gallery — Pre-Wedding | `/images/gallery/prewedding-01.png` … `prewedding-06.png` | `1600` long side | 6 |
| Photo Gallery — Maternity | `/images/gallery/maternity-01.png` … `maternity-05.png` | `1600` long side | 5 |
| Photo Gallery — Baby & Newborn | `/images/gallery/baby-01.png` … `baby-05.png` | `1600` long side | 5 |
| Films thumbnails | `/images/films/film-1.png` … `film-4.png` | `1280 × 800` | 4 |
| Love Stories + Album (Couple 1) | `/images/stories/c1/cover.png` (`800×1000`), `1.png` … `10.png` (`1200×1600`) | Cover `800×1000`, Pages `1200×1600` | 11 |
| Love Stories + Album (Couple 2) | `/images/stories/c2/cover.png` (`800×1000`), `1.png` … `10.png` (`1200×1600`) | Cover `800×1000`, Pages `1200×1600` | 11 |
| Love Stories + Album (Couple 3) | `/images/stories/c3/cover.png` (`800×1000`), `1.png` … `10.png` (`1200×1600`) | Cover `800×1000`, Pages `1200×1600` | 11 |
| Love Stories + Album (Couple 4) | `/images/stories/c4/cover.png` (`800×1000`), `1.png` … `10.png` (`1200×1600`) | Cover `800×1000`, Pages `1200×1600` | 11 |
| Team portraits | `/images/team/deven.png`, `nilesh.png` | `600 × 600` (square) | 2 |
| Instagram Reels thumbnails | `/images/instagram/reel-1.png` … `reel-5.png` | `600 × 600` (square) | 5 |
| Branding — Logo | `/logo.png` | `512 × 512` PNG (transparent) | 1 |
| Branding — Favicon | `/favicon.ico` | `32 × 32` / multi-size `.ico` | 1 |
| Branding — Social Share (OG) | `/og.jpg` | `1200 × 630` | 1 |

**Total slots**: 88 photos + 3 branding assets = **91 assets**.
