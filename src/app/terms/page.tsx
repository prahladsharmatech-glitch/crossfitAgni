import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for CrossFit Agni Bengaluru.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-5 py-20 text-white md:px-10">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5A1F] hover:underline"
        >
          ← Back to CrossFit Agni
        </Link>
        <h1 className="font-display mt-6 text-5xl md:text-6xl">
          TERMS &amp; CONDITIONS
        </h1>
        <p className="mt-4 text-sm text-[#A3A3A3]">
          Last updated: {new Date().toLocaleDateString("en-IN")}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A3A3A3]">
          <p>
            Participation in functional fitness and CrossFit training involves
            physical exertion. New members and visitors should consult a
            qualified healthcare professional before beginning an exercise
            program and notify {BUSINESS.name} coaches of any prior injuries or
            medical conditions.
          </p>
          <p>
            Batch timings, membership terms, and personal training policies are
            confirmed directly at our HRBR Layout facility.
          </p>
        </div>
      </div>
    </div>
  );
}
