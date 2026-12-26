import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/constants";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollEffects } from "@/components/motion/ScrollEffects";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GSC_TOKEN = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://crossfitagni-ce5c.vercel.app"
  ),
  title: {
    default:
      "CrossFit Agni | Best CrossFit Gym in HRBR Layout, Kalyan Nagar, Bengaluru",
    template: "%s | CrossFit Agni Bengaluru",
  },
  description:
    "CrossFit Agni is an official CrossFit affiliate in HRBR Layout 1st Block, Kalyan Nagar & Banaswadi, Bengaluru. 10+ years of coach-led group WODs, strength & conditioning, personal training, nutrition counseling, and 5to42 running coaching.",
  keywords: [
    "CrossFit Agni",
    "gym in HRBR Layout",
    "gym in Kalyan Nagar",
    "CrossFit gym Bengaluru",
    "fitness center in Banaswadi",
    "personal trainer in Kalyan Nagar",
    "functional fitness Bengaluru",
    "strength and conditioning Bangalore",
    "5to42 running coaching Bengaluru",
  ],
  alternates: {
    canonical: "/",
  },
  ...(GSC_TOKEN ? { verification: { google: GSC_TOKEN } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://crossfitagni-ce5c.vercel.app",
    siteName: "CrossFit Agni",
    title: "CrossFit Agni | Built Through Discipline. Forged in Agni.",
    description:
      "Official CrossFit affiliate in HRBR Layout, Kalyan Nagar, Bengaluru. Coach-led group classes, strength & conditioning, and personal training.",
    images: [
      {
        url: "/images/hero-agni.jpg",
        width: 1280,
        height: 720,
        alt: "CrossFit Agni training floor in Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CrossFit Agni | HRBR Layout, Bengaluru",
    description:
      "Built Through Discipline. Forged in Agni. Functional fitness & strength coaching in Kalyan Nagar, Bengaluru.",
    images: ["/images/hero-agni.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "@id": `${BUSINESS.siteUrl}/#gym`,
  name: BUSINESS.name,
  url: BUSINESS.siteUrl,
  telephone: BUSINESS.phones[0],
  email: BUSINESS.email,
  priceRange: "$$",
  hasMap: BUSINESS.mapsQueryUrl,
  sameAs: [BUSINESS.instagramUrl, BUSINESS.facebookUrl, BUSINESS.twitterUrl],
  description:
    "Official CrossFit affiliate in HRBR Layout, Kalyan Nagar, Banaswadi, Bengaluru offering group CrossFit WODs, strength and conditioning, personal training, nutrition counseling, and 5to42 running coaching.",
  areaServed: [
    { "@type": "Place", name: "HRBR Layout, Bengaluru" },
    { "@type": "Place", name: "Kalyan Nagar, Bengaluru" },
    { "@type": "Place", name: "Banaswadi, Bengaluru" },
    { "@type": "Place", name: "Subbaiahnapalya, Bengaluru" },
    { "@type": "City", name: "Bengaluru" },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.02047,
    longitude: 77.62416,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: `${BUSINESS.addressLine1}, ${BUSINESS.addressLine2}`,
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560043",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "06:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "16:00",
      closes: "20:00",
    },
  ],
  image: [
    `${BUSINESS.siteUrl}/images/hero-agni.jpg`,
    `${BUSINESS.siteUrl}/images/agni-community-team.jpg`,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
            </Script>
          </>
        )}
      </head>
      <body className="bg-[#090909] text-white antialiased selection:bg-[#FF5A1F] selection:text-white">
        <div className="film-grain" aria-hidden="true" />
        <CinematicIntro />
        <CustomCursor />
        <ScrollEffects />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
