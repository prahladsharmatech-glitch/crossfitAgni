"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CinematicIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Show once per browser session
    const seen = sessionStorage.getItem("agni_intro_seen");
    if (seen) return;

    setVisible(true);
    sessionStorage.setItem("agni_intro_seen", "1");

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1550);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#090909]"
          role="dialog"
          aria-label="CrossFit Agni Intro"
        >
          {/* Animated orange light streak */}
          <motion.div
            initial={{ x: "-110%", opacity: 0 }}
            animate={{ x: "110%", opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.15, ease: "easeInOut" }}
            className="pointer-events-none absolute h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF5A1F] to-transparent shadow-[0_0_24px_#FF5A1F]"
          />

          {/* Subtle ambient radial glow */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.25, opacity: 0.35 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
            className="pointer-events-none absolute h-80 w-80 rounded-full blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, #FF5A1F 0%, transparent 70%)",
            }}
          />

          {/* Official logo reveal with SVG arc path draw */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-5 px-6"
          >
            <div className="relative flex items-center justify-center px-8 py-6">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 360 120"
                fill="none"
                aria-hidden="true"
              >
                <motion.rect
                  x="2"
                  y="2"
                  width="356"
                  height="116"
                  stroke="#FF5A1F"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <img
                src="/images/crossfit-agni-logo.jpg"
                alt="CrossFit Agni"
                className="h-14 w-auto object-contain mix-blend-screen sm:h-20"
              />
            </div>
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.45em" }}
              animate={{ opacity: 1, letterSpacing: "0.3em" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[11px] font-semibold uppercase text-[#A3A3A3]"
            >
              HRBR Layout · Bengaluru
            </motion.p>
          </motion.div>

          {/* Skip button */}
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 right-8 cursor-pointer border border-white/15 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A3A3A3] transition-colors hover:border-[#FF5A1F] hover:text-white"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
