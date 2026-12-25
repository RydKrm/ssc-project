"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface CtrlStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: CtrlStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "সুইচ অন-অফ",
    title: "ইচ্ছেমতো অন ও অফ করা যায় — এটাই সবচেয়ে বড় সুবিধা!",
    body: (
      <>
        একটি স্থায়ী চুম্বকের শক্তি তুমি কখনো বন্ধ করতে পারো না। কিন্তু{" "}
        <strong>তাড়িতচুম্বকে</strong> সুইচ অন করলেই তারে বিদ্যুৎ বয়ে গিয়ে নরম
        লোহার মজ্জাটি মুহূর্তেই শক্তিশালী চুম্বক হয়ে ওঠে — আর সুইচ অফ করলেই
        বিদ্যুৎ বন্ধ হয়ে নরম লোহার ডোমেইনগুলো আবার এলোমেলো হয়ে যায় এবং{" "}
        <strong>চুম্বকত্ব সাথে সাথেই উধাও</strong> হয়ে যায়!
      </>
    ),
    caption: "সুইচ অন ⇒ চুম্বক চালু · সুইচ অফ ⇒ চুম্বকত্ব উধাও ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "শক্তি বাড়ানোর উপায়",
    title: "তাড়িতচুম্বককে আরও শক্তিশালী করবে কীভাবে?",
    body: (
      <>
        তাড়িতচুম্বকের শক্তি মূলত তিনটি সহজ উপায়ে নিয়ন্ত্রণ করা যায়: প্রথমত,
        কয়েলের <strong>পাকসংখ্যা (N) বাড়িয়ে</strong>; দ্বিতীয়ত, ব্যাটারি বা
        উৎসের <strong>বিদ্যুৎ প্রবাহ (I) বাড়িয়ে</strong>; এবং তৃতীয়ত, কুণ্ডলীর
        ভেতরে ভালো মানের <strong>নরম লোহার মজ্জা</strong> ব্যবহার করে। পাক ও
        প্রবাহ যত বেশি হবে, চুম্বকটির লোহা তোলার ক্ষমতাও তত বাড়বে!
      </>
    ),
    caption: "পাকসংখ্যা (N) ↑ + প্রবাহ (I) ↑ + নরম লোহার মজ্জা ⇒ প্রবল শক্তি ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "মেরু উল্টানো!",
    title: "প্রবাহের দিক বদলালেই N ও S মেরু উল্টে যায়!",
    body: (
      <>
        স্থায়ী চুম্বকের উত্তর ও দক্ষিণ মেরু কখনো অদলবদল করা যায় না। কিন্তু
        তাড়িতচুম্বকে ব্যাটারির ধনাত্মক (<strong>+</strong>) ও ঋণাত্মক (
        <strong>−</strong>) প্রান্ত উল্টে দিলেই তারে প্রবাহের দিক উল্টে যায় —
        আর সাথে সাথেই <strong>উত্তর (N) মেরুটি দক্ষিণ (S)</strong> এবং{" "}
        <strong>দক্ষিণ মেরুটি উত্তর (N)</strong> হয়ে যায়! বৈদ্যুতিক মোটর ও
        স্পিকারে ঠিক এই গুণটিই কাজে লাগানো হয়!
      </>
    ),
    caption: "ব্যাটারি উল্টো করো ⇒ প্রবাহ উল্টো ⇒ N ও S মেরু অদলবদল ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ ল্যাব",
    title: "নিজেই সুইচ, পাকসংখ্যা ও প্রবাহ বদলে শক্তি পরীক্ষা করো!",
    body: (
      <>
        ওপরের বাটন ও স্লাইডারগুলো ব্যবহার করে তাড়িতচুম্বকটিকে চালু-বন্ধ করো,
        মেরু উল্টিয়ে দেখো এবং <strong>পাকসংখ্যা (N)</strong> ও{" "}
        <strong>বিদ্যুৎ প্রবাহ (I)</strong> বাড়িয়ে-কমিয়ে দেখো ঠিক কয়টি লোহার
        পিন ওপরে উঠে আটকে থাকছে!
      </>
    ),
    caption: "সুইচ, পাকসংখ্যা (N) ও প্রবাহ (I) বদলে লাইভ পরীক্ষা করো ✓",
  },
];

