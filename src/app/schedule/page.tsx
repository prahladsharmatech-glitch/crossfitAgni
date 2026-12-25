"use client";

import React, { useState } from "react";
import { Clock } from "lucide-react";
import { SCHEDULE_SLOTS } from "@/lib/constants";
import { SubpageShell } from "@/components/SubpageShell";
import { BookingModal } from "@/components/BookingModal";

export default function SchedulePage() {
  const [filter, setFilter] = useState<"All" | "Morning" | "Evening">("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState("");

  const filtered =
    filter === "All"
      ? SCHEDULE_SLOTS
      : SCHEDULE_SLOTS.filter((s) => s.period === filter);

  return (
    <SubpageShell
      eyebrow="Dawn to Dusk Training"
      title="BATCH"
      accentWord="SCHEDULE"
      subtitle="Ten daily coach-led hourly batches across morning and evening windows at CrossFit Agni, HRBR Layout, Bengaluru."
    >
      <section className="bg-[#141414] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#A3A3A3]">
              Select a batch slot below to request a trial or confirm seat
              availability directly with our coaching team.
            </p>
            <div className="inline-flex border border-white/15 bg-[#090909] p-1">
              {(["All", "Morning", "Evening"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`cursor-pointer px-5 py-2 text-xs font-bold uppercase tracking-[0.16em] ${
                    filter === tab
                      ? "bg-[#FF5A1F] text-white"
                      : "text-[#A3A3A3] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {filtered.map((slot) => (
              <div
                key={slot.code}
                className="flex flex-col justify-between border border-white/12 bg-[#1B1B1B] p-6 transition-colors hover:border-[#FF5A1F]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl text-[#FF5A1F]">
                      {slot.code}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      {slot.period}
                    </span>
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-sm font-medium text-white">
                    <Clock className="h-4 w-4 text-[#FF5A1F]" />
                    {slot.time}
                  </p>
                  <p className="mt-2 text-xs text-[#A3A3A3]">{slot.focus}</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedBatch(`${slot.code} (${slot.time})`);
                    setModalOpen(true);
                  }}
                  className="mt-6 w-full cursor-pointer border border-white/20 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#FF5A1F] hover:bg-[#FF5A1F]"
                >
                  Request Slot
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType="trial"
        defaultBatch={selectedBatch}
        heading="REQUEST BATCH SLOT"
      />
    </SubpageShell>
  );
}
