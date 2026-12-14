// =============================================================================
// CENTRAL STUDIO CONFIGURATION
// =============================================================================

// Local `/public/images/*.png` files load karne ke liye `false` rakhein;
// online Picsum placeholders ke liye `true` kar sakte hain.
export const USE_PLACEHOLDERS = false;

function p(
  localPath: string,
  seed: string,
  width: number,
  height: number
): string {
  return USE_PLACEHOLDERS
    ? `https://picsum.photos/seed/${seed}/${width}/${height}`
    : localPath;
}

export const siteConfig = {
  name: "apexphotoclub",
  shortName: "APEXPHOTOCLUB",
  tagline: "Capturing your forever moments",
  siteUrl: "https://apexphotoclub.com", // Apne live domain se replace karein
  city: "Bhopal",
  state: "Madhya Pradesh",
  pinCode: "",
  fullAddress: "Bhopal, Madhya Pradesh",
  hours: "Mon–Sun, 10:30 AM – 9:30 PM",
  email: "apexphotoclub1@gmail.com",
  whatsappNumber: "918815161755",

  phones: [
    {
      label: "Deven (Founder)",
      display: "+91 88151 61755",
      tel: "+918815161755",
    },
    {
      label: "Nilesh Verma (Co-founder)",
      display: "+91 97545 12932",
      tel: "+919754512932",
    },
  ],

  social: {
    instagramHandle: "apexphotoclub",
    instagramUrl: "https://www.instagram.com/apexphotoclub/",
    youtubeUrl: "https://www.youtube.com/@YOUR_CHANNEL",
    googleMapsUrl: "https://maps.google.com/?q=Apex+Photo+Club+Bhopal",
    googleReviewWriteUrl: "https://maps.google.com/?q=Apex+Photo+Club+Bhopal",
    googleMapsEmbedUrl: "https://www.google.com/maps?q=Bhopal&output=embed",
  },

  stats: [
    { label: "Happy couples", value: 100, suffix: "+" },
    { label: "Years of experience", value: 5, suffix: "+" },
    { label: "Shoots done", value: 500, suffix: "+" },
  ],

  rating: {
    score: "4.5",
    numericScore: 4.5,
    totalReviews: 256,
    fiveStarCount: 187,
  },

  // Hero "Look through the lens" slideshow (6 photos, 1600x1000)
  heroSlideshow: [
    {
      // REPLACE: /public/images/hero/hero-1.png (1600x1000)
      src: p("/images/hero/hero-1.png", "apex-hero-1", 1600, 1000),
      alt: "Bride and groom candid portrait during golden hour wedding ceremony",
      caption: "Royal Pheras & Golden Hour Portraits",
      width: 1600,
      height: 1000,
    },
    {
      // REPLACE: /public/images/hero/hero-2.png (1600x1000)
      src: p("/images/hero/hero-2.png", "apex-hero-2", 1600, 1000),
      alt: "Romantic pre-wedding couple silhouette at sunset",
      caption: "Editorial Pre-Wedding Stories",
      width: 1600,
      height: 1000,
    },
    {
      // REPLACE: /public/images/hero/hero-3.png (1600x1000)
      src: p("/images/hero/hero-3.png", "apex-hero-3", 1600, 1000),
      alt: "Warm studio maternity portrait with soft natural light",
      caption: "Timeless Maternity Glow",
      width: 1600,
      height: 1000,
    },
    {
      // REPLACE: /public/images/hero/hero-4.png (1600x1000)
      src: p("/images/hero/hero-4.png", "apex-hero-4", 1600, 1000),
      alt: "Peaceful newborn baby wrapped in soft cream knit blanket",
      caption: "Gentle Newborn & Baby Milestones",
      width: 1600,
      height: 1000,
    },
    {
      // REPLACE: /public/images/hero/hero-5.png (1600x1000)
      src: p("/images/hero/hero-5.png", "apex-hero-5", 1600, 1000),
      alt: "Joyful haldi ceremony celebration with flower shower",
      caption: "Vibrant Haldi & Sangeet Moments",
      width: 1600,
      height: 1000,
    },
    {
      // REPLACE: /public/images/hero/hero-6.png (1600x1000)
      src: p("/images/hero/hero-6.png", "apex-hero-6", 1600, 1000),
      alt: "Newlywed couple walking together under warm evening lights",
      caption: "Handcrafted Wedding Albums & Films",
      width: 1600,
      height: 1000,
    },
  ],

  // About section (1 photo, 1000x1250, 4:5)
  aboutImage: {
    // REPLACE: /public/images/about/studio.png (1000x1250)
    src: p("/images/about/studio.png", "apex-about-studio", 1000, 1250),
    alt: "apexphotoclub photographer capturing an emotional wedding moment",
    width: 1000,
    height: 1250,
    badgeText: "5+ years of capturing love stories",
  },

  // How It Works (5 steps)
  processSteps: [
    {
      step: 1,
      title: "Enquiry",
      description:
        "Share your event dates, shoot style and location over WhatsApp or call.",
    },
    {
      step: 2,
      title: "Confirm",
      description:
        "Pick the right package for your celebration and lock your dates with a booking amount.",
    },
    {
      step: 3,
      title: "Shoot day",
      description:
        "Relax and enjoy the moment while our team captures every candid smile and detail.",
    },
    {
      step: 4,
      title: "Editing",
      description:
        "Careful photo selection, natural skin-tone retouching and cinema-grade color grading.",
    },
    {
      step: 5,
      title: "Delivery",
      description:
        "Receive your private online gallery, highlight films and handcrafted printed album.",
    },
  ],

  // Before & After comparison pairs (3 pairs = 6 photos, 1600x1000)
  beforeAfterPairs: [
    {
      id: "couple",
      label: "Couple",
      // REPLACE: /public/images/before-after/couple-before.png (1600x1000)
      beforeSrc: p(
        "/images/before-after/couple-before.png",
        "apex-ba-couple",
        1600,
        1000
      ),
      // REPLACE: /public/images/before-after/couple-after.png (1600x1000)
      afterSrc: p(
        "/images/before-after/couple-after.png",
        "apex-ba-couple",
        1600,
        1000
      ),
      alt: "Couple portrait before and after color grading",
      width: 1600,
      height: 1000,
      note: "Warm skin tones, balanced highlights & cinematic depth",
    },
    {
      id: "bride",
      label: "Bride",
      // REPLACE: /public/images/before-after/bride-before.png (1600x1000)
      beforeSrc: p(
        "/images/before-after/bride-before.png",
        "apex-ba-bride",
        1600,
        1000
      ),
      // REPLACE: /public/images/before-after/bride-after.png (1600x1000)
      afterSrc: p(
        "/images/before-after/bride-after.png",
        "apex-ba-bride",
        1600,
        1000
      ),
      alt: "Bridal portrait before and after studio retouching",
      width: 1600,
      height: 1000,
      note: "Rich bridal reds, jewellery sparkle & soft natural glow",
    },
    {
      id: "outdoor",
      label: "Outdoor",
      // REPLACE: /public/images/before-after/outdoor-before.png (1600x1000)
      beforeSrc: p(
        "/images/before-after/outdoor-before.png",
        "apex-ba-outdoor",
        1600,
        1000
      ),
      // REPLACE: /public/images/before-after/outdoor-after.png (1600x1000)
      afterSrc: p(
        "/images/before-after/outdoor-after.png",
        "apex-ba-outdoor",
        1600,
        1000
      ),
      alt: "Outdoor pre-wedding frame before and after sunset grade",
      width: 1600,
      height: 1000,
      note: "Golden sunset warmth & crisp atmospheric contrast",
    },
  ],
};
