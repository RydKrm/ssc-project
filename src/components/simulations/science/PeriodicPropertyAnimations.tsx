"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, RotateCcw, Zap } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type Mode = "period" | "group";

function ModeToggle({
  mode,
  onChange,
  periodLabel,
  groupLabel,
}: {
  mode: Mode;
  onChange: (m: Mode) => void;
  periodLabel: string;
  groupLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={() => onChange("period")}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
          mode === "period"
            ? "border-sky-400 bg-sky-500/20 text-sky-200"
            : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
        )}
      >
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        {periodLabel}
      </button>
      <button
        type="button"
        onClick={() => onChange("group")}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors",
          mode === "group"
            ? "border-amber-400 bg-amber-500/20 text-amber-200"
            : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
        )}
      >
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        {groupLabel}
      </button>
    </div>
  );
}

/**
 * Renders concentric Bohr shells with real electron dots distributed on each ring.
 * Capped visual dots on very crowded inner rings to stay crisp while keeping exact count tags.
 */
function ShellDots({
  cx,
  cy,
  shells,
  outerRadius,
  accentColor,
  hideOuterOne = false,
  highlightOuterVacancy = false,
  crowdedRepulsion = false,
  transitionClass = "transition-all duration-500",
}: {
  cx: number;
  cy: number;
  shells: number[];
  outerRadius: number;
  accentColor: string;
  hideOuterOne?: boolean;
  highlightOuterVacancy?: boolean;
  crowdedRepulsion?: boolean;
  transitionClass?: string;
}) {
  const numShells = shells.length;

  return (
    <g>
      {shells.map((count, sIdx) => {
        const isOuter = sIdx === numShells - 1;
        const frac = (sIdx + 1) / numShells;
        const r = 18 + frac * (outerRadius - 18);
        const visualDots = Math.min(count, isOuter ? 8 : 8);
        const drawDots = isOuter && hideOuterOne ? Math.max(0, visualDots - 1) : visualDots;
        const slotCount = isOuter && highlightOuterVacancy ? visualDots + 1 : visualDots;

        return (
          <g key={`s-${sIdx}`}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill={
                isOuter && crowdedRepulsion
                  ? "rgba(244,114,182,0.12)"
                  : "none"
              }
              stroke={isOuter ? accentColor : "#475569"}
              strokeWidth={isOuter ? 2 : 1.15}
              strokeDasharray={isOuter ? undefined : "3 3"}
              className={transitionClass}
            />

            {/* Shell electron dots (start at angle 0 for outer removable electron) */}
            {Array.from({ length: drawDots }, (_, eIdx) => {
              const angle = isOuter
                ? (2 *
                    Math.PI *
                    (eIdx + (hideOuterOne || highlightOuterVacancy ? 1 : 0))) /
                  slotCount
                : (2 * Math.PI * eIdx) / Math.max(1, visualDots) - Math.PI / 2;
              const ex = cx + r * Math.cos(angle);
              const ey = cy + r * Math.sin(angle);
              return (
                <circle
                  key={`d-${sIdx}-${eIdx}`}
                  cx={ex}
                  cy={ey}
                  r={isOuter ? 3.5 : 2.3}
                  fill={
                    isOuter
                      ? crowdedRepulsion
                        ? "#f472b6"
                        : "#38bdf8"
                      : "#64748b"
                  }
                  stroke={isOuter ? "#0f172a" : "none"}
                  strokeWidth={isOuter ? 0.8 : 0}
                  className={transitionClass}
                />
              );
            })}

            {/* Glowing vacancy slot at angle 0 on the right side for electron capture */}
            {isOuter && highlightOuterVacancy && (
              <circle
                cx={cx + r}
                cy={cy}
                r={5.5}
                fill="rgba(34,211,238,0.14)"
                stroke="#22d3ee"
                strokeWidth={1.5}
                strokeDasharray="2 2"
                className={transitionClass}
              />
            )}
          </g>
        );
      })}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* Reusable clickable comparison bar chart                                    */
/* -------------------------------------------------------------------------- */
function TrendChart<T extends { symbol: string; color?: string }>({
  items,
  selectedIdx,
  onSelect,
  getValue,
  maxValue,
  unit,
  exceptionSymbols = [],
}: {
  items: T[];
  selectedIdx: number;
  onSelect: (idx: number) => void;
  getValue: (item: T) => number;
  maxValue: number;
  unit: string;
  exceptionSymbols?: string[];
}) {
  return (
    <div className="border-t border-slate-800 bg-slate-900/55 px-4 py-3">
      <div className="mb-2 flex items-center justify-between text-[10px] text-slate-400">
        <span>তুলনামূলক গ্রাফ (যেকোনো বারে ক্লিক করে সরাসরি পরীক্ষা করো)</span>
        <span className="font-mono">{unit}</span>
      </div>
      <div className="flex items-end gap-2 pt-2">
        {items.map((item, i) => {
          const val = getValue(item);
          const pct = Math.max(8, Math.round((Math.max(0, val) / maxValue) * 100));
          const isActive = i === selectedIdx;
          const isException = exceptionSymbols.includes(item.symbol);
          return (
            <button
              key={item.symbol}
              type="button"
              onClick={() => onSelect(i)}
              className="group flex flex-1 cursor-pointer flex-col items-center gap-1 focus:outline-none"
            >
              <span
                className={cn(
                  "font-mono text-[9px] font-bold transition-colors",
                  isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                )}
              >
                {val}
                {isException ? "★" : ""}
              </span>
              <div className="flex h-[58px] w-full items-end rounded-t bg-slate-800/70 p-0.5">
                <div
                  className={cn(
                    "w-full rounded-t transition-all duration-500",
                    isActive ? "ring-1 ring-white/90 brightness-115" : "opacity-65 group-hover:opacity-90"
                  )}
                  style={{
                    height: `${pct}%`,
                    backgroundColor: item.color ?? "#38bdf8",
                  }}
                />
              </div>
              <span
                className={cn(
                  "text-[11px] font-extrabold",
                  isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                )}
              >
                {item.symbol}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Metallic Property Animation                                             */
/* -------------------------------------------------------------------------- */

interface MetalSample {
  symbol: string;
  nameBn: string;
  z: number;
  shells: number[];
  outerRadius: number;
  score: number;
  pullStrength: number; // 1..4 arrows
  equation: string;
  status: string;
  color: string;
  escapeDist: number;
}

const METAL_PERIOD: MetalSample[] = [
  {
    symbol: "Na",
    nameBn: "সোডিয়াম",
    z: 11,
    shells: [2, 8, 1],
    outerRadius: 68,
    score: 94,
    pullStrength: 1,
    equation: "Na (2,8,1) → Na⁺ (2,8) + e⁻",
    status: "খুব সহজে ১টি e⁻ ত্যাগ করে → তীব্র ধাতু!",
    color: "#fb7185",
    escapeDist: 112,
  },
  {
    symbol: "Mg",
    nameBn: "ম্যাগনেসিয়াম",
    z: 12,
    shells: [2, 8, 2],
    outerRadius: 60,
    score: 76,
    pullStrength: 2,
    equation: "Mg (2,8,2) → Mg²⁺ (2,8) + 2e⁻",
    status: "Na-এর চেয়ে একটু বেশি টান → ধাতব ধর্ম কিছুটা কম",
    color: "#fb923c",
    escapeDist: 82,
  },
  {
    symbol: "Al",
    nameBn: "অ্যালুমিনিয়াম",
    z: 13,
    shells: [2, 8, 3],
    outerRadius: 52,
    score: 54,
    pullStrength: 2,
    equation: "Al (2,8,3) → Al³⁺ (2,8) + 3e⁻",
    status: "নিউক্লিয়াসের টান আরও বেশি → কম সক্রিয় ধাতু",
    color: "#2dd4bf",
    escapeDist: 56,
  },
  {
    symbol: "Si",
    nameBn: "সিলিকন",
    z: 14,
    shells: [2, 8, 4],
    outerRadius: 47,
    score: 30,
    pullStrength: 3,
    equation: "Si (2,8,4) → সাধারণত সমযোজী বন্ধন করে",
    status: "ধাতু ও অধাতুর মাঝামাঝি → উপধাতু!",
    color: "#34d399",
    escapeDist: 28,
  },
  {
    symbol: "P",
    nameBn: "ফসফরাস",
    z: 15,
    shells: [2, 8, 5],
    outerRadius: 44,
    score: 16,
    pullStrength: 3,
    equation: "P (2,8,5) → e⁻ ত্যাগ করে না, শেয়ার/গ্রহণ করে",
    status: "ধাতব ধর্ম প্রায় নেই → অধাতু",
    color: "#38bdf8",
    escapeDist: 14,
  },
  {
    symbol: "S",
    nameBn: "সালফার",
    z: 16,
    shells: [2, 8, 6],
    outerRadius: 41,
    score: 10,
    pullStrength: 4,
    equation: "S (2,8,6) + 2e⁻ → S²⁻ (2,8,8)",
    status: "ত্যাগ নয় বরং গ্রহণ করে → অধাতু",
    color: "#60a5fa",
    escapeDist: 8,
  },
  {
    symbol: "Cl",
    nameBn: "ক্লোরিন",
    z: 17,
    shells: [2, 8, 7],
    outerRadius: 38,
    score: 5,
    pullStrength: 4,
    equation: "Cl (2,8,7) + e⁻ → Cl⁻ (2,8,8)",
    status: "e⁻ ত্যাগ প্রায় অসম্ভব → তীব্র অধাতু!",
    color: "#818cf8",
    escapeDist: 4,
  },
];

const METAL_GROUP: MetalSample[] = [
  {
    symbol: "Li",
    nameBn: "লিথিয়াম",
    z: 3,
    shells: [2, 1],
    outerRadius: 44,
    score: 64,
    pullStrength: 3,
    equation: "Li (2,1) → Li⁺ (2) + e⁻",
    status: "২টি শক্তিস্তর — বাইরের e⁻ নিউক্লিয়াসের বেশ কাছে",
    color: "#f472b6",
    escapeDist: 56,
  },
  {
    symbol: "Na",
    nameBn: "সোডিয়াম",
    z: 11,
    shells: [2, 8, 1],
    outerRadius: 56,
    score: 79,
    pullStrength: 2,
    equation: "Na (2,8,1) → Na⁺ (2,8) + e⁻",
    status: "৩টি শক্তিস্তর — আবরণী স্তর বাড়ে, সহজে e⁻ ছাড়ে",
    color: "#fb7185",
    escapeDist: 78,
  },
  {
    symbol: "K",
    nameBn: "পটাশিয়াম",
    z: 19,
    shells: [2, 8, 8, 1],
    outerRadius: 68,
    score: 91,
    pullStrength: 1,
    equation: "K (2,8,8,1) → K⁺ (2,8,8) + e⁻",
    status: "৪টি শক্তিস্তর — দূরত্ব বেশি, খুব সহজে e⁻ ছাড়ে!",
    color: "#f97316",
    escapeDist: 100,
  },
  {
    symbol: "Rb",
    nameBn: "রুবিডিয়াম",
    z: 37,
    shells: [2, 8, 18, 8, 1],
    outerRadius: 76,
    score: 98,
    pullStrength: 1,
    equation: "Rb (...,8,1) → Rb⁺ + e⁻",
    status: "৫টি শক্তিস্তর — আকর্ষণ সবচেয়ে দুর্বল, অতি তীব্র ধাতু!",
    color: "#ef4444",
    escapeDist: 116,
  },
];

export function MetallicPropertyAnimation() {
  const [mode, setMode] = useState<Mode>("period");
  const [idx, setIdx] = useState(0);
  const [released, setReleased] = useState(false);

  const list = mode === "period" ? METAL_PERIOD : METAL_GROUP;
  const current = list[Math.min(idx, list.length - 1)] ?? list[0];

  const switchMode = (next: Mode) => {
    setMode(next);
    setIdx(0);
    setReleased(false);
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-rose-300">
            ইন্টারেক্টিভ অ্যানিমেশন ১ · ধাতব ধর্ম (ইলেকট্রন ত্যাগের প্রবণতা)
          </span>
          <h4 className="text-sm font-bold text-white">
            নিউক্লিয়াসের আকর্ষণ ও আবরণী স্তর কীভাবে e⁻ ত্যাগ নিয়ন্ত্রণ করে?
          </h4>
        </div>
        <ModeToggle
          mode={mode}
          onChange={switchMode}
          periodLabel="পর্যায় ৩ (বাম → ডানে কমে)"
          groupLabel="গ্রুপ ১ (উপর ↓ নিচে বাড়ে)"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {list.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => {
              setIdx(i);
              setReleased(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold transition-all",
              item.symbol === current.symbol
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setReleased((r) => !r)}
          className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-400/60 bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-200 hover:bg-rose-500/30"
        >
          {released ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              ফিরিয়ে আনো
            </>
          ) : (
            "e⁻ ত্যাগ করাও →"
          )}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 360 192"
          className="mx-auto w-full max-w-[380px]"
          role="img"
          aria-label={`${current.nameBn} পরমাণুর ইলেকট্রন ত্যাগ অ্যানিমেশন`}
        >
          <ShellDots
            cx={112}
            cy={92}
            shells={current.shells}
            outerRadius={current.outerRadius}
            accentColor={current.color}
            hideOuterOne={true}
          />

          {/* Pull force dashed vector */}
          <line
            x1={112}
            y1={92}
            x2={112 + current.outerRadius + (released ? current.escapeDist : 0)}
            y2={92}
            stroke={released ? "#64748b" : current.color}
            strokeWidth={released ? 1 : 0.8 + current.pullStrength * 0.6}
            strokeDasharray="4 4"
            className="transition-all duration-700"
          />

          {/* Pull strength chevrons pointing inward */}
          {!released &&
            Array.from({ length: current.pullStrength }, (_, a) => {
              const ax = 112 + current.outerRadius - 12 - a * 8;
              if (ax < 134) return null;
              return (
                <text
                  key={a}
                  x={ax}
                  y={84}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="800"
                  fill={current.color}
                >
                  ‹
                </text>
              );
            })}

          {/* Nucleus */}
          <circle cx={112} cy={92} r={19} fill={current.color} fillOpacity={0.92} />
          <text
            x={112}
            y={89}
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#fff"
          >
            {released && current.score >= 50 ? `${current.symbol}⁺` : current.symbol}
          </text>
          <text x={112} y={102} textAnchor="middle" fontSize="8.5" fill="#fff">
            +{current.z}
          </text>

          {/* Moving outer electron */}
          <g
            style={{
              transform: `translateX(${
                current.outerRadius + (released ? current.escapeDist : 0)
              }px)`,
              transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={112} cy={92} r={9.5} fill="#38bdf8" stroke="#fff" strokeWidth={1.5} />
            <text
              x={112}
              y={95.5}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#0f172a"
            >
              e⁻
            </text>
          </g>

          <text x={180} y={182} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {released
              ? current.score >= 50
                ? `${current.symbol} সহজেই e⁻ ছেড়ে ধনাত্মক আয়ন তৈরি করল!`
                : "নিউক্লিয়াসের টান এত বেশি যে e⁻ বাইরে ছাড়তে পারছে না!"
              : `মোট শক্তিস্তর: ${toBanglaDigits(current.shells.length)}টি · বিন্যাস: ${current.shells.join(", ")}`}
          </text>
        </svg>

        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-200">
              {current.nameBn} ({current.symbol})
            </span>
            <span className="rounded bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-200">
              আকর্ষণ: {toBanglaDigits(current.pullStrength)} / ৪
            </span>
          </div>
          <div className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-sky-200">
            {current.equation}
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${current.score}%`,
                backgroundColor: current.color,
              }}
            />
          </div>
          <div className="text-xs font-semibold text-white">{current.status}</div>
          <p className="text-[11px] leading-relaxed text-slate-400">
            {mode === "period"
              ? "একই পর্যায়ে শক্তিস্তর ৩টিই থাকে, শুধু কেন্দ্রে প্রোটন (+11 → +17) বাড়ে → টান বাড়ে → e⁻ ছাড়া কঠিন!"
              : "একই গ্রুপে প্রতিবার নতুন শক্তিস্তর ও ভেতরের আবরণী স্তর বাড়ে → দূরত্ব বাড়ে → e⁻ ছাড়া অনেক সহজ!"}
          </p>
        </div>
      </div>

      <TrendChart
        items={list}
        selectedIdx={list.findIndex((i) => i.symbol === current.symbol)}
        onSelect={(i) => {
          setIdx(i);
          setReleased(false);
        }}
        getValue={(item) => item.score}
        maxValue={100}
        unit="আপেক্ষিক ধাতব ধর্ম (%)"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Non-metallic Property Animation                                         */
/* -------------------------------------------------------------------------- */

interface NonMetalSample {
  symbol: string;
  nameBn: string;
  z: number;
  shells: number[];
  outerRadius: number;
  score: number;
  equation: string;
  status: string;
  color: string;
  captures: boolean;
}

const NONMETAL_PERIOD: NonMetalSample[] = [
  {
    symbol: "Na",
    nameBn: "সোডিয়াম",
    z: 11,
    shells: [2, 8, 1],
    outerRadius: 68,
    score: 8,
    equation: "Na মুক্ত e⁻ নিতে চায় না (ত্যাগ করতে চায়!)",
    status: "আকর্ষণ দুর্বল → ধাতু!",
    color: "#fb7185",
    captures: false,
  },
  {
    symbol: "Si",
    nameBn: "সিলিকন",
    z: 14,
    shells: [2, 8, 4],
    outerRadius: 56,
    score: 36,
    equation: "Si (2,8,4) → e⁻ শেয়ার করে",
    status: "ধাতু ও অধাতুর মাঝামাঝি → উপধাতু",
    color: "#34d399",
    captures: false,
  },
  {
    symbol: "P",
    nameBn: "ফসফরাস",
    z: 15,
    shells: [2, 8, 5],
    outerRadius: 50,
    score: 58,
    equation: "P (2,8,5) + 3e⁻ → P³⁻ (2,8,8)",
    status: "মাঝারি টানে e⁻ গ্রহণ করে → অধাতু",
    color: "#38bdf8",
    captures: true,
  },
  {
    symbol: "S",
    nameBn: "সালফার",
    z: 16,
    shells: [2, 8, 6],
    outerRadius: 45,
    score: 76,
    equation: "S (2,8,6) + 2e⁻ → S²⁻ (2,8,8)",
    status: "সহজে e⁻ টেনে নেয় → শক্তিশালী অধাতু",
    color: "#0ea5e9",
    captures: true,
  },
  {
    symbol: "Cl",
    nameBn: "ক্লোরিন",
    z: 17,
    shells: [2, 8, 7],
    outerRadius: 40,
    score: 94,
    equation: "Cl (2,8,7) + e⁻ → Cl⁻ (2,8,8)",
    status: "খুব প্রবলভাবে e⁻ টেনে নেয় → তীব্র অধাতু!",
    color: "#818cf8",
    captures: true,
  },
];

const NONMETAL_GROUP: NonMetalSample[] = [
  {
    symbol: "F",
    nameBn: "ফ্লুরিন",
    z: 9,
    shells: [2, 7],
    outerRadius: 38,
    score: 98,
    equation: "F (2,7) + e⁻ → F⁻ (2,8)",
    status: "মাত্র ২টি স্তর, ক্ষুদ্র আকার → সবচেয়ে তীব্র অধাতু!",
    color: "#6366f1",
    captures: true,
  },
  {
    symbol: "Cl",
    nameBn: "ক্লোরিন",
    z: 17,
    shells: [2, 8, 7],
    outerRadius: 50,
    score: 84,
    equation: "Cl (2,8,7) + e⁻ → Cl⁻ (2,8,8)",
    status: "৩টি শক্তিস্তর → আকর্ষণ কিছুটা কমে",
    color: "#818cf8",
    captures: true,
  },
  {
    symbol: "Br",
    nameBn: "ব্রোমিন",
    z: 35,
    shells: [2, 8, 18, 7],
    outerRadius: 62,
    score: 68,
    equation: "Br (...,7) + e⁻ → Br⁻ (...,8)",
    status: "৪টি শক্তিস্তর → আবরণী স্তর বাড়ে, আকর্ষণ আরও কমে",
    color: "#a78bfa",
    captures: true,
  },
  {
    symbol: "I",
    nameBn: "আয়োডিন",
    z: 53,
    shells: [2, 8, 18, 18, 7],
    outerRadius: 72,
    score: 48,
    equation: "I (...,7) + e⁻ → I⁻ (...,8)",
    status: "৫টি শক্তিস্তর → বাইরের e⁻ টানার ক্ষমতা সবচেয়ে কম!",
    color: "#c084fc",
    captures: true,
  },
];

export function NonMetallicPropertyAnimation() {
  const [mode, setMode] = useState<Mode>("period");
  const [idx, setIdx] = useState(4);
  const [pulling, setPulling] = useState(false);

  const list = mode === "period" ? NONMETAL_PERIOD : NONMETAL_GROUP;
  const safeIdx = Math.min(idx, list.length - 1);
  const current = list[safeIdx] ?? list[0];

  const switchMode = (next: Mode) => {
    setMode(next);
    setIdx(0);
    setPulling(false);
  };

  const electronX = pulling
    ? current.captures
      ? 112 + current.outerRadius
      : 274
    : 294;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন ২ · অধাতব ধর্ম (ইলেকট্রন গ্রহণের প্রবণতা)
          </span>
          <h4 className="text-sm font-bold text-white">
            কে কত দ্রুত মুক্ত ইলেকট্রন (e⁻) টেনে শেষ স্তরের খালি ঘরে বসাতে পারে?
          </h4>
        </div>
        <ModeToggle
          mode={mode}
          onChange={switchMode}
          periodLabel="পর্যায় ৩ (বাম → ডানে বাড়ে)"
          groupLabel="গ্রুপ ১৭ (উপর ↓ নিচে কমে)"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {list.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => {
              setIdx(i);
              setPulling(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold transition-all",
              i === safeIdx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setPulling((p) => !p)}
          className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-sky-400/60 bg-sky-500/20 px-3 py-1 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
        >
          {pulling ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : (
            "← e⁻ টেনে দেখো"
          )}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 360 192"
          className="mx-auto w-full max-w-[380px]"
          role="img"
          aria-label={`${current.nameBn} পরমাণুর ইলেকট্রন গ্রহণ অ্যানিমেশন`}
        >
          <ShellDots
            cx={112}
            cy={92}
            shells={current.shells}
            outerRadius={current.outerRadius}
            accentColor={current.color}
            highlightOuterVacancy={current.captures && !pulling}
          />

          {/* Attraction ray */}
          {pulling && current.captures && (
            <line
              x1={134}
              y1={92}
              x2={electronX - 9}
              y2={92}
              stroke="#22d3ee"
              strokeWidth={2.2}
              strokeDasharray="4 3"
            />
          )}

          {/* Label for vacancy */}
          {current.captures && !pulling && (
            <text
              x={112 + current.outerRadius}
              y={92 - 14}
              textAnchor="middle"
              fontSize="8.5"
              fill="#67e8f9"
            >
              খালি জায়গা
            </text>
          )}

          {/* Nucleus */}
          <circle cx={112} cy={92} r={19} fill={current.color} fillOpacity={0.92} />
          <text
            x={112}
            y={89}
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill="#fff"
          >
            {pulling && current.captures ? `${current.symbol}⁻` : current.symbol}
          </text>
          <text x={112} y={102} textAnchor="middle" fontSize="8.5" fill="#fff">
            +{current.z}
          </text>

          {/* Free Electron */}
          <g
            style={{
              transform: `translateX(${electronX}px)`,
              transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={0} cy={92} r={9.5} fill="#22d3ee" stroke="#fff" strokeWidth={1.5} />
            <text
              x={0}
              y={95.5}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#0f172a"
            >
              e⁻
            </text>
          </g>

          <text x={180} y={182} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {pulling
              ? current.captures
                ? `${current.symbol} প্রবল টানে e⁻ ধরে ${current.symbol}⁻ অ্যানায়ন তৈরি করল!`
                : "নিউক্লিয়াসের আকর্ষণ যথেষ্ট নয় — তাই মুক্ত e⁻ গ্রহণ করল না!"
              : `বাইরের স্তরে e⁻: ${toBanglaDigits(current.shells[current.shells.length - 1])}টি · বিন্যাস: ${current.shells.join(", ")}`}
          </text>
        </svg>

        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="text-xs font-bold text-slate-200">
            {current.nameBn} ({current.symbol}) — অধাতব ধর্ম
          </div>
          <div className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-cyan-200">
            {current.equation}
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${current.score}%`,
                backgroundColor: current.color,
              }}
            />
          </div>
          <div className="text-xs font-semibold text-white">{current.status}</div>
          <p className="text-[11px] leading-relaxed text-slate-400">
            {mode === "period"
              ? "বাম থেকে ডানে শেষ স্তরে ইলেকট্রন সংখ্যা অষ্টকের কাছাকাছি পৌঁছায় ও আকার ছোট হয় → e⁻ গ্রহণ সহজ হয়!"
              : "গ্রুপ ১৭-এর উপর থেকে নিচে নতুন শক্তিস্তর যোগ হওয়ায় আকার বড় হয় → বাইরের e⁻ টানার ক্ষমতা কমে যায়!"}
          </p>
        </div>
      </div>

      <TrendChart
        items={list}
        selectedIdx={safeIdx}
        onSelect={(i) => {
          setIdx(i);
          setPulling(false);
        }}
        getValue={(item) => item.score}
        maxValue={100}
        unit="আপেক্ষিক অধাতব ধর্ম (%)"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Atomic Size / Radius Animation                                          */
/* -------------------------------------------------------------------------- */

interface RadiusSample {
  symbol: string;
  nameBn: string;
  z: number;
  shells: number[];
  radiusPx: number;
  radiusPm: number;
  pullArrows: number;
  color: string;
  note: string;
}

const RADIUS_PERIOD: RadiusSample[] = [
  { symbol: "Li", nameBn: "লিথিয়াম", z: 3, shells: [2, 1], radiusPx: 76, radiusPm: 152, pullArrows: 1, color: "#fb7185", note: "মাত্র +3 প্রোটন — টান দুর্বল, তাই আকার সবচেয়ে বড়!" },
  { symbol: "Be", nameBn: "বেরিলিয়াম", z: 4, shells: [2, 2], radiusPx: 66, radiusPm: 112, pullArrows: 2, color: "#fb923c", note: "+4 প্রোটনের টানে ২য় কক্ষপথ ভেতরের দিকে সরেছে।" },
  { symbol: "B", nameBn: "বোরন", z: 5, shells: [2, 3], radiusPx: 57, radiusPm: 85, pullArrows: 2, color: "#fbbf24", note: "শক্তিস্তর ২টিই, কিন্তু নিউক্লিয়ার টান আরও বেড়েছে।" },
  { symbol: "C", nameBn: "কার্বন", z: 6, shells: [2, 4], radiusPx: 49, radiusPm: 77, pullArrows: 3, color: "#34d399", note: "+6 প্রোটনের আকর্ষণে আকার আরও সংকুচিত।" },
  { symbol: "N", nameBn: "নাইট্রোজেন", z: 7, shells: [2, 5], radiusPx: 43, radiusPm: 70, pullArrows: 3, color: "#2dd4bf", note: "+7 প্রোটন → ব্যাসার্ধ আরও ছোট হয়েছে।" },
  { symbol: "O", nameBn: "অক্সিজেন", z: 8, shells: [2, 6], radiusPx: 38, radiusPm: 66, pullArrows: 4, color: "#38bdf8", note: "+8 প্রোটন → ২য় স্তর নিউক্লিয়াসের আরও কাছে।" },
  { symbol: "F", nameBn: "ফ্লুরিন", z: 9, shells: [2, 7], radiusPx: 33, radiusPm: 64, pullArrows: 4, color: "#818cf8", note: "+9 প্রোটনের প্রবল টানে আকার সবচেয়ে ছোট!" },
];

const RADIUS_GROUP: RadiusSample[] = [
  { symbol: "Li", nameBn: "লিথিয়াম", z: 3, shells: [2, 1], radiusPx: 42, radiusPm: 152, pullArrows: 3, color: "#34d399", note: "২টি শক্তিস্তর — তুলনামূলক ছোট।" },
  { symbol: "Na", nameBn: "সোডিয়াম", z: 11, shells: [2, 8, 1], radiusPx: 55, radiusPm: 186, pullArrows: 2, color: "#fbbf24", note: "নতুন ৩য় শক্তিস্তর যুক্ত হলো — আকার বড় হলো!" },
  { symbol: "K", nameBn: "পটাশিয়াম", z: 19, shells: [2, 8, 8, 1], radiusPx: 67, radiusPm: 227, pullArrows: 1, color: "#fb923c", note: "নতুন ৪র্থ শক্তিস্তর যুক্ত হলো — আকার আরও বড়!" },
  { symbol: "Rb", nameBn: "রুবিডিয়াম", z: 37, shells: [2, 8, 18, 8, 1], radiusPx: 77, radiusPm: 248, pullArrows: 1, color: "#fb7185", note: "৫টি শক্তিস্তর — এই তালিকায় সবচেয়ে বড় পরমাণু!" },
];

export function AtomicRadiusAnimation() {
  const [mode, setMode] = useState<Mode>("period");
  const [idx, setIdx] = useState(0);

  const list = mode === "period" ? RADIUS_PERIOD : RADIUS_GROUP;
  const safeIdx = Math.min(idx, list.length - 1);
  const current = list[safeIdx] ?? list[0];

  const switchMode = (next: Mode) => {
    setMode(next);
    setIdx(0);
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-emerald-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৩ · পরমাণুর আকার / পারমাণবিক ব্যাসার্ধ (r)
          </span>
          <h4 className="text-sm font-bold text-white">
            নিউক্লিয়াস থেকে শেষ শক্তিস্তরের দূরত্ব (r) — সংকুচিত নাকি প্রসারিত?
          </h4>
        </div>
        <ModeToggle
          mode={mode}
          onChange={switchMode}
          periodLabel="পর্যায় ২ (বাম → ডানে ছোট হয়)"
          groupLabel="গ্রুপ ১ (উপর ↓ নিচে বড় হয়)"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {list.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === safeIdx
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol} ({item.z})
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.2fr_1fr]">
        <svg
          viewBox="0 0 296 205"
          className="mx-auto w-full max-w-[315px]"
          role="img"
          aria-label={`${current.nameBn} পরমাণুর ব্যাসার্ধ`}
        >
          {/* Inward contraction arrows (4 cardinal directions) */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const rOuter = current.radiusPx + 14;
            const rInner = current.radiusPx + 4;
            if (deg === 0) return null; // keep right side clean for caliper
            return (
              <line
                key={deg}
                x1={116 + rOuter * Math.cos(rad)}
                y1={96 + rOuter * Math.sin(rad)}
                x2={116 + rInner * Math.cos(rad)}
                y2={96 + rInner * Math.sin(rad)}
                stroke={current.color}
                strokeWidth={1.2 + current.pullArrows * 0.45}
                className="transition-all duration-500"
              />
            );
          })}

          <ShellDots
            cx={116}
            cy={96}
            shells={current.shells}
            outerRadius={current.radiusPx}
            accentColor={current.color}
          />

          {/* Radius caliper line */}
          <line
            x1={116}
            y1={96}
            x2={116 + current.radiusPx}
            y2={96}
            stroke="#fbbf24"
            strokeWidth={2.2}
            className="transition-all duration-500"
          />
          <circle
            cx={116 + current.radiusPx}
            cy={96}
            r={3.5}
            fill="#fbbf24"
            className="transition-all duration-500"
          />
          <text
            x={116 + current.radiusPx + 8}
            y={99}
            textAnchor="start"
            fontSize="10"
            fontWeight="700"
            fill="#fde68a"
            className="transition-all duration-500"
          >
            r ≈ {current.radiusPm} pm
          </text>

          {/* Nucleus */}
          <circle cx={116} cy={96} r={16} fill="#ef4444" />
          <text
            x={116}
            y={94}
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill="#fff"
          >
            {current.symbol}
          </text>
          <text x={116} y={105} textAnchor="middle" fontSize="8" fill="#ffe4e6">
            +{current.z}
          </text>

          <text x={148} y={196} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            শক্তিস্তর: {toBanglaDigits(current.shells.length)}টি · প্রোটন: +
            {toBanglaDigits(current.z)} · বিন্যাস: {current.shells.join(", ")}
          </text>
        </svg>

        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold text-white">
              {current.nameBn} ({current.symbol})
            </span>
            <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
              {current.radiusPm} pm
            </span>
          </div>
          <div className="text-xs font-semibold text-emerald-200">{current.note}</div>
          <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/60 px-2.5 py-1.5 text-[10.5px] text-slate-300">
            <span>কেন্দ্রের আকর্ষণ শক্তি:</span>
            <span className="font-bold text-amber-300">
              {"●".repeat(current.pullArrows)}
              {"○".repeat(4 - current.pullArrows)}
            </span>
          </div>
          <p className="text-[11px] leading-relaxed text-slate-400">
            {mode === "period"
              ? "শক্তিস্তর ২টিই থাকে, শুধু কেন্দ্রে প্রোটন (+3 → +9) বাড়ছে → আকর্ষণ বেড়ে শেষ স্তরটি ভেতরে ঢুকে আকার ছোট হয়!"
              : "প্রতি ধাপে একটি করে নতুন শক্তিস্তর (2 → 3 → 4 → 5) যুক্ত হওয়ায় পরমাণুর ব্যাসার্ধ দ্রুত বড় হয়!"}
          </p>
        </div>
      </div>

      <TrendChart
        items={list}
        selectedIdx={safeIdx}
        onSelect={setIdx}
        getValue={(item) => item.radiusPm}
        maxValue={260}
        unit="পারমাণবিক ব্যাসার্ধ (pm)"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Ionization Energy Animation (with Be>B & N>O real exceptions!)          */
/* -------------------------------------------------------------------------- */

interface IonSample {
  symbol: string;
  nameBn: string;
  z: number;
  ieKj: number;
  shells: number[];
  subshell: string;
  radius: number;
  color: string;
  note: string;
}

const IE_PERIOD: IonSample[] = [
  { symbol: "Li", nameBn: "লিথিয়াম", z: 3, ieKj: 520, shells: [2, 1], subshell: "2s¹", radius: 66, color: "#fb7185", note: "২য় স্তরে মাত্র ১টি e⁻ — অল্প শক্তি দিলেই ছেড়ে দেয়।" },
  { symbol: "Be", nameBn: "বেরিলিয়াম", z: 4, ieKj: 900, shells: [2, 2], subshell: "2s²", radius: 59, color: "#fb923c", note: "ব্যতিক্রম ★: 2s² উপশক্তিস্তরটি সম্পূর্ণ পূর্ণ হওয়ায় স্থিতিশীল → B (801)-এর চেয়ে বেশি শক্তি লাগে!" },
  { symbol: "B", nameBn: "বোরন", z: 5, ieKj: 801, shells: [2, 3], subshell: "2s² 2p¹", radius: 55, color: "#fbbf24", note: "ব্যতিক্রম ★: 2p¹-এর একাকী e⁻ বের করা পূর্ণ 2s²-এর চেয়ে একটু সহজ!" },
  { symbol: "C", nameBn: "কার্বন", z: 6, ieKj: 1086, shells: [2, 4], subshell: "2s² 2p²", radius: 49, color: "#34d399", note: "আকার ছোট হচ্ছে ও আকর্ষণ বাড়ছে → শক্তিও বাড়ছে।" },
  { symbol: "N", nameBn: "নাইট্রোজেন", z: 7, ieKj: 1402, shells: [2, 5], subshell: "2s² 2p³", radius: 45, color: "#2dd4bf", note: "ব্যতিক্রম ★: 2p³ অর্ধপূর্ণ ও বাড়তি স্থিতিশীল → O (1314)-এর চেয়ে বেশি শক্তি লাগে!" },
  { symbol: "O", nameBn: "অক্সিজেন", z: 8, ieKj: 1314, shells: [2, 6], subshell: "2s² 2p⁴", radius: 42, color: "#38bdf8", note: "ব্যতিক্রম ★: 2p⁴-এ একটি জোড় ইলেকট্রনে বিকর্ষণ থাকে, তাই N-এর চেয়ে একটু সহজেই বের হয়!" },
  { symbol: "F", nameBn: "ফ্লুরিন", z: 9, ieKj: 1681, shells: [2, 7], subshell: "2s² 2p⁵", radius: 37, color: "#818cf8", note: "ক্ষুদ্র আকার ও প্রবল আকর্ষণ → e⁻ সরাতে প্রচুর শক্তি লাগে!" },
  { symbol: "Ne", nameBn: "নিয়ন", z: 10, ieKj: 2081, shells: [2, 8], subshell: "2s² 2p⁶", radius: 34, color: "#c084fc", note: "সম্পূর্ণ পূর্ণ অষ্টক (2,8) → পর্যায় ২-এ সর্বোচ্চ আয়নিকরণ শক্তি!" },
];

const IE_GROUP: IonSample[] = [
  { symbol: "Li", nameBn: "লিথিয়াম", z: 3, ieKj: 520, shells: [2, 1], subshell: "2s¹", radius: 42, color: "#f59e0b", note: "আকার ছোট → নিউক্লিয়াস কাছে → বেশি শক্তি লাগে।" },
  { symbol: "Na", nameBn: "সোডিয়াম", z: 11, ieKj: 496, shells: [2, 8, 1], subshell: "3s¹", radius: 55, color: "#fb923c", note: "৩য় স্তর যোগ হওয়ায় শক্তি একটু কমে।" },
  { symbol: "K", nameBn: "পটাশিয়াম", z: 19, ieKj: 419, shells: [2, 8, 8, 1], subshell: "4s¹", radius: 67, color: "#f97316", note: "৪র্থ স্তর — আরও সহজে বের হয়।" },
  { symbol: "Rb", nameBn: "রুবিডিয়াম", z: 37, ieKj: 403, shells: [2, 8, 18, 8, 1], subshell: "5s¹", radius: 76, color: "#ef4444", note: "৫টি স্তর — অনেক দূর থেকে সবচেয়ে অল্প শক্তিতেই e⁻ বেরিয়ে যায়!" },
];

export function IonizationEnergyAnimation() {
  const [mode, setMode] = useState<Mode>("period");
  const [idx, setIdx] = useState(0);
  const [ionized, setIonized] = useState(false);

  const list = mode === "period" ? IE_PERIOD : IE_GROUP;
  const safeIdx = Math.min(idx, list.length - 1);
  const current = list[safeIdx] ?? list[0];
  const barPct = Math.min(100, Math.round((current.ieKj / 2150) * 100));

  const switchMode = (next: Mode) => {
    setMode(next);
    setIdx(0);
    setIonized(false);
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৪ · আয়নিকরণ শক্তি (kJ/mol)
          </span>
          <h4 className="text-sm font-bold text-white">
            ১টি ইলেকট্রন ছাড়িয়ে আনতে কত শক্তি লাগে? (Be &gt; B এবং N &gt; O ব্যতিক্রমসহ ★)
          </h4>
        </div>
        <ModeToggle
          mode={mode}
          onChange={switchMode}
          periodLabel="পর্যায় ২ (সাধারণত বাড়ে)"
          groupLabel="গ্রুপ ১ (উপর ↓ নিচে কমে)"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {list.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => {
              setIdx(i);
              setIonized(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold transition-all",
              i === safeIdx
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol}
            {mode === "period" && ["Be", "B", "N", "O"].includes(item.symbol) ? "★" : ""}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setIonized((v) => !v)}
          className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-amber-400/70 bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-200 hover:bg-amber-500/30"
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          {ionized ? "রিসেট করো" : "শক্তি প্রয়োগ করো!"}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 360 192"
          className="mx-auto w-full max-w-[380px]"
          role="img"
          aria-label={`${current.nameBn} আয়নিকরণ শক্তি অ্যানিমেশন`}
        >
          {/* Energy bolt */}
          {ionized && (
            <path
              d="M 16 40 L 66 74 L 48 80 L 100 100"
              fill="none"
              stroke="#fbbf24"
              strokeWidth={3.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          <ShellDots
            cx={118}
            cy={92}
            shells={current.shells}
            outerRadius={current.radius}
            accentColor={current.color}
            hideOuterOne={true}
          />

          <circle cx={118} cy={92} r={17} fill={current.color} />
          <text
            x={118}
            y={90}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="#fff"
          >
            {ionized ? `${current.symbol}⁺` : current.symbol}
          </text>
          <text x={118} y={102} textAnchor="middle" fontSize="8" fill="#fff">
            +{current.z}
          </text>

          <g
            style={{
              transform: `translateX(${
                current.radius + (ionized ? 124 : 0)
              }px)`,
              transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={118} cy={92} r={9.5} fill="#38bdf8" stroke="#fff" strokeWidth={1.5} />
            <text
              x={118}
              y={95.5}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#0f172a"
            >
              e⁻
            </text>
          </g>

          <text x={180} y={182} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {ionized
              ? `${current.ieKj} kJ/mol শক্তি দিয়ে ${current.symbol}(g) → ${current.symbol}⁺(g) + e⁻`
              : `শেষ উপশক্তিস্তর: ${current.subshell} · বিন্যাস: ${current.shells.join(", ")}`}
          </text>
        </svg>

        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-200">{current.nameBn} ({current.symbol})</span>
            <span className="font-mono text-amber-300">{current.ieKj} kJ/mol</span>
          </div>
          <div className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-amber-200">
            {current.symbol}(g) + {current.ieKj} kJ/mol → {current.symbol}⁺(g) + e⁻
          </div>
          <div className="h-3.5 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${barPct}%`, backgroundColor: current.color }}
            />
          </div>
          <p className="text-xs font-medium leading-relaxed text-slate-200">
            {current.note}
          </p>
        </div>
      </div>

      <TrendChart
        items={list}
        selectedIdx={safeIdx}
        onSelect={(i) => {
          setIdx(i);
          setIonized(false);
        }}
        getValue={(item) => item.ieKj}
        maxValue={2150}
        unit="প্রথম আয়নিকরণ শক্তি (kJ/mol)"
        exceptionSymbols={mode === "period" ? ["Be", "B", "N", "O"] : []}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Electron Affinity Animation (with F vs Cl & N stability!)               */
/* -------------------------------------------------------------------------- */

interface AffinitySample {
  symbol: string;
  nameBn: string;
  z: number;
  eaKj: number;
  shells: number[];
  radius: number;
  color: string;
  crowded?: boolean;
  note: string;
}

const EA_PERIOD: AffinitySample[] = [
  { symbol: "Li", nameBn: "লিথিয়াম", z: 3, eaKj: 60, shells: [2, 1], radius: 66, color: "#fb7185", note: "ইলেকট্রন নেওয়ার আগ্রহ খুব কম — সামান্য শক্তি নির্গত হয়।" },
  { symbol: "C", nameBn: "কার্বন", z: 6, eaKj: 122, shells: [2, 4], radius: 52, color: "#34d399", note: "আকার ছোট হওয়ায় Li-এর চেয়ে বেশি শক্তি ছাড়ে।" },
  { symbol: "N", nameBn: "নাইট্রোজেন", z: 7, eaKj: 0, shells: [2, 5], radius: 48, color: "#94a3b8", note: "ব্যতিক্রম ★: 2p³ অর্ধপূর্ণ ও অত্যন্ত স্থিতিশীল — তাই নতুন e⁻ নিতে চায় না (প্রায় ০ kJ/mol)!" },
  { symbol: "O", nameBn: "অক্সিজেন", z: 8, eaKj: 141, shells: [2, 6], radius: 44, color: "#38bdf8", note: "ক্ষুদ্র আকার ও নিউক্লিয়ার আকর্ষণে বেশ শক্তি নির্গত হয়।" },
  { symbol: "F", nameBn: "ফ্লুরিন", z: 9, eaKj: 328, shells: [2, 7], radius: 38, color: "#818cf8", crowded: true, note: "অষ্টকের মাত্র ১টি কম — প্রচুর শক্তি নির্গত হয় (তবে Cl-এর চেয়ে একটু কম!)।" },
];

const EA_GROUP17: AffinitySample[] = [
  {
    symbol: "F",
    nameBn: "ফ্লুরিন",
    z: 9,
    eaKj: 328,
    shells: [2, 7],
    radius: 36,
    color: "#f472b6",
    crowded: true,
    note: "ব্যতিক্রম ★: ২য় স্তরটি অতি ছোট — ৭টি e⁻ গাদাগাদি করে থাকায় আগত e⁻ বিকর্ষণ পায় → Cl-এর চেয়ে কম!",
  },
  {
    symbol: "Cl",
    nameBn: "ক্লোরিন",
    z: 17,
    eaKj: 349,
    shells: [2, 8, 7],
    radius: 50,
    color: "#22d3ee",
    note: "সর্বোচ্চ ইলেকট্রন আসক্তি (349 kJ/mol)! ৩য় স্তরে জায়গা বেশি থাকায় নতুন e⁻ সহজে ঢুকে সবচেয়ে বেশি শক্তি ছাড়ে!",
  },
  {
    symbol: "Br",
    nameBn: "ব্রোমিন",
    z: 35,
    eaKj: 325,
    shells: [2, 8, 18, 7],
    radius: 62,
    color: "#38bdf8",
    note: "৪র্থ স্তরে দূরত্ব বেড়ে যাওয়ায় নিউক্লিয়াসের আকর্ষণ কমে → আসক্তি আবার কমে।",
  },
  {
    symbol: "I",
    nameBn: "আয়োডিন",
    z: 53,
    eaKj: 295,
    shells: [2, 8, 18, 18, 7],
    radius: 74,
    color: "#60a5fa",
    note: "৫টি শক্তিস্তর — গ্রুপ ১৭-এর মধ্যে সবচেয়ে কম ইলেকট্রন আসক্তি।",
  },
];

export function ElectronAffinityAnimation() {
  const [mode, setMode] = useState<Mode>("group");
  const [idx, setIdx] = useState(1); // start on Cl
  const [captured, setCaptured] = useState(false);

  const list = mode === "period" ? EA_PERIOD : EA_GROUP17;
  const safeIdx = Math.min(idx, list.length - 1);
  const current = list[safeIdx] ?? list[0];
  const barPct = Math.min(100, Math.round((current.eaKj / 365) * 100));

  const switchMode = (next: Mode) => {
    setMode(next);
    setIdx(0);
    setCaptured(false);
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-cyan-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৫ · ইলেকট্রন আসক্তি (নির্গত শক্তি, kJ/mol)
          </span>
          <h4 className="text-sm font-bold text-white">
            নতুন e⁻ যুক্ত হলে কত শক্তি নির্গত হয়? (কেন Cl &gt; F ও N ≈ 0 ★)
          </h4>
        </div>
        <ModeToggle
          mode={mode}
          onChange={switchMode}
          periodLabel="পর্যায় ২ (সাধারণত বাড়ে)"
          groupLabel="গ্রুপ ১৭ (Cl > F ব্যতিক্রম!)"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {list.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => {
              setIdx(i);
              setCaptured(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold transition-all",
              i === safeIdx
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol}
            {["F", "Cl", "N"].includes(item.symbol) ? "★" : ""}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setCaptured((c) => !c)}
          className="ml-auto inline-flex cursor-pointer items-center gap-1 rounded-lg border border-cyan-400/70 bg-cyan-500/20 px-3 py-1 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30"
        >
          {captured ? "রিসেট করো" : "e⁻ যুক্ত করো!"}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 360 192"
          className="mx-auto w-full max-w-[380px]"
          role="img"
          aria-label={`${current.nameBn} ইলেকট্রন আসক্তি অ্যানিমেশন`}
        >
          <ShellDots
            cx={116}
            cy={92}
            shells={current.shells}
            outerRadius={current.radius}
            accentColor={current.color}
            highlightOuterVacancy={!captured && current.eaKj > 0}
            crowdedRepulsion={current.crowded}
          />

          {/* Released energy pulse rings */}
          {captured && current.eaKj > 0 && (
            <>
              <circle
                cx={116}
                cy={92}
                r={current.radius + 13}
                fill="none"
                stroke="#facc15"
                strokeWidth={2}
                strokeOpacity={0.85}
                strokeDasharray="6 4"
              />
              <circle
                cx={116}
                cy={92}
                r={current.radius + 25}
                fill="none"
                stroke="#fde047"
                strokeWidth={1.2}
                strokeOpacity={0.45}
                strokeDasharray="4 5"
              />
              <text
                x={262}
                y={46}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill="#fde047"
              >
                {current.eaKj} kJ/mol শক্তি নির্গত!
              </text>
            </>
          )}

          {/* Fluorine crowding warning */}
          {current.crowded && (
            <text x={116} y={24} textAnchor="middle" fontSize="9.5" fill="#f9a8d4">
              ছোট স্তরে ৭টি e⁻-এর ভিড় → বিকর্ষণ!
            </text>
          )}

          {/* Nitrogen stability warning */}
          {current.symbol === "N" && captured && (
            <text x={244} y={54} textAnchor="middle" fontSize="10" fill="#cbd5e1">
              2p³ অর্ধপূর্ণ স্থিতিশীল — নিতে চায় না!
            </text>
          )}

          <circle cx={116} cy={92} r={17} fill={current.color} />
          <text
            x={116}
            y={90}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="800"
            fill="#fff"
          >
            {captured && current.eaKj > 0 ? `${current.symbol}⁻` : current.symbol}
          </text>
          <text x={116} y={102} textAnchor="middle" fontSize="8" fill="#fff">
            +{current.z}
          </text>

          <g
            style={{
              transform: `translateX(${
                captured
                  ? current.eaKj > 0
                    ? 116 + current.radius
                    : 228
                  : 286
              }px)`,
              transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={0} cy={92} r={9.5} fill="#22d3ee" stroke="#fff" strokeWidth={1.5} />
            <text
              x={0}
              y={95.5}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="800"
              fill="#0f172a"
            >
              e⁻
            </text>
          </g>

          <text x={180} y={182} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {captured
              ? current.eaKj > 0
                ? `${current.symbol}(g) + e⁻ → ${current.symbol}⁻(g) + ${current.eaKj} kJ/mol`
                : "স্থিতিশীল অর্ধপূর্ণ 2p³-এ নতুন e⁻ যুক্ত হতে শক্তি নির্গত হয় না!"
              : `শক্তিস্তর: ${toBanglaDigits(current.shells.length)}টি · বিন্যাস: ${current.shells.join(", ")}`}
          </text>
        </svg>

        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-200">{current.nameBn} ({current.symbol})</span>
            <span className="font-mono text-cyan-300">{current.eaKj} kJ/mol</span>
          </div>
          <div className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-cyan-200">
            {current.eaKj > 0
              ? `${current.symbol}(g) + e⁻ → ${current.symbol}⁻(g) + ${current.eaKj} kJ/mol`
              : `${current.symbol}(g) + e⁻ → স্থিতিশীল নয় (≈ 0 kJ/mol)`}
          </div>
          <div className="h-3.5 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${barPct}%`, backgroundColor: current.color }}
            />
          </div>
          <p className="text-xs font-medium leading-relaxed text-slate-200">
            {current.note}
          </p>
        </div>
      </div>

      <TrendChart
        items={list}
        selectedIdx={safeIdx}
        onSelect={(i) => {
          setIdx(i);
          setCaptured(false);
        }}
        getValue={(item) => item.eaKj}
        maxValue={365}
        unit="ইলেকট্রন আসক্তি (নির্গত শক্তি, kJ/mol)"
        exceptionSymbols={mode === "group" ? ["F", "Cl"] : ["N", "F"]}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Electronegativity Animation (Tug-of-War Shared Electron Pair!)          */
/* -------------------------------------------------------------------------- */

interface EnSample {
  symbol: string;
  nameBn: string;
  z: number;
  en: number; // Pauling scale
  radius: number;
  color: string;
  note: string;
}

const EN_H = 2.2;

const EN_PERIOD: EnSample[] = [
  { symbol: "Li", nameBn: "লিথিয়াম", z: 3, en: 0.98, radius: 34, color: "#fb7185", note: "Li-এর চেয়ে H বেশি তড়িৎ ঋণাত্মক (2.20 > 0.98) — তাই শেয়ারকৃত ইলেকট্রন জোড়া H-এর দিকে সরে!" },
  { symbol: "Be", nameBn: "বেরিলিয়াম", z: 4, en: 1.57, radius: 31, color: "#fb923c", note: "H-এর টান কিছুটা বেশি থাকায় ইলেকট্রন জোড়া H-এর একটু কাছে থাকে।" },
  { symbol: "B", nameBn: "বোরন", z: 5, en: 2.04, radius: 29, color: "#fbbf24", note: "B ও H-এর ক্ষমতা প্রায় সমান — তাই ইলেকট্রন জোড়া প্রায় মাঝখানে!" },
  { symbol: "C", nameBn: "কার্বন", z: 6, en: 2.55, radius: 27, color: "#34d399", note: "C সামান্য বেশি শক্তিশালী — প্রায় সুষম (অপোলার) সমযোজী বন্ধন (যেমন CH₄)!" },
  { symbol: "N", nameBn: "নাইট্রোজেন", z: 7, en: 3.04, radius: 26, color: "#2dd4bf", note: "N শেয়ারকৃত e⁻ জোড়াকে নিজের দিকে টেনে নেয় → পোলার বন্ধন (যেমন NH₃)!" },
  { symbol: "O", nameBn: "অক্সিজেন", z: 8, en: 3.44, radius: 25, color: "#38bdf8", note: "O বেশ প্রবলভাবে e⁻ টানে → পানিতে (H₂O) O আংশিক ঋণাত্মক (δ⁻) হয়!" },
  { symbol: "F", nameBn: "ফ্লুরিন", z: 9, en: 3.98, radius: 23, color: "#a855f7", note: "পর্যায় সারণির সর্বোচ্চ তড়িৎ ঋণাত্মক মৌল (F = 3.98 ≈ 4.0) — তীব্র পোলার বন্ধন (HF)!" },
];

const EN_GROUP17: EnSample[] = [
  { symbol: "F", nameBn: "ফ্লুরিন", z: 9, en: 3.98, radius: 23, color: "#a855f7", note: "ক্ষুদ্র আকার ও মাত্র ২টি স্তর — কোনো ব্যতিক্রম ছাড়াই সর্বোচ্চ তড়িৎ ঋণাত্মক (F ≈ 4.0)!" },
  { symbol: "Cl", nameBn: "ক্লোরিন", z: 17, en: 3.16, radius: 28, color: "#6366f1", note: "৩টি স্তর হওয়ায় F-এর চেয়ে কম — তবুও HCl-এ বেশ শক্তিশালী পোলার বন্ধন গড়ে!" },
  { symbol: "Br", nameBn: "ব্রোমিন", z: 35, en: 2.96, radius: 32, color: "#38bdf8", note: "৪র্থ স্তরের কারণে দূরত্ব বাড়ে → শেয়ারকৃত e⁻ জোড়াকে টানার ক্ষমতা কমে।" },
  { symbol: "I", nameBn: "আয়োডিন", z: 53, en: 2.66, radius: 36, color: "#2dd4bf", note: "৫ম স্তর — গ্রুপ ১৭-এর মধ্যে সবচেয়ে কম তড়িৎ ঋণাত্মক (2.66)!" },
];

export function ElectronegativityAnimation() {
  const [mode, setMode] = useState<Mode>("period");
  const [idx, setIdx] = useState(6); // Start on Fluorine (most iconic!)

  const list = mode === "period" ? EN_PERIOD : EN_GROUP17;
  const safeIdx = Math.min(idx, list.length - 1);
  const current = list[safeIdx] ?? list[0];

  const diff = current.en - EN_H; // positive => pulls toward X (right); negative => pulls toward H (left)
  const absDiff = Math.abs(diff);

  // Shared electron pair slides along the bond between H (x=96) and X (x=264); midpoint = 180
  const shiftPx = Math.max(-52, Math.min(54, diff * 29));
  const pairX = 180 + shiftPx;

  const bondType =
    absDiff >= 1.7
      ? "অত্যধিক পোলার / আয়নিক প্রবণতা"
      : absDiff >= 0.4
        ? "পোলার সমযোজী বন্ধন"
        : "প্রায় অপোলার (সুষম) সমযোজী বন্ধন";

  const switchMode = (next: Mode) => {
    setMode(next);
    setIdx(0);
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-purple-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৬ · তড়িৎ ঋণাত্মকতা (পলিং স্কেল)
          </span>
          <h4 className="text-sm font-bold text-white">
            সমযোজী বন্ধনে শেয়ারকৃত ইলেকট্রন জোড়ার রশি টানাটানি (H — {current.symbol})!
          </h4>
        </div>
        <ModeToggle
          mode={mode}
          onChange={switchMode}
          periodLabel="পর্যায় ২ (বাম → ডানে বাড়ে)"
          groupLabel="গ্রুপ ১৭ (উপর ↓ নিচে কমে)"
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {list.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-all",
              i === safeIdx
                ? "border-purple-400 bg-purple-500/20 text-purple-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol} ({item.en.toFixed(2)})
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 360 176"
          className="mx-auto w-full max-w-[380px]"
          role="img"
          aria-label={`হাইড্রোজেন ও ${current.nameBn} এর মধ্যে ইলেকট্রন জোড়ার টানাটানি`}
        >
          {/* Bond rope */}
          <line
            x1={96}
            y1={86}
            x2={264}
            y2={86}
            stroke="#475569"
            strokeWidth={5}
            strokeLinecap="round"
          />

          {/* Midpoint tick */}
          <line
            x1={180}
            y1={64}
            x2={180}
            y2={108}
            stroke="#64748b"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <text x={180} y={58} textAnchor="middle" fontSize="8.5" fill="#94a3b8">
            মাঝখান
          </text>

          {/* Tug-of-war polarity cloud halo */}
          <ellipse
            cx={pairX}
            cy={86}
            rx={34}
            ry={18}
            fill={current.color}
            fillOpacity={0.18}
            className="transition-all duration-500"
          />

          {/* Left Atom: Hydrogen (fixed reference EN = 2.20) */}
          <circle cx={96} cy={86} r={22} fill="#0ea5e9" fillOpacity={0.9} />
          <text x={96} y={84} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
            H
          </text>
          <text x={96} y={96} textAnchor="middle" fontSize="8" fill="#e0f2fe">
            2.20
          </text>
          {absDiff >= 0.4 && (
            <text
              x={96}
              y={52}
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill={diff > 0 ? "#fda4af" : "#67e8f9"}
            >
              {diff > 0 ? "δ⁺" : "δ⁻"}
            </text>
          )}

          {/* Right Atom: Selected Element X */}
          <circle
            cx={264}
            cy={86}
            r={current.radius}
            fill={current.color}
            fillOpacity={0.92}
            className="transition-all duration-500"
          />
          <text x={264} y={84} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
            {current.symbol}
          </text>
          <text x={264} y={96} textAnchor="middle" fontSize="8" fill="#fff">
            {current.en.toFixed(2)}
          </text>
          {absDiff >= 0.4 && (
            <text
              x={264}
              y={86 - current.radius - 10}
              textAnchor="middle"
              fontSize="12"
              fontWeight="800"
              fill={diff > 0 ? "#67e8f9" : "#fda4af"}
            >
              {diff > 0 ? "δ⁻" : "δ⁺"}
            </text>
          )}

          {/* Shared Electron Pair (slides along the rope!) */}
          <g
            style={{
              transform: `translateX(${shiftPx}px)`,
              transition: "transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={180} cy={79} r={6.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
            <circle cx={180} cy={93} r={6.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
            <text
              x={180}
              y={116}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#fde047"
            >
              শেয়ারকৃত e⁻ জোড়া
            </text>
          </g>

          <text x={180} y={162} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {absDiff < 0.4
              ? "ইলেকট্রন জোড়া প্রায় মাঝখানেই আছে — সুষম শেয়ারিং!"
              : diff > 0
                ? `${current.symbol} বেশি জোরে টানছে → e⁻ জোড়া ${current.symbol}-এর দিকে সরে গেছে!`
                : `H বেশি জোরে টানছে → e⁻ জোড়া H-এর দিকে সরে গেছে!`}
          </text>
        </svg>

        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-200">
              {current.nameBn} ({current.symbol})
            </span>
            <span className="rounded bg-purple-500/20 px-2 py-0.5 font-mono text-xs text-purple-200">
              EN = {current.en.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-slate-700/80 bg-slate-950/70 px-2.5 py-1.5 text-[11px]">
            <span className="text-slate-400">পার্থক্য (|ΔEN|):</span>
            <span className="font-mono font-bold text-amber-300">
              {absDiff.toFixed(2)}
            </span>
          </div>
          <div className="rounded-lg bg-slate-800/80 px-2.5 py-1.5 text-center text-[11px] font-bold text-sky-200">
            {bondType}
          </div>
          <p className="text-[11px] font-medium leading-relaxed text-slate-300">
            {current.note}
          </p>
        </div>
      </div>

      <TrendChart
        items={list}
        selectedIdx={safeIdx}
        onSelect={setIdx}
        getValue={(item) => item.en}
        maxValue={4.2}
        unit="তড়িৎ ঋণাত্মকতা (পলিং স্কেল)"
      />
    </div>
  );
}
