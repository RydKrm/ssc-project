"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Equal } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface AtomItem {
  symbol: string;
  nameBn: string;
  atomicMass: number;
  count: number;
  countNote?: string;
  color: string;
}

interface WalkthroughCompound {
  id: string;
  formula: string;
  nameBn: string;
  molarMass: number;
  atoms: AtomItem[];
}

const COMPOUNDS: WalkthroughCompound[] = [
  {
    id: "hcl",
    formula: "HCl",
    nameBn: "হাইড্রোজেন ক্লোরাইড",
    molarMass: 36.5,
    atoms: [
      { symbol: "H", nameBn: "হাইড্রোজেন", atomicMass: 1, count: 1, color: "#38bdf8" },
      { symbol: "Cl", nameBn: "ক্লোরিন", atomicMass: 35.5, count: 1, color: "#34d399" },
    ],
  },
  {
    id: "h2o",
    formula: "H₂O",
    nameBn: "পানি",
    molarMass: 18,
    atoms: [
      { symbol: "H", nameBn: "হাইড্রোজেন", atomicMass: 1, count: 2, color: "#38bdf8" },
      { symbol: "O", nameBn: "অক্সিজেন", atomicMass: 16, count: 1, color: "#fb7185" },
    ],
  },
  {
    id: "nacl",
    formula: "NaCl",
    nameBn: "খাদ্যলবণ",
    molarMass: 58.5,
    atoms: [
      { symbol: "Na", nameBn: "সোডিয়াম", atomicMass: 23, count: 1, color: "#fbbf24" },
      { symbol: "Cl", nameBn: "ক্লোরিন", atomicMass: 35.5, count: 1, color: "#34d399" },
    ],
  },
  {
    id: "h2so4",
    formula: "H₂SO₄",
    nameBn: "সালফিউরিক এসিড",
    molarMass: 98,
    atoms: [
      { symbol: "H", nameBn: "হাইড্রোজেন", atomicMass: 1, count: 2, color: "#38bdf8" },
      { symbol: "S", nameBn: "সালফার", atomicMass: 32, count: 1, color: "#fbbf24" },
      { symbol: "O", nameBn: "অক্সিজেন", atomicMass: 16, count: 4, color: "#fb7185" },
    ],
  },
  {
    id: "al2so43",
    formula: "Al₂(SO₄)₃",
    nameBn: "অ্যালুমিনিয়াম সালফেট",
    molarMass: 342,
    atoms: [
      { symbol: "Al", nameBn: "অ্যালুমিনিয়াম", atomicMass: 27, count: 2, color: "#a78bfa" },
      { symbol: "S", nameBn: "সালফার", atomicMass: 32, count: 3, countNote: "১ × ৩ = ৩", color: "#fbbf24" },
      { symbol: "O", nameBn: "অক্সিজেন", atomicMass: 16, count: 12, countNote: "৪ × ৩ = ১২", color: "#fb7185" },
    ],
  },
];

const STEP_TITLES = [
  "ধাপ ১: প্রতিটি মৌল × সংখ্যা",
  "ধাপ ২: মোট আণবিক ভর (M)",
  "ধাপ ৩: ঐকিক নিয়মে ১০০ g-এ",
  "ধাপ ৪: সরাসরি সূত্রে মান!",
];

