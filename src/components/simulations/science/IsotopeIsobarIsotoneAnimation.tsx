"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type CompareMode = "isotope" | "isobar" | "isotone";

interface AtomCard {
  label: string;
  name: string;
  p: string;
  n: string;
  a: string;
}

const COMPARE_DATA: Record<
  CompareMode,
  {
    tab: string;
    shortcut: string;
    sameField: "p" | "a" | "n";
    heading: string;
    colorClass: string;
    items: AtomCard[];
    note: string;
  }
> = {
  isotope: {
    tab: "আইসোটোপ (প → প্রোটন)",
    shortcut: "প্রোটন সংখ্যা (Z) সমান",
    sameField: "p",
    heading: "একই মৌল — প্রোটন সমান, কিন্তু নিউট্রন ও ভরসংখ্যা ভিন্ন!",
    colorClass: "border-emerald-500 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300",
    items: [
      { label: "¹²₆C", name: "কার্বন-১২", p: "৬", n: "৬", a: "১২" },
      { label: "¹³₆C", name: "কার্বন-১৩", p: "৬", n: "৭", a: "১৩" },
      { label: "¹⁴₆C", name: "কার্বন-১৪", p: "৬", n: "৮", a: "১৪" },
    ],
    note: "মনে রাখার সহজ কৌশল: “আইসোটোপ”-এর শেষে “প” আছে → প্রোটন সমান!",
  },
  isobar: {
    tab: "আইসোবার (র → ভর)",
    shortcut: "ভরসংখ্যা (A) সমান",
    sameField: "a",
    heading: "ভিন্ন মৌল — ভরসংখ্যা (A) সমান, কিন্তু প্রোটন ও নিউট্রন ভিন্ন!",
    colorClass: "border-amber-500 bg-amber-500/12 text-amber-700 dark:text-amber-300",
    items: [
      { label: "⁴⁰₁₈Ar", name: "আর্গন", p: "১৮", n: "২২", a: "৪০" },
      { label: "⁴⁰₁₉K", name: "পটাশিয়াম", p: "১৯", n: "২১", a: "৪০" },
      { label: "⁴⁰₂₀Ca", name: "ক্যালসিয়াম", p: "২০", n: "২০", a: "৪০" },
    ],
    note: "মনে রাখার সহজ কৌশল: “আইসোবার”-এর শেষে “র” আছে → ভরসংখ্যা সমান!",
  },
  isotone: {
    tab: "আইসোটোন (ন → নিউট্রন)",
    shortcut: "নিউট্রন সংখ্যা (n) সমান",
    sameField: "n",
    heading: "ভিন্ন মৌল — নিউট্রন (n) সমান, কিন্তু প্রোটন ও ভরসংখ্যা ভিন্ন!",
    colorClass: "border-purple-500 bg-purple-500/12 text-purple-700 dark:text-purple-300",
    items: [
      { label: "¹⁴₆C", name: "কার্বন-১৪", p: "৬", n: "৮", a: "১৪" },
      { label: "¹⁵₇N", name: "নাইট্রোজেন-১৫", p: "৭", n: "৮", a: "১৫" },
      { label: "¹⁶₈O", name: "অক্সিজেন-১৬", p: "৮", n: "৮", a: "১৬" },
    ],
    note: "মনে রাখার সহজ কৌশল: “আইসোটোন”-এর শেষে “ন” আছে → নিউট্রন সমান!",
  },
};

export function IsotopeIsobarIsotoneAnimation() {
  const [mode, setMode] = useState<CompareMode>("isotope");
  const info = COMPARE_DATA[mode];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="border-b border-border bg-surface-muted/50 px-4 py-3">
        <span className="inline-block text-[11px] font-semibold text-accent">
          ইন্টারেক্টিভ তুলনা · আইসোটোপ বনাম আইসোবার বনাম আইসোটোন
        </span>
        <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
          {info.heading}
        </h4>
      </div>

      {/* Mode tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {(Object.keys(COMPARE_DATA) as CompareMode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            className={cn(
              "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
              mode === k
                ? COMPARE_DATA[k].colorClass + " font-semibold"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {COMPARE_DATA[k].tab}
          </button>
        ))}
      </div>

      <div className="space-y-4 p-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {info.items.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800 bg-slate-950 p-4 text-center text-white"
            >
              <div className="font-mono text-2xl font-extrabold text-white">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{item.name}</div>

              <div className="mt-3 space-y-1.5 text-xs">
                <div
                  className={cn(
                    "flex items-center justify-between rounded-lg px-2.5 py-1",
                    info.sameField === "p"
                      ? "bg-emerald-500/25 font-bold text-emerald-300 ring-1 ring-emerald-400"
                      : "bg-slate-900 text-slate-300"
                  )}
                >
                  <span>প্রোটন (p)</span>
                  <span className="font-mono">{item.p}</span>
                </div>

                <div
                  className={cn(
                    "flex items-center justify-between rounded-lg px-2.5 py-1",
                    info.sameField === "n"
                      ? "bg-purple-500/25 font-bold text-purple-300 ring-1 ring-purple-400"
                      : "bg-slate-900 text-slate-300"
                  )}
                >
                  <span>নিউট্রন (n)</span>
                  <span className="font-mono">{item.n}</span>
                </div>

                <div
                  className={cn(
                    "flex items-center justify-between rounded-lg px-2.5 py-1",
                    info.sameField === "a"
                      ? "bg-amber-500/25 font-bold text-amber-300 ring-1 ring-amber-400"
                      : "bg-slate-900 text-slate-300"
                  )}
                >
                  <span>ভরসংখ্যা (A)</span>
                  <span className="font-mono">{item.a}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-semibold text-foreground">
          {info.note}
        </p>
      </div>
    </div>
  );
}
