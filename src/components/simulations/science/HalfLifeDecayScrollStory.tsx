"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface HalfStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetSteps?: number;
}

const STEPS: HalfStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মূল ধারণা",
    title: "অর্ধায়ু (Half-Life, T₁/₂) কী?",
    body: (
      <>
        ধরো তোমার কাছে একটি তেজস্ক্রিয় পদার্থের <strong>১৬টি পরমাণু</strong>{" "}
        আছে। যে নির্দিষ্ট সময়ের মধ্যে ওই পরমাণুগুলোর <strong>ঠিক অর্ধেক</strong>{" "}
        (অর্থাৎ ৮টি) ক্ষয় হয়ে অন্য মৌলে পরিণত হয় এবং বাকি অর্ধেক অবশিষ্ট থাকে,
        সেই সময়টিকেই ওই মৌলের <strong>অর্ধায়ু (Half-life, T₁/₂)</strong> বলে!
        মজার ব্যাপার হলো — এটি কোনো তাপমাত্রা, চাপ বা রাসায়নিক বিক্রিয়ার ওপর
        একবিন্দুও নির্ভর করে না!
      </>
    ),
    caption: "T₁/₂ = মোট তেজস্ক্রিয় পরমাণুর ঠিক অর্ধেক ক্ষয় হতে যে সময় লাগে।",
    presetSteps: 1,
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "সম্ভাব্যতা ও র‍্যান্ডম ক্ষয়",
    title: "২টি অর্ধায়ু পরে সব শেষ হয় না — বাকি থাকে ১/৪ ভাগ!",
    body: (
      <>
        অনেকেরই মনে হতে পারে, প্রথম অর্ধায়ুতে অর্ধেক শেষ হলে দ্বিতীয় অর্ধায়ুতে
        তো পুরোটা শেষ হয়ে যাওয়ার কথা! কিন্তু না — তেজস্ক্রিয় ক্ষয় একটি{" "}
        <strong>সম্ভাব্যতামূলক (Random)</strong> ঘটনা; প্রতিটি পরমাণু প্রতি
        অর্ধায়ুতে ঠিক যেন একটি কয়েন টস করে (৫০% সম্ভাবনা ভাঙবে, ৫০% থাকবে)!
        তাই দ্বিতীয় অর্ধায়ুতে বাকি থাকা <strong>৮টির অর্ধেক (= ৪টি)</strong>{" "}
        অবশিষ্ট থাকে, তৃতীয় অর্ধায়ুতে থাকে <strong>২টি</strong>, চতুর্থে{" "}
        <strong>১টি!</strong>
      </>
    ),
    caption: "১৬ → ৮ → ৪ → ২ → ১ (প্রতি অর্ধায়ুতে অবশিষ্ট অংশের অর্ধেক থাকে!)",
    presetSteps: 2,
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সূচকীয় সূত্র",
    title: "N = N₀ × (½)^(t / T₁/₂)",
    body: (
      <>
        যদি শুরুতে <span className="font-mono text-[0.92em]">N₀</span> টি পরমাণু
        (বা ভর) থাকে, তবে <span className="font-mono text-[0.92em]">n = t / T₁/₂</span>{" "}
        টি অর্ধায়ু পর অবশিষ্ট থাকে:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">N = N₀ × (1/2)ⁿ</span>
        </strong>
        । যেমন কার্বন-১৪-এর অর্ধায়ু প্রায়{" "}
        <strong>৫,৭৩০ বছর</strong> — আর এই নিয়ম কাজে লাগিয়েই বিজ্ঞানীরা
        হাজার হাজার বছরের পুরোনো জীবাশ্মের বয়স (<strong>রেডিওকার্বন ডেটিং</strong>)
        নির্ণয় করেন!
      </>
    ),
    caption: "সূচকীয় ক্ষয় বক্ররেখা: প্রথমে দ্রুত কমে, পরে ধীরে ধীরে শূন্যের কাছাকাছি যায় ✓",
    presetSteps: 3,
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ অর্ধায়ু ল্যাব",
    title: "স্লাইডার টেনে প্রতিটি অর্ধায়ুতে অবশিষ্ট পরমাণু দেখো!",
    body: (
      <>
        ওপরের স্লাইডারটি <span className="font-mono text-[0.92em]">0</span> থেকে{" "}
        <span className="font-mono text-[0.92em]">4</span> পর্যন্ত সরিয়ে নিজেই
        দেখো: <strong>সবুজ</strong> হলো এখনো অক্ষত তেজস্ক্রিয় পরমাণু, আর{" "}
        <strong>ধূসর</strong> হলো ক্ষয় হয়ে যাওয়া স্থিতিশীল পরমাণু — সাথে
        ডানের ক্ষয়-গ্রাফে বিন্দুটি কীভাবে সূচকীয় বক্ররেখা ধরে নামছে তা লক্ষ্য
        করো!
      </>
    ),
    caption: "স্লাইডার বদলে ০ থেকে ৪ অর্ধায়ুর পরিবর্তন সরাসরি দেখো ✓",
    presetSteps: 0,
  },
];

// Graph helpers
const GX0 = 236;
const GY0 = 172;
const GW = 200;
const GH = 112;
const CURVE_PATH = Array.from({ length: 41 })
  .map((_, i) => {
    const n = (i / 40) * 4;
    const x = GX0 + (n / 4) * GW;
    const y = GY0 - Math.pow(0.5, n) * GH;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  })
  .join(" ");

