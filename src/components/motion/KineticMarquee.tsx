"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ITEMS = [
  "BUILT THROUGH DISCIPLINE",
  "FORGED IN AGNI",
  "HRBR LAYOUT · BENGALURU",
  "10+ YEARS AFFILIATED",
  "STRENGTH & CONDITIONING",
  "5TO42 RUNNING",
];

export function KineticMarquee() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });

  const xShift = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-[#0d0d0d] py-5 select-none"
    >
      <motion.div
        style={{ x: xShift }}
        className="flex w-max items-center gap-10 whitespace-nowrap will-change-transform"
      >
        {[...ITEMS, ...ITEMS].map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center gap-10">
            <span
              className={`font-display text-3xl tracking-wider md:text-5xl ${
                idx % 2 === 0
                  ? "text-white/90"
                  : "text-transparent [-webkit-text-stroke:1px_rgba(255,90,31,0.7)]"
              }`}
            >
              {text}
            </span>
            <span className="h-2 w-2 rotate-45 bg-[#FF5A1F]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