export function ElectromagnetControlScrollStory() {
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isOn, setIsOn] = useState<boolean>(true);
  const [reversed, setReversed] = useState<boolean>(false);
  const [turns, setTurns] = useState<number>(8);
  const [currentI, setCurrentI] = useState<number>(3);

  const strength = isOn ? turns * currentI : 0; // max 12 * 5 = 60
  const liftedCount = Math.min(6, Math.round(strength / 9));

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

      setActiveStep((prev) => (prev !== closestIdx ? closestIdx : prev));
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
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-electromagnet-control-story="true"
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
                লাইভ ল্যাব · তাড়িতচুম্বক নিয়ন্ত্রণ · {current.badge}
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

          {/* Interactive controls */}
          <div className="mb-2 flex flex-wrap items-center gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={() => setIsOn((v) => !v)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 font-semibold transition",
                isOn
                  ? "border-emerald-500 bg-emerald-600 text-white"
                  : "border-border bg-surface text-foreground"
              )}
            >
              সুইচ: {isOn ? "অন" : "অফ"}
            </button>
            <button
              type="button"
              onClick={() => setReversed((v) => !v)}
              className="cursor-pointer rounded-lg border border-border bg-surface px-2.5 py-1 font-semibold text-foreground hover:bg-surface-muted"
            >
              মেরু উল্টাও ({reversed ? "N–S" : "S–N"})
            </button>
          </div>
          <div className="mb-2 grid grid-cols-2 gap-2.5 rounded-xl border border-border bg-surface-muted/60 px-3 py-1.5 text-[10.5px]">
            <label className="flex flex-col gap-0.5">
              <span className="font-semibold text-foreground">
                পাকসংখ্যা N = {toBanglaDigits(String(turns))}
              </span>
              <input
                type="range"
                min={3}
                max={12}
                step={1}
                value={turns}
                onChange={(e) => setTurns(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-amber-500"
              />
            </label>
            <label className="flex flex-col gap-0.5">
              <span className="font-semibold text-foreground">
                প্রবাহ I = {toBanglaDigits(String(currentI))} A
              </span>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={currentI}
                onChange={(e) => setCurrentI(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-sky-500"
              />
            </label>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 198"
              className="h-auto w-full"
              role="img"
              aria-label="তাড়িতচুম্বকের সুইচ, পাকসংখ্যা ও প্রবাহ পরিবর্তন করে লোহার পিন তোলার পরীক্ষা"
            >
              <text
                x="235"
                y="24"
                textAnchor="middle"
                fill={isOn ? "#86efac" : "#94a3b8"}
                fontSize="11"
                fontWeight="700"
              >
                {isOn
                  ? `চালু! শক্তি সূচক: ${toBanglaDigits(String(strength))} ⇒ ${toBanglaDigits(String(liftedCount))}টি পিন আটকে আছে`
                  : "সুইচ অফ ⇒ চুম্বকত্ব শূন্য, সব পিন পড়ে গেছে!"}
              </text>

              {/* Soft iron core */}
              <rect
                x="118"
                y="62"
                width="234"
                height="40"
                rx="7"
                fill="#334155"
                stroke={isOn ? "#4ade80" : "#64748b"}
                strokeWidth="2.4"
              />
              {/* Pole labels */}
              <text x="98" y="88" textAnchor="middle" fill={isOn ? (reversed ? "#fda4af" : "#93c5fd") : "#475569"} fontSize="16" fontWeight="800">
                {reversed ? "N" : "S"}
              </text>
              <text x="372" y="88" textAnchor="middle" fill={isOn ? (reversed ? "#93c5fd" : "#fda4af") : "#475569"} fontSize="16" fontWeight="800">
                {reversed ? "S" : "N"}
              </text>

              {/* Dynamic coil turns */}
              {Array.from({ length: turns }).map((_, i) => {
                const x = 132 + (i * 206) / Math.max(1, turns - 1);
                return (
                  <ellipse
                    key={i}
                    cx={x}
                    cy="82"
                    rx="7"
                    ry="27"
                    fill="none"
                    stroke={isOn ? "#f59e0b" : "#78350f"}
                    strokeWidth="3"
                  />
                );
              })}

              {/* 6 Iron pins either stuck to magnet or fallen on table */}
              <line x1="80" y1="176" x2="390" y2="176" stroke="#475569" strokeWidth="2.5" />
              {Array.from({ length: 6 }).map((_, i) => {
                const lifted = i < liftedCount;
                const px = 148 + i * 35;
                const py = lifted ? 112 : 162;
                return (
                  <rect
                    key={i}
                    x={px}
                    y={py}
                    width="14"
                    height="14"
                    rx="3"
                    fill={lifted ? "#38bdf8" : "#64748b"}
                    stroke={lifted ? "#bae6fd" : "#94a3b8"}
                    strokeWidth="1.5"
                  />
                );
              })}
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
