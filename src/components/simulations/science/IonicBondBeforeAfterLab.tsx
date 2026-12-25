"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type IonicId = "nacl" | "mgo" | "cacl2" | "mgcl2";

interface IonicConfig {
  id: IonicId;
  formula: string;
  nameBn: string;
  metalSymbol: string;
  metalIon: string;
  metalBeforeConfig: string;
  metalAfterConfig: string;
  metalColor: string;
  metalPropBefore: string;
  nonMetalSymbol: string;
  nonMetalIon: string;
  nonMetalCount: 1 | 2;
  nonMetalBeforeConfig: string;
  nonMetalAfterConfig: string;
  nonMetalColor: string;
  nonMetalPropBefore: string;
  electronsTransferred: 1 | 2;
  productPropAfter: string;
  equation: string;
}

const IONIC_COMPOUNDS: IonicConfig[] = [
  {
    id: "nacl",
    formula: "NaCl",
    nameBn: "সোডিয়াম ক্লোরাইড (খাদ্যলবণ)",
    metalSymbol: "Na",
    metalIon: "Na⁺",
    metalBeforeConfig: "2, 8, 1",
    metalAfterConfig: "2, 8",
    metalColor: "#fb7185",
    metalPropBefore: "নরম ধাতু — পানিতে আগুন ধরে যায়!",
    nonMetalSymbol: "Cl",
    nonMetalIon: "Cl⁻",
    nonMetalCount: 1,
    nonMetalBeforeConfig: "2, 8, 7",
    nonMetalAfterConfig: "2, 8, 8",
    nonMetalColor: "#818cf8",
    nonMetalPropBefore: "সবুজাভ-হলুদ বিষাক্ত গ্যাস!",
    electronsTransferred: 1,
    productPropAfter: "নিরাপদ, সাদা, দানাদার খাদ্যলবণ (উচ্চ গলনাঙ্ক ৮০১°C)!",
    equation: "Na → Na⁺ + e⁻  |  Cl + e⁻ → Cl⁻  ⇒  NaCl",
  },
  {
    id: "mgo",
    formula: "MgO",
    nameBn: "ম্যাগনেসিয়াম অক্সাইড",
    metalSymbol: "Mg",
    metalIon: "Mg²⁺",
    metalBeforeConfig: "2, 8, 2",
    metalAfterConfig: "2, 8",
    metalColor: "#fb923c",
    metalPropBefore: "উজ্জ্বল রূপালি ধাতু (আগুনে জ্বলে)",
    nonMetalSymbol: "O",
    nonMetalIon: "O²⁻",
    nonMetalCount: 1,
    nonMetalBeforeConfig: "2, 6",
    nonMetalAfterConfig: "2, 8",
    nonMetalColor: "#38bdf8",
    nonMetalPropBefore: "বর্ণহীন গ্যাস (দহনে সাহায্য করে)",
    electronsTransferred: 2,
    productPropAfter: "সাদা কঠিন পাউডার, অত্যন্ত উচ্চ গলনাঙ্ক (~২৮৫২°C)!",
    equation: "Mg → Mg²⁺ + 2e⁻  |  O + 2e⁻ → O²⁻  ⇒  MgO",
  },
  {
    id: "cacl2",
    formula: "CaCl₂",
    nameBn: "ক্যালসিয়াম ক্লোরাইড",
    metalSymbol: "Ca",
    metalIon: "Ca²⁺",
    metalBeforeConfig: "2, 8, 8, 2",
    metalAfterConfig: "2, 8, 8",
    metalColor: "#f59e0b",
    metalPropBefore: "সক্রিয় ধাতু (বাতাসে অক্সিডাইজ হয়)",
    nonMetalSymbol: "Cl",
    nonMetalIon: "Cl⁻",
    nonMetalCount: 2,
    nonMetalBeforeConfig: "2, 8, 7",
    nonMetalAfterConfig: "2, 8, 8",
    nonMetalColor: "#818cf8",
    nonMetalPropBefore: "২টি Cl পরমাণু (প্রতিটির ১টি e⁻ কম)",
    electronsTransferred: 2,
    productPropAfter: "সাদা কঠিন লবণ (আর্দ্রতা শোষণকারী — ডেসিক্যান্ট)!",
    equation: "Ca → Ca²⁺ + 2e⁻  |  2Cl + 2e⁻ → 2Cl⁻  ⇒  CaCl₂",
  },
  {
    id: "mgcl2",
    formula: "MgCl₂",
    nameBn: "ম্যাগনেসিয়াম ক্লোরাইড",
    metalSymbol: "Mg",
    metalIon: "Mg²⁺",
    metalBeforeConfig: "2, 8, 2",
    metalAfterConfig: "2, 8",
    metalColor: "#fb923c",
    metalPropBefore: "ধাতু (শেষ স্তরে ২টি বাড়তি e⁻)",
    nonMetalSymbol: "Cl",
    nonMetalIon: "Cl⁻",
    nonMetalCount: 2,
    nonMetalBeforeConfig: "2, 8, 7",
    nonMetalAfterConfig: "2, 8, 8",
    nonMetalColor: "#818cf8",
    nonMetalPropBefore: "২টি Cl পরমাণু (প্রতিটির ১টি e⁻ দরকার)",
    electronsTransferred: 2,
    productPropAfter: "পানিতে সহজে দ্রবণীয় সাদা স্ফটিকাকার লবণ!",
    equation: "Mg → Mg²⁺ + 2e⁻  |  2Cl + 2e⁻ → 2Cl⁻  ⇒  MgCl₂",
  },
];

