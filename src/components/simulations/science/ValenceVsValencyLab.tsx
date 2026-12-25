"use client";

import { useState } from "react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface ValenceSample {
  symbol: string;
  nameBn: string;
  z: number;
  shells: number[];
  valenceElectrons: number;
  valency: number;
  rule: string;
  reason: string;
  color: string;
}

const SAMPLES: ValenceSample[] = [
  {
    symbol: "Na",
    nameBn: "সোডিয়াম",
    z: 11,
    shells: [2, 8, 1],
    valenceElectrons: 1,
    valency: 1,
    rule: "শেষ স্তরে ১টি → ত্যাগ করবে ১টি",
    reason: "১টি e⁻ ছাড়লেই (2, 8) অষ্টক পূর্ণ হয় — তাই যোজ্যতা ইলেকট্রন ১ ও যোজনীও ১!",
    color: "#fb7185",
  },
  {
    symbol: "Mg",
    nameBn: "ম্যাগনেসিয়াম",
    z: 12,
    shells: [2, 8, 2],
    valenceElectrons: 2,
    valency: 2,
    rule: "শেষ স্তরে ২টি → ত্যাগ করবে ২টি",
    reason: "২টি e⁻ ছাড়লেই (2, 8) স্থিতিশীল হয় — তাই যোজ্যতা ইলেকট্রন ২ ও যোজনীও ২!",
    color: "#fb923c",
  },
  {
    symbol: "Al",
    nameBn: "অ্যালুমিনিয়াম",
    z: 13,
    shells: [2, 8, 3],
    valenceElectrons: 3,
    valency: 3,
    rule: "শেষ স্তরে ৩টি → ত্যাগ করবে ৩টি",
    reason: "৩টি e⁻ ছাড়লেই (2, 8) পূর্ণ হয় — তাই যোজ্যতা ইলেকট্রন ৩ ও যোজনীও ৩!",
    color: "#2dd4bf",
  },
  {
    symbol: "C",
    nameBn: "কার্বন",
    z: 6,
    shells: [2, 4],
    valenceElectrons: 4,
    valency: 4,
    rule: "শেষ স্তরে ৪টি → শেয়ার করবে ৪টি",
    reason: "৪টি e⁻ ছেড়ে দেওয়া বা নেওয়া কঠিন — তাই ৪টিই শেয়ার করে। যোজনী ৪!",
    color: "#34d399",
  },
  {
    symbol: "N",
    nameBn: "নাইট্রোজেন",
    z: 7,
    shells: [2, 5],
    valenceElectrons: 5,
    valency: 3,
    rule: "৮ − ৫ = ৩টি e⁻ দরকার!",
    reason: "যোজ্যতা ইলেকট্রন ৫টি হলেও অষ্টক পূর্ণ করতে মাত্র ৩টি দরকার — তাই যোজনী ৩!",
    color: "#38bdf8",
  },
  {
    symbol: "O",
    nameBn: "অক্সিজেন",
    z: 8,
    shells: [2, 6],
    valenceElectrons: 6,
    valency: 2,
    rule: "৮ − ৬ = ২টি e⁻ দরকার!",
    reason: "যোজ্যতা ইলেকট্রন ৬টি হলেও অষ্টক পূর্ণ করতে মাত্র ২টি দরকার — তাই যোজনী ২!",
    color: "#0ea5e9",
  },
  {
    symbol: "Cl",
    nameBn: "ক্লোরিন",
    z: 17,
    shells: [2, 8, 7],
    valenceElectrons: 7,
    valency: 1,
    rule: "৮ − ৭ = ১টি e⁻ দরকার!",
    reason: "যোজ্যতা ইলেকট্রন ৭টি হলেও অষ্টক পূর্ণ করতে মাত্র ১টি দরকার — তাই যোজনী ১!",
    color: "#818cf8",
  },
  {
    symbol: "Ar",
    nameBn: "আর্গন",
    z: 18,
    shells: [2, 8, 8],
    valenceElectrons: 8,
    valency: 0,
    rule: "৮ − ৮ = ০ (অষ্টক পূর্ণ!)",
    reason: "শেষ স্তর আগে থেকেই পূর্ণ — কোনো ইলেকট্রন দেওয়া-নেওয়া বা শেয়ার লাগে না, তাই যোজনী ০!",
    color: "#c084fc",
  },
];

