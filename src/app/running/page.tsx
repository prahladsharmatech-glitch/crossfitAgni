import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Flame, Footprints, Timer, Trophy } from "lucide-react";
import { SubpageShell } from "@/components/SubpageShell";

export const metadata: Metadata = {
  title: "5to42 Fire Your Run | Running Coaching in Bengaluru",
  description:
    "A comprehensive 1:1 professional coaching programme for running—5km, 10km, 21km, or 42km—at CrossFit Agni, HRBR Layout, Bengaluru.",
  alternates: { canonical: "/running" },
};

const PILLARS = [
  {
    icon: Footprints,
    title: "Running Mechanics",
    description:
      "Build efficient posture, cadence, and economy so every kilometer feels stronger and safer on joints.",
  },
  {
    icon: Timer,
    title: "Engine & Intervals",
    description:
      "Structured pacing, metabolic conditioning, and high-output work intervals designed to raise your aerobic ceiling.",
  },
  {
    icon: Flame,
    title: "Strength For Runners",
    description:
      "Pair endurance work with compound lower-body strength—squats, deadlifts, and core stability—to prevent fatigue breakdown.",
  },
  {
    icon: Trophy,
    title: "Race Readiness",
    description:
      "Whether preparing for your first 5K, 10K, or half-marathon, train with purpose inside a supportive Bengaluru box.",
  },
];

export default function RunningPage() {
  return (
    <SubpageShell
      eyebrow="Fire Your Run · 5to42"
      title="DO YOU WANNA"
      accentWord="RUN?"
      subtitle="A comprehensive 1:1 professional coaching programme for running—be it a 5km, 10km, 21km, or a 42km that you are gunning for, we will get you there."
      bgImage="/images/agni-community-team.jpg"
    >
      <section className="bg-[#141414] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          {/* Official 5to42 Poster Spotlight */}
          <div className="mb-16 grid grid-cols-1 items-center gap-10 border border-white/12 bg-[#090909] p-6 md:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden border border-white/15 bg-white p-2">
                <img
                  src="/images/fire-your-run-5to42.jpg"
                  alt="5to42 Fire Your Run - 1:1 professional running coaching programme at CrossFit Agni"
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#FF5A1F]">
                Never Let The Dust Settle...
              </p>
              <h2 className="font-display mt-2 text-5xl leading-[0.95] text-white md:text-6xl">
                5 TO <span className="text-[#FF5A1F]">42</span> COACHING
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
                A comprehensive <strong className="text-white">1:1 professional coaching programme</strong>{" "}
                for running—whether you are targeting a 5km, 10km, 21km half marathon,
                or full 42km marathon. Custom-built to help complete newbies break
                preconceived barriers around running.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {["5 KM", "10 KM", "21 KM", "42 KM"].map((dist) => (
                  <div
                    key={dist}
                    className="border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-4 py-3 text-center"
                  >
                    <p className="font-display text-3xl text-white">{dist}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="tel:+919108850776"
                  className="inline-flex items-center gap-2 bg-[#FF5A1F] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32]"
                >
                  Call +91 91088 50776
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/location"
                  className="border border-white/20 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  Enquire Online
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border border-white/12 bg-[#1B1B1B] p-7 transition-colors hover:border-[#FF5A1F]/60"
                >
                  <span className="flex h-11 w-11 items-center justify-center border border-[#FF5A1F]/50 bg-[#FF5A1F]/10 text-[#FF5A1F]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-display mt-5 text-3xl text-white">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-white/12 bg-[#090909] p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
                Ask Our Coaches
              </p>
              <h3 className="font-display mt-1 text-4xl text-white md:text-5xl">
                READY TO BUILD YOUR ENGINE?
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[#A3A3A3]">
                Reach out to confirm current running/endurance programming
                availability and how to integrate it with our daily WOD batches.
              </p>
            </div>
            <Link
              href="/location"
              className="inline-flex shrink-0 items-center gap-2 bg-[#FF5A1F] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32]"
            >
              Contact Agni
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
