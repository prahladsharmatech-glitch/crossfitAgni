"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, X, AlertCircle } from "lucide-react";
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
  const [mounted, setMounted] = useState(false);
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
    setMounted(true);
  }, []);

  useEffect(() => {
    setEnquiryType(defaultType);
    setPreferredBatch(defaultBatch);
    setProgramSlug(defaultProgramSlug);
    setError(null);
    setSuccess(null);
  }, [isOpen, defaultType, defaultBatch, defaultProgramSlug]);

  // Robust scroll-lock preserving scroll position & preventing layout shift
  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;
    const prevBodyPaddingRight = body.style.paddingRight;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);

    return () => {
      window.removeEventListener("keydown", onEsc);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.width = prevBodyWidth;
      body.style.paddingRight = prevBodyPaddingRight;
      window.scrollTo(0, scrollY);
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

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          data-lenis-prevent
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-4"
          style={{ overscrollBehavior: "contain" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex w-[95%] flex-col overflow-hidden border border-white/15 bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:w-[90%] md:w-full md:max-w-[768px]"
            style={{
              maxHeight: "calc(100dvh - 32px)",
            }}
          >
            {/* Sticky/Fixed Modal Header — never overlaps form or scrolls away */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 bg-[#141414] px-5 py-5 sm:px-8 sm:py-6">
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
                <p className="mt-2 text-xs leading-relaxed text-[#A3A3A3] sm:text-sm">
                  Submit your details below. Our team will reach out directly to
                  confirm trial availability and membership plans.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking form"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-white/15 bg-[#090909] text-[#A3A3A3] transition-colors hover:border-[#FF5A1F] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Independently Scrollable Form Body */}
            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6"
              style={{
                overscrollBehavior: "contain",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {success ? (
                <div className="border border-emerald-500/30 bg-emerald-500/10 p-6 text-center sm:p-8">
                  <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-400" />
                  <p className="mt-3 text-base font-semibold text-white">
                    Request Received
                  </p>
                  <p className="mt-1.5 text-sm text-[#A3A3A3]">{success}</p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 min-h-[48px] cursor-pointer bg-[#FF5A1F] px-8 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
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

                  {/* Full Name — full width */}
                  <div>
                    <label
                      htmlFor="booking-fullName"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-fullName"
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="h-[54px] w-full border border-white/15 bg-[#090909] px-4 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>

                  {/* Phone + Email — 2 columns desktop, stacked mobile */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Phone *
                      </label>
                      <input
                        id="booking-phone"
                        required
                        type="tel"
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="h-[54px] w-full border border-white/15 bg-[#090909] px-4 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Email *
                      </label>
                      <input
                        id="booking-email"
                        required
                        type="email"
                        inputMode="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-[54px] w-full border border-white/15 bg-[#090909] px-4 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Enquiry Type + Preferred Batch — 2 columns desktop, stacked mobile */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-type"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="booking-type"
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
                        className="h-[54px] w-full border border-white/15 bg-[#090909] px-4 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                      >
                        <option value="trial">Trial Session / Visit</option>
                        <option value="membership">Membership Plans</option>
                        <option value="personal_training">
                          Personal Training
                        </option>
                        <option value="program">Program Enquiry</option>
                        <option value="general">General Contact</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-batch"
                        className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                      >
                        Preferred Batch
                      </label>
                      <select
                        id="booking-batch"
                        value={preferredBatch}
                        onChange={(e) => setPreferredBatch(e.target.value)}
                        className="h-[54px] w-full border border-white/15 bg-[#090909] px-4 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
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
                    </div>
                  </div>

                  {/* Goals / Message — full width */}
                  <div>
                    <label
                      htmlFor="booking-message"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]"
                    >
                      Goals or Message
                    </label>
                    <textarea
                      id="booking-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your fitness goals, experience level, or questions..."
                      className="min-h-[112px] w-full resize-y border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2.5 border border-red-500/40 bg-red-500/10 p-3.5 text-xs text-red-300">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex h-[54px] w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5A1F] text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32] disabled:cursor-not-allowed disabled:opacity-60"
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
    </AnimatePresence>,
    document.body
  );
}
