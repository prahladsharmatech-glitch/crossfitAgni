import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Location & Contact | Gym in HRBR Layout, Kalyan Nagar, Bengaluru",
  description:
    "Visit CrossFit Agni at 1st Floor, 2C-738, 2nd Cross Rd, HRBR Layout 1st Block, Subbaiahnapalya, Banaswadi, Bengaluru 560043. Call +91 91088 50776 or enquire online.",
  alternates: { canonical: "/location" },
  openGraph: {
    title: "CrossFit Agni Location & Contact | HRBR Layout, Bengaluru",
    description:
      "Directions, OpenStreetMap pin, phone numbers, email, and enquiry form for CrossFit Agni in Kalyan Nagar, Bengaluru.",
    url: "/location",
  },
};

export default function LocationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
