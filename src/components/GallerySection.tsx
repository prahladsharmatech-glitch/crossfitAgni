"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { GalleryRecord } from "@/lib/db";

interface GallerySectionProps {
  images: GalleryRecord[];
}

export function GallerySection({ images }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const touchStartX = React.useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || selectedIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setSelectedIndex((selectedIndex + 1) % images.length);
      } else {
        setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
      }
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % images.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, images.length]);

  const activeImage =
    selectedIndex !== null ? images[selectedIndex] : undefined;

  return (
    <section
      id="gallery"
      className="border-t border-white/10 bg-[#090909] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
              Training Experience
            </p>
            <h2 className="font-display text-5xl leading-[0.95] text-white md:text-7xl">
              INSIDE THE <span className="text-[#FF5A1F]">BOX</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3]">
            Authentic sessions, community moments, and real CrossFit Agni
            training footage from HRBR Layout, Bengaluru. Click any frame to
            view fullscreen.
          </p>
        </div>

        {/* Featured Authentic Workout Videos */}
        <div className="mb-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="overflow-hidden border border-white/15 bg-[#141414]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
                  Featured Reel 01
                </p>
                <h3 className="font-display text-2xl text-white">
                  LIVE AT CROSSFIT AGNI
                </h3>
              </div>
              <span className="border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Box Footage
              </span>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <video
                src="/videos/agni-workout.mp4"
                poster="/images/agni-community-team.jpg"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="overflow-hidden border border-white/15 bg-[#141414]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
                  Featured Reel 02
                </p>
                <h3 className="font-display text-2xl text-white">
                  TRAINING IN ACTION
                </h3>
              </div>
              <span className="border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Box Footage
              </span>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <video
                src="/videos/agni-workout-2.mp4"
                poster="/images/hero-agni.jpg"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="overflow-hidden border border-white/15 bg-[#141414]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
                  Featured Reel 03
                </p>
                <h3 className="font-display text-2xl text-white">
                  COMMUNITY GRIND
                </h3>
              </div>
              <span className="border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Box Footage
              </span>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <video
                src="/videos/agni-workout-3.mp4"
                poster="/images/training-coaching.jpg"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="overflow-hidden border border-white/15 bg-[#141414]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
                  Featured Reel 04
                </p>
                <h3 className="font-display text-2xl text-white">
                  FORGED TOGETHER
                </h3>
              </div>
              <span className="border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Box Footage
              </span>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <video
                src="/videos/agni-workout-4.mp4"
                poster="/images/agni-community-team.jpg"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
          {images.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.2) }}
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full break-inside-avoid cursor-pointer overflow-hidden border border-white/12 bg-[#141414] text-left transition-colors hover:border-[#FF5A1F]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
            >
              <div className="relative w-full overflow-hidden bg-[#090909]">
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  loading="lazy"
                  className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#141414] px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF5A1F]">
                    {item.category}
                  </p>
                  <h3 className="font-display truncate text-xl text-white">
                    {item.title}
                  </h3>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-black/50 text-white transition-colors group-hover:border-[#FF5A1F] group-hover:bg-[#FF5A1F]">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeImage && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.title}
            onClick={() => setSelectedIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-white/20 bg-black/60 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(
                  (selectedIndex - 1 + images.length) % images.length
                );
              }}
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] md:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-5xl"
            >
              <img
                src={activeImage.imageUrl}
                alt={activeImage.altText}
                className="max-h-[75vh] w-full border border-white/15 object-contain"
              />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5A1F]">
                    {activeImage.category}
                  </p>
                  <p className="font-display text-2xl text-white">
                    {activeImage.title}
                  </p>
                </div>
                <span className="text-xs tracking-widest text-[#A3A3A3]">
                  {selectedIndex + 1} / {images.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % images.length);
              }}
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] md:right-8"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
