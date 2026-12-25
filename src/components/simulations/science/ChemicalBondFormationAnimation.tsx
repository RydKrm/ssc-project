"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type BondTab = "ionic" | "covalent" | "metallic";

const TABS: Array<{ id: BondTab; label: string; subtitle: string }> = [
  {
    id: "ionic",
    label: "১. দিয়ে-নেওয়া (আয়নিক)",
    subtitle: "Na তার বাড়তি e⁻-টি Cl-কে দিয়ে দেয় → বিপরীত চার্জের টানে NaCl!",
  },
  {
    id: "covalent",
    label: "২. ভাগাভাগি (সমযোজী)",
    subtitle: "দুটি H পরমাণু মাঝখানে e⁻ শেয়ার করে → স্থিতিশীল H₂ অণু!",
  },
  {
    id: "metallic",
    label: "৩. ইলেকট্রন সাগর (ধাতব)",
    subtitle: "ধাতব পরমাণুগুলো e⁻ ছেড়ে দেয় → মুক্ত ইলেকট্রন সাগর সবাইকে ধরে রাখে!",
  },
];

export function ChemicalBondFormationAnimation() {
  const [tab, setTab] = useState<BondTab>("ionic");
  const [bonded, setBonded] = useState(false);

  const activeTab = TABS.find((t) => t.id === tab) ?? TABS[0];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন · রাসায়নিক বন্ধন কীভাবে তৈরি হয়?
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {activeTab.subtitle}
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setBonded((b) => !b)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
        >
          {bonded ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              আবার শুরু করো
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              বন্ধন তৈরি করো!
            </>
          )}
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id);
              setBonded(false);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              tab === item.id
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Animation Stage */}
      <div className="p-4">
        {tab === "ionic" && (
          <svg
            viewBox="0 0 420 190"
            className="mx-auto w-full max-w-[460px]"
            role="img"
            aria-label="সোডিয়াম ও ক্লোরিনের মধ্যে আয়নিক বন্ধন গঠন"
          >
            {/* Bond attraction line when formed */}
            {bonded && (
              <line
                x1={154}
                y1={92}
                x2={266}
                y2={92}
                stroke="#fde047"
                strokeWidth={3}
                strokeDasharray="6 4"
              />
            )}

            {/* Left Atom: Na */}
            <g
              style={{
                transform: `translateX(${bonded ? 24 : 0}px)`,
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* Outer shell fades subtly once Na loses its 3rd-shell electron */}
              <circle
                cx={112}
                cy={92}
                r={52}
                fill="none"
                stroke={bonded ? "#475569" : "#fb7185"}
                strokeWidth={bonded ? 1 : 2}
                strokeOpacity={bonded ? 0.25 : 0.9}
                strokeDasharray={bonded ? "4 4" : undefined}
                className="transition-all duration-700"
              />
              {/* 2nd full shell (stable 8) */}
              <circle
                cx={112}
                cy={92}
                r={36}
                fill="none"
                stroke={bonded ? "#34d399" : "#64748b"}
                strokeWidth={bonded ? 2.4 : 1.2}
                strokeDasharray={bonded ? undefined : "3 3"}
                className="transition-all duration-700"
              />
              <circle cx={112} cy={92} r={20} fill="#fb7185" />
              <text x={112} y={96} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                {bonded ? "Na⁺" : "Na"}
              </text>
              <text x={112} y={162} textAnchor="middle" fontSize="10" fill={bonded ? "#6ee7b7" : "#cbd5e1"}>
                {bonded ? "2, 8 (স্থিতিশীল!)" : "2, 8, 1 (১টি বাড়তি)"}
              </text>
            </g>

            {/* Right Atom: Cl */}
            <g
              style={{
                transform: `translateX(${bonded ? -24 : 0}px)`,
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle
                cx={308}
                cy={92}
                r={52}
                fill="none"
                stroke={bonded ? "#34d399" : "#818cf8"}
                strokeWidth={bonded ? 2.4 : 2}
                className="transition-all duration-700"
              />
              <circle
                cx={308}
                cy={92}
                r={36}
                fill="none"
                stroke="#64748b"
                strokeWidth={1.2}
                strokeDasharray="3 3"
              />
              {/* 7 static outer electrons */}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const angle = ((i + 1) * 2 * Math.PI) / 8 + Math.PI;
                return (
                  <circle
                    key={i}
                    cx={308 + 52 * Math.cos(angle)}
                    cy={92 + 52 * Math.sin(angle)}
                    r={3.5}
                    fill="#38bdf8"
                  />
                );
              })}
              {/* Vacancy slot on left edge */}
              {!bonded && (
                <circle
                  cx={256}
                  cy={92}
                  r={6}
                  fill="rgba(253,224,71,0.12)"
                  stroke="#fde047"
                  strokeWidth={1.4}
                  strokeDasharray="2 2"
                />
              )}
              <circle cx={308} cy={92} r={20} fill="#6366f1" />
              <text x={308} y={96} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                {bonded ? "Cl⁻" : "Cl"}
              </text>
              <text x={308} y={162} textAnchor="middle" fontSize="10" fill={bonded ? "#6ee7b7" : "#cbd5e1"}>
                {bonded ? "2, 8, 8 (স্থিতিশীল!)" : "2, 8, 7 (১টি কম)"}
              </text>
            </g>

            {/* Flying electron from Na to Cl */}
            <g
              style={{
                transform: `translateX(${bonded ? 68 : 0}px)`,
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle cx={164} cy={92} r={7.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.5} />
              <text x={164} y={95} textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0f172a">
                e⁻
              </text>
            </g>

            <text x={210} y={24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={bonded ? "#fde047" : "#94a3b8"}>
              {bonded
                ? "বিপরীত চার্জের (+) ও (−) আকর্ষণে তৈরি হলো NaCl (খাদ্যলবণ)!"
                : "‘বন্ধন তৈরি করো!’ বাটনে ক্লিক করে ইলেকট্রন আদান-প্রদান দেখো"}
            </text>
          </svg>
        )}

        {tab === "covalent" && (
          <svg
            viewBox="0 0 420 190"
            className="mx-auto w-full max-w-[460px]"
            role="img"
            aria-label="দুটি হাইড্রোজেন পরমাণুর মধ্যে সমযোজী বন্ধন গঠন"
          >
            {/* Left Hydrogen */}
            <g
              style={{
                transform: `translateX(${bonded ? 44 : 0}px)`,
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle
                cx={130}
                cy={94}
                r={52}
                fill={bonded ? "rgba(56,189,248,0.12)" : "none"}
                stroke={bonded ? "#34d399" : "#38bdf8"}
                strokeWidth={2.2}
                className="transition-colors duration-700"
              />
              <circle cx={130} cy={94} r={18} fill="#0ea5e9" />
              <text x={130} y={99} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
                H
              </text>
              <text x={130} y={166} textAnchor="middle" fontSize="10" fill={bonded ? "#6ee7b7" : "#cbd5e1"}>
                {bonded ? "২টি e⁻ (স্থিতিশীল!)" : "১টি e⁻ (১টি দরকার)"}
              </text>
            </g>

            {/* Right Hydrogen */}
            <g
              style={{
                transform: `translateX(${bonded ? -44 : 0}px)`,
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle
                cx={290}
                cy={94}
                r={52}
                fill={bonded ? "rgba(56,189,248,0.12)" : "none"}
                stroke={bonded ? "#34d399" : "#38bdf8"}
                strokeWidth={2.2}
                className="transition-colors duration-700"
              />
              <circle cx={290} cy={94} r={18} fill="#0ea5e9" />
              <text x={290} y={99} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
                H
              </text>
              <text x={290} y={166} textAnchor="middle" fontSize="10" fill={bonded ? "#6ee7b7" : "#cbd5e1"}>
                {bonded ? "২টি e⁻ (স্থিতিশীল!)" : "১টি e⁻ (১টি দরকার)"}
              </text>
            </g>

            {/* Shared electron 1 */}
            <g
              style={{
                transform: `translate(${bonded ? 28 : 0}px, ${bonded ? -10 : 0}px)`,
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle cx={182} cy={94} r={7} fill="#fde047" stroke="#0f172a" strokeWidth={1.4} />
              <text x={182} y={97} textAnchor="middle" fontSize="7" fontWeight="800" fill="#0f172a">
                e⁻
              </text>
            </g>

            {/* Shared electron 2 */}
            <g
              style={{
                transform: `translate(${bonded ? -28 : 0}px, ${bonded ? 10 : 0}px)`,
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle cx={238} cy={94} r={7} fill="#22d3ee" stroke="#0f172a" strokeWidth={1.4} />
              <text x={238} y={97} textAnchor="middle" fontSize="7" fontWeight="800" fill="#0f172a">
                e⁻
              </text>
            </g>

            <text x={210} y={24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={bonded ? "#6ee7b7" : "#94a3b8"}>
              {bonded
                ? "দুজনেই মাঝখানের ২টি ইলেকট্রন ভাগ করে নিল → H—H (H₂) অণু!"
                : "দুজনেরই ১টি করে দরকার — কেউ কাউকে না দিয়ে শেয়ার করবে!"}
            </text>
          </svg>
        )}

        {tab === "metallic" && (
          <svg
            viewBox="0 0 420 190"
            className="mx-auto w-full max-w-[460px]"
            role="img"
            aria-label="ধাতব বন্ধন ও ইলেকট্রন সাগর"
          >
            {/* Sea background glow */}
            <rect
              x={56}
              y={42}
              width={308}
              height={108}
              rx={18}
              fill={bonded ? "rgba(56,189,248,0.16)" : "rgba(100,116,139,0.08)"}
              stroke={bonded ? "#38bdf8" : "#334155"}
              strokeWidth={1.5}
              strokeDasharray={bonded ? undefined : "4 4"}
              className="transition-all duration-700"
            />

            {/* 4 × 2 Metal Atoms/Ions */}
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => {
                const cx = 108 + col * 68;
                const cy = 74 + row * 44;
                return (
                  <g key={`${col}-${row}`}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={16}
                      fill={bonded ? "#f59e0b" : "#64748b"}
                      className="transition-colors duration-700"
                    />
                    <text
                      x={cx}
                      y={cy + 5}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="800"
                      fill="#fff"
                    >
                      {bonded ? "M⁺" : "M"}
                    </text>
                  </g>
                );
              })
            )}

            {/* Free electrons drifting into a shared sea */}
            {[
              { x: 86, y: 56, tx: 60, ty: 44 },
              { x: 152, y: 56, tx: 30, ty: -6 },
              { x: 220, y: 56, tx: -34, ty: 38 },
              { x: 288, y: 56, tx: 42, ty: 44 },
              { x: 108, y: 138, tx: 34, ty: -42 },
              { x: 186, y: 138, tx: -36, ty: -14 },
              { x: 264, y: 138, tx: 48, ty: -38 },
              { x: 332, y: 138, tx: -58, ty: -14 },
            ].map((dot, i) => (
              <circle
                key={i}
                cx={dot.x}
                cy={dot.y}
                r={5.2}
                fill="#38bdf8"
                stroke="#0f172a"
                strokeWidth={1}
                style={{
                  transform: bonded
                    ? `translate(${dot.tx * 0.45}px, ${dot.ty * 0.45}px)`
                    : "translate(0px, 0px)",
                  transition: "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
            ))}

            <text x={210} y={24} textAnchor="middle" fontSize="11.5" fontWeight="700" fill={bonded ? "#7dd3fc" : "#94a3b8"}>
              {bonded
                ? "মুক্ত ইলেকট্রন সাগর (+) আয়নগুলোকে শক্ত করে বেঁধে রেখেছে!"
                : "ধাতব খণ্ডের ভেতরে পরমাণুগুলো কীভাবে একসাথে আটকে থাকে?"}
            </text>

            <text x={210} y={173} textAnchor="middle" fontSize="10" fill="#cbd5e1">
              {bonded
                ? "এই মুক্ত ইলেকট্রনগুলোর কারণেই ধাতু বিদ্যুৎ ও তাপ সহজে পরিবহন করে!"
                : "‘বন্ধন তৈরি করো!’ বাটনে ক্লিক করে ইলেকট্রন সাগর দেখো"}
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