export function ValenceVsValencyLab() {
  const [idx, setIdx] = useState(6); // Default to Cl (most dramatic difference: 7 vs 1!)
  const sample = SAMPLES[idx] ?? SAMPLES[0];

  const cx = 92;
  const cy = 88;
  const numShells = sample.shells.length;
  const maxR = numShells === 2 ? 56 : 66;
  const vacancies =
    sample.valenceElectrons >= 5 && sample.valenceElectrons < 8
      ? 8 - sample.valenceElectrons
      : 0;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <span className="text-[10.5px] font-semibold text-sky-300">
          ইন্টারেক্টিভ তুলনা · যোজ্যতা ইলেকট্রন বনাম যোজনী (ক্লিক করে দেখো!)
        </span>
        <h4 className="mt-0.5 text-sm font-bold text-white">
          একই পরমাণুর “যোজ্যতা ইলেকট্রন” আর “যোজনী” সবসময় এক নয়!
        </h4>
      </div>

      {/* Element selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {SAMPLES.map((item, i) => (
          <button
            key={item.symbol}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === idx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.symbol} ({item.nameBn})
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[195px_1fr]">
        <svg
          viewBox="0 0 184 180"
          className="mx-auto w-[184px]"
          role="img"
          aria-label={`${sample.nameBn} পরমাণুর যোজ্যতা ইলেকট্রন ও খালি ঘর`}
        >
          {sample.shells.map((cnt, sIdx) => {
            const isOuter = sIdx === numShells - 1;
            const r = 20 + ((sIdx + 1) / numShells) * (maxR - 20);
            const totalSlots = isOuter && vacancies > 0 ? 8 : cnt;

            return (
              <g key={sIdx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke={isOuter ? sample.color : "#475569"}
                  strokeWidth={isOuter ? 2.2 : 1.1}
                  strokeDasharray={isOuter ? undefined : "3 3"}
                />
                {/* Actual electrons */}
                {Array.from({ length: cnt }, (_, eIdx) => {
                  const angle = (2 * Math.PI * eIdx) / totalSlots - Math.PI / 2;
                  return (
                    <circle
                      key={`e-${sIdx}-${eIdx}`}
                      cx={cx + r * Math.cos(angle)}
                      cy={cy + r * Math.sin(angle)}
                      r={isOuter ? 4.8 : 2.3}
                      fill={isOuter ? "#fde047" : "#64748b"}
                      stroke={isOuter ? "#0f172a" : "none"}
                      strokeWidth={isOuter ? 1 : 0}
                    />
                  );
                })}
                {/* Vacancy slots for nonmetals (5,6,7) */}
                {isOuter &&
                  vacancies > 0 &&
                  Array.from({ length: vacancies }, (_, vIdx) => {
                    const angle =
                      (2 * Math.PI * (cnt + vIdx)) / 8 - Math.PI / 2;
                    return (
                      <circle
                        key={`v-${vIdx}`}
                        cx={cx + r * Math.cos(angle)}
                        cy={cy + r * Math.sin(angle)}
                        r={5}
                        fill="rgba(34,211,238,0.12)"
                        stroke="#22d3ee"
                        strokeWidth={1.5}
                        strokeDasharray="2 2"
                      />
                    );
                  })}
              </g>
            );
          })}

          <circle cx={cx} cy={cy} r={18} fill={sample.color} />
          <text
            x={cx}
            y={cy + 4}
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fill="#fff"
          >
            {sample.symbol}
          </text>

          <text x={cx} y={172} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            বিন্যাস: {sample.shells.join(", ")} (Z={toBanglaDigits(sample.z)})
          </text>
        </svg>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-yellow-400/40 bg-yellow-500/10 p-3">
              <div className="text-[10.5px] font-bold text-yellow-300">
                যোজ্যতা ইলেকট্রন
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white">
                {toBanglaDigits(sample.valenceElectrons)}টি
              </div>
              <div className="mt-0.5 text-[10px] text-yellow-100/80">
                হলুদ বিন্দু (শেষ স্তরে)
              </div>
            </div>

            <div className="rounded-xl border border-cyan-400/40 bg-cyan-500/10 p-3">
              <div className="text-[10.5px] font-bold text-cyan-300">
                যোজনী (যোজ্যতা)
              </div>
              <div className="mt-1 text-2xl font-extrabold text-white">
                {toBanglaDigits(sample.valency)}
              </div>
              <div className="mt-0.5 text-[10px] text-cyan-100/80">
                {vacancies > 0 ? "নীল খালি ঘর (দরকার)" : "ত্যাগ / শেয়ার"}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-xs font-semibold text-sky-200">
            হিসাব: {sample.rule}
          </div>

          <p className="text-xs leading-relaxed text-slate-300">
            {sample.reason}
          </p>
        </div>
      </div>
    </div>
  );
}
