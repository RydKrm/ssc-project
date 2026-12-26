"use client";

import { useState } from "react";
import { cn, toBanglaDigits } from "@/lib/utils";

type TabId = "series" | "concentration" | "electrode";

const CATION_SERIES = ["Li⁺", "K⁺", "Na⁺", "Mg²⁺", "Al³⁺", "Zn²⁺", "Fe²⁺", "Sn²⁺", "Pb²⁺", "H⁺", "Cu²⁺", "Ag⁺", "Au³⁺"];
const ANION_SERIES = ["SO₄²⁻", "NO₃⁻", "Cl⁻", "Br⁻", "I⁻", "OH⁻"];

interface PairOption {
  id: string;
  label: string;
  kind: "cation" | "anion";
  a: string;
  b: string;
  winner: string;
  eq: string;
  why: string;
}

const PAIR_OPTIONS: PairOption[] = [
  {
    id: "na-h",
    label: "Na⁺ বনাম H⁺",
    kind: "cation",
    a: "Na⁺",
    b: "H⁺",
    winner: "H⁺",
    eq: "2H⁺ + 2e⁻ → H₂(g)↑",
    why: "ক্যাটায়ন সারিতে H⁺, Na⁺-এর নিচে থাকে — তাই H⁺ আগে ইলেকট্রন গ্রহণ করে বিজারিত হয়!",
  },
  {
    id: "zn-fe",
    label: "Zn²⁺ বনাম Fe²⁺",
    kind: "cation",
    a: "Zn²⁺",
    b: "Fe²⁺",
    winner: "Fe²⁺",
    eq: "Fe²⁺ + 2e⁻ → Fe(s)",
    why: "সারিতে Fe²⁺, Zn²⁺-এর নিচে অবস্থিত — তাই Fe²⁺ আগে ক্যাথোডে বিজারিত হয়ে Fe ধাতু জমায়!",
  },
  {
    id: "h-cu",
    label: "H⁺ বনাম Cu²⁺",
    kind: "cation",
    a: "H⁺",
    b: "Cu²⁺",
    winner: "Cu²⁺",
    eq: "Cu²⁺ + 2e⁻ → Cu(s)",
    why: "সারিতে Cu²⁺, H⁺-এর নিচে থাকায় জলীয় CuSO₄-এ H₂ না উঠে ক্যাথোডে লালচে Cu জমা হয়!",
  },
  {
    id: "so4-cl",
    label: "SO₄²⁻ বনাম Cl⁻",
    kind: "anion",
    a: "SO₄²⁻",
    b: "Cl⁻",
    winner: "Cl⁻",
    eq: "2Cl⁻ → Cl₂(g)↑ + 2e⁻",
    why: "অ্যানায়ন সারিতে Cl⁻, SO₄²⁻-এর নিচে — তাই Cl⁻ আগে ইলেকট্রন ত্যাগ করে জারিত হয়!",
  },
  {
    id: "cl-oh",
    label: "Cl⁻ বনাম OH⁻ (লঘু)",
    kind: "anion",
    a: "Cl⁻",
    b: "OH⁻",
    winner: "OH⁻",
    eq: "4OH⁻ → 2H₂O + O₂(g)↑ + 4e⁻",
    why: "ঘনমাত্রা খুব বেশি না হলে NCTB অ্যানায়ন সারিতে OH⁻ নিচে থাকায় OH⁻ আগে জারিত হয়!",
  },
];

