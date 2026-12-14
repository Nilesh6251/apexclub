import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Poppins } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const seoTitle = `${siteConfig.name} | Wedding & Pre-Wedding Photographers in ${siteConfig.city}`;
const seoDescription =
  "apexphotoclub captures candid weddings, pre-wedding stories, maternity glow and baby & newborn milestones with timeless warmth and care.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#E0242B",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: seoTitle,
  description: seoDescription,
  keywords: [
    `wedding photographer ${siteConfig.city}`,
    "pre wedding shoot",
    "maternity photoshoot",
    "newborn photographer",
    "baby photoshoot",
    "apexphotoclub",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: seoTitle,
    description: seoDescription,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Wedding & Portrait Photography Studio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/logo.png`,
    image: `${siteConfig.siteUrl}/og.jpg`,
    email: siteConfig.email,
    telephone: siteConfig.phones.map((p) => p.tel),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.fullAddress,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.pinCode,
      addressCountry: "IN",
    },
    openingHours: siteConfig.hours,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.rating.numericScore,
      reviewCount: siteConfig.rating.totalReviews,
    },
    sameAs: [siteConfig.social.instagramUrl, siteConfig.social.youtubeUrl],
  };

  const themeInitScript = `
    (function() {
      try {
        var saved = localStorage.getItem('apex-theme');
        if (saved === 'dark' || saved === 'light') {
          document.documentElement.dataset.theme = saved;
        }
      } catch (e) {}
    })();
  `;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${poppins.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-brand-red selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
