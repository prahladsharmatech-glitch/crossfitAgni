"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MagneticButton } from "./motion/MagneticButton";
import { EmberParticles } from "./motion/EmberParticles";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  onStartJourney: () => void;
}

export function HeroSection({
  headline,
  subheadline,
  onStartJourney,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const lines = headline
    .split(".")
    .map((s) => s.trim())
    .filter(Boolean);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 10, y: py * 8 });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#090909]"
    >
      {/* Parallax & Scroll-Zoom Cinematic Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        animate={{ x: -tilt.x * 1.4, rotateX: -tilt.y * 0.15 }}
        transition={{ type: "spring", stiffness: 120, damping: 24 }}
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10 will-change-transform"
      >
        <img
          src="/images/hero-agni.jpg"
          alt="CrossFit Agni athlete preparing beside a loaded barbell in warm orange light"
          className="h-full w-full object-cover object-center brightness-[0.72] contrast-[1.08]"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/60" />
        <div
          className="absolute -right-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-25 blur-[140px]"
          style={{ background: "radial-gradient(circle, #FF5A1F 0%, transparent 70%)" }}
        />
      </motion.div>

      {/* Scroll-linked Giant Watermark Typography */}
      <EmberParticles />
      <motion.div
        style={{ x: watermarkX }}
        className="pointer-events-none absolute bottom-6 right-4 hidden select-none overflow-hidden lg:block"
        aria-hidden="true"
      >
        <span className="font-display text-[15vw] leading-none tracking-tight text-white/[0.035]">
          AGNI
        </span>
      </motion.div>

      {/* Foreground Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-28 md:px-10 md:pt-32"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-3 border border-white/15 bg-black/45 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF5A1F] shadow-[0_0_10px_#FF5A1F]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90">
              Official CrossFit Affiliate · HRBR Layout, Bengaluru
            </span>
          </motion.div>

          {/* Masked Word-by-Word Athletic Headline Reveal */}
          <h1 className="font-display hero-clamp tracking-wide text-white">
            {lines.length >= 2 ? (
              lines.map((line, i) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.14 + i * 0.13,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`relative inline-block ${
                      i === lines.length - 1
                        ? "bg-gradient-to-r from-[#FF5A1F] via-[#FF9B54] to-[#FF5A1F] bg-[length:200%_auto] bg-clip-text text-transparent animate-[pulse_4s_ease-in-out_infinite]"
                        : "text-white"
                    }`}
                  >
                    {line}.
                    {i === lines.length - 1 && (
                      <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.55,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="mt-1 block h-[4px] w-full origin-left bg-gradient-to-r from-[#FF5A1F] via-[#FF7A32] to-transparent shadow-[0_0_20px_rgba(255,90,31,0.75)]"
                      />
                    )}
                  </motion.span>
                </span>
              ))
            ) : (
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {headline}
                </motion.span>
              </span>
            )}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#A3A3A3] md:text-lg"
          >
            {subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <MagneticButton
              onClick={onStartJourney}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 bg-[#FF5A1F] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32] hover:shadow-[0_0_32px_rgba(255,90,31,0.45)]"
            >
              Start Your Journey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>

            <a
              href="#training"
              className="inline-flex items-center justify-center gap-3 border border-white/25 bg-black/30 px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm transition-all hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              Explore Training
            </a>
          </motion.div>

          {/* Verified Snapshot Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.72 }}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/12 pt-7"
          >
            <div>
              <p className="font-display text-3xl text-white md:text-4xl">
                10<span className="text-[#FF5A1F]">+</span>
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
                Years Affiliated
              </p>
            </div>
            <div>
              <p className="font-display text-3xl text-white md:text-4xl">10</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
                Daily Batches
              </p>
            </div>
            <div>
              <p className="font-display text-3xl text-white md:text-4xl">
                ALL
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#A3A3A3]">
                Levels Scalable
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll down to About section"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#A3A3A3] transition-colors hover:text-[#FF5A1F] md:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </a>
    </section>
  );
}