export function IonicBondBeforeAfterLab() {
  const [idx, setIdx] = useState(0);
  const [after, setAfter] = useState(false);

  const comp = IONIC_COMPOUNDS[idx] ?? IONIC_COMPOUNDS[0];

  const isTwoNonMetals = comp.nonMetalCount === 2;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন · আয়নিক বন্ধনের আগের ও পরের অবস্থা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {comp.formula} — {comp.nameBn}
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setAfter((a) => !a)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors",
            after
              ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
              : "border-sky-400/70 bg-sky-500/20 text-sky-200 hover:bg-sky-500/30"
          )}
        >
          {after ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              আগের অবস্থা দেখাও
            </>
          ) : (
            <>
              বন্ধন গঠন করো (পরের অবস্থা)
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {/* Compound Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {IONIC_COMPOUNDS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setIdx(i);
              setAfter(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition-all",
              i === idx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.formula}
          </button>
        ))}
      </div>

      {/* SVG Stage */}
      <div className="p-4">
        <svg
          viewBox="0 0 460 206"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label={`${comp.nameBn} এর আগের ও পরের অবস্থা`}
        >
          <text
            x={230}
            y={22}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill={after ? "#6ee7b7" : "#fbbf24"}
          >
            {after
              ? `পরের অবস্থা: স্থির বৈদ্যুতিক আকর্ষণে তৈরি হলো ${comp.formula}!`
              : "আগের অবস্থা: আলাদা, নিরপেক্ষ ও অস্থিতিশীল পরমাণু"}
          </text>

          {/* Attraction bonds when formed */}
          {after && !isTwoNonMetals && (
            <line
              x1={164}
              y1={102}
              x2={296}
              y2={102}
              stroke="#fde047"
              strokeWidth={3}
              strokeDasharray="6 4"
            />
          )}
          {after && isTwoNonMetals && (
            <>
              <line
                x1={120}
                y1={102}
                x2={212}
                y2={102}
                stroke="#fde047"
                strokeWidth={2.8}
                strokeDasharray="6 4"
              />
              <line
                x1={248}
                y1={102}
                x2={340}
                y2={102}
                stroke="#fde047"
                strokeWidth={2.8}
                strokeDasharray="6 4"
              />
            </>
          )}

          {/* Layout 1: 1 Metal + 1 Non-metal (NaCl, MgO) */}
          {!isTwoNonMetals ? (
            <>
              {/* Metal */}
              <g
                style={{
                  transform: `translateX(${after ? 36 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={118}
                  cy={102}
                  r={50}
                  fill="none"
                  stroke={after ? "#475569" : comp.metalColor}
                  strokeWidth={after ? 1 : 2}
                  strokeOpacity={after ? 0.25 : 0.9}
                  strokeDasharray={after ? "4 4" : undefined}
                  className="transition-all duration-700"
                />
                <circle
                  cx={118}
                  cy={102}
                  r={34}
                  fill="none"
                  stroke={after ? "#34d399" : "#64748b"}
                  strokeWidth={after ? 2.4 : 1.2}
                  strokeDasharray={after ? undefined : "3 3"}
                  className="transition-all duration-700"
                />
                <circle cx={118} cy={102} r={20} fill={comp.metalColor} />
                <text x={118} y={107} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                  {after ? comp.metalIon : comp.metalSymbol}
                </text>
                <text x={118} y={170} textAnchor="middle" fontSize="10" fill={after ? "#6ee7b7" : "#cbd5e1"}>
                  {after ? `${comp.metalAfterConfig} (স্থিতিশীল)` : `${comp.metalBeforeConfig} (চার্জ 0)`}
                </text>
              </g>

              {/* Non-metal */}
              <g
                style={{
                  transform: `translateX(${after ? -36 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={342}
                  cy={102}
                  r={50}
                  fill="none"
                  stroke={after ? "#34d399" : comp.nonMetalColor}
                  strokeWidth={after ? 2.4 : 2}
                  className="transition-all duration-700"
                />
                <circle
                  cx={342}
                  cy={102}
                  r={34}
                  fill="none"
                  stroke="#64748b"
                  strokeWidth={1.2}
                  strokeDasharray="3 3"
                />
                <circle cx={342} cy={102} r={20} fill={comp.nonMetalColor} />
                <text x={342} y={107} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                  {after ? comp.nonMetalIon : comp.nonMetalSymbol}
                </text>
                <text x={342} y={170} textAnchor="middle" fontSize="10" fill={after ? "#6ee7b7" : "#cbd5e1"}>
                  {after ? `${comp.nonMetalAfterConfig} (স্থিতিশীল)` : `${comp.nonMetalBeforeConfig} (চার্জ 0)`}
                </text>
              </g>

              {/* Flying electron(s) */}
              {Array.from({ length: comp.electronsTransferred }, (_, i) => {
                const oy =
                  comp.electronsTransferred === 1 ? 0 : i === 0 ? -16 : 16;
                return (
                  <g
                    key={i}
                    style={{
                      transform: `translateX(${after ? 88 : 0}px)`,
                      transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <circle
                      cx={168}
                      cy={102 + oy}
                      r={7.5}
                      fill="#fde047"
                      stroke="#0f172a"
                      strokeWidth={1.4}
                    />
                    <text
                      x={168}
                      y={105 + oy}
                      textAnchor="middle"
                      fontSize="7"
                      fontWeight="800"
                      fill="#0f172a"
                    >
                      e⁻
                    </text>
                  </g>
                );
              })}
            </>
          ) : (
            /* Layout 2: 1 Metal (center) + 2 Non-metals (left & right): CaCl₂, MgCl₂ */
            <>
              {/* Left Cl */}
              <g
                style={{
                  transform: `translateX(${after ? 34 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={76}
                  cy={102}
                  r={38}
                  fill="none"
                  stroke={after ? "#34d399" : comp.nonMetalColor}
                  strokeWidth={after ? 2.4 : 2}
                  className="transition-all duration-700"
                />
                <circle cx={76} cy={102} r={19} fill={comp.nonMetalColor} />
                <text x={76} y={107} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fff">
                  {after ? comp.nonMetalIon : comp.nonMetalSymbol}
                </text>
                <text x={76} y={160} textAnchor="middle" fontSize="9.5" fill={after ? "#6ee7b7" : "#cbd5e1"}>
                  {after ? comp.nonMetalAfterConfig : comp.nonMetalBeforeConfig}
                </text>
              </g>

              {/* Center Metal */}
              <g>
                <circle
                  cx={230}
                  cy={102}
                  r={46}
                  fill="none"
                  stroke={after ? "#475569" : comp.metalColor}
                  strokeWidth={after ? 1 : 2}
                  strokeOpacity={after ? 0.22 : 0.9}
                  strokeDasharray={after ? "4 4" : undefined}
                  className="transition-all duration-700"
                />
                <circle
                  cx={230}
                  cy={102}
                  r={32}
                  fill="none"
                  stroke={after ? "#34d399" : "#64748b"}
                  strokeWidth={after ? 2.4 : 1.2}
                  strokeDasharray={after ? undefined : "3 3"}
                  className="transition-all duration-700"
                />
                <circle cx={230} cy={102} r={20} fill={comp.metalColor} />
                <text x={230} y={107} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                  {after ? comp.metalIon : comp.metalSymbol}
                </text>
                <text x={230} y={168} textAnchor="middle" fontSize="9.5" fill={after ? "#6ee7b7" : "#cbd5e1"}>
                  {after ? comp.metalAfterConfig : comp.metalBeforeConfig}
                </text>
              </g>

              {/* Right Cl */}
              <g
                style={{
                  transform: `translateX(${after ? -34 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={384}
                  cy={102}
                  r={38}
                  fill="none"
                  stroke={after ? "#34d399" : comp.nonMetalColor}
                  strokeWidth={after ? 2.4 : 2}
                  className="transition-all duration-700"
                />
                <circle cx={384} cy={102} r={19} fill={comp.nonMetalColor} />
                <text x={384} y={107} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fff">
                  {after ? comp.nonMetalIon : comp.nonMetalSymbol}
                </text>
                <text x={384} y={160} textAnchor="middle" fontSize="9.5" fill={after ? "#6ee7b7" : "#cbd5e1"}>
                  {after ? comp.nonMetalAfterConfig : comp.nonMetalBeforeConfig}
                </text>
              </g>

              {/* Left-flying electron */}
              <g
                style={{
                  transform: `translateX(${after ? -36 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle cx={184} cy={102} r={7} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
                <text x={184} y={105} textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#0f172a">
                  e⁻
                </text>
              </g>

              {/* Right-flying electron */}
              <g
                style={{
                  transform: `translateX(${after ? 36 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle cx={276} cy={102} r={7} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
                <text x={276} y={105} textAnchor="middle" fontSize="6.8" fontWeight="800" fill="#0f172a">
                  e⁻
                </text>
              </g>
            </>
          )}

          <text x={230} y={196} textAnchor="middle" fontSize="10" fill="#94a3b8">
            {comp.equation}
          </text>
        </svg>

        {/* Before vs After Real-World Properties Cards */}
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <div
            className={cn(
              "rounded-xl border p-3 text-xs transition-all",
              !after
                ? "border-amber-400/60 bg-amber-500/10"
                : "border-slate-800 bg-slate-900/50 opacity-75"
            )}
          >
            <div className="mb-1 font-bold text-amber-300">আগের অবস্থা (বিক্রিয়ার আগে)</div>
            <ul className="space-y-1 text-[11px] text-slate-200">
              <li>
                • <strong>{comp.metalSymbol} ({comp.metalBeforeConfig}):</strong>{" "}
                {comp.metalPropBefore}
              </li>
              <li>
                • <strong>{comp.nonMetalSymbol} ({comp.nonMetalBeforeConfig}):</strong>{" "}
                {comp.nonMetalPropBefore}
              </li>
              <li>• উভয় পরমাণু নিরপেক্ষ (চার্জ 0) কিন্তু শেষ স্তর অপূর্ণ ও অস্থিতিশীল!</li>
            </ul>
          </div>

          <div
            className={cn(
              "rounded-xl border p-3 text-xs transition-all",
              after
                ? "border-emerald-400/60 bg-emerald-500/10"
                : "border-slate-800 bg-slate-900/50 opacity-75"
            )}
          >
            <div className="mb-1 font-bold text-emerald-300">পরের অবস্থা (বন্ধনের পরে)</div>
            <ul className="space-y-1 text-[11px] text-slate-200">
              <li>
                • <strong>{comp.metalIon} ({comp.metalAfterConfig})</strong> ও{" "}
                <strong>{comp.nonMetalIon} ({comp.nonMetalAfterConfig})</strong> — সবার অষ্টক পূর্ণ!
              </li>
              <li>• বিপরীত চার্জের আকর্ষণে শক্ত <strong>আয়নিক বন্ধন</strong> তৈরি হয়!</li>
              <li>• <strong>নতুন ধর্ম:</strong> {comp.productPropAfter}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
