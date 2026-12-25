"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/wod", label: "WOD" },
  { href: "/running", label: "Running" },
  { href: "/schedule", label: "Schedule" },
  { href: "/location", label: "Location" },
];

interface NavbarProps {
  onStartJourney: () => void;
}

export function Navbar({ onStartJourney }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    if (!mobileOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEsc);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[70] transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#090909]/95 py-3.5 backdrop-blur-md"
            : "bg-gradient-to-b from-[#090909]/90 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10">
          {/* AGNI Logo */}
          <Link
            href="/"
            className="group flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
            aria-label="CrossFit Agni Home"
          >
            <img
              src="/images/crossfit-agni-logo.jpg"
              alt="CrossFit Agni"
              className="h-9 w-auto object-contain mix-blend-screen transition-opacity group-hover:opacity-90 md:h-11"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-2 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[#FF5A1F]"
                      : "text-white/85 hover:text-[#FF5A1F]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#FF5A1F]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onStartJourney}
              className="hidden cursor-pointer border border-[#FF5A1F] bg-[#FF5A1F] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#FF7A32] hover:shadow-[0_0_24px_rgba(255,90,31,0.35)] sm:inline-flex"
            >
              Start Your Journey
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-black/40 text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#090909] px-6 pb-10 pt-28 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display block border-b border-white/10 pb-3 text-4xl tracking-wider text-white transition-colors hover:text-[#FF5A1F]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartJourney();
                }}
                className="w-full bg-[#FF5A1F] py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32]"
              >
                Start Your Journey
              </button>
              <p className="text-center text-xs uppercase tracking-widest text-[#A3A3A3]">
                HRBR Layout · Kalyan Nagar · Bengaluru
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
