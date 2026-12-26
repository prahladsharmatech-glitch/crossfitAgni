import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Class Schedule & Batch Timings | HRBR Layout, Bengaluru",
  description:
    "View daily CrossFit Agni batch timings in HRBR Layout, Kalyan Nagar, Bengaluru. Morning batches AM1–AM6 (6 AM–12 PM) and evening batches PM1–PM4 (4 PM–8 PM).",
  alternates: { canonical: "/schedule" },
  openGraph: {
    title: "CrossFit Agni Batch Schedule | Bengaluru",
    description:
      "Ten daily hourly CrossFit & strength batches in HRBR Layout, Kalyan Nagar, Bengaluru.",
    url: "/schedule",
  },
};

export default function ScheduleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
