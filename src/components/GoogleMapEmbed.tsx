"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

interface GoogleMapEmbedProps {
  heightClass?: string;
}

// HRBR Layout 1st Block, Subbaiahnapalya, Banaswadi, Bengaluru 560043
const LAT = 13.02047;
const LON = 77.62416;
const BBOX_PAD = 0.008;

export function GoogleMapEmbed({
  heightClass = "h-[360px] md:h-[420px]",
}: GoogleMapEmbedProps) {
  const bbox = `${(LON - BBOX_PAD).toFixed(5)}%2C${(LAT - BBOX_PAD).toFixed(
    5
  )}%2C${(LON + BBOX_PAD).toFixed(5)}%2C${(LAT + BBOX_PAD).toFixed(5)}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${LAT}%2C${LON}`;
  const osmFullUrl = `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LON}#map=16/${LAT}/${LON}`;

  return (
    <div className="w-full overflow-hidden border border-white/12 bg-[#090909]">
      <div className={`relative w-full ${heightClass}`}>
        <iframe
          title="CrossFit Agni — OpenStreetMap Location"
          src={osmEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0 grayscale-[35%] contrast-[1.08] invert-[92%] hue-rotate-180"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#141414] px-5 py-3 text-xs text-[#A3A3A3]">
        <span>
          Map data © OpenStreetMap contributors · HRBR Layout 1st Block,
          Bengaluru 560043
        </span>
        <div className="flex items-center gap-4">
          <a
            href={osmFullUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#FF5A1F]"
          >
            OpenStreetMap
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={BUSINESS.mapsQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#FF5A1F] hover:underline"
          >
            Directions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
