"use client";

import { useState } from "react";
import { Hammer, RotateCcw, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

type MetalPropTab = "conduct" | "malleable" | "heat";

export function MetallicPropertiesLab() {
  const [tab, setTab] = useState<MetalPropTab>("conduct");
  const [active, setActive] = useState(false);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            ইন্টারেক্টিভ ল্যাব · ইলেকট্রন সাগর মডেল ও ধাতুর বৈশিষ্ট্য
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {tab === "conduct"
              ? "বিদ্যুৎ প্রবাহ দিলে মুক্ত ইলেকট্রনগুলো কী করে?"
              : tab === "malleable"
                ? "হাতুড়ি মারলে ধাতু ভাঙে না কেন — বরং পাতলা পাত হয়?"
                : "এক প্রান্তে তাপ দিলে অন্য প্রান্ত দ্রুত গরম হয় কেন?"}
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setActive((a) => !a)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/70 bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/30"
        >
          {active ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : tab === "conduct" ? (
            <>
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              ব্যাটারি চালু করো!
            </>
          ) : tab === "malleable" ? (
            <>
              <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
              হাতুড়ি মারো!
            </>
          ) : (
            "তাপ প্রয়োগ করো!"
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {(
          [
            { id: "conduct", label: "১. বিদ্যুৎ পরিবাহিতা" },
            { id: "malleable", label: "২. নমনীয়তা (ভাঙে না!)" },
            { id: "heat", label: "৩. তাপ পরিবাহিতা" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id);
              setActive(false);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              tab === item.id
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* SVG Stage */}
      <div className="p-4">
        <svg
          viewBox="0 0 460 190"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="ধাতব বন্ধন ও ইলেকট্রন সাগরের বৈশিষ্ট্য"
        >
          {/* Metal bar backdrop */}
          <rect
            x={58}
            y={42}
            width={344}
            height={108}
            rx={16}
            fill={
              tab === "heat" && active
                ? "rgba(249,115,22,0.16)"
                : "rgba(56,189,248,0.12)"
            }
            stroke={active ? "#fbbf24" : "#475569"}
            strokeWidth={1.8}
            className="transition-colors duration-700"
          />

          {/* Polarity markers for Conductivity */}
          {tab === "conduct" && (
            <>
              <text x={32} y={102} textAnchor="middle" fontSize="18" fontWeight="800" fill={active ? "#38bdf8" : "#64748b"}>
                −
              </text>
              <text x={428} y={102} textAnchor="middle" fontSize="18" fontWeight="800" fill={active ? "#fb7185" : "#64748b"}>
                +
              </text>
            </>
          )}

          {/* Hammer arrow for Malleability */}
          {tab === "malleable" && active && (
            <text x={30} y={76} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fbbf24">
              ➔
            </text>
          )}

          {/* Heat flame marker */}
          {tab === "heat" && active && (
            <text x={30} y={102} textAnchor="middle" fontSize="18">
              🔥
            </text>
          )}

          {/* Top layer metal atomic cores (shifts smoothly in malleable mode without shattering!) */}
          <g
            style={{
              transform:
                tab === "malleable" && active
                  ? "translateX(34px)"
                  : "translateX(0px)",
              transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {[0, 1, 2, 3, 4].map((col) => {
              const x = 104 + col * 62;
              return (
                <g key={`top-${col}`}>
                  <circle cx={x} cy={74} r={16} fill="#f59e0b" stroke="#0f172a" strokeWidth={2} />
                  <text x={x} y={79} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">
                    M⁺
                  </text>
                </g>
              );
            })}
          </g>

          {/* Bottom layer metal atomic cores */}
          {[0, 1, 2, 3, 4].map((col) => {
            const x = 104 + col * 62;
            return (
              <g key={`bot-${col}`}>
                <circle cx={x} cy={122} r={16} fill="#f59e0b" stroke="#0f172a" strokeWidth={2} />
                <text x={x} y={127} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">
                  M⁺
                </text>
              </g>
            );
          })}

          {/* Sea of free electrons */}
          {[
            { x: 96, y: 54 },
            { x: 158, y: 98 },
            { x: 222, y: 56 },
            { x: 282, y: 98 },
            { x: 344, y: 56 },
            { x: 128, y: 140 },
            { x: 252, y: 140 },
            { x: 316, y: 140 },
          ].map((e, i) => {
            const dx =
              tab === "conduct" && active
                ? 42
                : tab === "heat" && active
                  ? 38
                  : tab === "malleable" && active
                    ? 14
                    : 0;
            return (
              <g
                key={i}
                style={{
                  transform: `translateX(${dx}px)`,
                  transition: "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle
                  cx={e.x}
                  cy={e.y}
                  r={5.8}
                  fill={tab === "heat" && active ? "#fde047" : "#38bdf8"}
                  stroke="#0f172a"
                  strokeWidth={1.2}
                />
              </g>
            );
          })}

          <text x={230} y={24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={active ? "#6ee7b7" : "#cbd5e1"}>
            {tab === "conduct"
              ? active
                ? "মুক্ত ইলেকট্রনগুলো (−) থেকে (+) প্রান্তের দিকে একসাথে ছুটছে → বিদ্যুৎ প্রবাহ!"
                : "ব্যাটারি বন্ধ: মুক্ত ইলেকট্রনগুলো এলোমেলোভাবে ঘুরে বেড়ায়।"
              : tab === "malleable"
                ? active
                  ? "স্তর সরে গেলেও ইলেকট্রন সাগর কুশনের মতো M⁺-কে ধরে রাখে — ভাঙে না!"
                  : "দেখো, আঘাত করলে লবণের মতো ভাঙে নাকি বাঁকা হয়?"
                : active
                  ? "তাপশক্তি পাওয়া মুক্ত e⁻ দ্রুত অন্য প্রান্তে শক্তি ছড়িয়ে দেয় → সুপরিবাহী!"
                  : "রান্নার হাঁড়ি বা তামার তার এত দ্রুত গরম হয় কেন?"}
          </text>

          <text x={230} y={175} textAnchor="middle" fontSize="9.8" fill="#94a3b8">
            {tab === "malleable"
              ? "এ কারণেই ধাতুকে পিটিয়ে পাতলা পাত ও টেনে সরু তার তৈরি করা যায়!"
              : "M⁺ = পারমাণবিক শাঁস (Atomic Core)  ·  নীল বিন্দু = মুক্ত সঞ্চারণশীল ইলেকট্রন"}
          </text>
        </svg>
      </div>
    </div>
  );
}
