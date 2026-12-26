"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Calculator, Dumbbell, Flame } from "lucide-react";

type TabId = "bmi" | "calories" | "orm";

const TABS: { id: TabId; label: string; icon: typeof Calculator }[] = [
  { id: "bmi", label: "BMI Calculator", icon: Calculator },
  { id: "calories", label: "BMR & Daily Calories", icon: Flame },
  { id: "orm", label: "1RM Strength Estimator", icon: Dumbbell },
];

const ACTIVITY_LEVELS = [
  { label: "Sedentary (little/no exercise)", factor: 1.2 },
  { label: "Light (1–3 days/week)", factor: 1.375 },
  { label: "Moderate (3–5 days/week)", factor: 1.55 },
  { label: "Hard (6–7 days/week)", factor: 1.725 },
  { label: "Athlete (2×/day training)", factor: 1.9 },
];

export function FitnessCalculators() {
  const [activeTab, setActiveTab] = useState<TabId>("bmi");

  // BMI State
  const [bmiHeight, setBmiHeight] = useState("172");
  const [bmiWeight, setBmiWeight] = useState("70");

  // BMR / TDEE State
  const [sex, setSex] = useState<"male" | "female">("male");
  const [age, setAge] = useState("27");
  const [calHeight, setCalHeight] = useState("172");
  const [calWeight, setCalWeight] = useState("70");
  const [activityIdx, setActivityIdx] = useState(2);

  // 1RM State
  const [liftWeight, setLiftWeight] = useState("80");
  const [liftReps, setLiftReps] = useState("5");

  const bmiResult = useMemo(() => {
    const h = parseFloat(bmiHeight) / 100;
    const w = parseFloat(bmiWeight);
    if (!h || !w || h <= 0 || w <= 0) return null;
    const bmi = w / (h * h);
    let category = "Normal";
    let color = "text-emerald-400";
    let pct = 50;
    if (bmi < 18.5) {
      category = "Underweight";
      color = "text-sky-400";
      pct = Math.max(6, (bmi / 18.5) * 25);
    } else if (bmi < 25) {
      category = "Healthy Range";
      color = "text-emerald-400";
      pct = 25 + ((bmi - 18.5) / 6.5) * 25;
    } else if (bmi < 30) {
      category = "Overweight";
      color = "text-amber-400";
      pct = 50 + ((bmi - 25) / 5) * 25;
    } else {
      category = "Obese";
      color = "text-red-400";
      pct = Math.min(96, 75 + ((bmi - 30) / 10) * 25);
    }
    return { bmi, category, color, pct };
  }, [bmiHeight, bmiWeight]);

  const calorieResult = useMemo(() => {
    const a = parseFloat(age);
    const h = parseFloat(calHeight);
    const w = parseFloat(calWeight);
    if (!a || !h || !w || a <= 0 || h <= 0 || w <= 0) return null;
    // Mifflin-St Jeor equation
    const bmr =
      sex === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;
    const factor = ACTIVITY_LEVELS[activityIdx]?.factor ?? 1.55;
    const tdee = bmr * factor;
    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      cut: Math.round(tdee - 450),
      bulk: Math.round(tdee + 300),
    };
  }, [sex, age, calHeight, calWeight, activityIdx]);

  const ormResult = useMemo(() => {
    const w = parseFloat(liftWeight);
    const r = parseFloat(liftReps);
    if (!w || !r || w <= 0 || r <= 0 || r > 30) return null;
    // Epley formula
    const oneRm = r === 1 ? w : w * (1 + r / 30);
    return {
      oneRm: Math.round(oneRm),
      zones: [
        { pct: 95, label: "Peak / Max", weight: Math.round(oneRm * 0.95) },
        { pct: 85, label: "Strength", weight: Math.round(oneRm * 0.85) },
        { pct: 75, label: "Hypertrophy", weight: Math.round(oneRm * 0.75) },
        { pct: 65, label: "MetCon / Reps", weight: Math.round(oneRm * 0.65) },
      ],
    };
  }, [liftWeight, liftReps]);

  return (
    <section
      id="calculators"
      className="relative overflow-hidden border-t border-white/10 bg-[#0d0d0d] py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF5A1F]">
              <Activity className="h-3.5 w-3.5" />
              Fitness Mathematics
            </p>
            <h2 className="font-display section-clamp text-white">
              KNOW YOUR <span className="text-[#FF5A1F]">NUMBERS</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A3A3A3]">
            Quick interactive calculators for BMI, daily calorie targets
            (Mifflin–St Jeor), and estimated One-Rep Max (Epley formula).
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex min-h-[46px] cursor-pointer items-center gap-2 border px-5 text-xs font-bold uppercase tracking-[0.16em] transition-all ${
                  isActive
                    ? "border-[#FF5A1F] bg-[#FF5A1F] text-white"
                    : "border-white/15 bg-[#141414] text-[#A3A3A3] hover:border-[#FF5A1F]/60 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div className="border border-white/12 bg-[#141414] p-6 sm:p-8 md:p-10">
          <AnimatePresence mode="wait">
            {activeTab === "bmi" && (
              <motion.div
                key="bmi"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center"
              >
                <div className="space-y-5 md:col-span-6">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      min="100"
                      max="250"
                      value={bmiHeight}
                      onChange={(e) => setBmiHeight(e.target.value)}
                      className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 text-base text-white focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Weight (kg)
                    </label>
                    <input
                      type="number"
                      min="25"
                      max="250"
                      value={bmiWeight}
                      onChange={(e) => setBmiWeight(e.target.value)}
                      className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 text-base text-white focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="border border-white/10 bg-[#090909] p-6 md:col-span-6 md:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                    Your Body Mass Index
                  </p>
                  <p className="font-display mt-2 text-6xl text-white md:text-7xl">
                    {bmiResult ? bmiResult.bmi.toFixed(1) : "—"}
                  </p>
                  {bmiResult && (
                    <>
                      <p
                        className={`mt-1 text-sm font-bold uppercase tracking-[0.16em] ${bmiResult.color}`}
                      >
                        {bmiResult.category}
                      </p>
                      <div className="relative mt-6 h-2.5 w-full overflow-hidden bg-gradient-to-r from-sky-500 via-emerald-500 via-50% to-red-500">
                        <motion.span
                          initial={false}
                          animate={{ left: `${bmiResult.pct}%` }}
                          transition={{
                            type: "spring",
                            stiffness: 220,
                            damping: 24,
                          }}
                          className="absolute top-1/2 h-4 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                        />
                      </div>
                      <div className="mt-2 flex justify-between text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                        <span>&lt;18.5</span>
                        <span>18.5–25</span>
                        <span>25–30</span>
                        <span>30+</span>
                      </div>
                    </>
                  )}
                  <p className="mt-4 text-[11px] leading-relaxed text-[#A3A3A3]/80">
                    Note: BMI is a general screening metric and does not
                    distinguish muscle mass from body fat—especially for
                    strength athletes.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === "calories" && (
              <motion.div
                key="calories"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start"
              >
                <div className="space-y-4 md:col-span-6">
                  <div className="grid grid-cols-2 gap-3">
                    {(["male", "female"] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSex(s)}
                        className={`min-h-[48px] cursor-pointer border text-xs font-bold uppercase tracking-[0.18em] ${
                          sex === s
                            ? "border-[#FF5A1F] bg-[#FF5A1F]/15 text-[#FF5A1F]"
                            : "border-white/15 bg-[#090909] text-[#A3A3A3]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A3A3A3]">
                        Age
                      </label>
                      <input
                        type="number"
                        min="14"
                        max="90"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="min-h-[48px] w-full border border-white/15 bg-[#090909] px-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A3A3A3]">
                        Height (cm)
                      </label>
                      <input
                        type="number"
                        value={calHeight}
                        onChange={(e) => setCalHeight(e.target.value)}
                        className="min-h-[48px] w-full border border-white/15 bg-[#090909] px-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A3A3A3]">
                        Weight (kg)
                      </label>
                      <input
                        type="number"
                        value={calWeight}
                        onChange={(e) => setCalWeight(e.target.value)}
                        className="min-h-[48px] w-full border border-white/15 bg-[#090909] px-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A3A3A3]">
                      Weekly Activity Level
                    </label>
                    <select
                      value={activityIdx}
                      onChange={(e) => setActivityIdx(Number(e.target.value))}
                      className="min-h-[48px] w-full border border-white/15 bg-[#090909] px-3 text-sm text-white focus:border-[#FF5A1F] focus:outline-none"
                    >
                      {ACTIVITY_LEVELS.map((lvl, idx) => (
                        <option key={lvl.label} value={idx}>
                          {lvl.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 md:col-span-6">
                  <div className="border border-white/10 bg-[#090909] p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Resting BMR
                    </p>
                    <p className="font-display mt-1 text-4xl text-white">
                      {calorieResult ? calorieResult.bmr : "—"}
                    </p>
                    <p className="text-[10px] text-[#A3A3A3]">kcal / day</p>
                  </div>
                  <div className="border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#FF5A1F]">
                      Maintenance (TDEE)
                    </p>
                    <p className="font-display mt-1 text-4xl text-white">
                      {calorieResult ? calorieResult.tdee : "—"}
                    </p>
                    <p className="text-[10px] text-[#A3A3A3]">kcal / day</p>
                  </div>
                  <div className="border border-white/10 bg-[#090909] p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Fat Loss Target
                    </p>
                    <p className="font-display mt-1 text-4xl text-sky-400">
                      {calorieResult ? calorieResult.cut : "—"}
                    </p>
                    <p className="text-[10px] text-[#A3A3A3]">~450 deficit</p>
                  </div>
                  <div className="border border-white/10 bg-[#090909] p-5">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Lean Muscle Gain
                    </p>
                    <p className="font-display mt-1 text-4xl text-emerald-400">
                      {calorieResult ? calorieResult.bulk : "—"}
                    </p>
                    <p className="text-[10px] text-[#A3A3A3]">~300 surplus</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "orm" && (
              <motion.div
                key="orm"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center"
              >
                <div className="space-y-5 md:col-span-5">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Weight Lifted (kg)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="500"
                      value={liftWeight}
                      onChange={(e) => setLiftWeight(e.target.value)}
                      className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 text-base text-white focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A3A3A3]">
                      Reps Completed (1–30)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={liftReps}
                      onChange={(e) => setLiftReps(e.target.value)}
                      className="min-h-[52px] w-full border border-white/15 bg-[#090909] px-4 text-base text-white focus:border-[#FF5A1F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="md:col-span-7">
                  <div className="border border-white/10 bg-[#090909] p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]">
                      Estimated One-Rep Max (Epley)
                    </p>
                    <p className="font-display mt-1 text-6xl text-[#FF5A1F]">
                      {ormResult ? `${ormResult.oneRm} KG` : "—"}
                    </p>
                    {ormResult && (
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {ormResult.zones.map((z) => (
                          <div
                            key={z.pct}
                            className="border border-white/10 bg-[#141414] p-3 text-center"
                          >
                            <p className="text-[10px] font-bold text-[#FF5A1F]">
                              {z.pct}%
                            </p>
                            <p className="font-display mt-0.5 text-2xl text-white">
                              {z.weight} kg
                            </p>
                            <p className="text-[9px] uppercase tracking-wider text-[#A3A3A3]">
                              {z.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
