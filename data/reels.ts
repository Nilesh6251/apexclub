import { photo } from "@/lib/photo";

// =============================================================================
// INSTAGRAM REELS DATA
// Reel URL ke beech wala ID aur thumbnail yahan update karein.
// =============================================================================

export interface ReelItem {
  id: string;
  label: string;
  thumb: string;
}

export const reelsData: ReelItem[] = [
  {
    id: "DWjTpf8k-fD",
    label: "Wedding reel",
    // REPLACE: /public/images/instagram/reel-1.png (600x600)
    thumb: photo("/images/instagram/reel-1.png", "apex-reel-1", 600, 600),
  },
  {
    id: "DP3LK1fkmFB",
    label: "Reel 02",
    // REPLACE: /public/images/instagram/reel-2.png (600x600)
    thumb: photo("/images/instagram/reel-2.png", "apex-reel-2", 600, 600),
  },
  {
    id: "DOu18EPjIfJ",
    label: "Reel 03",
    // REPLACE: /public/images/instagram/reel-3.png (600x600)
    thumb: photo("/images/instagram/reel-3.png", "apex-reel-3", 600, 600),
  },
  {
    id: "DGnVujRSPCN",
    label: "Reel 04",
    // REPLACE: /public/images/instagram/reel-4.png (600x600)
    thumb: photo("/images/instagram/reel-4.png", "apex-reel-4", 600, 600),
  },
  {
    id: "DFNVv32NytZ",
    label: "Reel 05",
    // REPLACE: /public/images/instagram/reel-5.png (600x600)
    thumb: photo("/images/instagram/reel-5.png", "apex-reel-5", 600, 600),
  },
];
