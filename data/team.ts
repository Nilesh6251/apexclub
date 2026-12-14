import { photo } from "@/lib/photo";

// =============================================================================
// TEAM DATA
// =============================================================================

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  phoneTel: string;
  bio: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const teamData: TeamMember[] = [
  {
    id: "deven",
    name: "Deven",
    role: "Founder",
    phoneDisplay: "+91 88151 61755",
    phoneTel: "+918815161755",
    bio: "Lead candid photographer & visual storyteller with over 5 years of wedding and portrait direction.",
    // REPLACE: /public/images/team/deven.png (600x600)
    image: photo("/images/team/deven.png", "apex-team-deven", 600, 600),
    alt: "Deven, Founder of apexphotoclub",
    width: 600,
    height: 600,
  },
  {
    id: "nilesh-verma",
    name: "Nilesh Verma",
    role: "Co-founder",
    phoneDisplay: "+91 97545 12932",
    phoneTel: "+919754512932",
    bio: "Cinema director, lighting specialist & post-production lead crafting every film and album spread.",
    // REPLACE: /public/images/team/nilesh.jpeg (or nilesh.png, 600x600)
    image: photo("/images/team/nilesh.jpeg", "apex-team-nilesh", 600, 600),
    alt: "Nilesh Verma, Co-founder of apexphotoclub",
    width: 600,
    height: 600,
  },
];
