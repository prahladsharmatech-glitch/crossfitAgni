"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";
import { SCHEDULE_SLOTS } from "@/lib/constants";
import { lockScroll } from "@/lib/scroll-lock";

export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?:
    | "trial"
    | "membership"
    | "personal_training"
    | "program"
    | "general";
  defaultBatch?: string;
  defaultProgramSlug?: string;
  heading?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  defaultType = "trial",
  defaultBatch = "",
  defaultProgramSlug = "",
  heading = "START YOUR JOURNEY",
}: BookingModalProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [enquiryType, setEnquiryType] = useState(defaultType);
  const [preferredBatch, setPreferredBatch] = useState(defaultBatch);
  const [programSlug, setProgramSlug] = useState(defaultProgramSlug);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setEnquiryType(defaultType);
    setPreferredBatch(defaultBatch);
    setProgramSlug(defaultProgramSlug);
    setError(null);
    setSuccess(null);
  }, [isOpen, defaultType, defaultBatch, defaultProgramSlug]);

  // Parents pass inline arrow functions; keep the latest one in a ref so the
  // lifecycle effect below runs once per open instead of on every re-render.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const unlockScroll = lockScroll();
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusFrame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), a[href]'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panelRef.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // iOS Safari can still pan the fixed overlay itself; block any touch
    // gesture that does not originate inside the modal's scroll area.
    const onTouchMove = (e: TouchEvent) => {
      const scrollArea = scrollAreaRef.current;
      if (scrollArea && e.target instanceof Node && scrollArea.contains(e.target)) {
        return;
      }
      if (e.cancelable) e.preventDefault();
    };

    const overlay = overlayRef.current;
    document.addEventListener("keydown", onKeyDown);
    overlay?.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      cancelAnimationFrame(focusFrame);
      document.removeEventListener("keydown", onKeyDown);
      overlay?.removeEventListener("touchmove", onTouchMove);
      unlockScroll();
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          enquiryType,
          preferredBatch,
          programSlug,
          message,
          website,
        }),
      });
      const json = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setError(json.error || "Unable to submit. Please check your details.");
        return;
      }
      setSuccess(
        json.message ||
          "Thank you! Our coaching team will contact you shortly to confirm."
      );
      setFullName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          key="booking-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="booking-modal-overlay fixed inset-x-0 top-0 z-[95] flex items-center justify-center overflow-hidden overscroll-none bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="booking-modal-panel flex min-h-0 flex-col overflow-hidden border border-white/15 bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
          >
            {/* Fixed Non-Scrolling Modal Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-[#141414] px-5 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-7">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF5A1F]">
                  CrossFit Agni · HRBR Layout
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-display mt-1 break-words text-3xl leading-none text-balance text-white sm:text-5xl"
                >
                  {heading}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close booking form"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-[#090909] text-[#A3A3A3] transition-colors hover:border-[#FF5A1F] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Independently Scrollable Modal Content */}
            <div
              ref={scrollAreaRef}
              data-lenis-prevent
              className="booking-modal-scroll min-h-0 flex-1 px-5 py-5 sm:px-8 sm:py-6"
            >
              <p className="text-sm leading-relaxed text-[#A3A3A3]">
                Submit your details below. Our team will reach out directly to
                confirm trial availability and membership plans.
              </p>

              {success ? (
                <div className="mt-6 border border-emerald-500/30 bg-emerald-500/10 p-6 text-center sm:p-8">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-400" />
                  <p className="mt-3 text-base font-semibold text-white">
                    Request Received
                  </p>
                  <p className="mt-1.5 text-sm text-[#A3A3A3]">{success}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 min-h-[48px] cursor-pointer bg-[#FF5A1F] px-8 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Honeypot anti-spam */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <label
                      htmlFor="modal-fullName"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="modal-fullName"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 py-3 text-base text-white sm:text-sm placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-phone"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Phone *
                      </label>
                      <input
                        id="modal-phone"
                        required
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 py-3 text-base text-white sm:text-sm placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="modal-email"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Email *
                      </label>
                      <input
                        id="modal-email"
                        required
                        type="email"
                        inputMode="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 py-3 text-base text-white sm:text-sm placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-enquiryType"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Enquiry Type
                      </label>
                      <div className="relative">
                        <select
                          id="modal-enquiryType"
                          value={enquiryType}
                          onChange={(e) =>
                            setEnquiryType(
                              e.target.value as
                                | "trial"
                                | "membership"
                                | "personal_training"
                                | "program"
                                | "general"
                            )
                          }
                          className="min-h-[52px] w-full appearance-none border border-white/15 bg-[#090909] pl-4 pr-10 text-base text-white sm:text-sm transition-colors focus:border-[#FF5A1F] focus:outline-none"
                        >
                          <option value="trial">Trial Session / Visit</option>
                          <option value="membership">Membership Plans</option>
                          <option value="personal_training">
                            Personal Training
                          </option>
                          <option value="program">Program Enquiry</option>
                          <option value="general">General Contact</option>
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="modal-batch"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Preferred Batch
                      </label>
                      <div className="relative">
                        <select
                          id="modal-batch"
                          value={preferredBatch}
                          onChange={(e) => setPreferredBatch(e.target.value)}
                          className="min-h-[52px] w-full appearance-none border border-white/15 bg-[#090909] pl-4 pr-10 text-base text-white sm:text-sm transition-colors focus:border-[#FF5A1F] focus:outline-none"
                        >
                          <option value="">Flexible / Any batch</option>
                          {SCHEDULE_SLOTS.map((slot) => (
                            <option
                              key={slot.code}
                              value={`${slot.code} (${slot.time})`}
                            >
                              {slot.code} · {slot.time}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A3A3A3]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-message"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                    >
                      Goals or Message
                    </label>
                    <textarea
                      id="modal-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your fitness goals, experience level, or questions..."
                      className="min-h-[112px] w-full resize-y border border-white/15 bg-[#090909] px-4 py-3.5 text-base text-white sm:text-sm placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-300">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="pt-1 pb-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5A1F] text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting && (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      )}
                      {submitting ? "Submitting..." : "Submit Request"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
