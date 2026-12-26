"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Gauge, Layers } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Interactive Limiting Reactant Lab                                       */
/* -------------------------------------------------------------------------- */

interface ReactionDef {
  id: string;
  equation: string;
  label: string;
  r1: { symbol: string; nameBn: string; coeff: number; molarMass: number; color: string; defaultMol: number };
  r2: { symbol: string; nameBn: string; coeff: number; molarMass: number; color: string; defaultMol: number };
  prod: { symbol: string; nameBn: string; coeff: number; molarMass: number; color: string };
}

const REACTIONS: ReactionDef[] = [
  {
    id: "h2o",
    equation: "2H₂ + O₂ → 2H₂O",
    label: "পানি গঠন (2H₂ + O₂)",
    r1: { symbol: "H₂", nameBn: "হাইড্রোজেন", coeff: 2, molarMass: 2, color: "#38bdf8", defaultMol: 4 },
    r2: { symbol: "O₂", nameBn: "অক্সিজেন", coeff: 1, molarMass: 32, color: "#fb7185", defaultMol: 3 },
    prod: { symbol: "H₂O", nameBn: "পানি", coeff: 2, molarMass: 18, color: "#34d399" },
  },
  {
    id: "mgo",
    equation: "2Mg + O₂ → 2MgO",
    label: "ম্যাগনেসিয়াম অক্সাইড (2Mg + O₂)",
    r1: { symbol: "Mg", nameBn: "ম্যাগনেসিয়াম", coeff: 2, molarMass: 24, color: "#fbbf24", defaultMol: 2 },
    r2: { symbol: "O₂", nameBn: "অক্সিজেন", coeff: 1, molarMass: 32, color: "#fb7185", defaultMol: 2 },
    prod: { symbol: "MgO", nameBn: "ম্যাগনেসিয়াম অক্সাইড", coeff: 2, molarMass: 40, color: "#a78bfa" },
  },
  {
    id: "nh3",
    equation: "N₂ + 3H₂ → 2NH₃",
    label: "অ্যামোনিয়া (N₂ + 3H₂)",
    r1: { symbol: "N₂", nameBn: "নাইট্রোজেন", coeff: 1, molarMass: 28, color: "#818cf8", defaultMol: 1 },
    r2: { symbol: "H₂", nameBn: "হাইড্রোজেন", coeff: 3, molarMass: 2, color: "#38bdf8", defaultMol: 6 },
    prod: { symbol: "NH₃", nameBn: "অ্যামোনিয়া", coeff: 2, molarMass: 17, color: "#34d399" },
  },
];

function fmt(n: number): string {
  return String(Number(n.toFixed(2)));
}

