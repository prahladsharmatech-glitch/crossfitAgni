"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, X, AlertCircle } from "lucide-react";
import { SCHEDULE_SLOTS } from "@/lib/constants";

export interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: "trial" | "membership" | "personal_training" | "program" | "general";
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
    setEnquiryType(defaultType);
    setPreferredBatch(defaultBatch);
    setProgramSlug(defaultProgramSlug);
    setError(null);
    setSuccess(null);
  }, [isOpen, defaultType, defaultBatch, defaultProgramSlug]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onEsc);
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={heading}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto border border-white/15 bg-[#141414] p-7 md:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking form"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 text-[#A3A3A3] transition-colors hover:border-[#FF5A1F] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF5A1F]">
              CrossFit Agni · HRBR Layout
            </p>
            <h2 className="font-display mt-1 text-4xl text-white md:text-5xl">
              {heading}
            </h2>
            <p className="mt-2 text-sm text-[#A3A3A3]">
              Submit your details below. Our team will reach out directly to
              confirm trial availability and membership plans.
            </p>

            {success ? (
              <div className="mt-8 border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
                <p className="mt-3 text-base font-medium text-white">
                  Request Received
                </p>
                <p className="mt-1 text-sm text-[#A3A3A3]">{success}</p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 bg-[#FF5A1F] px-6 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#FF7A32]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {/* Honeypot */}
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
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Enquiry Type
                    </label>
                    <select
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
                      className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                    >
                      <option value="trial">Trial Session / Visit</option>
                      <option value="membership">Membership Plans</option>
                      <option value="personal_training">Personal Training</option>
                      <option value="program">Program Enquiry</option>
                      <option value="general">General Contact</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Preferred Batch
                    </label>
                    <select
                      value={preferredBatch}
                      onChange={(e) => setPreferredBatch(e.target.value)}
                      className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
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

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                    Goals or Message
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your fitness goals, experience level, or questions..."
                    className="w-full resize-none border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-[#FF5A1F] focus:outline-none"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2 border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5A1F] py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#FF7A32] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {submitting ? "Submitting..." : "Submit Request"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
