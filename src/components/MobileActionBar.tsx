"use client";

import React from "react";
import { CalendarCheck, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

interface MobileActionBarProps {
  onEnquire: () => void;
}

export function MobileActionBar({ onEnquire }: MobileActionBarProps) {
  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#090909]/95 backdrop-blur-md pb-safe md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-white/10">
        <a
          href={`tel:${BUSINESS.phones[0].replace(/\s/g, "")}`}
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 active:bg-white/5"
        >
          <Phone className="h-4 w-4 text-[#FF5A1F]" />
          Call
        </a>
        <a
          href={BUSINESS.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[52px] flex-col items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 active:bg-white/5"
        >
          <MapPin className="h-4 w-4 text-[#FF5A1F]" />
          Directions
        </a>
        <button
          type="button"
          onClick={onEnquire}
          className="flex min-h-[52px] cursor-pointer flex-col items-center justify-center gap-1 bg-[#FF5A1F] text-[10px] font-bold uppercase tracking-[0.14em] text-white active:bg-[#FF7A32]"
        >
          <CalendarCheck className="h-4 w-4" />
          Enquire
        </button>
      </div>
    </nav>
  );
}