export function LimitingReactantLab() {
  const [rxnIdx, setRxnIdx] = useState(0);
  const rxn = REACTIONS[rxnIdx] ?? REACTIONS[0];
  const [m1, setM1] = useState(rxn.r1.defaultMol);
  const [m2, setM2] = useState(rxn.r2.defaultMol);

  const selectRxn = (i: number) => {
    setRxnIdx(i);
    const next = REACTIONS[i] ?? REACTIONS[0];
    setM1(next.r1.defaultMol);
    setM2(next.r2.defaultMol);
  };

  const ratio1 = m1 / rxn.r1.coeff;
  const ratio2 = m2 / rxn.r2.coeff;
  const reactionExtent = Math.min(ratio1, ratio2);

  const limiting: "r1" | "r2" | "both" =
    Math.abs(ratio1 - ratio2) < 0.001 ? "both" : ratio1 < ratio2 ? "r1" : "r2";

  const prodMol = reactionExtent * rxn.prod.coeff;
  const prodMass = prodMol * rxn.prod.molarMass;

  const left1 = Math.max(0, m1 - reactionExtent * rxn.r1.coeff);
  const left2 = Math.max(0, m2 - reactionExtent * rxn.r2.coeff);

  const showProdIcons = Math.min(10, Math.floor(prodMol));
  const showLeft1Icons = Math.min(6, Math.round(left1));
  const showLeft2Icons = Math.min(6, Math.round(left2));

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-amber-300">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ১ · লিমিটিং বিক্রিয়ক (কে আগে শেষ হয়?)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            মোল স্লাইডার বদলে দেখো — কোন বিক্রিয়ক আগে ফুরিয়ে গিয়ে উৎপাদ আটকে দেয়!
          </h4>
        </div>

        <span className="rounded-lg border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-200">
          {rxn.equation}
        </span>
      </div>

      {/* Reaction Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {REACTIONS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectRxn(i)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              i === rxnIdx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Sliders */}
      <div className="grid gap-3 border-b border-slate-800/80 bg-slate-900/45 px-4 py-3 sm:grid-cols-2">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold" style={{ color: rxn.r1.color }}>
              {rxn.r1.nameBn} ({rxn.r1.symbol})
              {limiting === "r1" && (
                <span className="ml-1.5 rounded bg-rose-500/25 px-1.5 py-0.5 text-[9.5px] font-extrabold text-rose-200">
                  লিমিটিং!
                </span>
              )}
            </span>
            <span className="font-mono font-bold text-white">
              {fmt(m1)} mol ({fmt(m1 * rxn.r1.molarMass)} g)
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={6}
            step={1}
            value={m1}
            onChange={(e) => setM1(Number(e.target.value))}
            aria-label={`${rxn.r1.nameBn} মোল সংখ্যা`}
            className="w-full cursor-pointer accent-sky-400"
          />
          <div className="font-mono text-[10px] text-slate-400">
            n ÷ সহগ = {fmt(m1)} ÷ {rxn.r1.coeff} ={" "}
            <strong className="text-slate-200">{fmt(ratio1)}</strong>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold" style={{ color: rxn.r2.color }}>
              {rxn.r2.nameBn} ({rxn.r2.symbol})
              {limiting === "r2" && (
                <span className="ml-1.5 rounded bg-rose-500/25 px-1.5 py-0.5 text-[9.5px] font-extrabold text-rose-200">
                  লিমিটিং!
                </span>
              )}
            </span>
            <span className="font-mono font-bold text-white">
              {fmt(m2)} mol ({fmt(m2 * rxn.r2.molarMass)} g)
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={6}
            step={1}
            value={m2}
            onChange={(e) => setM2(Number(e.target.value))}
            aria-label={`${rxn.r2.nameBn} মোল সংখ্যা`}
            className="w-full cursor-pointer accent-rose-400"
          />
          <div className="font-mono text-[10px] text-slate-400">
            n ÷ সহগ = {fmt(m2)} ÷ {rxn.r2.coeff} ={" "}
            <strong className="text-slate-200">{fmt(ratio2)}</strong>
          </div>
        </div>
      </div>

      {/* Outcome Visual */}
      <div className="grid gap-3 p-4 sm:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-3.5">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
            <span>উৎপন্ন {rxn.prod.nameBn} ({rxn.prod.symbol})</span>
            <span className="font-mono text-sm text-white">
              {fmt(prodMol)} mol ({fmt(prodMass)} g)
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {Array.from({ length: showProdIcons }, (_, i) => (
              <span
                key={i}
                className="rounded-lg px-2 py-1 font-mono text-[10.5px] font-extrabold text-slate-950"
                style={{ backgroundColor: rxn.prod.color }}
              >
                {rxn.prod.symbol}
              </span>
            ))}
            {prodMol > showProdIcons && (
              <span className="rounded-lg bg-slate-800 px-2 py-1 font-mono text-[10px] font-bold text-emerald-200">
                +{fmt(prodMol - showProdIcons)}
              </span>
            )}
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <div className="text-xs font-bold text-amber-300">
            বিক্রিয়া শেষে অবশিষ্ট (অতিরিক্ত বিক্রিয়ক):
          </div>

          {limiting === "both" ? (
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-200">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              কোনো কিছুই অবশিষ্ট নেই! দুটি বিক্রিয়কই একসাথে পুরোপুরি শেষ হয়েছে!
            </div>
          ) : (
            <div className="space-y-1.5 text-xs">
              {left1 > 0.001 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-bold text-white">
                    {rxn.r1.symbol}: {fmt(left1)} mol ({fmt(left1 * rxn.r1.molarMass)} g) অবশিষ্ট
                  </span>
                  {Array.from({ length: showLeft1Icons }, (_, i) => (
                    <span
                      key={i}
                      className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950"
                      style={{ backgroundColor: rxn.r1.color }}
                    >
                      {rxn.r1.symbol}
                    </span>
                  ))}
                </div>
              )}
              {left2 > 0.001 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-bold text-white">
                    {rxn.r2.symbol}: {fmt(left2)} mol ({fmt(left2 * rxn.r2.molarMass)} g) অবশিষ্ট
                  </span>
                  {Array.from({ length: showLeft2Icons }, (_, i) => (
                    <span
                      key={i}
                      className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950"
                      style={{ backgroundColor: rxn.r2.color }}
                    >
                      {rxn.r2.symbol}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Verdict Footer */}
      <div className="flex items-start gap-2 border-t border-slate-800 bg-slate-900/75 px-4 py-2.5 text-xs text-slate-300">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
        <span>
          {limiting === "both"
            ? "দুটি বিক্রিয়কেরই (n ÷ সহগ) অনুপাত সমান — তাই দুজনেই সম্পূর্ণ বিক্রিয়া করে।"
            : limiting === "r1"
              ? `যেহেতু ${rxn.r1.symbol}-এর (n ÷ সহগ = ${fmt(ratio1)}) মান ছোট, তাই ${rxn.r1.nameBn} (${rxn.r1.symbol}) আগে শেষ হয়ে যাবে → এটিই লিমিটিং বিক্রিয়ক!`
              : `যেহেতু ${rxn.r2.symbol}-এর (n ÷ সহগ = ${fmt(ratio2)}) মান ছোট, তাই ${rxn.r2.nameBn} (${rxn.r2.symbol}) আগে শেষ হয়ে যাবে → এটিই লিমিটিং বিক্রিয়ক!`}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Percentage Yield Lab                                                    */
/* -------------------------------------------------------------------------- */

interface YieldExample {
  id: string;
  label: string;
  equation: string;
  reactantText: string;
  productSymbol: string;
  theoreticalG: number;
  defaultActualG: number;
  lossNote: string;
}

const YIELD_EXAMPLES: YieldExample[] = [
  {
    id: "cao",
    label: "CaCO₃ → CaO (চুনাপাথর)",
    equation: "CaCO₃(s) —(Δ)→ CaO(s) + CO₂(g)↑",
    reactantText: "100 g CaCO₃ (1 mol) উত্তপ্ত করলে",
    productSymbol: "CaO",
    theoreticalG: 56,
    defaultActualG: 50.4,
    lossNote: "অসম্পূর্ণ বিয়োজন বা অবিশুদ্ধ চুনাপাথরের কারণে সাধারণত ১০০%-এর কম CaO পাওয়া যায়।",
  },
  {
    id: "mgo",
    label: "2Mg + O₂ → 2MgO",
    equation: "2Mg(s) + O₂(g) → 2MgO(s)",
    reactantText: "24 g Mg (1 mol) পোড়ালে",
    productSymbol: "MgO",
    theoreticalG: 40,
    defaultActualG: 36,
    lossNote: "ধোঁয়া আকারে সামান্য MgO উড়ে যাওয়ায় ও পাত্রে লেগে থাকায় প্রকৃত ভর কমে যায়।",
  },
  {
    id: "h2o",
    label: "2H₂ + O₂ → 2H₂O",
    equation: "2H₂(g) + O₂(g) → 2H₂O(l)",
    reactantText: "4 g H₂ (2 mol) সম্পূর্ণ পোড়ালে",
    productSymbol: "H₂O",
    theoreticalG: 36,
    defaultActualG: 28.8,
    lossNote: "কিছু বাষ্প ঠান্ডা হয়ে সংগ্রহ করার আগে বেরিয়ে গেলে প্রাপ্ত পানির পরিমাণ কমে যায়।",
  },
];

export function PercentYieldLab() {
  const [idx, setIdx] = useState(0);
  const ex = YIELD_EXAMPLES[idx] ?? YIELD_EXAMPLES[0];
  const [actualG, setActualG] = useState(ex.defaultActualG);

  const selectEx = (i: number) => {
    setIdx(i);
    setActualG(YIELD_EXAMPLES[i]?.defaultActualG ?? 50);
  };

  const pct = Math.min(100, Math.round((actualG / ex.theoreticalG) * 1000) / 10);
  const lostG = Math.max(0, ex.theoreticalG - actualG);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-300">
            <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ২ · উৎপাদের শতকরা পরিমাণ (Percentage Yield)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            খাতা-কলমের তাত্ত্বিক উৎপাদ বনাম ল্যাবে প্রাপ্ত প্রকৃত উৎপাদ!
          </h4>
        </div>

        <span className="rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-emerald-200">
          {toBanglaDigits(fmt(pct))}%
        </span>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {YIELD_EXAMPLES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectEx(i)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              i === idx
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-4 p-4">
        {/* Slider */}
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              {ex.reactantText} — ল্যাবে প্রকৃত প্রাপ্ত{" "}
              <strong className="text-white">{ex.productSymbol}</strong>:
            </span>
            <span className="font-mono font-extrabold text-amber-300">
              {fmt(actualG)} g / {ex.theoreticalG} g
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={ex.theoreticalG}
            step={0.4}
            value={actualG}
            onChange={(e) => setActualG(Number(e.target.value))}
            aria-label="প্রকৃত প্রাপ্ত উৎপাদের ভর"
            className="w-full cursor-pointer accent-emerald-400"
          />
        </div>

        {/* Visual Yield Comparison Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-[11px] font-semibold">
            <span className="text-emerald-300">
              প্রাপ্ত উৎপাদ: {fmt(actualG)} g ({fmt(pct)}%)
            </span>
            <span className="text-rose-300">
              অপচয় / অসম্পূর্ণ: {fmt(lostG)} g ({fmt(100 - pct)}%)
            </span>
          </div>
          <div className="flex h-9 w-full overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
            <div
              style={{ width: `${pct}%` }}
              className="flex items-center justify-center bg-emerald-400 text-[11px] font-extrabold text-slate-950 transition-all duration-300"
            >
              {pct >= 18 ? `${fmt(pct)}%` : ""}
            </div>
            <div
              style={{ width: `${Math.max(0, 100 - pct)}%` }}
              className="flex items-center justify-center bg-rose-500/35 text-[10px] font-bold text-rose-200 transition-all duration-300"
            >
              {100 - pct >= 18 ? "ক্ষতি" : ""}
            </div>
          </div>
        </div>

        {/* Live Formula */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/75 px-3.5 py-2.5 text-center font-mono text-xs text-slate-200">
          শতকরা পরিমাণ = (প্রাপ্ত {fmt(actualG)} g ÷ তাত্ত্বিক {ex.theoreticalG} g) × 100% ={" "}
          <strong className="text-sm text-emerald-300">{fmt(pct)}%</strong>
        </div>

        <p className="text-[11px] leading-relaxed text-slate-400">
          💡 <strong>কেন ১০০% হয় না?</strong> {ex.lossNote}
        </p>
      </div>
    </div>
  );
}
