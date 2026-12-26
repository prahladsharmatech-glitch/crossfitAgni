import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CROSSFIT_GLOSSARY } from "@/lib/constants";
import { SubpageShell } from "@/components/SubpageShell";

export const metadata: Metadata = {
  title: "WOD & CrossFit Terminology | HRBR Layout, Bengaluru",
  description:
    "Daily Workout of the Day (WOD) overview and essential CrossFit terminology glossary (AMRAP, EMOM, MetCon, Rx'd) from CrossFit Agni Bengaluru.",
  alternates: { canonical: "/wod" },
};

const EXTRA_TERMS = [
  {
    term: "Box",
    fullName: "CrossFit Training Facility",
    description:
      "The term CrossFit affiliates use for their training floor—focused on functional rigs, barbells, and open space instead of rows of machines.",
  },
  {
    term: "Scaling",
    fullName: "Adaptive Workout Modification",
    description:
      "Adjusting weight, reps, or movement complexity so every athlete gets the right stimulus safely regardless of starting fitness level.",
  },
  {
    term: "PR",
    fullName: "Personal Record",
    description:
      "Your best recorded lift, time, or benchmark score—tracked to celebrate measurable progress over time.",
  },
  {
    term: "AFAP",
    fullName: "As Fast As Possible",
    description:
      "A workout structure focused on completing a fixed volume of work in the shortest time while preserving sound mechanics.",
  },
  {
    term: "Tabata",
    fullName: "High-Intensity Interval Protocol",
    description:
      "Classic interval format featuring 20 seconds of max-effort work followed by 10 seconds of rest across 8 rounds.",
  },
];

export default function WodPage() {
  const allTerms = [...CROSSFIT_GLOSSARY, ...EXTRA_TERMS];

  return (
    <SubpageShell
      eyebrow="Daily Programming & Glossary"
      title="WOD &"
      accentWord="TERMINOLOGY"
      subtitle="Every session at CrossFit Agni centers on purposeful daily workouts—combining weightlifting, gymnastics, and metabolic conditioning, scaled for all levels."
      bgImage="/images/training-coaching.jpg"
    >
      <section className="bg-[#141414] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-12 border border-white/12 bg-[#090909] p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
              Daily WOD Updates
            </p>
            <h2 className="font-display mt-2 text-4xl text-white md:text-5xl">
              WORKOUT OF THE DAY
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A3A3A3]">
              Daily WOD programming is coached live inside every batch at our
              HRBR Layout facility. Visit the box or speak with Coach Vinay
              Menon and Roy to experience today&apos;s session scaled to your
              current fitness level.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/schedule"
                className="inline-flex items-center gap-2 bg-[#FF5A1F] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#FF7A32]"
              >
                View Batch Timings
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/location"
                className="border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                Visit HRBR Layout
              </Link>
            </div>
          </div>

          <h2 className="font-display mb-8 text-4xl text-white md:text-6xl">
            CROSSFIT <span className="text-[#FF5A1F]">GLOSSARY</span>
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allTerms.map((item) => (
              <div
                key={item.term}
                className="border border-white/12 bg-[#1B1B1B] p-7 transition-colors hover:border-[#FF5A1F]/60"
              >
                <p className="font-display text-4xl text-[#FF5A1F]">
                  {item.term}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                  {item.fullName}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
