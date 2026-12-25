"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  Loader2,
  X,
  AlertCircle,
} from "lucide-react";
import { SCHEDULE_SLOTS } from "@/lib/constants";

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

  // Production-grade scroll lock (preserves scrollY, prevents shift & touch bleed)
  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    const prevBodyStyle = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.position = prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      document.body.style.overflow = prevBodyStyle.overflow;
      document.body.style.paddingRight = prevBodyStyle.paddingRight;
      window.removeEventListener("keydown", onEsc);
      window.scrollTo({ top: scrollY, behavior: "instant" });
    };
  }, [isOpen, onClose]);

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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-hidden bg-black/85 p-3 backdrop-blur-md sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[calc(100dvh-24px)] w-[94%] max-w-[768px] flex-col overflow-hidden border border-white/15 bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.8)] sm:max-h-[calc(100dvh-32px)] sm:w-[90%] md:w-full"
          >
            {/* Fixed Non-Scrolling Modal Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-[#141414] px-5 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-7">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF5A1F]">
                  CrossFit Agni · HRBR Layout
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-display mt-1 text-3xl leading-none text-white sm:text-5xl"
                >
                  {heading}
                </h2>
              </div>
              <button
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
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 [-webkit-overflow-scrolling:touch] sm:px-8 sm:py-6"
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
                      className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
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
                        className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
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
                        className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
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
                          className="min-h-[52px] w-full appearance-none border border-white/15 bg-[#090909] pl-4 pr-10 text-sm text-white transition-colors focus:border-[#FF5A1F] focus:outline-none"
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
                          className="min-h-[52px] w-full appearance-none border border-white/15 bg-[#090909] pl-4 pr-10 text-sm text-white transition-colors focus:border-[#FF5A1F] focus:outline-none"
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
                      className="min-h-[112px] w-full resize-y border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#FF5A1F] focus:outline-none"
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
