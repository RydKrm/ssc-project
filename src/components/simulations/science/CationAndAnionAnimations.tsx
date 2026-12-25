"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface CationSample {
  symbol: string;
  nameBn: string;
  z: number;
  loseCount: number;
  beforeShells: number[];
  afterShells: number[];
  ionLabel: string;
  equation: string;
  color: string;
}

const CATION_SAMPLES: CationSample[] = [
  {
    symbol: "Na",
    nameBn: "সোডিয়াম",
    z: 11,
    loseCount: 1,
    beforeShells: [2, 8, 1],
    afterShells: [2, 8],
    ionLabel: "Na⁺",
    equation: "Na (2,8,1) → Na⁺ (2,8) + e⁻",
    color: "#fb7185",
  },
  {
    symbol: "Mg",
    nameBn: "ম্যাগনেসিয়াম",
    z: 12,
    loseCount: 2,
    beforeShells: [2, 8, 2],
    afterShells: [2, 8],
    ionLabel: "Mg²⁺",
    equation: "Mg (2,8,2) → Mg²⁺ (2,8) + 2e⁻",
    color: "#fb923c",
  },
  {
    symbol: "Al",
    nameBn: "অ্যালুমিনিয়াম",
    z: 13,
    loseCount: 3,
    beforeShells: [2, 8, 3],
    afterShells: [2, 8],
    ionLabel: "Al³⁺",
    equation: "Al (2,8,3) → Al³⁺ (2,8) + 3e⁻",
    color: "#2dd4bf",
  },
];

