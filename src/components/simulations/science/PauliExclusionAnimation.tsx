"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Pause, Play, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type PauliCase = "valid" | "same-spin" | "three-e";

const CASE_META: Record<
  PauliCase,
  {
    tab: string;
    allowed: boolean;
    title: string;
    e1: { n: string; l: string; m: string; s: string; dir: 1 | -1 };
    e2: { n: string; l: string; m: string; s: string; dir: 1 | -1 };
    reason: string;
  }
> = {
  valid: {
    tab: "১. সঠিক: বিপরীত স্পিন (↑↓)",
    allowed: true,
    title: "৪র্থ সংখ্যা (s) আলাদা → একটি অরবিটালে থাকতে পারবে ✓",
    e1: { n: "১", l: "০", m: "০", s: "+½ (↑)", dir: 1 },
    e2: { n: "১", l: "০", m: "০", s: "−½ (↓)", dir: -1 },
    reason:
      "n, l, m তিনটিই সমান হলেও দুটির ঘূর্ণনের দিক (স্পিন s) বিপরীত! তাই ৪টি কোয়ান্টাম সংখ্যা হুবহু এক হয়নি — পাউলির বর্জন নীতি অনুযায়ী এটি সম্পূর্ণ বৈধ ✓",
  },
  "same-spin": {
    tab: "২. ভুল: একই স্পিন (↑↑)",
    allowed: false,
    title: "সব ৪টি সংখ্যাই হুবহু এক → পাউলির নীতিতে নিষিদ্ধ ✗",
    e1: { n: "১", l: "০", m: "০", s: "+½ (↑)", dir: 1 },
    e2: { n: "১", l: "০", m: "০", s: "+½ (↑)", dir: 1 },
    reason:
      "দুটি ইলেকট্রনেরই n=১, l=০, m=০ এবং s=+½! অর্থাৎ তাদের ঠিকানা হুবহু এক হয়ে গেছে — যা প্রকৃতিতে অসম্ভব! তাই পাউলির নীতি এটিকে বাতিল করে ✗",
  },
  "three-e": {
    tab: "৩. ভুল: ৩য় ইলেকট্রন চেষ্টা (↑↓↑)",
    allowed: false,
    title: "তৃতীয় ইলেকট্রনের জন্য কোনো আলাদা স্পিন বাকি নেই → পরের ঘরে যেতে হবে!",
    e1: { n: "১", l: "০", m: "০", s: "+½ (↑)", dir: 1 },
    e2: { n: "১", l: "০", m: "০", s: "−½ (↓)", dir: -1 },
    reason:
      "স্পিন হতে পারে মাত্র দুই রকম (+½ অথবা −½)! তাই ১ম অরবিটালে ২টি ইলেকট্রন বসার পর ৩য় ইলেকট্রনটি অবশ্যই ওপরের পরের অরবিটালে (2s)-এ যেতে বাধ্য হয়!",
  },
};

