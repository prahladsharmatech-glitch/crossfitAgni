"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  const springConfig = { damping: 28, stiffness: 320, mass: 0.4 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);

  useEffect(() => {
    // Desktop fine-pointer only + respect reduced motion
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFine || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest("a, button, [role='button'], input, textarea, select")
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        scale: hovering ? 1.85 : 1,
        borderColor: hovering
          ? "rgba(255, 90, 31, 0.95)"
          : "rgba(255, 255, 255, 0.4)",
        backgroundColor: hovering
          ? "rgba(255, 90, 31, 0.12)"
          : "rgba(0, 0, 0, 0)",
      }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-difference"
    />
  );
}
