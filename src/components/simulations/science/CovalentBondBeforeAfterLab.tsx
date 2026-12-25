"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type CovalentId = "h2" | "o2" | "n2" | "h2o";

interface CovalentConfig {
  id: CovalentId;
  formula: string;
  nameBn: string;
  bondType: string;
  sharedPairs: 1 | 2 | 3;
  ruleSummary: string;
  equation: string;
  beforeText: string;
  afterText: string;
  colorLeft: string;
  colorRight: string;
  symLeft: string;
  symRight: string;
}

const COVALENT_LIST: CovalentConfig[] = [
  {
    id: "h2",
    formula: "H₂",
    nameBn: "হাইড্রোজেন গ্যাস",
    bondType: "একক বন্ধন (H—H)",
    sharedPairs: 1,
    ruleSummary: "উভয় H-এর ২টি e⁻ → দ্বিত্ব নিয়ম পূর্ণ!",
    equation: "H· + ·H  ⇒  H : H  (H—H)",
    beforeText: "২টি আলাদা H পরমাণু (প্রতিটির ১টি করে e⁻)",
    afterText: "১ জোড়া e⁻ শেয়ার → দুজনেরই ২টি e⁻ পূর্ণ!",
    colorLeft: "#38bdf8",
    colorRight: "#38bdf8",
    symLeft: "H",
    symRight: "H",
  },
  {
    id: "o2",
    formula: "O₂",
    nameBn: "অক্সিজেন গ্যাস",
    bondType: "দ্বি-বন্ধন (O=O)",
    sharedPairs: 2,
    ruleSummary: "উভয় O-এর ৮টি e⁻ → অষ্টক নিয়ম পূর্ণ!",
    equation: "O (2,6) + O (2,6)  ⇒  O=O (২ জোড়া শেয়ার!)",
    beforeText: "২টি আলাদা O পরমাণু (প্রতিটির ২টি e⁻ কম)",
    afterText: "২ জোড়া (৪টি) e⁻ শেয়ার → দুজনেরই ৮টি e⁻ পূর্ণ!",
    colorLeft: "#ef4444",
    colorRight: "#ef4444",
    symLeft: "O",
    symRight: "O",
  },
  {
    id: "n2",
    formula: "N₂",
    nameBn: "নাইট্রোজেন গ্যাস",
    bondType: "ত্রি-বন্ধন (N≡N)",
    sharedPairs: 3,
    ruleSummary: "উভয় N-এর ৮টি e⁻ → অষ্টক নিয়ম পূর্ণ!",
    equation: "N (2,5) + N (2,5)  ⇒  N≡N (৩ জোড়া শেয়ার!)",
    beforeText: "২টি আলাদা N পরমাণু (প্রতিটির ৩টি e⁻ কম)",
    afterText: "৩ জোড়া (৬টি) e⁻ শেয়ার → অত্যন্ত শক্ত বন্ধন!",
    colorLeft: "#6366f1",
    colorRight: "#6366f1",
    symLeft: "N",
    symRight: "N",
  },
  {
    id: "h2o",
    formula: "H₂O",
    nameBn: "পানি",
    bondType: "২টি একক বন্ধন (H—O—H)",
    sharedPairs: 1,
    ruleSummary: "O-এর ৮টি (অষ্টক) ও প্রতিটি H-এর ২টি (দ্বিত্ব) পূর্ণ!",
    equation: "2H (1) + O (2,6)  ⇒  H—O—H",
    beforeText: "১টি O (২টি কম) + ২টি H (১টি করে কম)",
    afterText: "প্রতিটি H-এর সাথে ১ জোড়া করে শেয়ার → পোলার অণু!",
    colorLeft: "#38bdf8",
    colorRight: "#ef4444",
    symLeft: "H",
    symRight: "O",
  },
];

