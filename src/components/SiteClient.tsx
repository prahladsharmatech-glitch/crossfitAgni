"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  BUSINESS,
  CROSSFIT_GLOSSARY,
  ONBOARDING_STEPS,
  SCHEDULE_SLOTS,
  WHY_AGNI_ITEMS,
} from "@/lib/constants";
import type {
  CoachRecord,
  GalleryRecord,
  ProgramRecord,
  TestimonialRecord,
  WebsiteSettings,
} from "@/lib/db";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { GallerySection } from "./GallerySection";
import { BookingModal } from "./BookingModal";
import { GoogleMapEmbed } from "./GoogleMapEmbed";
import { KineticMarquee } from "./motion/KineticMarquee";
import { TiltCard } from "./motion/TiltCard";
import { MobileActionBar } from "./MobileActionBar";
import { FitnessCalculators } from "./FitnessCalculators";
import { FaqSection } from "./FaqSection";

interface SiteClientProps {
  programs: ProgramRecord[];
  coaches: CoachRecord[];
  gallery: GalleryRecord[];
  testimonials: TestimonialRecord[];
  settings: WebsiteSettings;
}

export function SiteClient({
  programs,
  coaches,
  gallery,
  testimonials,
  settings,
}: SiteClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState<{
    type: "trial" | "membership" | "personal_training" | "program" | "general";
    batch?: string;
    programSlug?: string;
    heading?: string;
  }>({ type: "trial", heading: "START YOUR JOURNEY" });

  const [selectedProgram, setSelectedProgram] = useState<ProgramRecord | null>(
    null
  );
  const [scheduleFilter, setScheduleFilter] = useState<
    "All" | "Morning" | "Evening"
  >("All");

  // Inline contact form state
  const [cName, setCName] = useState("");
  const [cPhone, setCPhone] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cMessage, setCMessage] = useState("");
  const [cWebsite, setCWebsite] = useState("");
  const [cLoading, setCLoading] = useState(false);
  const [cSuccess, setCSuccess] = useState<string | null>(null);
  const [cError, setCError] = useState<string | null>(null);

  const openBooking = (
    type: "trial" | "membership" | "personal_training" | "program" | "general" = "trial",
    batch = "",
    programSlug = "",
    heading = "START YOUR JOURNEY"
  ) => {
    setModalConfig({ type, batch, programSlug, heading });
    setModalOpen(true);
  };

  const filteredSlots =
    scheduleFilter === "All"
      ? SCHEDULE_SLOTS
      : SCHEDULE_SLOTS.filter((s) => s.period === scheduleFilter);

  const handleInlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCLoading(true);
    setCError(null);
    setCSuccess(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: cName,
          phone: cPhone,
          email: cEmail,
          enquiryType: "general",
          message: cMessage,
          website: cWebsite,
        }),
      });
      const json = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setCError(json.error || "Please check your details and try again.");
        return;
      }
      setCSuccess(json.message || "Message received! We will respond shortly.");
      setCName("");
      setCPhone("");
      setCEmail("");
      setCMessage("");
    } catch {
      setCError("Network error. Please try again.");
    } finally {
      setCLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <Navbar onStartJourney={() => openBooking("trial")} />

      <main>
        {/* 1. CINEMATIC HERO */}
        <HeroSection
          headline={settings.heroHeadline}
          subheadline={settings.heroSubheadline}
          onStartJourney={() => openBooking("trial")}
        />

        {/* KINETIC SCROLL MARQUEE */}
        <KineticMarquee />

        {/* 2. BRAND INTRODUCTION */}
        <section
          id="about"
          className="relative overflow-hidden border-t border-white/10 bg-[#141414] py-24 md:py-32"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="relative lg:col-span-6"
            >
              <div className="relative overflow-hidden border border-white/12 bg-[#090909]">
                <img
                  src="/images/training-coaching.jpg"
                  alt="Coach guiding athlete squat form at CrossFit Agni Bengaluru"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover contrast-[1.06] brightness-[0.88]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#090909]/70 via-transparent to-[#FF5A1F]/10" />
              </div>
              <div className="absolute -bottom-5 -right-5 hidden border border-[#FF5A1F]/50 bg-[#090909] px-6 py-4 md:block">
                <p className="font-display text-3xl text-[#FF5A1F]">10+ YRS</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                  CrossFit Affiliated
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                Our Philosophy
              </p>
              <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
                MORE THAN A GYM.{" "}
                <span className="text-[#FF5A1F]">
                  A STANDARD OF STRENGTH.
                </span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#A3A3A3]">
                For over a decade in HRBR Layout, Kalyan Nagar, CrossFit Agni
                has been a dedicated box for functional fitness, strength, and
                real community. Here, training is never about crowded machines
                or guesswork—it is coach-led, purposeful, and built around
                mechanics that translate into everyday resilience.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#A3A3A3]">
                Whether you are picking up a barbell for the first time or
                refining Olympic lifts, every daily Workout of the Day is
                intelligently scaled so you train safely alongside a driven
                Bengaluru community.
              </p>

              <div className="mt-9 flex flex-wrap gap-6 border-t border-white/10 pt-7">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#FF5A1F]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                    Form-First Coaching
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Flame className="h-5 w-5 text-[#FF5A1F]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                    Community Driven
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3. TRAINING PROGRAMS */}
        <section
          id="training"
          className="border-t border-white/10 bg-[#090909] py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                  Training Programs
                </p>
                <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
                  FORGED TO <span className="text-[#FF5A1F]">PERFORM</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3]">
                Core services offered at CrossFit Agni. Select any program to
                explore benefits or submit an enquiry directly to our coaches.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {programs.map((program, idx) => (
                <TiltCard key={program.id}>
                  <motion.article
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.08 }}
                    className="group relative flex h-full flex-col overflow-hidden border border-white/12 bg-[#1B1B1B] transition-colors hover:border-[#FF5A1F]/60"
                  >
                  <div className="relative h-60 overflow-hidden bg-[#090909]">
                    <img
                      src={program.imageUrl}
                      alt={program.title}
                      loading="lazy"
                      className="h-full w-full object-cover brightness-[0.78] transition-transform duration-700 group-hover:scale-105 group-hover:brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B1B1B] via-[#1B1B1B]/30 to-transparent" />
                    <span className="absolute left-5 top-5 border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF5A1F]">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A3A3A3]">
                      {program.subtitle}
                    </p>
                    <h3 className="font-display mt-2 text-3xl text-white md:text-4xl">
                      {program.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#A3A3A3]">
                      {program.description}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                      <button
                        type="button"
                        onClick={() => setSelectedProgram(program)}
                        className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A1F] transition-colors hover:text-[#FF7A32]"
                      >
                        Learn More
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          openBooking(
                            program.slug === "personal-training"
                              ? "personal_training"
                              : "program",
                            "",
                            program.slug,
                            `ENQUIRE: ${program.title.toUpperCase()}`
                          )
                        }
                        className="ml-auto cursor-pointer border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F]"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                  </motion.article>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHY TRAIN AT AGNI */}
        <section className="border-t border-white/10 bg-[#141414] py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="mb-14 max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                The Difference
              </p>
              <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
                WHY TRAIN AT <span className="text-[#FF5A1F]">AGNI?</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4">
              {WHY_AGNI_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-[#141414] p-8 transition-colors hover:bg-[#1B1B1B]"
                >
                  <span className="font-display text-5xl text-[#FF5A1F]/90">
                    {item.index}
                  </span>
                  <h3 className="font-display mt-5 text-2xl tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A3A3]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. DAILY BATCH SCHEDULE */}
        <section
          id="schedule"
          className="border-t border-white/10 bg-[#090909] py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                  Verified Daily Timings
                </p>
                <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
                  BATCH <span className="text-[#FF5A1F]">SCHEDULE</span>
                </h2>
              </div>

              <div className="inline-flex border border-white/15 bg-[#141414] p-1">
                {(["All", "Morning", "Evening"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setScheduleFilter(tab)}
                    className={`cursor-pointer px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                      scheduleFilter === tab
                        ? "bg-[#FF5A1F] text-white"
                        : "text-[#A3A3A3] hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {filteredSlots.map((slot) => (
                <div
                  key={slot.code}
                  className="group flex flex-col justify-between border border-white/12 bg-[#141414] p-5 transition-all hover:border-[#FF5A1F]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-3xl text-[#FF5A1F]">
                        {slot.code}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                        {slot.period}
                      </span>
                    </div>
                    <p className="mt-3 flex items-center gap-2 text-sm font-medium text-white">
                      <Clock className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      {slot.time}
                    </p>
                    <p className="mt-1.5 text-xs text-[#A3A3A3]">
                      {slot.focus}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openBooking(
                        "trial",
                        `${slot.code} (${slot.time})`,
                        "",
                        `REQUEST ${slot.code} SLOT`
                      )
                    }
                    className="mt-5 w-full cursor-pointer border border-white/15 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors group-hover:border-[#FF5A1F] group-hover:bg-[#FF5A1F]"
                  >
                    Request Slot
                  </button>
                </div>
              ))}
            </div>

            {/* CrossFit Terminology Mini-Strip */}
            <div className="mt-16 border-t border-white/10 pt-12">
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#A3A3A3]">
                New to CrossFit? Essential Terminology
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {CROSSFIT_GLOSSARY.map((g) => (
                  <div
                    key={g.term}
                    className="border border-white/10 bg-[#141414] p-5"
                  >
                    <p className="font-display text-2xl text-[#FF5A1F]">
                      {g.term}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                      {g.fullName}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                      {g.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. TRAINING GALLERY WITH LIGHTBOX */}
        <GallerySection images={gallery} />

        {/* 6.5 FITNESS MATHEMATICS (BMI, BMR/TDEE, 1RM) */}
        <FitnessCalculators />

        {/* 7. COACHES */}
        <section
          id="coaches"
          className="border-t border-white/10 bg-[#141414] py-24 md:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                  Coaching Team
                </p>
                <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
                  GUIDED BY <span className="text-[#FF5A1F]">EXPERIENCE</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3]">
                Only verified CrossFit Agni leadership is listed below. Official
                portraits and certification badges can be updated anytime via
                the Admin Dashboard.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {coaches.map((coach) => (
                <div
                  key={coach.id}
                  className="group overflow-hidden border border-white/12 bg-[#1B1B1B]"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="relative h-64 overflow-hidden bg-[#090909] sm:col-span-5 sm:h-auto">
                      <img
                        src={coach.imageUrl}
                        alt={coach.name}
                        loading="lazy"
                        className="h-full w-full object-cover brightness-[0.82] transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-between p-7 sm:col-span-7">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
                          {coach.role}
                        </p>
                        <h3 className="font-display mt-1 text-4xl text-white">
                          {coach.name}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-[#A3A3A3]">
                          {coach.bio}
                        </p>
                      </div>
                      <p className="mt-6 border-t border-white/10 pt-4 text-[11px] text-[#A3A3A3]/80">
                        {coach.certifications}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. HOW IT WORKS */}
        <section className="border-t border-white/10 bg-[#090909] py-24 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="mb-14 text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                Onboarding Journey
              </p>
              <h2 className="font-display text-5xl text-white md:text-7xl">
                HOW IT <span className="text-[#FF5A1F]">WORKS</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
              {ONBOARDING_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="relative border border-white/12 bg-[#141414] p-6"
                >
                  <span className="font-display text-4xl text-[#FF5A1F]">
                    {step.number}
                  </span>
                  <h3 className="font-display mt-4 text-2xl text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. COMMUNITY & TESTIMONIALS (HONEST / ZERO FABRICATED QUOTES) */}
        <section className="border-t border-white/10 bg-[#141414] py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-10">
            <div className="text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                Community
              </p>
              <h2 className="font-display text-5xl text-white md:text-7xl">
                REAL ATHLETES. <span className="text-[#FF5A1F]">ONE TRIBE.</span>
              </h2>
            </div>

            {/* Authentic CrossFit Agni Community Photo */}
            <div className="mt-10 overflow-hidden border border-white/15 bg-[#090909]">
              <img
                src="/images/agni-community-team.jpg"
                alt="CrossFit Agni community and athletes inside the HRBR Layout Bengaluru box"
                loading="lazy"
                className="h-auto w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#1B1B1B] px-6 py-4 text-xs text-[#A3A3A3]">
                <span className="font-semibold uppercase tracking-[0.18em] text-white">
                  CrossFit Agni · HRBR Layout, Bengaluru
                </span>
                <span>Official Community Team Photo</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="border border-white/12 bg-[#1B1B1B] p-8 text-center md:p-10"
                >
                  <p className="text-base italic leading-relaxed text-white/90 md:text-lg">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
                    {t.authorName}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-[#A3A3A3]">
                    {t.roleLabel}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. FINAL CONVERSION CTA */}
        <section className="relative overflow-hidden border-t border-white/10 bg-[#090909] py-28 md:py-36">
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255,90,31,0.45) 0%, transparent 65%)",
            }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-5 text-center md:px-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#FF5A1F]">
              HRBR Layout · Kalyan Nagar · Bengaluru
            </p>
            <h2 className="font-display text-6xl leading-[0.92] text-white md:text-8xl">
              YOUR NEXT CHAPTER
              <span className="block text-[#FF5A1F]">STARTS HERE.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base text-[#A3A3A3] md:text-lg">
              Take the first step toward stronger movement, higher capacity, and
              a disciplined community.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() =>
                  openBooking("trial", "", "", "REQUEST A TRIAL VISIT")
                }
                className="cursor-pointer bg-[#FF5A1F] px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-all hover:bg-[#FF7A32] hover:shadow-[0_0_32px_rgba(255,90,31,0.4)]"
              >
                Request a Trial Visit
              </button>
              <a
                href="#contact"
                className="border border-white/25 px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              >
                Contact Agni
              </a>
            </div>
          </div>
        </section>

        {/* 10.5 SEO FAQ SECTION WITH FAQPage SCHEMA */}
        <FaqSection />

        {/* 11. CONTACT SECTION */}
        <section
          id="contact"
          className="border-t border-white/10 bg-[#141414] py-24 md:py-32"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
                Visit The Box
              </p>
              <h2 className="font-display text-5xl text-white md:text-6xl">
                GET IN <span className="text-[#FF5A1F]">TOUCH</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#A3A3A3]">
                Reach out for membership plans, trial scheduling, or personal
                coaching details. Membership pricing is shared directly based on
                your chosen plan.
              </p>

              <div className="mt-9 space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      Location
                    </p>
                    <p className="mt-1 text-sm text-[#A3A3A3]">
                      {BUSINESS.fullAddress}
                    </p>
                    <a
                      href={BUSINESS.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#FF5A1F] hover:underline"
                    >
                      Open in Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      Phone
                    </p>
                    <div className="mt-1 space-y-1 text-sm text-[#A3A3A3]">
                      <a
                        href={`tel:${settings.primaryPhone.replace(/\s/g, "")}`}
                        className="block hover:text-white"
                      >
                        {settings.primaryPhone}
                      </a>
                      <a
                        href={`tel:${settings.secondaryPhone.replace(/\s/g, "")}`}
                        className="block hover:text-white"
                      >
                        {settings.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      Email
                    </p>
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="mt-1 block text-sm text-[#A3A3A3] hover:text-white"
                    >
                      {settings.contactEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-white/12 bg-[#1B1B1B] p-7 md:p-10">
                <h3 className="font-display text-3xl text-white">
                  SEND AN ENQUIRY
                </h3>

                {cSuccess ? (
                  <div className="mt-6 border border-emerald-500/30 bg-emerald-500/10 p-6">
                    <div className="flex items-center gap-3 text-emerald-400">
                      <CheckCircle2 className="h-6 w-6" />
                      <span className="font-semibold text-white">
                        Enquiry Sent
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#A3A3A3]">{cSuccess}</p>
                    <button
                      type="button"
                      onClick={() => setCSuccess(null)}
                      className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-[#FF5A1F]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInlineSubmit} className="mt-6 space-y-4">
                    <input
                      type="text"
                      name="website"
                      value={cWebsite}
                      onChange={(e) => setCWebsite(e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input
                        required
                        type="text"
                        placeholder="Full Name *"
                        value={cName}
                        onChange={(e) => setCName(e.target.value)}
                        className="border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                      />
                      <input
                        required
                        type="tel"
                        placeholder="Phone Number *"
                        value={cPhone}
                        onChange={(e) => setCPhone(e.target.value)}
                        className="border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                    <input
                      required
                      type="email"
                      placeholder="Email Address *"
                      value={cEmail}
                      onChange={(e) => setCEmail(e.target.value)}
                      className="w-full border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                    />
                    <textarea
                      rows={4}
                      placeholder="Tell us about your goals, preferred batch timing, or questions..."
                      value={cMessage}
                      onChange={(e) => setCMessage(e.target.value)}
                      className="w-full resize-none border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                    />
                    {cError && (
                      <p className="text-xs text-red-400">{cError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={cLoading}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5A1F] py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32] disabled:opacity-60 sm:w-auto sm:px-10"
                    >
                      {cLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                      {cLoading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-7xl px-5 md:px-10">
            <GoogleMapEmbed heightClass="h-[320px] md:h-[380px]" />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#090909] pb-24 pt-14 md:pb-14">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <Link href="/" className="inline-flex items-center">
                <img
                  src="/images/crossfit-agni-logo.jpg"
                  alt="CrossFit Agni"
                  className="h-11 w-auto object-contain mix-blend-screen"
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A3A3A3]">
                {BUSINESS.affiliateStatus}. Functional fitness, strength, and
                conditioning in Kalyan Nagar, Bengaluru.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CrossFit Agni on Instagram"
                  className="inline-flex h-9 items-center gap-2 border border-white/15 px-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:border-[#FF5A1F] hover:text-white"
                >
                  Instagram
                </a>
                <a
                  href={BUSINESS.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CrossFit Agni on X (Twitter)"
                  className="inline-flex h-9 items-center gap-2 border border-white/15 px-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:border-[#FF5A1F] hover:text-white"
                >
                  X / Twitter
                </a>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CrossFit Agni on Facebook"
                  className="inline-flex h-9 items-center gap-2 border border-white/15 px-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#A3A3A3] transition-colors hover:border-[#FF5A1F] hover:text-white"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                Pages
              </h4>
              <ul className="mt-4 space-y-2 text-sm text-[#A3A3A3]">
                <li>
                  <Link href="/" className="hover:text-[#FF5A1F]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/wod" className="hover:text-[#FF5A1F]">
                    WOD &amp; Terminology
                  </Link>
                </li>
                <li>
                  <Link href="/running" className="hover:text-[#FF5A1F]">
                    Running &amp; Endurance
                  </Link>
                </li>
                <li>
                  <Link href="/schedule" className="hover:text-[#FF5A1F]">
                    Schedule
                  </Link>
                </li>
                <li>
                  <Link href="/location" className="hover:text-[#FF5A1F]">
                    Location &amp; Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                Legal &amp; Portal
              </h4>
              <ul className="mt-4 space-y-2 text-sm text-[#A3A3A3]">
                <li>
                  <Link href="/privacy" className="hover:text-[#FF5A1F]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#FF5A1F]">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-[#FF5A1F]">
                    Admin Dashboard
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A3A3A3] sm:flex-row">
            <p>© {new Date().getFullYear()} CrossFit Agni. All rights reserved.</p>
            <p>{BUSINESS.addressLine2}, {BUSINESS.cityStateZip}</p>
          </div>
        </div>
      </footer>

      {/* Program Details Drawer/Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProgram(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-white/15 bg-[#141414] p-7 md:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Close program details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 text-[#A3A3A3] hover:border-[#FF5A1F] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF5A1F]">
                {selectedProgram.subtitle}
              </p>
              <h3 className="font-display mt-1 text-4xl text-white">
                {selectedProgram.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#A3A3A3]">
                {selectedProgram.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-white">
                  Key Training Focus
                </p>
                <ul className="space-y-2.5">
                  {selectedProgram.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-[#A3A3A3]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  const prog = selectedProgram;
                  setSelectedProgram(null);
                  openBooking(
                    prog.slug === "personal-training"
                      ? "personal_training"
                      : "program",
                    "",
                    prog.slug,
                    `ENQUIRE: ${prog.title.toUpperCase()}`
                  );
                }}
                className="mt-8 w-full cursor-pointer bg-[#FF5A1F] py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32]"
              >
                Enquire About {selectedProgram.title}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Booking Modal */}
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={modalConfig.type}
        defaultBatch={modalConfig.batch}
        defaultProgramSlug={modalConfig.programSlug}
        heading={modalConfig.heading}
      />

      {/* Sticky Mobile Action Bar */}
      <MobileActionBar onEnquire={() => openBooking("trial")} />
    </div>
  );
}
