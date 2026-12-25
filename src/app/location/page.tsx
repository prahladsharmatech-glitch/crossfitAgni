"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { SubpageShell } from "@/components/SubpageShell";
import { GoogleMapEmbed } from "@/components/GoogleMapEmbed";

export default function LocationPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          enquiryType: "general",
          message,
          website,
        }),
      });
      const json = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setError(json.error || "Unable to submit enquiry.");
        return;
      }
      setSuccess(json.message || "Enquiry received! We will respond shortly.");
      setFullName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SubpageShell
      eyebrow="HRBR Layout · Kalyan Nagar · Bengaluru"
      title="LOCATION &"
      accentWord="CONTACT"
      subtitle="Visit CrossFit Agni in Banaswadi / Kalyan Nagar or send us a direct enquiry for membership plans, trial visits, and coaching."
      bgImage="/images/training-coaching.jpg"
    >
      <section className="bg-[#141414] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 md:px-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-white/12 bg-[#1B1B1B] p-7">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    Facility Address
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A3A3]">
                    {BUSINESS.fullAddress}
                  </p>
                  <a
                    href={BUSINESS.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A1F] hover:underline"
                  >
                    Open Directions in Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-white/12 bg-[#1B1B1B] p-7">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    Phone Numbers
                  </h2>
                  <div className="mt-2 space-y-1.5 text-sm text-[#A3A3A3]">
                    {BUSINESS.phones.map((p) => (
                      <a
                        key={p}
                        href={`tel:${p.replace(/\s/g, "")}`}
                        className="block hover:text-white"
                      >
                        {p}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-white/12 bg-[#1B1B1B] p-7">
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#FF5A1F]" />
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                    Email
                  </h2>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="mt-2 block text-sm text-[#A3A3A3] hover:text-white"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="border border-white/12 bg-[#1B1B1B] p-7">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                Follow CrossFit Agni
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  Instagram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BUSINESS.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  X / Twitter
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  Facebook
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-white/12 bg-[#1B1B1B] p-8 md:p-10">
              <h2 className="font-display text-4xl text-white">
                SEND AN ENQUIRY
              </h2>
              <p className="mt-2 text-sm text-[#A3A3A3]">
                Our team responds directly with batch availability and current
                membership options.
              </p>

              {success ? (
                <div className="mt-6 border border-emerald-500/30 bg-emerald-500/10 p-6">
                  <div className="flex items-center gap-3 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                    <span className="font-semibold text-white">
                      Message Received
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#A3A3A3]">{success}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="Full Name *"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                  />
                  <textarea
                    rows={5}
                    placeholder="How can we help? (Trial visit, schedule, membership plans, personal training...)"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full resize-none border border-white/15 bg-[#090909] px-4 py-3.5 text-sm text-white placeholder:text-white/35 focus:border-[#FF5A1F] focus:outline-none"
                  />
                  {error && <p className="text-xs text-red-400">{error}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex cursor-pointer items-center gap-2 bg-[#FF5A1F] px-9 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#FF7A32] disabled:opacity-60"
                  >
                    {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {loading ? "Sending..." : "Send Enquiry"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Embedded Google Map */}
        <div className="mx-auto mt-16 max-w-7xl px-5 md:px-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5A1F]">
                Find Us
              </p>
              <h2 className="font-display mt-1 text-4xl text-white">
                INTERACTIVE <span className="text-[#FF5A1F]">MAP</span>
              </h2>
            </div>
            <a
              href={BUSINESS.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FF5A1F] hover:underline"
            >
              Get Directions
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <GoogleMapEmbed />
        </div>
      </section>
    </SubpageShell>
  );
}