export function PercentCompositionFormulaWalkthrough() {
  const [compIdx, setCompIdx] = useState(0); // Default to HCl as requested!
  const [step, setStep] = useState(0);
  const [focusAtomIdx, setFocusAtomIdx] = useState(0);

  const comp = COMPOUNDS[compIdx] ?? COMPOUNDS[0];
  const safeAtomIdx = Math.min(focusAtomIdx, comp.atoms.length - 1);
  const focusAtom = comp.atoms[safeAtomIdx] ?? comp.atoms[0];
  const focusMass = focusAtom.atomicMass * focusAtom.count;
  const focusPct = (focusMass / comp.molarMass) * 100;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন · শতকরা সংযুতির সূত্র কীভাবে কাজ করে?
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {comp.formula} ({comp.nameBn}): মৌল × পরমাণু সংখ্যা → ঐকিক নিয়ম → শতকরা সংযুতি!
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={step <= 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            aria-label="আগের ধাপ"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-white hover:border-slate-500 disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="rounded bg-slate-800 px-2 py-1 font-mono text-[11px] font-bold text-sky-200">
            {toBanglaDigits(step + 1)} / ৪
          </span>
          <button
            type="button"
            disabled={step >= 3}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            aria-label="পরের ধাপ"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-white hover:border-slate-500 disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Compound Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {COMPOUNDS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setCompIdx(i);
              setFocusAtomIdx(0);
              setStep(0);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition-all",
              i === compIdx
                ? "border-sky-400 bg-sky-500/20 text-sky-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.formula}
          </button>
        ))}
      </div>

      {/* Step Tabs */}
      <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2 sm:grid-cols-4">
        {STEP_TITLES.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-left text-[10px] font-bold leading-tight transition-all",
              i === step
                ? "border-sky-400 bg-sky-500/20 text-sky-100"
                : i < step
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="space-y-4 p-4">
        {/* Visual Atom Multiplication Strip (Always visible, glows on step 0) */}
        <div
          className={cn(
            "rounded-xl border p-3.5 transition-all duration-300",
            step === 0
              ? "border-sky-400/70 bg-sky-500/8"
              : "border-slate-800 bg-slate-900/50"
          )}
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-bold text-sky-300">
              {comp.formula} অণুকে ভেঙে প্রতিটি মৌলের ভর × পরমাণু সংখ্যা:
            </span>
            <span className="text-[10px] text-slate-400">
              (যেকোনো মৌলে ক্লিক করে তার হিসাব দেখো)
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {comp.atoms.map((atom, i) => {
              const partMass = atom.atomicMass * atom.count;
              const isSelected = i === safeAtomIdx;
              const maxVisualBalls = Math.min(atom.count, 6);

              return (
                <div key={atom.symbol} className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFocusAtomIdx(i)}
                    className={cn(
                      "flex min-w-[126px] cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 px-3 py-2.5 text-center transition-all duration-300",
                      isSelected
                        ? "scale-[1.03] bg-slate-900 shadow-sm"
                        : "border-slate-700 bg-slate-950/70 opacity-85 hover:opacity-100"
                    )}
                    style={{
                      borderColor: isSelected ? atom.color : undefined,
                    }}
                  >
                    <div className="text-[11px] font-bold text-white">
                      {atom.nameBn} ({atom.symbol})
                    </div>

                    {/* Visual atom balls */}
                    <div className="flex flex-wrap items-center justify-center gap-1">
                      {Array.from({ length: maxVisualBalls }, (_, b) => (
                        <span
                          key={b}
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-extrabold text-slate-950"
                          style={{ backgroundColor: atom.color }}
                        >
                          {atom.symbol}
                        </span>
                      ))}
                      {atom.count > 6 && (
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[9px] font-bold text-slate-200">
                          +{toBanglaDigits(atom.count - 6)}
                        </span>
                      )}
                    </div>

                    {/* Explicit Mass × Count formula badge */}
                    <div className="mt-0.5 rounded-md bg-slate-950 px-2 py-1 font-mono text-[11px] font-bold text-amber-200">
                      {atom.atomicMass} × {atom.count} ={" "}
                      <span className="text-white">{partMass}</span>
                    </div>
                    {atom.countNote && (
                      <div className="text-[9.5px] text-slate-400">
                        (সংখ্যা: {atom.countNote})
                      </div>
                    )}
                  </button>

                  {i < comp.atoms.length - 1 && step >= 1 && (
                    <Plus className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                  )}
                </div>
              );
            })}

            {step >= 1 && (
              <>
                <Equal className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <div className="flex min-w-[116px] flex-col items-center justify-center rounded-xl border-2 border-emerald-400 bg-emerald-500/15 px-3 py-3 text-center">
                  <div className="text-[10px] font-bold text-emerald-300">
                    মোট আণবিক ভর (M)
                  </div>
                  <div className="mt-0.5 font-mono text-xl font-extrabold text-white">
                    {comp.molarMass} g
                  </div>
                  <div className="mt-0.5 font-mono text-[9.5px] text-emerald-200/85">
                    {comp.atoms.map((a) => a.atomicMass * a.count).join(" + ")}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Step 3: Live Unitary Method (ঐকিক নিয়ম) */}
        {step >= 2 && (
          <div
            className={cn(
              "space-y-2 rounded-xl border p-3.5 transition-all duration-300",
              step === 2
                ? "border-amber-400/70 bg-amber-500/10"
                : "border-slate-800 bg-slate-900/50"
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-amber-300">
                ঐকিক নিয়মে {focusAtom.nameBn} ({focusAtom.symbol})-এর হিসাব:
              </span>
              <div className="flex gap-1">
                {comp.atoms.map((a, i) => (
                  <button
                    key={a.symbol}
                    type="button"
                    onClick={() => setFocusAtomIdx(i)}
                    className={cn(
                      "cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-bold transition-colors",
                      i === safeAtomIdx
                        ? "border-white bg-white/15 text-white"
                        : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500"
                    )}
                  >
                    {a.symbol} দেখো
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-[11.5px] text-slate-200">
              <div className="rounded-lg bg-slate-950/75 px-3 py-1.5">
                ১) {comp.molarMass} g {comp.formula}-এ {focusAtom.symbol} আছে ={" "}
                <strong style={{ color: focusAtom.color }}>{focusMass} g</strong>
                <span className="ml-1.5 text-[10px] text-slate-400">
                  ({focusAtom.atomicMass} × {focusAtom.count})
                </span>
              </div>
              <div className="rounded-lg bg-slate-950/75 px-3 py-1.5">
                ২) 1 g {comp.formula}-এ {focusAtom.symbol} আছে ={" "}
                <strong style={{ color: focusAtom.color }}>{focusMass}</strong> ÷{" "}
                <strong className="text-emerald-300">{comp.molarMass}</strong> g
              </div>
              <div className="rounded-lg border border-amber-400/40 bg-slate-950 px-3 py-1.5">
                ৩) 100 g {comp.formula}-এ {focusAtom.symbol} আছে = (
                <strong style={{ color: focusAtom.color }}>{focusMass}</strong> ×{" "}
                <strong className="text-amber-300">100</strong>) ÷{" "}
                <strong className="text-emerald-300">{comp.molarMass}</strong> ={" "}
                <strong className="text-white">{focusPct.toFixed(2)} g</strong>!
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Color-coded Formula Slot Mapping + 100% Bar */}
        {step >= 3 && (
          <div className="space-y-3 rounded-xl border border-emerald-400/60 bg-emerald-500/10 p-3.5">
            <div className="text-xs font-bold text-emerald-300">
              ঠিক এই ঐকিক নিয়মটিকেই এক লাইনে লিখলে পাই শতকরা সংযুতির সূত্র:
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg bg-slate-950 px-3 py-3 text-center font-mono text-xs">
              <span className="rounded-md border px-2 py-1 font-bold" style={{ borderColor: focusAtom.color, color: focusAtom.color }}>
                পারমাণবিক ভর ({focusAtom.atomicMass})
              </span>
              <span className="text-slate-400">×</span>
              <span className="rounded-md border px-2 py-1 font-bold" style={{ borderColor: focusAtom.color, color: focusAtom.color }}>
                পরমাণুর সংখ্যা ({focusAtom.count})
              </span>
              <span className="text-slate-400">×</span>
              <span className="rounded-md border border-amber-400/60 px-2 py-1 font-bold text-amber-300">
                100
              </span>
              <span className="text-slate-400">÷</span>
              <span className="rounded-md border border-emerald-400/60 px-2 py-1 font-bold text-emerald-300">
                আণবিক ভর ({comp.molarMass})
              </span>
              <span className="text-slate-400">=</span>
              <span className="rounded-md bg-emerald-500/25 px-2.5 py-1 text-sm font-extrabold text-white">
                {focusPct.toFixed(2)}%
              </span>
            </div>

            {/* Full 100% stacked confirmation */}
            <div className="space-y-1">
              <div className="flex h-7 w-full overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
                {comp.atoms.map((a) => {
                  const pct = ((a.atomicMass * a.count) / comp.molarMass) * 100;
                  return (
                    <div
                      key={a.symbol}
                      style={{ width: `${pct}%`, backgroundColor: a.color }}
                      className="flex items-center justify-center text-[10px] font-extrabold text-slate-950"
                    >
                      {pct >= 14 ? `${a.symbol}: ${pct.toFixed(2)}%` : ""}
                    </div>
                  );
                })}
              </div>
              <div className="text-center font-mono text-[10.5px] text-emerald-200">
                সবগুলো যোগ করে দেখো:{" "}
                {comp.atoms
                  .map((a) => `${a.symbol} ${(((a.atomicMass * a.count) / comp.molarMass) * 100).toFixed(2)}%`)
                  .join(" + ")}{" "}
                = <strong>100.00%</strong>!
              </div>
            </div>
          </div>
        )}

        {step < 3 && (
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-[11px] text-slate-400">
            পরের ধাপে যেতে উপরের{" "}
            <strong className="text-sky-300">ডান অ্যারো (›)</strong> অথবা ধাপের
            বাটনে ক্লিক করো!
          </div>
        )}
      </div>
    </div>
  );
}