export function CationFormationAnimation() {
  const [idx, setIdx] = useState(0);
  const [lost, setLost] = useState(false);

  const sample = CATION_SAMPLES[idx] ?? CATION_SAMPLES[0];
  const electrons = lost ? sample.z - sample.loseCount : sample.z;
  const charge = sample.z - electrons; // positive!

  const cx = 128;
  const cy = 92;
  const rInner1 = 28;
  const rInner2 = 44;
  const rOuter = 64;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-rose-300">
            ইন্টারেক্টিভ অ্যানিমেশন · ক্যাটায়ন (+) গঠন
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ইলেকট্রন ত্যাগ করলে কেন ধনাত্মক (+) চার্জ হয় ও আকার ছোট হয়?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setLost((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-400/70 bg-rose-500/20 px-3 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/30"
        >
          {lost ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : (
            <>
              {toBanglaDigits(sample.loseCount)}টি e⁻ ত্যাগ করাও
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {CATION_SAMPLES.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => {
              setIdx(i);
              setLost(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === idx
                ? "border-rose-400 bg-rose-500/20 text-rose-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol} → {item.ionLabel} ({item.nameBn})
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.2fr_1fr]">
        <svg
          viewBox="0 0 330 192"
          className="mx-auto w-full max-w-[350px]"
          role="img"
          aria-label={`${sample.nameBn} থেকে ${sample.ionLabel} ক্যাটায়ন গঠন`}
        >
          {/* 3rd shell disappears softly after losing outer electrons */}
          <circle
            cx={cx}
            cy={cy}
            r={rOuter}
            fill="none"
            stroke={lost ? "#475569" : sample.color}
            strokeWidth={lost ? 1 : 2}
            strokeOpacity={lost ? 0.2 : 0.9}
            strokeDasharray={lost ? "4 4" : undefined}
            className="transition-all duration-700"
          />

          {/* 2nd shell becomes the new outer stable shell! */}
          <circle
            cx={cx}
            cy={cy}
            r={rInner2}
            fill={lost ? "rgba(52,211,153,0.1)" : "none"}
            stroke={lost ? "#34d399" : "#64748b"}
            strokeWidth={lost ? 2.4 : 1.2}
            strokeDasharray={lost ? undefined : "3 3"}
            className="transition-all duration-700"
          />

          {/* 1st shell */}
          <circle
            cx={cx}
            cy={cy}
            r={rInner1}
            fill="none"
            stroke="#475569"
            strokeWidth={1.1}
            strokeDasharray="3 3"
          />

          {/* 2nd shell 8 electrons */}
          {Array.from({ length: 8 }, (_, i) => {
            const angle = (2 * Math.PI * i) / 8 - Math.PI / 2;
            return (
              <circle
                key={`s2-${i}`}
                cx={cx + rInner2 * Math.cos(angle)}
                cy={cy + rInner2 * Math.sin(angle)}
                r={lost ? 3.2 : 2.3}
                fill={lost ? "#34d399" : "#64748b"}
                className="transition-colors duration-500"
              />
            );
          })}

          {/* Leaving outer electrons */}
          {Array.from({ length: sample.loseCount }, (_, i) => {
            const spreadY =
              sample.loseCount === 1
                ? 0
                : sample.loseCount === 2
                  ? i === 0
                    ? -22
                    : 22
                  : (i - 1) * 26;
            const startAngle =
              sample.loseCount === 1
                ? 0
                : sample.loseCount === 2
                  ? i === 0
                    ? -0.35
                    : 0.35
                  : (i - 1) * 0.45;
            const sx = cx + rOuter * Math.cos(startAngle);
            const sy = cy + rOuter * Math.sin(startAngle);
            const tx = lost ? 268 - sx : 0;
            const ty = lost ? cy + spreadY - sy : 0;

            return (
              <g
                key={`out-${i}`}
                style={{
                  transform: `translate(${tx}px, ${ty}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={sx}
                  cy={sy}
                  r={7.5}
                  fill="#fde047"
                  stroke="#0f172a"
                  strokeWidth={1.4}
                />
                <text
                  x={sx}
                  y={sy + 3}
                  textAnchor="middle"
                  fontSize="7.2"
                  fontWeight="800"
                  fill="#0f172a"
                >
                  e⁻
                </text>
              </g>
            );
          })}

          {/* Nucleus */}
          <circle cx={cx} cy={cy} r={19} fill={sample.color} />
          <text x={cx} y={cy - 1} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fff">
            {lost ? sample.ionLabel : sample.symbol}
          </text>
          <text x={cx} y={cy + 10} textAnchor="middle" fontSize="7.5" fill="#fff">
            +{sample.z}p
          </text>

          <text x={165} y={180} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {lost
              ? `৩য় স্তর খালি হয়ে গেছে → ${sample.ionLabel} এর আকার মূল পরমাণুর চেয়ে ছোট!`
              : `বিন্যাস: ${sample.beforeShells.join(", ")} (মোট চার্জ = 0)`}
          </text>
        </svg>

        {/* Live Proton vs Electron Scoreboard */}
        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <div className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-2.5 py-1.5 font-mono text-[11px] font-bold text-rose-200">
            {sample.equation}
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-emerald-500/15 p-2">
              <div className="text-[9.5px] text-emerald-300">প্রোটন (+)</div>
              <div className="font-mono text-base font-extrabold text-white">
                +{sample.z}
              </div>
            </div>
            <div className="rounded-lg bg-sky-500/15 p-2">
              <div className="text-[9.5px] text-sky-300">ইলেকট্রন (−)</div>
              <div className="font-mono text-base font-extrabold text-white">
                −{electrons}
              </div>
            </div>
            <div
              className={cn(
                "rounded-lg p-2",
                charge > 0 ? "bg-rose-500/25 ring-1 ring-rose-400/60" : "bg-slate-800"
              )}
            >
              <div className="text-[9.5px] text-rose-200">মোট চার্জ</div>
              <div className="font-mono text-base font-extrabold text-white">
                {charge > 0 ? `+${charge}` : "0"}
              </div>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-300">
            {lost
              ? `প্রোটন (+${sample.z}) কিন্তু কমেনি, কেবল ইলেকট্রন কমে −${electrons} হয়েছে! তাই (+${sample.z}) + (−${electrons}) = +${charge} → ধনাত্মক ক্যাটায়ন (${sample.ionLabel})!`
              : "এখন প্রোটন আর ইলেকট্রন সমান বলে পরমাণুটি নিরপেক্ষ (চার্জ ০)।"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Anion Formation Animation                                                  */
/* -------------------------------------------------------------------------- */

interface AnionSample {
  symbol: string;
  nameBn: string;
  z: number;
  gainCount: number;
  beforeShells: number[];
  afterShells: number[];
  ionLabel: string;
  equation: string;
  color: string;
}

const ANION_SAMPLES: AnionSample[] = [
  {
    symbol: "Cl",
    nameBn: "ক্লোরিন",
    z: 17,
    gainCount: 1,
    beforeShells: [2, 8, 7],
    afterShells: [2, 8, 8],
    ionLabel: "Cl⁻",
    equation: "Cl (2,8,7) + e⁻ → Cl⁻ (2,8,8)",
    color: "#818cf8",
  },
  {
    symbol: "O",
    nameBn: "অক্সিজেন",
    z: 8,
    gainCount: 2,
    beforeShells: [2, 6],
    afterShells: [2, 8],
    ionLabel: "O²⁻",
    equation: "O (2,6) + 2e⁻ → O²⁻ (2,8)",
    color: "#38bdf8",
  },
  {
    symbol: "N",
    nameBn: "নাইট্রোজেন",
    z: 7,
    gainCount: 3,
    beforeShells: [2, 5],
    afterShells: [2, 8],
    ionLabel: "N³⁻",
    equation: "N (2,5) + 3e⁻ → N³⁻ (2,8)",
    color: "#2dd4bf",
  },
];

export function AnionFormationAnimation() {
  const [idx, setIdx] = useState(0);
  const [gained, setGained] = useState(false);

  const sample = ANION_SAMPLES[idx] ?? ANION_SAMPLES[0];
  const electrons = gained ? sample.z + sample.gainCount : sample.z;
  const charge = sample.z - electrons; // negative!

  const cx = 128;
  const cy = 92;
  const outerR = gained ? 66 : 58; // Slight visual expansion on anion!
  const beforeOuter = sample.beforeShells[sample.beforeShells.length - 1];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-cyan-300">
            ইন্টারেক্টিভ অ্যানিমেশন · অ্যানায়ন (−) গঠন
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ইলেকট্রন গ্রহণ করলে কেন ঋণাত্মক (−) চার্জ হয় ও আকার বড় হয়?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setGained((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/70 bg-cyan-500/20 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30"
        >
          {gained ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : (
            <>
              ← {toBanglaDigits(sample.gainCount)}টি e⁻ গ্রহণ করাও
            </>
          )}
        </button>
      </div>

      {/* Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {ANION_SAMPLES.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => {
              setIdx(i);
              setGained(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === idx
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol} → {item.ionLabel} ({item.nameBn})
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.2fr_1fr]">
        <svg
          viewBox="0 0 330 192"
          className="mx-auto w-full max-w-[350px]"
          role="img"
          aria-label={`${sample.nameBn} থেকে ${sample.ionLabel} অ্যানায়ন গঠন`}
        >
          {/* Outer shell expands slightly when extra electrons enter! */}
          <circle
            cx={cx}
            cy={cy}
            r={outerR}
            fill={gained ? "rgba(34,211,238,0.08)" : "none"}
            stroke={gained ? "#22d3ee" : sample.color}
            strokeWidth={gained ? 2.5 : 2}
            className="transition-all duration-700"
          />

          {/* Inner shells (accurate count for 2-shell O/N vs 3-shell Cl) */}
          {sample.beforeShells.length === 3 ? (
            <>
              <circle
                cx={cx}
                cy={cy}
                r={28}
                fill="none"
                stroke="#475569"
                strokeWidth={1.1}
                strokeDasharray="3 3"
              />
              <circle
                cx={cx}
                cy={cy}
                r={42}
                fill="none"
                stroke="#475569"
                strokeWidth={1.2}
                strokeDasharray="3 3"
              />
            </>
          ) : (
            <circle
              cx={cx}
              cy={cy}
              r={34}
              fill="none"
              stroke="#475569"
              strokeWidth={1.2}
              strokeDasharray="3 3"
            />
          )}

          {/* Existing outer electrons */}
          {Array.from({ length: beforeOuter }, (_, i) => {
            const angle = (2 * Math.PI * (i + sample.gainCount)) / 8;
            return (
              <circle
                key={`ex-${i}`}
                cx={cx + outerR * Math.cos(angle)}
                cy={cy + outerR * Math.sin(angle)}
                r={3.5}
                fill="#38bdf8"
                className="transition-all duration-700"
              />
            );
          })}

          {/* Vacancy slots & incoming electrons */}
          {Array.from({ length: sample.gainCount }, (_, i) => {
            const angle = (2 * Math.PI * i) / 8;
            const targetX = cx + outerR * Math.cos(angle);
            const targetY = cy + outerR * Math.sin(angle);
            const startX = 276;
            const startY =
              cy +
              (sample.gainCount === 1
                ? 0
                : sample.gainCount === 2
                  ? i === 0
                    ? -22
                    : 22
                  : (i - 1) * 26);

            return (
              <g key={`in-${i}`}>
                {!gained && (
                  <circle
                    cx={targetX}
                    cy={targetY}
                    r={6}
                    fill="rgba(34,211,238,0.12)"
                    stroke="#22d3ee"
                    strokeWidth={1.4}
                    strokeDasharray="2 2"
                  />
                )}
                <g
                  style={{
                    transform: `translate(${gained ? targetX : startX}px, ${
                      gained ? targetY : startY
                    }px)`,
                    transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <circle
                    cx={0}
                    cy={0}
                    r={7.5}
                    fill="#22d3ee"
                    stroke="#0f172a"
                    strokeWidth={1.4}
                  />
                  <text
                    x={0}
                    y={3}
                    textAnchor="middle"
                    fontSize="7.2"
                    fontWeight="800"
                    fill="#0f172a"
                  >
                    e⁻
                  </text>
                </g>
              </g>
            );
          })}

          {/* Nucleus */}
          <circle cx={cx} cy={cy} r={19} fill={sample.color} />
          <text x={cx} y={cy - 1} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fff">
            {gained ? sample.ionLabel : sample.symbol}
          </text>
          <text x={cx} y={cy + 10} textAnchor="middle" fontSize="7.5" fill="#fff">
            +{sample.z}p
          </text>

          <text x={165} y={180} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {gained
              ? `ইলেকট্রন বিকর্ষণ বেড়ে গেছে → ${sample.ionLabel} এর আকার মূল পরমাণুর চেয়ে বড়!`
              : `বিন্যাস: ${sample.beforeShells.join(", ")} (${toBanglaDigits(sample.gainCount)}টি e⁻ কম)`}
          </text>
        </svg>

        {/* Live Proton vs Electron Scoreboard */}
        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <div className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-2.5 py-1.5 font-mono text-[11px] font-bold text-cyan-200">
            {sample.equation}
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-emerald-500/15 p-2">
              <div className="text-[9.5px] text-emerald-300">প্রোটন (+)</div>
              <div className="font-mono text-base font-extrabold text-white">
                +{sample.z}
              </div>
            </div>
            <div className="rounded-lg bg-sky-500/15 p-2">
              <div className="text-[9.5px] text-sky-300">ইলেকট্রন (−)</div>
              <div className="font-mono text-base font-extrabold text-white">
                −{electrons}
              </div>
            </div>
            <div
              className={cn(
                "rounded-lg p-2",
                charge < 0 ? "bg-cyan-500/25 ring-1 ring-cyan-400/60" : "bg-slate-800"
              )}
            >
              <div className="text-[9.5px] text-cyan-200">মোট চার্জ</div>
              <div className="font-mono text-base font-extrabold text-white">
                {charge < 0 ? `−${Math.abs(charge)}` : "0"}
              </div>
            </div>
          </div>

          <p className="text-[11px] leading-relaxed text-slate-300">
            {gained
              ? `প্রোটন (+${sample.z}) আগের মতোই আছে, কিন্তু নতুন e⁻ ঢুকে ইলেকট্রন হয়েছে −${electrons}! তাই (+${sample.z}) + (−${electrons}) = −${Math.abs(charge)} → ঋণাত্মক অ্যানায়ন (${sample.ionLabel})!`
              : "এখন প্রোটন আর ইলেকট্রন সমান বলে পরমাণুটি নিরপেক্ষ (চার্জ ০)।"}
          </p>
        </div>
      </div>
    </div>
  );
}
