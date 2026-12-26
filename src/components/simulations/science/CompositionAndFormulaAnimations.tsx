"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Percent, Sparkles } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Percent Composition Bar Lab (Atom Count % vs Mass %!)                   */
/* -------------------------------------------------------------------------- */

interface ElementPart {
  symbol: string;
  nameBn: string;
  atomicMass: number;
  count: number;
  color: string;
}

interface CompoundComp {
  id: string;
  formula: string;
  nameBn: string;
  molarMass: number;
  note: string;
  parts: ElementPart[];
}

const COMP_DATA: CompoundComp[] = [
  {
    id: "h2o",
    formula: "H₂O",
    nameBn: "পানি",
    molarMass: 18,
    note: "দেখো! পরমাণুর সংখ্যায় H দ্বিগুণ (৬৬.৭%), কিন্তু O-এর ভর H-এর চেয়ে ১৬ গুণ বেশি বলে ভরের হিসাবে O-ই ৮৮.৮৯%!",
    parts: [
      { symbol: "H", nameBn: "হাইড্রোজেন", atomicMass: 1, count: 2, color: "#38bdf8" },
      { symbol: "O", nameBn: "অক্সিজেন", atomicMass: 16, count: 1, color: "#fb7185" },
    ],
  },
  {
    id: "hcl",
    formula: "HCl",
    nameBn: "হাইড্রোজেন ক্লোরাইড",
    molarMass: 36.5,
    note: "H এবং Cl দুটোই ১টি করে (৫০% – ৫০% সংখ্যা), কিন্তু Cl অনেক ভারী (৩৫.৫) বলে ভরের ৯৭.২৬%-ই ক্লোরিন!",
    parts: [
      { symbol: "H", nameBn: "হাইড্রোজেন", atomicMass: 1, count: 1, color: "#38bdf8" },
      { symbol: "Cl", nameBn: "ক্লোরিন", atomicMass: 35.5, count: 1, color: "#34d399" },
    ],
  },
  {
    id: "nacl",
    formula: "NaCl",
    nameBn: "খাদ্যলবণ",
    molarMass: 58.5,
    note: "সংখ্যায় Na ও Cl সমান (১:১), কিন্তু ভর ৩৫.৫ > ২৩ হওয়ায় ক্লোরিনের শতকরা সংযুতি বেশি (৬০.৬৮%)।",
    parts: [
      { symbol: "Na", nameBn: "সোডিয়াম", atomicMass: 23, count: 1, color: "#fbbf24" },
      { symbol: "Cl", nameBn: "ক্লোরিন", atomicMass: 35.5, count: 1, color: "#34d399" },
    ],
  },
  {
    id: "h2so4",
    formula: "H₂SO₄",
    nameBn: "সালফিউরিক এসিড",
    molarMass: 98,
    note: "H₂SO₄-এ মোট ৭টি পরমাণুর মধ্যে ৪টি O, ১টি S, ২টি H। ভরের হিসাবে সব মিলিয়ে ১০০.০০%!",
    parts: [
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
    note: "বন্ধনীর বাইরের ৩ ভেতরের সবার সাথে গুণ হয়: Al = ২টি, S = ১×৩ = ৩টি, O = ৪×৩ = ১২টি!",
    parts: [
      { symbol: "Al", nameBn: "অ্যালুমিনিয়াম", atomicMass: 27, count: 2, color: "#a78bfa" },
      { symbol: "S", nameBn: "সালফার", atomicMass: 32, count: 3, color: "#fbbf24" },
      { symbol: "O", nameBn: "অক্সিজেন", atomicMass: 16, count: 12, color: "#fb7185" },
    ],
  },
];

export function PercentCompositionBarLab() {
  const [idx, setIdx] = useState(0);
  const comp = COMP_DATA[idx] ?? COMP_DATA[0];
  const totalAtoms = comp.parts.reduce((sum, p) => sum + p.count, 0);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-sky-300">
            <Percent className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ১ · শতকরা সংযুতি ভিজ্যুয়ালাইজার
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            পরমাণুর সংখ্যার % আর ভরের % (শতকরা সংযুতি) এক নয় — নিজেই তুলনা করো!
          </h4>
        </div>
        <span className="rounded-lg border border-sky-400/50 bg-sky-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-sky-200">
          M = {comp.molarMass} g/mol
        </span>
      </div>

      {/* Compound Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {COMP_DATA.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === idx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            <span className="font-mono">{item.formula}</span> ({item.nameBn})
          </button>
        ))}
      </div>

      <div className="space-y-4 p-4">
        {/* Stacked Comparison Bar 1: Atom Count % */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-300">
              ক. শুধু পরমাণুর সংখ্যার অনুপাত (মোট {toBanglaDigits(totalAtoms)}টি পরমাণু):
            </span>
            <span className="text-[10px] text-slate-400">এটি শতকরা সংযুতি নয়!</span>
          </div>
          <div className="flex h-8 w-full overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
            {comp.parts.map((p) => {
              const countPct = (p.count / totalAtoms) * 100;
              return (
                <div
                  key={`c-${p.symbol}`}
                  style={{ width: `${countPct}%`, backgroundColor: p.color }}
                  className="flex items-center justify-center text-[10.5px] font-extrabold text-slate-950 transition-all duration-500"
                  title={`${p.symbol}: ${p.count}/${totalAtoms} = ${countPct.toFixed(1)}%`}
                >
                  {countPct >= 14 ? `${p.symbol} (${p.count})` : p.symbol}
                </div>
              );
            })}
          </div>
        </div>

        {/* Stacked Comparison Bar 2: Mass % (Actual Percentage Composition!) */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-emerald-300">
              খ. ভরের শতকরা সংযুতি (১০০ গ্রাম {comp.formula}-এ কার ভর কত গ্রাম?):
            </span>
            <span className="font-mono text-[10.5px] font-bold text-emerald-300">
              মোট = ১০০%
            </span>
          </div>
          <div className="flex h-10 w-full overflow-hidden rounded-lg border border-emerald-400/50 bg-slate-900">
            {comp.parts.map((p) => {
              const massPct = ((p.atomicMass * p.count) / comp.molarMass) * 100;
              return (
                <div
                  key={`m-${p.symbol}`}
                  style={{ width: `${massPct}%`, backgroundColor: p.color }}
                  className="flex items-center justify-center text-[10.5px] font-extrabold text-slate-950 transition-all duration-500"
                  title={`${p.symbol}: ${massPct.toFixed(2)}%`}
                >
                  {massPct >= 13 ? `${p.symbol}: ${massPct.toFixed(1)}%` : ""}
                </div>
              );
            })}
          </div>
        </div>

        {/* Exact Formula Rows */}
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {comp.parts.map((p) => {
            const totalElMass = p.atomicMass * p.count;
            const pct = (totalElMass / comp.molarMass) * 100;
            return (
              <div
                key={`row-${p.symbol}`}
                className="rounded-xl border border-slate-800 bg-slate-900/75 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-bold text-white">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                    {p.nameBn} ({p.symbol})
                  </span>
                  <span className="font-mono text-sm font-extrabold text-emerald-300">
                    {pct.toFixed(2)}%
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-[10.5px] text-slate-300">
                  ({p.atomicMass} × {p.count} × 100) ÷ {comp.molarMass}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-400">
                  ১০০ g যৌগে {p.symbol} আছে ≈ {pct.toFixed(2)} g
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-xs leading-relaxed text-sky-100">
          💡 {comp.note}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Empirical Formula Step-by-Step Solver                                   */
/* -------------------------------------------------------------------------- */

interface EmpRow {
  symbol: string;
  inputLabel: string;
  inputVal: number;
  atomicMass: number;
  moles: number;
  ratio: number;
  finalInt: number;
  color: string;
}

interface EmpProblem {
  id: string;
  title: string;
  subtitle: string;
  smallestMole: number;
  multiplier: number;
  empiricalFormula: string;
  rows: EmpRow[];
  note: string;
}

const EMP_PROBLEMS: EmpProblem[] = [
  {
    id: "h2o",
    title: "পানি (H₂O)",
    subtitle: "H = 11.11%, O = 88.89%",
    smallestMole: 5.556,
    multiplier: 1,
    empiricalFormula: "H₂O",
    rows: [
      { symbol: "H", inputLabel: "11.11%", inputVal: 11.11, atomicMass: 1, moles: 11.11, ratio: 2, finalInt: 2, color: "#38bdf8" },
      { symbol: "O", inputLabel: "88.89%", inputVal: 88.89, atomicMass: 16, moles: 5.556, ratio: 1, finalInt: 1, color: "#fb7185" },
    ],
    note: "সব ভাগফলই পূর্ণসংখ্যা (2 এবং 1) — তাই কোনো সংখ্যা দিয়ে গুণ করতে হলো না!",
  },
  {
    id: "benzene",
    title: "বেনজিন (CH)",
    subtitle: "C = 92.31%, H = 7.69%",
    smallestMole: 7.69,
    multiplier: 1,
    empiricalFormula: "CH",
    rows: [
      { symbol: "C", inputLabel: "92.31%", inputVal: 92.31, atomicMass: 12, moles: 7.693, ratio: 1, finalInt: 1, color: "#a78bfa" },
      { symbol: "H", inputLabel: "7.69%", inputVal: 7.69, atomicMass: 1, moles: 7.69, ratio: 1, finalInt: 1, color: "#38bdf8" },
    ],
    note: "১ থাকলে সংকেতে লিখতে হয় না — তাই C₁H₁ নয়, লিখবে CH!",
  },
  {
    id: "h2so4",
    title: "সালফিউরিক এসিড (H₂SO₄)",
    subtitle: "H = 2.04%, S = 32.65%, O = 65.31%",
    smallestMole: 1.02,
    multiplier: 1,
    empiricalFormula: "H₂SO₄",
    rows: [
      { symbol: "H", inputLabel: "2.04%", inputVal: 2.04, atomicMass: 1, moles: 2.04, ratio: 2, finalInt: 2, color: "#38bdf8" },
      { symbol: "S", inputLabel: "32.65%", inputVal: 32.65, atomicMass: 32, moles: 1.02, ratio: 1, finalInt: 1, color: "#fbbf24" },
      { symbol: "O", inputLabel: "65.31%", inputVal: 65.31, atomicMass: 16, moles: 4.082, ratio: 4, finalInt: 4, color: "#fb7185" },
    ],
    note: "সবচেয়ে ছোট ভাগফল 1.02 (S) দিয়ে তিনটিকেই ভাগ করায় সরাসরি 2 : 1 : 4 পাওয়া গেল!",
  },
  {
    id: "fe2o3",
    title: "ফেরিক অক্সাইড (ভগ্নাংশ ট্রিক ★)",
    subtitle: "Fe = 70%, O = 30%",
    smallestMole: 1.25,
    multiplier: 2,
    empiricalFormula: "Fe₂O₃",
    rows: [
      { symbol: "Fe", inputLabel: "70%", inputVal: 70, atomicMass: 56, moles: 1.25, ratio: 1, finalInt: 2, color: "#fb923c" },
      { symbol: "O", inputLabel: "30%", inputVal: 30, atomicMass: 16, moles: 1.875, ratio: 1.5, finalInt: 3, color: "#fb7185" },
    ],
    note: "দারুণ ট্রিক! ধাপ ২-এ 1.5 এসেছে — কখনোই অর্ধেক পরমাণু হতে পারে না! তাই সবগুলোকে ২ দিয়ে গুণ করে পূর্ণসংখ্যা 2 : 3 বানানো হলো → Fe₂O₃!",
  },
  {
    id: "co2",
    title: "গ্রাম থেকে (CO₂)",
    subtitle: "C = 3 g, O = 8 g",
    smallestMole: 0.25,
    multiplier: 1,
    empiricalFormula: "CO₂",
    rows: [
      { symbol: "C", inputLabel: "3 g", inputVal: 3, atomicMass: 12, moles: 0.25, ratio: 1, finalInt: 1, color: "#a78bfa" },
      { symbol: "O", inputLabel: "8 g", inputVal: 8, atomicMass: 16, moles: 0.5, ratio: 2, finalInt: 2, color: "#fb7185" },
    ],
    note: "শতকরা (%) না দিয়ে সরাসরি গ্রাম দেওয়া থাকলেও নিয়ম হুবহু এক — ভরকে পারমাণবিক ভর দিয়ে ভাগ করে মোলের অনুপাত নাও!",
  },
];

const EMP_STEP_LABELS = [
  "ধাপ ১: পারমাণবিক ভর দিয়ে ভাগ (মোল বের করো)",
  "ধাপ ২: সবচেয়ে ছোট মোল দিয়ে ভাগ",
  "ধাপ ৩: পূর্ণসংখ্যায় রূপান্তর (দরকার হলে গুণ)",
  "ধাপ ৪: স্থূল সংকেত লেখো!",
];

export function EmpiricalFormulaStepLab() {
  const [probIdx, setProbIdx] = useState(3); // Start on Fe₂O₃ so users immediately see the cool ×2 fraction trick!
  const [step, setStep] = useState(0);

  const prob = EMP_PROBLEMS[probIdx] ?? EMP_PROBLEMS[0];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            ইন্টারেক্টিভ ল্যাব ২ · শতকরা সংযুতি → স্থূল সংকেত (ধাপে ধাপে সমাধান)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {prob.title} — {prob.subtitle}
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
          <span className="rounded bg-slate-800 px-2 py-1 font-mono text-[11px] font-bold text-amber-200">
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

      {/* Problem Picker */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {EMP_PROBLEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setProbIdx(i);
              setStep(0);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-all",
              i === probIdx
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.title}
          </button>
        ))}
      </div>

      {/* Step Indicator Strip */}
      <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2 sm:grid-cols-4">
        {EMP_STEP_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-left text-[10px] font-bold leading-tight transition-all",
              i === step
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : i < step
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                  : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Animated Calculation Rows */}
      <div className="space-y-3 p-4">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {prob.rows.map((r) => (
            <div
              key={r.symbol}
              className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/75 p-3"
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-sm font-extrabold text-slate-950"
                  style={{ backgroundColor: r.color }}
                >
                  {r.symbol}
                </span>
                <span className="font-mono text-xs font-bold text-slate-300">
                  {r.inputLabel}
                </span>
              </div>

              <div className="space-y-1 font-mono text-[11px]">
                <div
                  className={cn(
                    "rounded px-2 py-1 transition-all",
                    step === 0
                      ? "bg-amber-500/20 text-amber-100 ring-1 ring-amber-400/50"
                      : "bg-slate-950/60 text-slate-300"
                  )}
                >
                  ১) {r.inputVal} ÷ {r.atomicMass} = <strong>{r.moles}</strong>
                </div>

                {step >= 1 && (
                  <div
                    className={cn(
                      "rounded px-2 py-1 transition-all",
                      step === 1
                        ? "bg-amber-500/20 text-amber-100 ring-1 ring-amber-400/50"
                        : "bg-slate-950/60 text-slate-300"
                    )}
                  >
                    ২) {r.moles} ÷ {prob.smallestMole} = <strong>{r.ratio}</strong>
                  </div>
                )}

                {step >= 2 && (
                  <div
                    className={cn(
                      "rounded px-2 py-1 transition-all",
                      step === 2
                        ? "bg-amber-500/20 text-amber-100 ring-1 ring-amber-400/50"
                        : "bg-slate-950/60 text-slate-300"
                    )}
                  >
                    ৩){" "}
                    {prob.multiplier > 1
                      ? `${r.ratio} × ${prob.multiplier} = ${r.finalInt}`
                      : `পূর্ণসংখ্যা → ${r.finalInt}`}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Final Answer Reveal */}
        {step >= 3 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-400/60 bg-emerald-500/15 px-4 py-3">
            <div>
              <div className="text-[10.5px] font-bold text-emerald-300">
                নির্ণেয় স্থূল সংকেত (১ থাকলে লেখা হয় না!):
              </div>
              <div className="font-mono text-2xl font-extrabold text-white">
                {prob.empiricalFormula}
              </div>
            </div>
            <p className="max-w-[440px] text-xs leading-relaxed text-emerald-100">
              {prob.note}
            </p>
          </div>
        )}

        {step < 3 && (
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-[11px] text-slate-400">
            পরের ধাপে যেতে উপরের <strong className="text-amber-300">ডান অ্যারো (›)</strong> বা ধাপের বাটনে ক্লিক করো!
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Empirical → Molecular Formula Multiplier ("n" Blocks)                   */
/* -------------------------------------------------------------------------- */

interface MolPair {
  id: string;
  nameBn: string;
  empirical: string;
  empMass: number;
  molecular: string;
  molMass: number;
  n: number;
  color: string;
  note: string;
}

const MOL_PAIRS: MolPair[] = [
  {
    id: "benzene",
    nameBn: "বেনজিন",
    empirical: "CH",
    empMass: 13,
    molecular: "C₆H₆",
    molMass: 78,
    n: 6,
    color: "#a78bfa",
    note: "আণবিক ভর (78) স্থূল সংকেতের ভরের (13) ঠিক ৬ গুণ — তাই ৬টি CH ব্লক মিলে তৈরি হয় C₆H₆!",
  },
  {
    id: "glucose",
    nameBn: "গ্লুকোজ",
    empirical: "CH₂O",
    empMass: 30,
    molecular: "C₆H₁₂O₆",
    molMass: 180,
    n: 6,
    color: "#38bdf8",
    note: "১৮০ ÷ ৩০ = ৬ → ৬টি CH₂O একক জোড়া লাগলেই তৈরি হয় গ্লুকোজ (C₆H₁₂O₆)!",
  },
  {
    id: "h2o2",
    nameBn: "হাইড্রোজেন পারঅক্সাইড",
    empirical: "HO",
    empMass: 17,
    molecular: "H₂O₂",
    molMass: 34,
    n: 2,
    color: "#fb7185",
    note: "৩৪ ÷ ১৭ = ২ → (HO)₂ = H₂O₂!",
  },
  {
    id: "ethene",
    nameBn: "ইথিন",
    empirical: "CH₂",
    empMass: 14,
    molecular: "C₂H₄",
    molMass: 28,
    n: 2,
    color: "#fbbf24",
    note: "২৮ ÷ ১৪ = ২ → (CH₂)₂ = C₂H₄!",
  },
  {
    id: "water",
    nameBn: "পানি",
    empirical: "H₂O",
    empMass: 18,
    molecular: "H₂O",
    molMass: 18,
    n: 1,
    color: "#34d399",
    note: "১৮ ÷ ১৮ = ১ → এখানে স্থূল সংকেত ও আণবিক সংকেত দুটোই হুবহু এক (H₂O)!",
  },
];

export function EmpiricalVsMolecularLab() {
  const [idx, setIdx] = useState(0);
  const pair = MOL_PAIRS[idx] ?? MOL_PAIRS[0];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-purple-300">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ৩ · স্থূল সংকেত থেকে আণবিক সংকেত (n গুণিতক!)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            আণবিক সংকেত = (স্থূল সংকেত)ₙ — দেখো কতটি ব্লক জোড়া লেগে আসল অণু হয়!
          </h4>
        </div>
        <span className="rounded-lg border border-purple-400/50 bg-purple-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-purple-200">
          n = {pair.n}
        </span>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {MOL_PAIRS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === idx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.nameBn} (<span className="font-mono">{item.molecular}</span>)
          </button>
        ))}
      </div>

      <div className="space-y-4 p-4">
        {/* Calculation strip */}
        <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-3 text-center">
          <div>
            <div className="text-[10px] text-slate-400">স্থূল সংকেত (ভর)</div>
            <div className="font-mono text-lg font-extrabold text-white">
              {pair.empirical}{" "}
              <span className="text-xs font-semibold text-slate-400">
                ({pair.empMass})
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-purple-400/40 bg-purple-500/15 px-3 py-1 font-mono text-xs font-bold text-purple-200">
            n = {pair.molMass} ÷ {pair.empMass} = {pair.n}
          </div>

          <div>
            <div className="text-[10px] text-slate-400">আণবিক সংকেত (ভর)</div>
            <div className="font-mono text-xl font-extrabold text-emerald-300">
              {pair.molecular}{" "}
              <span className="text-xs font-semibold text-emerald-200/80">
                ({pair.molMass})
              </span>
            </div>
          </div>
        </div>

        {/* Building blocks visual */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: pair.n }, (_, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="flex h-12 min-w-[58px] items-center justify-center rounded-xl border-2 px-2.5 font-mono text-sm font-extrabold text-slate-950 shadow-sm"
                style={{
                  backgroundColor: pair.color,
                  borderColor: "rgba(255,255,255,0.65)",
                }}
              >
                {pair.empirical}
              </div>
              {i < pair.n - 1 && (
                <span className="text-base font-extrabold text-slate-500">+</span>
              )}
            </div>
          ))}
          <span className="px-1 text-lg font-extrabold text-amber-300">=</span>
          <div className="flex h-12 items-center justify-center rounded-xl border-2 border-emerald-400 bg-emerald-500/20 px-4 font-mono text-base font-extrabold text-emerald-200">
            {pair.molecular}
          </div>
        </div>

        <p className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-xs leading-relaxed text-slate-300">
          💡 {pair.note}
        </p>
      </div>
    </div>
  );
}
