"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface SubshellStep {
  label: string;
  n: number;
  l: number;
  type: "s" | "p" | "d" | "f";
  maxE: number;
  compareLabel: string;
  reason: string;
}

const ORDER: SubshellStep[] = [
  {
    label: "1s",
    n: 1,
    l: 0,
    type: "s",
    maxE: 2,
    compareLabel: "সবার চেয়ে কম: 1s = ১ + ০ = ১",
    reason: "সবগুলো উপশক্তিস্তরের মধ্যে 1s-এর যোগফল (n + l = ১) সবচেয়ে কম — তাই এটি দিয়েই শুরু হয়!",
  },
  {
    label: "2s",
    n: 2,
    l: 0,
    type: "s",
    maxE: 2,
    compareLabel: "1s (১) < 2s (২ + ০ = ২)",
    reason: "1s-এর পরেই সবচেয়ে ছোট যোগফল হলো 2s-এর (২) — তাই ২য় ধাপে 2s আসে!",
  },
  {
    label: "2p",
    n: 2,
    l: 1,
    type: "p",
    maxE: 6,
    compareLabel: "2p (২ + ১ = ৩) বনাম 3s (৩ + ০ = ৩)",
    reason: "2p ও 3s দুটিরই যোগফল ৩! কিন্তু 2p-এর n = ২, যা 3s-এর n = ৩-এর চেয়ে ছোট — তাই আগে 2p আসে!",
  },
  {
    label: "3s",
    n: 3,
    l: 0,
    type: "s",
    maxE: 2,
    compareLabel: "2p (৩, n=২) → 3s (৩, n=৩)",
    reason: "2p-এর সাথে যোগফল সমান (৩), কিন্তু n = ৩ বড় হওয়ায় 2p পূর্ণ হওয়ার পরেই 3s আসে!",
  },
  {
    label: "3p",
    n: 3,
    l: 1,
    type: "p",
    maxE: 6,
    compareLabel: "3p (৩ + ১ = ৪) বনাম 4s (৪ + ০ = ৪)",
    reason: "3p ও 4s দুটিরই যোগফল ৪! কিন্তু 3p-এর n = ৩ < ৪, তাই আগে 3p পূর্ণ হয়!",
  },
  {
    label: "4s",
    n: 4,
    l: 0,
    type: "s",
    maxE: 2,
    compareLabel: "4s (৪ + ০ = ৪) < 3d (৩ + ২ = ৫)",
    reason: "সবচেয়ে মজার ধাপ! 4s-এর যোগফল (৪) 3d-এর (৫) চেয়ে কম — তাই 3d-এর আগেই 4s পূর্ণ হয়!",
  },
  {
    label: "3d",
    n: 3,
    l: 2,
    type: "d",
    maxE: 10,
    compareLabel: "3d (৩ + ২ = ৫) বনাম 4p (৪ + ১ = ৫)",
    reason: "3d ও 4p দুটিরই যোগফল ৫! কিন্তু 3d-এর n = ৩ < ৪ হওয়ায় 4p-এর আগে 3d আসে!",
  },
  {
    label: "4p",
    n: 4,
    l: 1,
    type: "p",
    maxE: 6,
    compareLabel: "4p (৪ + ১ = ৫, n=৪) < 5s (৫ + ০ = ৫, n=৫)",
    reason: "4p ও 5s দুটিরই যোগফল ৫! কিন্তু 4p-এর n = ৪ < ৫ বলে আগে 4p পূর্ণ হয়!",
  },
  {
    label: "5s",
    n: 5,
    l: 0,
    type: "s",
    maxE: 2,
    compareLabel: "5s (৫ + ০ = ৫) < 4d (৪ + ২ = ৬)",
    reason: "5s-এর যোগফল (৫) 4d-এর (৬) চেয়ে কম — তাই 4d-এর আগেই 5s আসে!",
  },
  {
    label: "4d",
    n: 4,
    l: 2,
    type: "d",
    maxE: 10,
    compareLabel: "4d (৪ + ২ = ৬, n=৪) বনাম 5p (৫ + ১ = ৬, n=৫)",
    reason: "দুটিরই যোগফল ৬, কিন্তু 4d-এর n = ৪ < ৫ বলে আগে 4d পূর্ণ হয়!",
  },
  {
    label: "5p",
    n: 5,
    l: 1,
    type: "p",
    maxE: 6,
    compareLabel: "5p (৫ + ১ = ৬, n=৫) < 6s (৬ + ০ = ৬, n=৬)",
    reason: "5p ও 6s-এর যোগফল সমান (৬), কিন্তু 5p-এর n = ৫ < ৬ বলে আগে 5p আসে!",
  },
  {
    label: "6s",
    n: 6,
    l: 0,
    type: "s",
    maxE: 2,
    compareLabel: "6s (৬ + ০ = ৬) < 4f (৪ + ৩ = ৭)",
    reason: "6s-এর যোগফল (৬) 4f-এর (৭) চেয়ে কম — তাই 4f-এর আগেই 6s পূর্ণ হয়!",
  },
];