export function HalfLifeDecayScrollStory() {
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [nHalf, setNHalf] = useState<number>(0);

  const remaining = Math.round(16 * Math.pow(0.5, nHalf));
  const pct = Math.pow(0.5, nHalf) * 100;

  useEffect(() => {
    let rafId = 0;

    function updateStepFromScroll() {
      const vh = window.innerHeight;
      const isDesktop = window.innerWidth >= 768;
      const focalY = vh * (isDesktop ? 0.46 : 0.68);

      let closestIdx = 0;
      let minDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveStep((prev) => {
        if (prev !== closestIdx) {
          const preset = STEPS[closestIdx]?.presetSteps;
          if (typeof preset === "number" && closestIdx !== 3) {
            setNHalf(preset);
          }
          return closestIdx;
        }
        return prev;
      });
    }

    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateStepFromScroll();
      });
    }

    updateStepFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const preset = STEPS[idx]?.presetSteps;
    if (typeof preset === "number" && idx !== 3) {
      setNHalf(preset);
    }
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  const px = GX0 + (nHalf / 4) * GW;
  const py = GY0 - Math.pow(0.5, nHalf) * GH;

  return (
    <div
      data-half-life-decay-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {STEPS.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={step.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => scrollToStep(idx)}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left transition-all duration-300 sm:px-5 sm:py-4",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>
              <div className="text-[14.5px] font-semibold leading-snug text-foreground sm:text-[15.5px]">
                {step.title}
              </div>
              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:mt-2 sm:text-[14px]",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      <div className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
                লাইভ ল্যাব · অর্ধায়ু (T₁/₂) · {current.badge}
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold text-foreground sm:text-sm">
                {current.title}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 pt-1">
              {STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={s.badge}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mb-2.5 flex items-center gap-3 rounded-xl border border-border bg-surface-muted/60 px-3 py-2 text-xs">
            <span className="shrink-0 font-semibold text-foreground">
              অতিক্রান্ত অর্ধায়ু:{" "}
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {toBanglaDigits(String(nHalf))} T₁/₂
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={nHalf}
              onChange={(e) => setNHalf(Number(e.target.value))}
              aria-label="অতিক্রান্ত অর্ধায়ু সংখ্যা"
              className="h-1.5 w-full cursor-pointer accent-emerald-500"
            />
            <span className="shrink-0 font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
              {toBanglaDigits(pct.toFixed(1))}%
            </span>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 214"
              className="h-auto w-full"
              role="img"
              aria-label="অর্ধায়ুর সাথে সাথে ১৬টি তেজস্ক্রিয় পরমাণু অর্ধেক করে কমে যাওয়া ও সূচকীয় ক্ষয় বক্ররেখা"
            >
              <text x="235" y="24" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                {toBanglaDigits(String(nHalf))}টি অর্ধায়ু পর অবশিষ্ট: {toBanglaDigits(String(remaining))} / ১৬টি ({toBanglaDigits(pct.toFixed(1))}%)
              </text>

              {/* Left: 4x4 grid of 16 atoms */}
              {Array.from({ length: 16 }).map((_, i) => {
                const col = i % 4;
                const row = Math.floor(i / 4);
                const alive = i < remaining;
                return (
                  <circle
                    key={i}
                    cx={62 + col * 36}
                    cy={64 + row * 34}
                    r="12"
                    fill={alive ? "#10b981" : "#334155"}
                    stroke={alive ? "#6ee7b7" : "#64748b"}
                    strokeWidth="2"
                  />
                );
              })}
              <text x="116" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="9.4">
                সবুজ = অক্ষত · ধূসর = ক্ষয়প্রাপ্ত
              </text>

              {/* Right: Exponential decay curve */}
              <line x1={GX0} y1={GY0} x2={GX0 + GW + 8} y2={GY0} stroke="#94a3b8" strokeWidth="2" />
              <line x1={GX0} y1={GY0} x2={GX0} y2={GY0 - GH - 10} stroke="#94a3b8" strokeWidth="2" />
              <path d={CURVE_PATH} fill="none" stroke="#34d399" strokeWidth="2.8" />
              <circle cx={px} cy={py} r="6.5" fill="#fde047" stroke="#0f172a" strokeWidth="1.8" />

              {[0, 1, 2, 3, 4].map((t) => (
                <text key={t} x={GX0 + (t / 4) * GW} y={GY0 + 16} textAnchor="middle" fill="#94a3b8" fontSize="8.6">
                  {toBanglaDigits(String(t))}
                </text>
              ))}
              <text x={GX0 + GW / 2} y={GY0 + 30} textAnchor="middle" fill="#cbd5e1" fontSize="9">
                অর্ধায়ু সংখ্যা (t / T₁/₂) →
              </text>
              <text x={GX0 + GW / 2} y={GY0 - GH - 14} textAnchor="middle" fill="#a7f3d0" fontSize="9.4" fontWeight="700">
                সূচকীয় ক্ষয় বক্ররেখা
              </text>
            </svg>
          </div>

          <div className="mt-2 hidden rounded-xl bg-slate-50 px-3 py-2 text-center text-[11.5px] font-medium text-muted sm:block dark:bg-slate-800/60">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
