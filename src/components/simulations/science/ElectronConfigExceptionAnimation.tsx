"use client";

import { useState } from "react";
import { ArrowRightLeft, CheckCircle2 } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type ExceptionEl = "cr" | "cu";

const DATA: Record<
  ExceptionEl,
  {
    name: string;
    z: number;
    expected: { label: string; dBoxes: Array<string>; sBox: string; reason: string };
    actual: { label: string; dBoxes: Array<string>; sBox: string; reason: string };
  }
> = {
  cr: {
    name: "ক্রোমিয়াম (Cr)",
    z: 24,
    expected: {
      label: "[Ar] 3d⁴ 4s²",
      dBoxes: ["↑", "↑", "↑", "↑", ""],
      sBox: "↑↓",
      reason: "সাধারণ আউফবাউ নিয়মে 4s² পূর্ণ হয়ে 3d⁴ থাকে — কিন্তু ৫ম বক্সটি ফাঁকা থাকায় কিছুটা অস্থিতিশীল!",
    },
    actual: {
      label: "[Ar] 3d⁵ 4s¹",
      dBoxes: ["↑", "↑", "↑", "↑", "↑"],
      sBox: "↑",
      reason: "4s থেকে ১টি ইলেকট্রন 3d-তে চলে আসায় 3d⁵ সম্পূর্ণ অর্ধপূর্ণ (৫টিই একমুখী ↑) ও 4s¹ অর্ধপূর্ণ — ফলে পরমাণু অনেক বেশি স্থিতিশীল হয় ✓",
    },
  },
  cu: {
    name: "কপার (Cu)",
    z: 29,
    expected: {
      label: "[Ar] 3d⁹ 4s²",
      dBoxes: ["↑↓", "↑↓", "↑↓", "↑↓", "↑"],
      sBox: "↑↓",
      reason: "সাধারণ নিয়মে 3d⁹ থাকে — মাত্র ১টি ইলেকট্রনের অভাবে 3d উপশক্তিস্তরটি সম্পূর্ণ পূর্ণ হতে পারছে না!",
    },
    actual: {
      label: "[Ar] 3d¹⁰ 4s¹",
      dBoxes: ["↑↓", "↑↓", "↑↓", "↑↓", "↑↓"],
      sBox: "↑",
      reason: "4s থেকে ১টি ইলেকট্রন 3d-তে চলে আসায় 3d¹⁰ সম্পূর্ণ পূর্ণ এবং 4s¹ অর্ধপূর্ণ হয় — যা সর্বাধিক স্থিতিশীল বিন্যাস ✓",
    },
  },
};

export function ElectronConfigExceptionAnimation() {
  const [el, setEl] = useState<ExceptionEl>("cr");
  const [showActual, setShowActual] = useState(true);

  const info = DATA[el];
  const view = showActual ? info.actual : info.expected;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-amber-500/35 bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-amber-500/6 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ইন্টারেক্টিভ তুলনা · ব্যতিক্রমী ইলেকট্রন বিন্যাস</span>
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {info.name} (Z = {toBanglaDigits(info.z)}) —{" "}
            <span className="font-mono text-accent">{view.label}</span>
          </h4>
        </div>

        <div className="flex gap-1.5">
          {(["cr", "cu"] as ExceptionEl[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setEl(k)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                el === k
                  ? "border-amber-500 bg-amber-500/15 font-bold text-amber-700 dark:text-amber-300"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {DATA[k].name}
            </button>
          ))}
        </div>
      </div>

      {/* Expected vs Actual switch */}
      <div className="flex flex-wrap gap-2 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setShowActual(false)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
            !showActual
              ? "border-rose-500 bg-rose-500/10 font-semibold text-rose-600 dark:text-rose-400"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          সাধারণ নিয়মে (প্রত্যাশিত): {info.expected.label}
        </button>
        <button
          type="button"
          onClick={() => setShowActual(true)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-3 py-1 text-xs transition-colors",
            showActual
              ? "border-emerald-500 bg-emerald-500/12 font-semibold text-emerald-600 dark:text-emerald-400"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          বাস্তবে (স্থিতিশীল): {info.actual.label}
        </button>
      </div>

      {/* Orbital Box Visualizer */}
      <div className="space-y-4 p-4">
        <div className="flex flex-col items-center justify-center gap-6 rounded-xl border border-slate-800 bg-slate-950 px-4 py-6 text-white sm:flex-row sm:gap-8">
          {/* 3d boxes */}
          <div className="text-center">
            <div className="mb-2 font-mono text-xs font-bold text-purple-300">
              3d অরবিটাল (৫টি বক্স)
            </div>
            <div className="flex gap-1.5">
              {view.dBoxes.map((val, idx) => (
                <div
                  key={idx}
                  className={cn(
                    "flex h-12 w-10 items-center justify-center rounded-lg border-2 font-mono text-base font-bold transition-all",
                    val
                      ? showActual
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                        : "border-purple-400 bg-purple-500/20 text-purple-200"
                      : "border-dashed border-rose-400/70 bg-rose-500/10 text-rose-300"
                  )}
                >
                  {val || "—"}
                </div>
              ))}
            </div>
          </div>

          {/* Transfer indicator */}
          <div className="font-mono text-xs font-bold text-amber-300">
            {showActual ? "← ১টি e⁻ 4s থেকে 3d-তে!" : "↔"}
          </div>

          {/* 4s box */}
          <div className="text-center">
            <div className="mb-2 font-mono text-xs font-bold text-sky-300">
              4s অরবিটাল (১টি বক্স)
            </div>
            <div
              className={cn(
                "mx-auto flex h-12 w-12 items-center justify-center rounded-lg border-2 font-mono text-base font-bold transition-all",
                showActual
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                  : "border-sky-400 bg-sky-500/20 text-sky-200"
              )}
            >
              {view.sBox}
            </div>
          </div>
        </div>

        <p
          className={cn(
            "rounded-xl border px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed",
            showActual
              ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
              : "border-border bg-surface-muted/50 text-muted"
          )}
        >
          {view.reason}
        </p>
      </div>
    </div>
  );
}
