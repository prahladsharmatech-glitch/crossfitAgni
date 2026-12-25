import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/constants";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { CinematicIntro } from "@/components/motion/CinematicIntro";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { ScrollEffects } from "@/components/motion/ScrollEffects";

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
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.crossfitagni.com"
  ),
  title: {
    default: "CrossFit Agni | Premier CrossFit Box in HRBR Layout, Bengaluru",
    template: "%s | CrossFit Agni",
  },
  description:
    "CrossFit Agni in HRBR Layout, Kalyan Nagar, Bengaluru. Over 10 years as an official CrossFit affiliate offering daily WODs, strength & conditioning, personal training, and nutrition counseling.",
  keywords: [
    "CrossFit Agni",
    "CrossFit Bengaluru",
    "CrossFit HRBR Layout",
    "CrossFit Kalyan Nagar",
    "Functional Fitness Bangalore",
    "Strength and Conditioning Bengaluru",
    "Gym in Kalyan Nagar",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.crossfitagni.com",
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
  name: BUSINESS.name,
  url: BUSINESS.siteUrl,
  telephone: BUSINESS.phones[0],
  email: BUSINESS.email,
  description:
    "Official CrossFit affiliate in HRBR Layout, Kalyan Nagar, Bengaluru offering group CrossFit WODs, strength and conditioning, personal training, and nutrition counseling.",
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
  image: `${BUSINESS.siteUrl}/images/hero-agni.jpg`,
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
