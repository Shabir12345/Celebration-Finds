import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import ChatWidgetWrapper from "@/components/ui/ChatWidgetWrapper";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  // "optional": body text never re-paints when the web font arrives late, which
  // was pushing Largest Contentful Paint back by ~3 s on mobile.
  display: "optional",
  preload: true,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Celebration Finds | Custom Party Favors Toronto",
    template: "%s | Celebration Finds",
  },
  description: "Personalized perfume, chocolate and candle favors for weddings, showers and celebrations. Free design proof in 24 hours. Handmade in the GTA, shipped across Canada.",
  openGraph: {
    type: "website",
    siteName: "Celebration Finds",
    locale: "en_CA",
    url: SITE_URL,
    title: "Celebration Finds | Custom Party Favors Toronto",
    description: "Handmade custom party favors for weddings, baby showers, and corporate events. Made by hand in Toronto. Ships across Canada.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Celebration Finds | Custom Party Favors Toronto",
    description: "Handmade custom party favors for weddings, baby showers, and corporate events. Made by hand in Toronto.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Google tag (gtag.js) — falls back to the Celebration Finds GA4 measurement ID
  // if NEXT_PUBLIC_GA_ID isn't set in the environment. Injected via Next.js's
  // official GoogleAnalytics component to avoid duplicate raw <script> tags.
  const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-XV3P3748YW";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Celebration Finds",
    description: "Handmade custom party favors for weddings, baby showers, birthdays, and corporate events. Founded by Khatira Noori in Toronto, Ontario. High-quality personalized favors at fair prices — the gap Canada's celebration market was missing.",
    founder: {
      "@type": "Person",
      name: "Khatira Noori",
      jobTitle: "Founder & Lead Designer",
    },
    image: `${SITE_URL}/opengraph-image`,
    logo: `${SITE_URL}/icon`,
    "@id": SITE_URL,
    url: SITE_URL,
    email: "hello@celebrationfinds.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Toronto",
      addressRegion: "Ontario",
      addressCountry: "CA",
    },
    areaServed: ["Toronto", "Greater Toronto Area", "Ontario", "Canada"],
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
    sameAs: [
      "https://www.instagram.com/celebrationfinds",
      "https://www.facebook.com/profile.php?id=61588363525726",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
      </head>
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <ChatWidgetWrapper />
        {/* Vercel Analytics only exists on Vercel deployments */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
      <GoogleAnalytics gaId={gaId} />
    </html>
  );
}

