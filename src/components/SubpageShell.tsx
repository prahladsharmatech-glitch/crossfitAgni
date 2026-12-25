"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { Navbar } from "./Navbar";
import { BookingModal } from "./BookingModal";
import { MobileActionBar } from "./MobileActionBar";

interface SubpageShellProps {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  bgImage?: string;
}

export function SubpageShell({
  children,
  eyebrow,
  title,
  accentWord,
  subtitle,
  bgImage = "/images/hero-agni.jpg",
}: SubpageShellProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <Navbar onStartJourney={() => setModalOpen(true)} />

      {/* Cinematic Subpage Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#090909] pb-20 pt-36 md:pb-24 md:pt-44">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center opacity-25 brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/80 to-[#090909]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#FF5A1F]">
            {eyebrow}
          </p>
          <h1 className="font-display text-6xl leading-[0.94] text-white md:text-8xl">
            {title}{" "}
            {accentWord && <span className="text-[#FF5A1F]">{accentWord}</span>}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A3A3A3] md:text-lg">
            {subtitle}
          </p>
        </div>
      </section>

      <main>{children}</main>

      {/* Shared Footer */}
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
            <p>
              {BUSINESS.addressLine2}, {BUSINESS.cityStateZip}
            </p>
          </div>
        </div>
      </footer>

      <BookingModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <MobileActionBar onEnquire={() => setModalOpen(true)} />
    </div>
  );
}