const L_TABLE = [
  { t: "s", l: 0 },
  { t: "p", l: 1 },
  { t: "d", l: 2 },
  { t: "f", l: 3 },
] as const;

const ROWS: Array<Array<{ label: string; sum: number }>> = [
  [{ label: "1s", sum: 1 }],
  [{ label: "2s", sum: 2 }, { label: "2p", sum: 3 }],
  [{ label: "3s", sum: 3 }, { label: "3p", sum: 4 }, { label: "3d", sum: 5 }],
  [{ label: "4s", sum: 4 }, { label: "4p", sum: 5 }, { label: "4d", sum: 6 }, { label: "4f", sum: 7 }],
  [{ label: "5s", sum: 5 }, { label: "5p", sum: 6 }, { label: "5d", sum: 7 }],
  [{ label: "6s", sum: 6 }, { label: "6p", sum: 7 }],
];

export function AufbauDiagonalDiagramAnimation() {
  const [stepIdx, setStepIdx] = useState(5); // starts at 4s to highlight 4s < 3d
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev >= ORDER.length - 1 ? 0 : prev + 1));
    }, 1450);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const active = ORDER[stepIdx];
  const visitedSet = new Set(ORDER.slice(0, stepIdx + 1).map((s) => s.label));

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ অ্যানিমেশন · আউফবাউ নীতি ও (n + l) শক্তির ক্রম
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            ধাপ {toBanglaDigits(stepIdx + 1)}: <span className="font-mono text-accent">{active.label}</span>{" "}
            → {toBanglaDigits(active.n)} + {toBanglaDigits(active.l)} ={" "}
            <span className="text-amber-600 dark:text-amber-400">
              {toBanglaDigits(active.n + active.l)}
            </span>
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStepIdx((i) => (i >= ORDER.length - 1 ? 0 : i + 1));
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-accent px-2.5 py-1.5 text-xs font-medium text-white hover:opacity-90"
          >
            <span>পরের ধাপ</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? "থামান" : "অটো চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStepIdx(0);
            }}
            aria-label="রিসেট"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-4 p-4">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1.05fr)]">
          {/* Left Matrix with visible (n+l) sum badge on every cell */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 sm:p-4">
            <div className="mb-2.5 flex items-center justify-between text-[10px] text-slate-400">
              <span>প্রতিটি ঘরের নিচে (n+l) মান</span>
              <span className="font-mono text-sky-300">যে কোনো ঘরে ক্লিক করো</span>
            </div>

            <div className="space-y-2">
              {ROWS.map((row, rIdx) => (
                <div key={rIdx} className="flex items-center gap-2">
                  <span className="w-9 shrink-0 font-mono text-[10px] text-slate-400">
                    n={toBanglaDigits(rIdx + 1)}
                  </span>
                  <div className="flex gap-2">
                    {row.map((cell) => {
                      const isActive = cell.label === active.label;
                      const isVisited = visitedSet.has(cell.label);
                      const orderIndex = ORDER.findIndex(
                        (s) => s.label === cell.label
                      );

                      return (
                        <button
                          key={cell.label}
                          type="button"
                          onClick={() => {
                            if (orderIndex >= 0) {
                              setAutoPlay(false);
                              setStepIdx(orderIndex);
                            }
                          }}
                          className={cn(
                            "flex h-11 w-12 flex-col items-center justify-center rounded-lg border font-mono leading-tight transition-all",
                            orderIndex >= 0 ? "cursor-pointer" : "opacity-30",
                            isActive
                              ? "scale-105 border-amber-400 bg-amber-400 text-slate-950 shadow-md shadow-amber-400/30"
                              : isVisited
                                ? "border-sky-500/50 bg-sky-500/15 text-sky-200"
                                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
                          )}
                        >
                          <span className="text-xs font-bold">{cell.label}</span>
                          <span
                            className={cn(
                              "text-[9px] font-semibold",
                              isActive ? "text-slate-900/80" : "text-slate-400"
                            )}
                          >
                            ={toBanglaDigits(cell.sum)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Big Visual (n + l) Addition Breakdown */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface-muted/40 p-4">
            {/* Big visual equation */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-4 text-center text-white">
              <div className="mb-2 text-[10.5px] font-medium text-slate-400">
                যোগফল হিসাব (<span className="font-mono text-amber-300">{active.label}</span>)
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3">
                <div className="rounded-lg border border-sky-500/50 bg-sky-500/15 px-3 py-1.5">
                  <div className="text-[9px] text-sky-300">n</div>
                  <div className="font-mono text-lg font-extrabold text-sky-200">
                    {toBanglaDigits(active.n)}
                  </div>
                </div>

                <span className="text-lg font-bold text-slate-400">+</span>

                <div className="rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-3 py-1.5">
                  <div className="text-[9px] text-emerald-300">
                    l ({active.type})
                  </div>
                  <div className="font-mono text-lg font-extrabold text-emerald-200">
                    {toBanglaDigits(active.l)}
                  </div>
                </div>

                <span className="text-lg font-bold text-slate-400">=</span>

                <div className="rounded-lg border-2 border-amber-400 bg-amber-400/20 px-3.5 py-1.5">
                  <div className="text-[9px] text-amber-300">n + l</div>
                  <div className="font-mono text-lg font-extrabold text-amber-300">
                    {toBanglaDigits(active.n + active.l)}
                  </div>
                </div>
              </div>

              {/* Quick l lookup reminder */}
              <div className="mt-3 flex justify-center gap-1.5">
                {L_TABLE.map((item) => (
                  <span
                    key={item.t}
                    className={cn(
                      "rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",
                      active.type === item.t
                        ? "bg-emerald-400 text-slate-950"
                        : "bg-slate-800 text-slate-400"
                    )}
                  >
                    {item.t}={toBanglaDigits(item.l)}
                  </span>
                ))}
              </div>
            </div>

            {/* Why this step comes here */}
            <div className="space-y-1.5 rounded-xl border border-border bg-surface p-3 text-xs">
              <div className="font-mono text-[11px] font-bold text-accent">
                {active.compareLabel}
              </div>
              <p className="leading-relaxed text-muted">{active.reason}</p>
            </div>
          </div>
        </div>

        {/* Built sequence strip */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-border bg-surface-muted/35 px-3 py-2.5">
          <span className="mr-1 text-[11px] font-semibold text-subtle">
            ক্রম:
          </span>
          {ORDER.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setAutoPlay(false);
                setStepIdx(idx);
              }}
              className={cn(
                "cursor-pointer rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold transition-colors",
                idx === stepIdx
                  ? "bg-amber-500 text-slate-950"
                  : idx < stepIdx
                    ? "bg-accent/15 text-accent"
                    : "bg-surface text-subtle hover:text-foreground"
              )}
            >
              {item.label}
              <span className="ml-0.5 text-[9.5px] opacity-75">
                ({toBanglaDigits(item.n + item.l)})
              </span>
              {idx < ORDER.length - 1 ? " →" : ""}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
