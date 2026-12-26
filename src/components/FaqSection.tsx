"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Where is CrossFit Agni located in Bengaluru?",
    a: "CrossFit Agni is located at 1st Floor, 2C-738, 2nd Cross Rd, HRBR Layout 1st Block, Subbaiahnapalya, Banaswadi, Kalyan Nagar, Bengaluru, Karnataka 560043.",
  },
  {
    q: "Is CrossFit Agni suitable for beginners?",
    a: "Yes. Every Workout of the Day (WOD) is coach-led and scaled intelligently for weight, reps, and movement complexity—making it safe and effective for complete beginners as well as experienced athletes.",
  },
  {
    q: "What are the daily class batch timings?",
    a: "We run ten hourly batches daily from Monday to Saturday: Morning batches AM1–AM6 (06:00 AM to 12:00 PM) and Evening batches PM1–PM4 (04:00 PM to 08:00 PM).",
  },
  {
    q: "Do you offer personal training and nutrition counseling?",
    a: "Yes. Alongside group CrossFit classes and strength & conditioning, CrossFit Agni offers tailored 1-on-1 personal training and practical nutrition counseling.",
  },
  {
    q: "What is the 5to42 Fire Your Run program?",
    a: "5to42 Fire Your Run is our comprehensive 1:1 running coaching programme designed for 5km, 10km, 21km half-marathon, and 42km full-marathon goals—including custom guidance for complete newbies.",
  },
  {
    q: "How do I check membership plans or book a trial visit?",
    a: "Submit an enquiry through our online booking form or call +91 91088 50776 / +91 80950 78341. Membership options and trial availability are shared directly by our coaching team.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-white/10 bg-[#090909] py-24 md:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-5 md:px-10">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
            Frequently Asked Questions
          </p>
          <h2 className="font-display section-clamp text-white">
            COMMON <span className="text-[#FF5A1F]">QUESTIONS</span>
          </h2>
        </div>

        <div className="divide-y divide-white/10 border border-white/12 bg-[#141414]">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#FF5A1F] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-[#A3A3A3]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