export function SelectiveDischargeLab() {
  const [tab, setTab] = useState<TabId>("series");
  const [pairId, setPairId] = useState<string>("na-h");
  const [isConcentrated, setIsConcentrated] = useState(true);
  const [electrode, setElectrode] = useState<"pt" | "hg">("pt");

  const activePair = PAIR_OPTIONS.find((p) => p.id === pairId) ?? PAIR_OPTIONS[0];
  const ladder = activePair.kind === "cation" ? CATION_SERIES : ANION_SERIES;

  return (
    <div className="my-6 rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-accent uppercase">
            ইন্টারেক্টিভ ডিসিশন ল্যাব · ৩টি নিয়ম
          </div>
          <div className="text-base font-bold text-foreground sm:text-lg">
            একাধিক আয়ন থাকলে কোনটি আগে চার্জমুক্ত হবে?
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-surface-muted p-1">
          {[
            { id: "series" as const, label: "১. সক্রিয়তা সারি" },
            { id: "concentration" as const, label: "২. ঘনমাত্রার প্রভাব" },
            { id: "electrode" as const, label: "৩. তড়িৎদ্বারের প্রকৃতি" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition",
                tab === item.id
                  ? "bg-accent text-white shadow-xs"
                  : "text-muted hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "series" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {PAIR_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPairId(opt.id)}
                className={cn(
                  "cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition",
                  pairId === opt.id
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border bg-surface text-foreground hover:border-accent/40"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <div className="rounded-xl bg-slate-950 p-3">
              <div className="mb-2 text-center text-[11px] font-semibold text-slate-300">
                {activePair.kind === "cation" ? "ক্যাটায়ন সারি (নিচে = আগে বিজারণ ↓)" : "অ্যানায়ন সারি · NCTB (নিচে = আগে জারণ ↓)"}
              </div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {ladder.map((ion, idx) => {
                  const isWinner = ion === activePair.winner;
                  const isLoser = (ion === activePair.a || ion === activePair.b) && !isWinner;
                  return (
                    <div
                      key={ion}
                      className={cn(
                        "rounded-lg border px-2 py-1 text-xs font-bold transition",
                        isWinner
                          ? "border-emerald-400 bg-emerald-500/25 text-emerald-200 ring-2 ring-emerald-400/50"
                          : isLoser
                            ? "border-amber-400/70 bg-amber-500/20 text-amber-200"
                            : "border-slate-700 bg-slate-900 text-slate-400"
                      )}
                    >
                      {toBanglaDigits(idx + 1)}. {ion}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-xl border border-accent/25 bg-accent/5 p-4">
              <div className="text-xs font-semibold text-accent">
                বিজয়ী আয়ন ({activePair.kind === "cation" ? "ক্যাথোডে বিজারণ" : "অ্যানোডে জারণ"}):
              </div>
              <div className="mt-1 text-2xl font-extrabold text-foreground">
                {activePair.winner}
              </div>
              <div className="mt-2 inline-block rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-sm font-bold text-emerald-300">
                {activePair.eq}
              </div>
              <div className="mt-2.5 text-sm leading-relaxed text-foreground/90">
                {activePair.why}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "concentration" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsConcentrated(true)}
              className={cn(
                "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition",
                isConcentrated
                  ? "border-lime-500 bg-lime-500/15 text-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              গাঢ় NaCl (0.1 M বা বেশি)
            </button>
            <button
              type="button"
              onClick={() => setIsConcentrated(false)}
              className={cn(
                "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition",
                !isConcentrated
                  ? "border-sky-500 bg-sky-500/15 text-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              অতিলঘু NaCl (খুব কম Cl⁻)
            </button>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-3">
            <svg viewBox="0 0 460 156" className="w-full" role="img" aria-label="ঘনমাত্রার প্রভাব অ্যানোডে Cl- বনাম OH-">
              <text x="230" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
                অ্যানোডে (+) লড়াই: Cl⁻ বনাম OH⁻ (ঘনমাত্রার তুলনা)
              </text>

              {/* Cl- bar */}
              <text x="20" y="54" fill="#bef264" fontSize="10.5" fontWeight="700">Cl⁻</text>
              <rect x="64" y="40" width="280" height="20" rx="6" fill="#1e293b" />
              <rect
                x="64"
                y="40"
                width={isConcentrated ? 276 : 48}
                height="20"
                rx="6"
                fill="#84cc16"
                style={{ transition: "width 0.45s ease" }}
              />
              <text x="354" y="54" fill="#d9f99d" fontSize="9.8" fontWeight="600">
                {isConcentrated ? "0.1 M (10⁶× বেশি!)" : "অতি সামান্য"}
              </text>

              {/* OH- bar */}
              <text x="20" y="88" fill="#d8b4fe" fontSize="10.5" fontWeight="700">OH⁻</text>
              <rect x="64" y="74" width="280" height="20" rx="6" fill="#1e293b" />
              <rect
                x="64"
                y="74"
                width={isConcentrated ? 14 : 18}
                height="20"
                rx="6"
                fill="#a855f7"
              />
              <text x="354" y="88" fill="#e9d5ff" fontSize="9.8" fontWeight="600">
                10⁻⁷ M (পানি থেকে)
              </text>

              {/* Result panel */}
              <rect x="20" y="106" width="420" height="38" rx="8" fill={isConcentrated ? "#14532d" : "#0c4a6e"} fillOpacity="0.85" stroke={isConcentrated ? "#84cc16" : "#38bdf8"} strokeWidth="1" />
              <text x="230" y="123" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">
                {isConcentrated
                  ? "ফলাফল: সংখ্যায় ১০ লক্ষ গুণ বেশি হওয়ায় Cl⁻ জেতে → Cl₂(g)↑ বেরোয়!"
                  : "ফলাফল: অতিলঘু দ্রবণে প্রবণতা অনুযায়ী OH⁻ জেতে → O₂(g)↑ বেরোয়!"}
              </text>
              <text x="230" y="137" textAnchor="middle" fill="#fde047" fontSize="9">
                {isConcentrated ? "2Cl⁻ → Cl₂(g)↑ + 2e⁻" : "4OH⁻ → 2H₂O(l) + O₂(g)↑ + 4e⁻"}
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === "electrode" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setElectrode("pt")}
              className={cn(
                "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition",
                electrode === "pt"
                  ? "border-sky-500 bg-sky-500/15 text-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              প্ল্যাটিনাম (Pt) / গ্রাফাইট ক্যাথোড
            </button>
            <button
              type="button"
              onClick={() => setElectrode("hg")}
              className={cn(
                "cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition",
                electrode === "hg"
                  ? "border-purple-500 bg-purple-500/15 text-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              পারদ (Hg) ক্যাথোড (ব্যতিক্রম!)
            </button>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-3">
            <svg viewBox="0 0 460 156" className="w-full" role="img" aria-label="তড়িৎদ্বারের প্রকৃতির প্রভাব">
              {/* Cathode bar */}
              <rect
                x="44"
                y="26"
                width="34"
                height="98"
                rx="6"
                fill={electrode === "pt" ? "#64748b" : "#94a3b8"}
                stroke={electrode === "pt" ? "#38bdf8" : "#c084fc"}
                strokeWidth="2.4"
              />
              <text x="61" y="140" textAnchor="middle" fill={electrode === "pt" ? "#7dd3fc" : "#d8b4fe"} fontSize="9.8" fontWeight="700">
                {electrode === "pt" ? "Pt / C (−)" : "Hg পারদ (−)"}
              </text>

              {/* Winning ion approaching */}
              <circle cx="122" cy="74" r="15" fill={electrode === "pt" ? "#0c4a6e" : "#1e3a8a"} stroke={electrode === "pt" ? "#f8fafc" : "#60a5fa"} strokeWidth="2" />
              <text x="122" y="78" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">
                {electrode === "pt" ? "H⁺" : "Na⁺"}
              </text>
              <path d="M104 74 L84 74" stroke="#fde047" strokeWidth="2.2" />

              {/* Explanation card */}
              <rect x="160" y="24" width="282" height="106" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />
              <text x="301" y="47" textAnchor="middle" fill={electrode === "pt" ? "#7dd3fc" : "#e9d5ff"} fontSize="11" fontWeight="700">
                {electrode === "pt" ? "স্বাভাবিক নিয়ম: H⁺ আগে বিজারিত হয়!" : "তড়িৎদ্বারের ব্যতিক্রম: Na⁺ আগে বিজারিত হয়!"}
              </text>
              <text x="301" y="70" textAnchor="middle" fill="#fde047" fontSize="10.8" fontWeight="700">
                {electrode === "pt" ? "2H⁺ + 2e⁻ → H₂(g)↑" : "Na⁺ + e⁻ + Hg → Na-Hg (অ্যামালগাম)"}
              </text>
              <text x="301" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
                {electrode === "pt"
                  ? "Pt ও গ্রাফাইট নিষ্ক্রিয় — তাই সারির নিয়ম মেনে"
                  : "পারদে Na মিশে স্থায়ী অ্যামালগাম (Na-Hg) বানায়,"}
              </text>
              <text x="301" y="110" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
                {electrode === "pt"
                  ? "নিচে থাকা H⁺ সহজেই H₂ গ্যাস তৈরি করে।"
                  : "আর Hg-তে H₂ হওয়ার জন্য অতিরিক্ত বিভব লাগে!"}
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