export function CovalentBondBeforeAfterLab() {
  const [idx, setIdx] = useState(0);
  const [shared, setShared] = useState(false);

  const mol = COVALENT_LIST[idx] ?? COVALENT_LIST[0];
  const isWater = mol.id === "h2o";

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন · সমযোজী বন্ধনের আগের ও পরের অবস্থা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {mol.formula} — {mol.nameBn} ({mol.bondType})
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setShared((s) => !s)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors",
            shared
              ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
              : "border-sky-400/70 bg-sky-500/20 text-sky-200 hover:bg-sky-500/30"
          )}
        >
          {shared ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              আগের অবস্থা দেখাও
            </>
          ) : (
            <>
              ইলেকট্রন শেয়ার করাও
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {COVALENT_LIST.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setIdx(i);
              setShared(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === idx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            <span className="font-mono">{item.formula}</span> ({item.bondType.split(" ")[0]})
          </button>
        ))}
      </div>

      {/* SVG Stage */}
      <div className="p-4">
        <svg
          viewBox="0 0 460 202"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label={`${mol.nameBn} সমযোজী বন্ধন অ্যানিমেশন`}
        >
          <text
            x={230}
            y={22}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="700"
            fill={shared ? "#6ee7b7" : "#fbbf24"}
          >
            {shared ? `পরের অবস্থা: ${mol.ruleSummary}` : "আগের অবস্থা: আলাদা অধাতু পরমাণু (সবারই e⁻ দরকার)"}
          </text>

          {!isWater ? (
            <>
              {/* Left Atom */}
              <g
                style={{
                  transform: `translateX(${shared ? 52 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={140}
                  cy={102}
                  r={56}
                  fill={shared ? "rgba(52,211,153,0.1)" : "none"}
                  stroke={shared ? "#34d399" : mol.colorLeft}
                  strokeWidth={2.2}
                />
                <circle cx={140} cy={102} r={19} fill={mol.colorLeft} />
                <text x={140} y={107} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
                  {mol.symLeft}
                </text>
              </g>

              {/* Right Atom */}
              <g
                style={{
                  transform: `translateX(${shared ? -52 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={320}
                  cy={102}
                  r={56}
                  fill={shared ? "rgba(52,211,153,0.1)" : "none"}
                  stroke={shared ? "#34d399" : mol.colorRight}
                  strokeWidth={2.2}
                />
                <circle cx={320} cy={102} r={19} fill={mol.colorRight} />
                <text x={320} y={107} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
                  {mol.symRight}
                </text>
              </g>

              {/* Shared Electron Pairs */}
              {Array.from({ length: mol.sharedPairs }, (_, pairIdx) => {
                const oy =
                  mol.sharedPairs === 1
                    ? 0
                    : mol.sharedPairs === 2
                      ? pairIdx === 0
                        ? -16
                        : 16
                      : (pairIdx - 1) * 19;
                return (
                  <g key={pairIdx}>
                    <circle
                      cx={shared ? 223 : 196}
                      cy={102 + oy}
                      r={6.2}
                      fill="#fde047"
                      stroke="#0f172a"
                      strokeWidth={1.3}
                      className="transition-all duration-700"
                    />
                    <circle
                      cx={shared ? 237 : 264}
                      cy={102 + oy}
                      r={6.2}
                      fill="#22d3ee"
                      stroke="#0f172a"
                      strokeWidth={1.3}
                      className="transition-all duration-700"
                    />
                  </g>
                );
              })}

              {/* Bond bar label underneath */}
              {shared && (
                <text x={230} y={176} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">
                  {mol.bondType} — মোট {mol.sharedPairs * 2}টি ইলেকট্রন ভাগাভাগি!
                </text>
              )}
            </>
          ) : (
            /* Water (H₂O) layout */
            <>
              {/* Center O */}
              <g>
                <circle
                  cx={230}
                  cy={100}
                  r={52}
                  fill={shared ? "rgba(52,211,153,0.1)" : "none"}
                  stroke={shared ? "#34d399" : "#ef4444"}
                  strokeWidth={2.2}
                />
                <circle cx={230} cy={100} r={20} fill="#ef4444" />
                <text x={230} y={105} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
                  O
                </text>
              </g>

              {/* Left H */}
              <g
                style={{
                  transform: `translate(${shared ? 52 : 0}px, ${shared ? -14 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={96}
                  cy={124}
                  r={38}
                  fill={shared ? "rgba(56,189,248,0.12)" : "none"}
                  stroke={shared ? "#34d399" : "#38bdf8"}
                  strokeWidth={2}
                />
                <circle cx={96} cy={124} r={16} fill="#0ea5e9" />
                <text x={96} y={129} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                  H
                </text>
              </g>

              {/* Right H */}
              <g
                style={{
                  transform: `translate(${shared ? -52 : 0}px, ${shared ? -14 : 0}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={364}
                  cy={124}
                  r={38}
                  fill={shared ? "rgba(56,189,248,0.12)" : "none"}
                  stroke={shared ? "#34d399" : "#38bdf8"}
                  strokeWidth={2}
                />
                <circle cx={364} cy={124} r={16} fill="#0ea5e9" />
                <text x={364} y={129} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                  H
                </text>
              </g>

              {/* Shared pairs on left and right overlaps */}
              <circle
                cx={shared ? 182 : 134}
                cy={shared ? 105 : 118}
                r={5.8}
                fill="#fde047"
                stroke="#0f172a"
                strokeWidth={1.2}
                className="transition-all duration-700"
              />
              <circle
                cx={shared ? 190 : 182}
                cy={shared ? 115 : 112}
                r={5.8}
                fill="#22d3ee"
                stroke="#0f172a"
                strokeWidth={1.2}
                className="transition-all duration-700"
              />
              <circle
                cx={shared ? 278 : 326}
                cy={shared ? 105 : 118}
                r={5.8}
                fill="#fde047"
                stroke="#0f172a"
                strokeWidth={1.2}
                className="transition-all duration-700"
              />
              <circle
                cx={shared ? 270 : 278}
                cy={shared ? 115 : 112}
                r={5.8}
                fill="#22d3ee"
                stroke="#0f172a"
                strokeWidth={1.2}
                className="transition-all duration-700"
              />

              {shared && (
                <text x={230} y={176} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">
                  H—O—H : ২টি একক সমযোজী বন্ধন (বাঁকা / কোণী আকৃতি)
                </text>
              )}
            </>
          )}

          <text x={230} y={194} textAnchor="middle" fontSize="10" fill="#94a3b8">
            {mol.equation}
          </text>
        </svg>

        {/* Before vs After Cards */}
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          <div
            className={cn(
              "rounded-xl border p-3 text-xs transition-all",
              !shared
                ? "border-amber-400/60 bg-amber-500/10"
                : "border-slate-800 bg-slate-900/50 opacity-75"
            )}
          >
            <div className="mb-1 font-bold text-amber-300">আগের অবস্থা (শেয়ারের আগে)</div>
            <div className="text-[11px] text-slate-200">{mol.beforeText}</div>
          </div>

          <div
            className={cn(
              "rounded-xl border p-3 text-xs transition-all",
              shared
                ? "border-emerald-400/60 bg-emerald-500/10"
                : "border-slate-800 bg-slate-900/50 opacity-75"
            )}
          >
            <div className="mb-1 font-bold text-emerald-300">পরের অবস্থা (বন্ধনের পরে)</div>
            <div className="text-[11px] text-slate-200">{mol.afterText}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