export function PauliExclusionAnimation() {
  const [mode, setMode] = useState<PauliCase>("valid");
  const [isPlaying, setIsPlaying] = useState(true);
  const [angle, setAngle] = useState(0);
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
      setAngle((prev) => prev + dt * 150);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const info = CASE_META[mode];
  const sameSpin = info.e1.s === info.e2.s;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ অ্যানিমেশন · পাউলির বর্জন নীতি (৪টি কোয়ান্টাম সংখ্যা)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {info.title}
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

      {/* Mode buttons */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {(Object.keys(CASE_META) as PauliCase[]).map((k) => {
          const item = CASE_META[k];
          const active = mode === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                active
                  ? item.allowed
                    ? "border-emerald-500 bg-emerald-500/12 font-semibold text-emerald-700 dark:text-emerald-300"
                    : "border-rose-500 bg-rose-500/12 font-semibold text-rose-700 dark:text-rose-300"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      {/* Main Split View: Orbital Spin Box + 4 Quantum Number Comparison Table */}
      <div className="grid gap-4 p-3 sm:p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Left: Visual 1s Orbital Box */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 300 220"
            className="h-auto w-full"
            role="img"
            aria-label="1s অরবিটালের ভেতরে ইলেকট্রনের ঘূর্ণন বা স্পিন এবং পাউলির বর্জন নীতির ভিজ্যুয়াল তুলনা"
          >
            <text x="150" y="24" textAnchor="middle" fill="#cbd5e1" fontSize="10.8" fontWeight="700">
              1s অরবিটাল বক্স (হিলিয়াম উদাহরণ)
            </text>

            {/* Orbital box */}
            <rect
              x="52"
              y="46"
              width="196"
              height="108"
              rx="14"
              fill={info.allowed ? "#052e16" : "#450a0a"}
              fillOpacity="0.45"
              stroke={info.allowed ? "#34d399" : "#fb7185"}
              strokeWidth="2.4"
              strokeDasharray={info.allowed ? "none" : "6 4"}
            />

            {/* Electron 1 */}
            <g transform="translate(108, 100)">
              <g transform={`rotate(${angle * info.e1.dir})`}>
                <circle r="24" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="10 6" />
              </g>
              <circle r="15" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="1.4" />
              <text y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">
                {info.e1.dir === 1 ? "↑" : "↓"}
              </text>
              <text y="38" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
                e₁ ({info.e1.s})
              </text>
            </g>

            {/* Electron 2 */}
            <g transform="translate(192, 100)">
              <g transform={`rotate(${angle * info.e2.dir})`}>
                <circle
                  r="24"
                  fill="none"
                  stroke={sameSpin ? "#fb7185" : "#fbbf24"}
                  strokeWidth="2.2"
                  strokeDasharray="10 6"
                />
              </g>
              <circle
                r="15"
                fill={sameSpin ? "#f43f5e" : "#f59e0b"}
                stroke="#fff"
                strokeWidth="1.4"
              />
              <text y="5" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900">
                {info.e2.dir === 1 ? "↑" : "↓"}
              </text>
              <text
                y="38"
                textAnchor="middle"
                fill={sameSpin ? "#fda4af" : "#fde68a"}
                fontSize="9.5"
                fontWeight="700"
              >
                e₂ ({info.e2.s})
              </text>
            </g>

            {/* 3rd electron rejected into 2s box */}
            {mode === "three-e" ? (
              <g>
                <rect
                  x="116"
                  y="168"
                  width="68"
                  height="36"
                  rx="8"
                  fill="#0f172a"
                  stroke="#fbbf24"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                />
                <text x="150" y="191" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="700">
                  2s ← e₃ (↑)
                </text>
                <line x1="150" y1="154" x2="150" y2="167" stroke="#fb7185" strokeWidth="2.2" />
              </g>
            ) : (
              <text
                x="150"
                y="194"
                textAnchor="middle"
                fill={info.allowed ? "#6ee7b7" : "#fda4af"}
                fontSize="11"
                fontWeight="800"
              >
                {info.allowed ? "✓ অনুমোদিত বিন্যাস!" : "✗ পাউলির নীতিতে নিষিদ্ধ!"}
              </text>
            )}
          </svg>
        </div>

        {/* Right: 4 Quantum Number Address Comparison */}
        <div className="flex flex-col justify-between rounded-xl border border-border bg-surface-muted/40 p-3.5">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-bold">
              <span className="text-foreground">৪টি কোয়ান্টাম সংখ্যার তুলনা</span>
              {info.allowed ? (
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" /> বৈধ
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                  <XCircle className="h-3.5 w-3.5" /> অবৈধ
                </span>
              )}
            </div>

            <div className="overflow-hidden rounded-lg border border-border bg-surface text-xs">
              <div className="grid grid-cols-3 border-b border-border bg-surface-muted/70 px-2.5 py-1.5 text-[11px] font-semibold text-subtle">
                <span>সংখ্যা (ঠিকানা)</span>
                <span className="text-center text-sky-600 dark:text-sky-400">ইলেকট্রন ১</span>
                <span className="text-center text-amber-600 dark:text-amber-400">ইলেকট্রন ২</span>
              </div>
              {[
                { key: "n (তলা)", a: info.e1.n, b: info.e2.n, diff: false },
                { key: "l (ফ্ল্যাট)", a: info.e1.l, b: info.e2.l, diff: false },
                { key: "m (রুম)", a: info.e1.m, b: info.e2.m, diff: false },
                { key: "s (স্পিন)", a: info.e1.s, b: info.e2.s, diff: true },
              ].map((row) => (
                <div
                  key={row.key}
                  className={cn(
                    "grid grid-cols-3 border-b border-border/60 px-2.5 py-2 last:border-b-0",
                    row.diff &&
                      (sameSpin
                        ? "bg-rose-500/12 font-bold text-rose-600 dark:text-rose-400"
                        : "bg-emerald-500/12 font-bold text-emerald-700 dark:text-emerald-300")
                  )}
                >
                  <span>{row.key}</span>
                  <span className="text-center font-mono">{row.a}</span>
                  <span className="text-center font-mono">{row.b}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-3 rounded-lg bg-surface px-3 py-2 text-[11.5px] leading-relaxed text-muted">
            {info.reason}
          </p>
        </div>
      </div>
    </div>
  );
}
