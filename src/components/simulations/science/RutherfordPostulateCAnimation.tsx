"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

const EXAMPLES = [
  { id: "h", label: "হাইড্রোজেন (১)", count: 1 },
  { id: "he", label: "হিলিয়াম (২)", count: 2 },
  { id: "c", label: "কার্বন (৬)", count: 6 },
];

export function RutherfordPostulateCAnimation() {
  const [selectedId, setSelectedId] = useState("c");
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }
    const loop = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      setTime((p) => p + dt);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const ex = EXAMPLES.find((e) => e.id === selectedId) ?? EXAMPLES[2];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            স্বীকার্য (c) · সৌরজগতের উপমা ও চার্জ-নিরপেক্ষতা
          </span>
          <h4 className="text-sm font-bold text-foreground">
            প্রোটন (+) ও ইলেকট্রন (−) সমান সংখ্যায় থাকে → মোট চার্জ ০!
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "থামান" : "চালান"}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-border/70 px-4 py-2">
        <span className="text-[11px] text-subtle">মৌল বেছে নাও:</span>
        {EXAMPLES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
              selectedId === item.id
                ? "border-emerald-500 bg-emerald-500/10 font-semibold text-emerald-600 dark:text-emerald-400"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg viewBox="0 0 470 202" className="h-auto w-full" role="img" aria-label="সৌরজগত ও পরমাণুর তুলনা এবং সমান সংখ্যক প্রোটন ও ইলেকট্রনের কারণে মোট চার্জ শূন্য">
            {/* Left: Solar System */}
            <text x="115" y="24" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">
              সৌরজগৎ (উপমা)
            </text>
            <circle cx="115" cy="100" r="18" fill="#f59e0b" />
            <text x="115" y="103.5" textAnchor="middle" fill="#451a03" fontSize="8.5" fontWeight="800">সূর্য</text>
            <circle cx="115" cy="100" r="42" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="115" cy="100" r="62" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx={115 + Math.cos(time * 1.6) * 42} cy={100 + Math.sin(time * 1.6) * 42} r="6.5" fill="#38bdf8" />
            <circle cx={115 + Math.cos(-time * 1.05 + 1.2) * 62} cy={100 + Math.sin(-time * 1.05 + 1.2) * 62} r="7.5" fill="#34d399" />
            <text x="115" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">সূর্যকে ঘিরে গ্রহ ঘোরে</text>

            {/* Center Equals / Correspondence */}
            <text x="235" y="106" textAnchor="middle" fill="#64748b" fontSize="22" fontWeight="700">↔</text>

            {/* Right: Atom with exact matched proton & electron counts */}
            <text x="355" y="24" textAnchor="middle" fill="#a5f3fc" fontSize="11" fontWeight="700">
              পরমাণু ({ex.label})
            </text>
            <circle cx="355" cy="100" r="19" fill="#ef4444" stroke="#fecaca" strokeWidth="1.2" />
            <text x="355" y="104" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">
              +{toBanglaDigits(ex.count)}
            </text>
            <circle cx="355" cy="100" r="56" fill="none" stroke="#38bdf8" strokeWidth="1.3" strokeDasharray="4 3" />
            {Array.from({ length: ex.count }).map((_, i) => {
              const a = time * 1.35 + (i / ex.count) * Math.PI * 2;
              return (
                <circle
                  key={i}
                  cx={355 + Math.cos(a) * 56}
                  cy={100 + Math.sin(a) * 56}
                  r="6"
                  fill="#38bdf8"
                  stroke="#e0f2fe"
                  strokeWidth="1"
                />
              );
            })}
            <text x="355" y="182" textAnchor="middle" fill="#7dd3fc" fontSize="9.2">
              নিউক্লিয়াসকে ঘিরে {toBanglaDigits(ex.count)}টি ইলেকট্রন ঘোরে
            </text>
          </svg>
        </div>

        {/* Live Neutral Charge Calculation */}
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/8 px-3 py-2 text-xs font-bold">
          <span className="text-red-600 dark:text-red-400">
            প্রোটন: +{toBanglaDigits(ex.count)}
          </span>
          <span className="text-muted">+</span>
          <span className="text-sky-600 dark:text-sky-400">
            ইলেকট্রন: −{toBanglaDigits(ex.count)}
          </span>
          <span className="text-muted">=</span>
          <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-white">
            মোট চার্জ: ০ (নিরপেক্ষ!)
          </span>
        </div>
      </div>
    </div>
  );
}
