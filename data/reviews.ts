// =============================================================================
// CLIENT REVIEWS DATA
// Apne real Google reviews yahan add ya update kar sakte hain.
// =============================================================================

export interface ReviewItem {
  id: string;
  name: string;
  service: string;
  rating: number;
  date: string;
  text: string;
}

export const reviewsData: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Priya & Siddharth",
    service: "Wedding Photography",
    rating: 5,
    date: "2 months ago",
    text: "Deven and Nilesh captured our entire three-day wedding without ever making us feel posed. Our families still tear up watching the wedding film.",
  },
  {
    id: "rev-2",
    name: "Ritika Sharma",
    service: "Maternity & Newborn",
    rating: 5,
    date: "3 months ago",
    text: "Super warm studio atmosphere and so much patience with our newborn! Every detail, outfit drape and lighting setup felt thoughtful and safe.",
  },
  {
    id: "rev-3",
    name: "Aman & Neha",
    service: "Pre-Wedding Shoot",
    rating: 5,
    date: "5 months ago",
    text: "The pre-wedding photos look straight out of a magazine. Quick delivery, natural skin tones, and zero awkward moments.",
  },
  {
    id: "rev-4",
    name: "Harshvardhan Joshi",
    service: "Wedding & Album",
    rating: 5,
    date: "6 months ago",
    text: "Best photography team! The printed layflat album quality exceeded our expectations and every guest asked who shot our wedding.",
  },
  {
    id: "rev-5",
    name: "Divya & Manish",
    service: "Baby Milestone Shoot",
    rating: 5,
    date: "8 months ago",
    text: "Booked them for our son's 6-month shoot after loving their wedding work. Consistent, punctual and genuinely caring people.",
  },
  {
    id: "rev-6",
    name: "Komal Verma",
    service: "Bridal Portraits",
    rating: 4,
    date: "10 months ago",
    text: "Loved how calm the crew stayed even when our ceremony ran late. Beautiful colour grading and crisp candid captures.",
  },
];
