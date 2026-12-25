"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Loader2,
  LogOut,
  RefreshCw,
  Save,
  Trash2,
  Users,
  Settings,
  Lock,
} from "lucide-react";

interface Enquiry {
  id: number;
  fullName: string;
  phone: string;
  email: string;
  enquiryType: string;
  preferredBatch: string;
  programSlug: string;
  message: string;
  status: string;
  notes: string;
  createdAt: string;
}

interface SettingsState {
  heroHeadline: string;
  heroSubheadline: string;
  primaryPhone: string;
  secondaryPhone: string;
  contactEmail: string;
  instagramUrl: string;
  facebookUrl: string;
}

const STATUS_OPTIONS = ["new", "contacted", "scheduled", "joined", "archived"];

export default function AdminDashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState("");

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard state
  const [tab, setTab] = useState<"enquiries" | "settings">("enquiries");
  const [statusFilter, setStatusFilter] = useState("all");
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [settings, setSettings] = useState<SettingsState>({
    heroHeadline: "",
    heroSubheadline: "",
    primaryPhone: "",
    secondaryPhone: "",
    contactEmail: "",
    instagramUrl: "",
    facebookUrl: "",
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsNotice, setSettingsNotice] = useState<string | null>(null);

  const fetchDashboardData = async (filter = statusFilter) => {
    setLoadingData(true);
    try {
      const [enqRes, setRes] = await Promise.all([
        fetch(`/api/enquiries?status=${encodeURIComponent(filter)}`),
        fetch("/api/admin/settings"),
      ]);
      if (enqRes.ok) {
        const data = (await enqRes.json()) as { enquiries: Enquiry[] };
        setEnquiries(data.enquiries);
      }
      if (setRes.ok) {
        const data = (await setRes.json()) as { settings: SettingsState };
        setSettings(data.settings);
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/session");
        const data = (await res.json()) as {
          authenticated: boolean;
          user?: { email: string };
        };
        if (data.authenticated) {
          setAuthenticated(true);
          setUserEmail(data.user?.email || "");
          await fetchDashboardData("all");
        }
      } finally {
        setAuthChecked(true);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json()) as {
        error?: string;
        user?: { email: string };
      };
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials");
        return;
      }
      setAuthenticated(true);
      setUserEmail(data.user?.email || loginEmail);
      await fetchDashboardData("all");
    } catch {
      setLoginError("Network error");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setEnquiries([]);
  };

  const handleStatusChange = async (id: number, status: string) => {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsNotice(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setSettingsNotice("Website settings updated successfully.");
      } else {
        setSettingsNotice("Unable to save settings.");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090909] text-white">
        <Loader2 className="h-6 w-6 animate-spin text-[#FF5A1F]" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090909] px-5 text-white">
        <div className="w-full max-w-md border border-white/15 bg-[#141414] p-8 md:p-10">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center border border-[#FF5A1F]/60 bg-[#FF5A1F]/10 text-[#FF5A1F]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-3xl text-white">
                AGNI ADMIN PORTAL
              </h1>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#A3A3A3]">
                Authorized Staff Only
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Admin Email
              </label>
              <input
                required
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@crossfitagni.com"
                className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Password
              </label>
              <input
                required
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-400">{loginError}</p>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FF5A1F] py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#FF7A32] disabled:opacity-60"
            >
              {loginLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              Sign In
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 block text-center text-xs text-[#A3A3A3] hover:text-white"
          >
            ← Back to Public Website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] text-white">
      <header className="border-b border-white/10 bg-[#141414] px-5 py-4 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src="/images/crossfit-agni-logo.jpg"
              alt="CrossFit Agni"
              className="h-9 w-auto object-contain mix-blend-screen"
            />
            <div className="border-l border-white/15 pl-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5A1F]">
                Admin Portal
              </p>
              <p className="text-[11px] text-[#A3A3A3]">{userEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:border-[#FF5A1F]"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-2 border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#A3A3A3] hover:border-red-500 hover:text-red-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10">
        {/* Tabs */}
        <div className="mb-8 flex items-center gap-3 border-b border-white/10 pb-4">
          <button
            type="button"
            onClick={() => setTab("enquiries")}
            className={`inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] ${
              tab === "enquiries"
                ? "bg-[#FF5A1F] text-white"
                : "border border-white/15 bg-[#141414] text-[#A3A3A3] hover:text-white"
            }`}
          >
            <Users className="h-4 w-4" />
            Enquiries ({enquiries.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("settings")}
            className={`inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] ${
              tab === "settings"
                ? "bg-[#FF5A1F] text-white"
                : "border border-white/15 bg-[#141414] text-[#A3A3A3] hover:text-white"
            }`}
          >
            <Settings className="h-4 w-4" />
            Website Settings
          </button>
        </div>

        {tab === "enquiries" ? (
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {["all", ...STATUS_OPTIONS].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setStatusFilter(s);
                      fetchDashboardData(s);
                    }}
                    className={`cursor-pointer border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      statusFilter === s
                        ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF5A1F]"
                        : "border-white/15 text-[#A3A3A3] hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => fetchDashboardData(statusFilter)}
                className="inline-flex cursor-pointer items-center gap-2 border border-white/15 px-4 py-2 text-xs text-[#A3A3A3] hover:text-white"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingData ? "animate-spin" : ""}`} />
                Refresh
              </button>
            </div>

            {enquiries.length === 0 ? (
              <div className="border border-white/10 bg-[#141414] p-12 text-center text-sm text-[#A3A3A3]">
                No enquiries found for this filter.
              </div>
            ) : (
              <div className="overflow-x-auto border border-white/12 bg-[#141414]">
                <table className="w-full min-w-[780px] text-left text-sm">
                  <thead className="border-b border-white/10 bg-[#1B1B1B] text-[10px] font-bold uppercase tracking-[0.2em] text-[#A3A3A3]">
                    <tr>
                      <th className="px-5 py-4">Lead</th>
                      <th className="px-5 py-4">Type / Batch</th>
                      <th className="px-5 py-4">Message</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {enquiries.map((item) => (
                      <tr key={item.id} className="hover:bg-white/[0.02]">
                        <td className="px-5 py-4 align-top">
                          <p className="font-semibold text-white">
                            {item.fullName}
                          </p>
                          <p className="text-xs text-[#A3A3A3]">{item.phone}</p>
                          <p className="text-xs text-[#A3A3A3]">{item.email}</p>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <span className="inline-block border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF5A1F]">
                            {item.enquiryType.replace("_", " ")}
                          </span>
                          {item.preferredBatch && (
                            <p className="mt-1.5 text-xs text-white/80">
                              {item.preferredBatch}
                            </p>
                          )}
                          <p className="mt-1 text-[10px] text-[#A3A3A3]">
                            {item.createdAt}
                          </p>
                        </td>
                        <td className="max-w-xs px-5 py-4 align-top text-xs text-[#A3A3A3]">
                          {item.message || "—"}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <select
                            value={item.status}
                            onChange={(e) =>
                              handleStatusChange(item.id, e.target.value)
                            }
                            className="border border-white/15 bg-[#090909] px-3 py-1.5 text-xs text-white focus:border-[#FF5A1F] focus:outline-none"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-5 py-4 text-right align-top">
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            aria-label="Delete enquiry"
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-white/15 text-[#A3A3A3] hover:border-red-500 hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-2xl space-y-5 border border-white/12 bg-[#141414] p-7 md:p-9"
          >
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Hero Headline
              </label>
              <input
                type="text"
                value={settings.heroHeadline}
                onChange={(e) =>
                  setSettings({ ...settings, heroHeadline: e.target.value })
                }
                className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Hero Subheadline
              </label>
              <textarea
                rows={3}
                value={settings.heroSubheadline}
                onChange={(e) =>
                  setSettings({ ...settings, heroSubheadline: e.target.value })
                }
                className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                  Primary Phone
                </label>
                <input
                  type="text"
                  value={settings.primaryPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, primaryPhone: e.target.value })
                  }
                  className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                  Secondary Phone
                </label>
                <input
                  type="text"
                  value={settings.secondaryPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, secondaryPhone: e.target.value })
                  }
                  className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                Contact Email
              </label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) =>
                  setSettings({ ...settings, contactEmail: e.target.value })
                }
                className="w-full border border-white/15 bg-[#090909] px-4 py-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            {settingsNotice && (
              <p className="text-xs text-emerald-400">{settingsNotice}</p>
            )}

            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex cursor-pointer items-center gap-2 bg-[#FF5A1F] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white hover:bg-[#FF7A32] disabled:opacity-60"
            >
              {savingSettings ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              Save Settings
            </button>
          </form>
        )}
      </main>
    </div>
  );
}
