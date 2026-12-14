import { photo } from "@/lib/photo";

// =============================================================================
// SERVICES DATA & FOOTER SERVICES LIST
// =============================================================================

export type ShootType =
  | "Wedding"
  | "Pre-Wedding"
  | "Maternity"
  | "Baby & Newborn"
  | "Other";

export interface ServiceItem {
  id: string;
  title: string;
  shootType: ShootType;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const servicesData: ServiceItem[] = [
  {
    id: "wedding",
    title: "Wedding photography",
    shootType: "Wedding",
    description:
      "Candid emotions, royal rituals and timeless portraits from haldi to vidaai.",
    // REPLACE: /public/images/services/wedding.png (800x600)
    image: photo("/images/services/wedding.png", "apex-srv-wedding", 800, 600),
    alt: "Bride and groom wedding photography moment",
    width: 800,
    height: 600,
  },
  {
    id: "pre-wedding",
    title: "Pre-wedding shoot",
    shootType: "Pre-Wedding",
    description:
      "Editorial couple storytelling at scenic spots, heritage palaces or cosy studios.",
    // REPLACE: /public/images/services/prewedding.png (800x600)
    image: photo(
      "/images/services/prewedding.png",
      "apex-srv-prewedding",
      800,
      600
    ),
    alt: "Romantic pre-wedding couple photography outdoors",
    width: 800,
    height: 600,
  },
  {
    id: "maternity",
    title: "Maternity shoot",
    shootType: "Maternity",
    description:
      "Graceful, comfortable sessions celebrating the quiet beauty of motherhood.",
    // REPLACE: /public/images/services/maternity.png (800x600)
    image: photo(
      "/images/services/maternity.png",
      "apex-srv-maternity",
      800,
      600
    ),
    alt: "Warm maternity photography session",
    width: 800,
    height: 600,
  },
  {
    id: "baby-newborn",
    title: "Baby & newborn",
    shootType: "Baby & Newborn",
    description:
      "Safe, patient setups capturing tiny yawns, first smiles and family cuddles.",
    // REPLACE: /public/images/services/baby.png (800x600)
    image: photo("/images/services/baby.png", "apex-srv-baby", 800, 600),
    alt: "Gentle baby and newborn studio photography",
    width: 800,
    height: 600,
  },
];

// Footer ke Services column me dikhne wali poori list (ek jagah se update karein)
export const footerServices: string[] = [
  "Wedding photography",
  "Pre-wedding shoot",
  "Maternity shoot",
  "Baby & newborn",
  "Engagement & ring ceremony",
  "Candid photography",
  "Bridal & groom portraits",
  "Cinematic wedding film",
  "Drone shoot",
  "Album design & printing",
  "Others",
];
