"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ComboStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ComboStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "কেন সমবায়?",
    title: "একাধিক ধারক যুক্ত করার প্রয়োজন কেন হয়?",
    body: (
      <>
        বাস্তব সার্কিটে আমাদের কখনো <strong>অনেক বেশি ধারকত্ব</strong> দরকার হয়
        (যেমন পাওয়ার সাপ্লাই ফিল্টারে), আবার কখনো <strong>বেশি ভোল্টেজ সহ্য করার
        ক্ষমতা</strong> বা নির্দিষ্ট ছোট মানের ধারকত্ব লাগে। তাই একাধিক ধারককে
        দুইভাবে যুক্ত করা হয়: <strong>শ্রেণি সমবায় (Series)</strong> এবং{" "}
        <strong>সমান্তরাল সমবায় (Parallel)</strong>।
      </>
    ),
    caption:
      "শ্রেণিতে তুল্য ধারকত্ব কমে (বেশি ভোল্টেজ সহ্য করে); সমান্তরালে তুল্য ধারকত্ব বাড়ে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "শ্রেণি সমবায়",
    title: "শ্রেণি (Series): চার্জ সমান, বিভব ভাগ হয়!",
    body: (
      <>
        ধারকগুলোকে পরপর এক লাইনে যুক্ত করলে প্রতিটি ধারকে একই পরিমাণ{" "}
        <strong>চার্জ (Q)</strong> জমা হয় (
        <span className="font-mono text-[0.92em]">Q₁ = Q₂ = Q</span>), কিন্তু
        মোট ভোল্টেজ ভাগ হয়ে যায় (
        <span className="font-mono text-[0.92em]">V = V₁ + V₂</span>)। ফলে তুল্য
        ধারকত্বের সূত্র হয়:{" "}
        <span className="font-mono text-[0.92em]">1/Cₛ = 1/C₁ + 1/C₂</span> — যা{" "}
        <strong>রোধের সমান্তরাল সূত্রের মতো!</strong> এখানে তুল্য ধারকত্ব সবচেয়ে
        ছোট ধারকটির চেয়েও কম হয়।
      </>
    ),
    caption:
      "শ্রেণি: Q সমান, V = V₁ + V₂, তুল্য ধারকত্ব 1/Cₛ = 1/C₁ + 1/C₂ (সবচেয়ে ছোটটির চেয়েও কম!) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সমান্তরাল সমবায়",
    title: "সমান্তরাল (Parallel): বিভব সমান, চার্জ ভাগ হয়!",
    body: (
      <>
        ধারকগুলোর সব বাম প্রান্ত একসাথে এবং সব ডান প্রান্ত একসাথে যুক্ত করলে
        প্রতিটি ধারকের দুই প্রান্তে একই <strong>বিভব পার্থক্য (V)</strong> থাকে
        (<span className="font-mono text-[0.92em]">V₁ = V₂ = V</span>), কিন্তু
        মোট চার্জ যোগ হয় (
        <span className="font-mono text-[0.92em]">Q = Q₁ + Q₂</span>)। এতে পাতের
        মোট ক্ষেত্রফল কার্যকরভাবে বেড়ে যায়, তাই তুল্য ধারকত্ব হয়:{" "}
        <strong>Cₚ = C₁ + C₂</strong> — যা রোধের শ্রেণি সূত্রের মতো!
      </>
    ),
    caption:
      "সমান্তরাল: V সমান, Q = Q₁ + Q₂, তুল্য ধারকত্ব Cₚ = C₁ + C₂ (সবচেয়ে বড়টির চেয়েও বেশি!) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ তুলনা",
    title: "স্লাইডার দিয়ে শ্রেণি বনাম সমান্তরাল পরীক্ষা করো!",
    body: (
      <>
        ১২ ভোল্ট (<strong>V = 12 V</strong>) ব্যাটারির সাথে যুক্ত{" "}
        <strong>C₁</strong> ও <strong>C₂</strong>-এর মান বদলে এবং{" "}
        <strong>শ্রেণি / সমান্তরাল</strong> বোতামে ক্লিক করে তুল্য ধারকত্ব (
        <span className="font-mono text-[0.92em]">C_eq</span>), চার্জ ও বিভবের
        বণ্টন সাথে সাথে মিলিয়ে নাও।
      </>
    ),
    caption:
      "শ্রেণিতে V₁ + V₂ = 12 V (Q সমান); সমান্তরালে Q₁ + Q₂ = Q_total (V সমান) ✓",
  },
];

export function CapacitorCombinationScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

  // Interactive comparison controls for step 3
  const [mode, setMode] = useState<"series" | "parallel">("series");
  const [c1, setC1] = useState<number>(4);
  const [c2, setC2] = useState<number>(12);
  const sourceV = 12;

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

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;

      if (activeStep === 1 || activeStep === 2) {
        const badge = root.querySelectorAll<SVGRectElement>(".cc-pulse");
        tlRef.current = gsap
          .timeline({ repeat: -1, yoyo: true })
          .fromTo(
            badge,
            { opacity: 0.72 },
            { opacity: 1, duration: 1.2, ease: "sine.inOut" }
          );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  // Exact circuit calculations
  const cSeries = (c1 * c2) / (c1 + c2);
  const qSeries = cSeries * sourceV; // µC
  const v1Series = qSeries / c1;
  const v2Series = qSeries / c2;

  const cParallel = c1 + c2;
  const q1Par = c1 * sourceV;
  const q2Par = c2 * sourceV;
  const qTotalPar = q1Par + q2Par;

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
      data-capacitor-combination-story="true"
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
                    "font-mono text-[10px] font-semibold transition-colors duration-300",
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
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · ধারকের সমবায়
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

          {activeStep === 3 && (
            <div className="mb-2 space-y-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2 sm:mb-3 sm:px-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode("series")}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition-colors",
                    mode === "series"
                      ? "bg-accent text-white"
                      : "border border-border bg-surface text-foreground hover:border-border-strong"
                  )}
                >
                  শ্রেণি সমবায় (Series)
                </button>
                <button
                  type="button"
                  onClick={() => setMode("parallel")}
                  className={cn(
                    "cursor-pointer rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition-colors",
                    mode === "parallel"
                      ? "bg-accent text-white"
                      : "border border-border bg-surface text-foreground hover:border-border-strong"
                  )}
                >
                  সমান্তরাল সমবায় (Parallel)
                </button>
                <span className="ml-auto font-mono text-[10.5px] font-semibold text-muted">
                  V = {toBanglaDigits(sourceV)} V
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-[10.5px] font-semibold text-foreground sm:text-[11px]">
                  <span className="flex justify-between">
                    <span>C₁</span>
                    <span className="font-mono text-accent">
                      {toBanglaDigits(c1)} µF
                    </span>
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={12}
                    step={2}
                    value={c1}
                    onChange={(e) => setC1(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-accent"
                  />
                </label>
                <label className="flex flex-col gap-1 text-[10.5px] font-semibold text-foreground sm:text-[11px]">
                  <span className="flex justify-between">
                    <span>C₂</span>
                    <span className="font-mono text-accent">
                      {toBanglaDigits(c2)} µF
                    </span>
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={12}
                    step={2}
                    value={c2}
                    onChange={(e) => setC2(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer accent-accent"
                  />
                </label>
              </div>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="ধারকের শ্রেণি ও সমান্তরাল সমবায়ের তুলনা চিত্র"
            >
              {/* Step 0: Side-by-side overview */}
              {activeStep === 0 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.4"
                    fontWeight="700"
                  >
                    ধারকের দুই ধরনের সমবায়: এক নজরে তুলনা
                  </text>

                  {/* Series preview card */}
                  <rect
                    x="20"
                    y="44"
                    width="206"
                    height="162"
                    rx="12"
                    fill="#4c0519"
                    fillOpacity="0.4"
                    stroke="#fb7185"
                    strokeWidth="1.4"
                  />
                  <text
                    x="123"
                    y="68"
                    textAnchor="middle"
                    fill="#fda4af"
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    শ্রেণি সমবায় (Series)
                  </text>
                  <line x1="48" y1="108" x2="88" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
                  <line x1="88" y1="92" x2="88" y2="124" stroke="#f43f5e" strokeWidth="3" />
                  <line x1="98" y1="92" x2="98" y2="124" stroke="#38bdf8" strokeWidth="3" />
                  <line x1="98" y1="108" x2="148" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
                  <line x1="148" y1="92" x2="148" y2="124" stroke="#f43f5e" strokeWidth="3" />
                  <line x1="158" y1="92" x2="158" y2="124" stroke="#38bdf8" strokeWidth="3" />
                  <line x1="158" y1="108" x2="198" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
                  <text x="123" y="154" textAnchor="middle" fill="#ffe4e6" fontSize="10" fontWeight="700">
                    চার্জ (Q) সমান · বিভব (V) ভাগ
                  </text>
                  <text x="123" y="180" textAnchor="middle" fill="#fde047" fontSize="10.2" fontWeight="800">
                    1/Cₛ = 1/C₁ + 1/C₂ (কমে ↓)
                  </text>

                  {/* Parallel preview card */}
                  <rect
                    x="244"
                    y="44"
                    width="206"
                    height="162"
                    rx="12"
                    fill="#052e16"
                    fillOpacity="0.48"
                    stroke="#4ade80"
                    strokeWidth="1.4"
                  />
                  <text
                    x="347"
                    y="68"
                    textAnchor="middle"
                    fill="#86efac"
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    সমান্তরাল সমবায় (Parallel)
                  </text>
                  <line x1="278" y1="108" x2="306" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
                  <line x1="306" y1="88" x2="306" y2="128" stroke="#cbd5e1" strokeWidth="2.5" />
                  <line x1="388" y1="88" x2="388" y2="128" stroke="#cbd5e1" strokeWidth="2.5" />
                  <line x1="388" y1="108" x2="416" y2="108" stroke="#cbd5e1" strokeWidth="2.5" />
                  {/* top branch */}
                  <line x1="306" y1="88" x2="342" y2="88" stroke="#cbd5e1" strokeWidth="2.2" />
                  <line x1="342" y1="78" x2="342" y2="98" stroke="#f43f5e" strokeWidth="3" />
                  <line x1="352" y1="78" x2="352" y2="98" stroke="#38bdf8" strokeWidth="3" />
                  <line x1="352" y1="88" x2="388" y2="88" stroke="#cbd5e1" strokeWidth="2.2" />
                  {/* bottom branch */}
                  <line x1="306" y1="128" x2="342" y2="128" stroke="#cbd5e1" strokeWidth="2.2" />
                  <line x1="342" y1="118" x2="342" y2="138" stroke="#f43f5e" strokeWidth="3" />
                  <line x1="352" y1="118" x2="352" y2="138" stroke="#38bdf8" strokeWidth="3" />
                  <line x1="352" y1="128" x2="388" y2="128" stroke="#cbd5e1" strokeWidth="2.2" />
                  <text x="347" y="156" textAnchor="middle" fill="#dcfce7" fontSize="10" fontWeight="700">
                    বিভব (V) সমান · চার্জ (Q) ভাগ
                  </text>
                  <text x="347" y="180" textAnchor="middle" fill="#fde047" fontSize="10.2" fontWeight="800">
                    Cₚ = C₁ + C₂ (বাড়ে ↑)
                  </text>
                </g>
              )}

              {/* Step 1: Detailed Series schematic */}
              {activeStep === 1 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    শ্রেণি সমবায়: পরপর সংযুক্ত → সবার চার্জ (+Q, −Q) সমান!
                  </text>

                  {/* Top wire with C1 and C2 */}
                  <line x1="86" y1="88" x2="174" y2="88" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="188" y1="88" x2="282" y2="88" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="296" y1="88" x2="384" y2="88" stroke="#94a3b8" strokeWidth="3.5" />
                  {/* Side and bottom wires */}
                  <line x1="86" y1="88" x2="86" y2="162" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="384" y1="88" x2="384" y2="162" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="86" y1="162" x2="218" y2="162" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="242" y1="162" x2="384" y2="162" stroke="#94a3b8" strokeWidth="3.5" />

                  {/* Battery */}
                  <line x1="220" y1="145" x2="220" y2="179" stroke="#fb7185" strokeWidth="3.5" />
                  <line x1="238" y1="152" x2="238" y2="172" stroke="#38bdf8" strokeWidth="4" />
                  <text x="230" y="193" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">
                    V = V₁ + V₂
                  </text>

                  {/* C1 */}
                  <line x1="174" y1="64" x2="174" y2="112" stroke="#f43f5e" strokeWidth="4" />
                  <line x1="188" y1="64" x2="188" y2="112" stroke="#38bdf8" strokeWidth="4" />
                  <text x="181" y="54" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800">C₁</text>
                  <text x="160" y="82" textAnchor="end" fill="#fda4af" fontSize="9.5" fontWeight="700">+Q</text>
                  <text x="200" y="82" fill="#7dd3fc" fontSize="9.5" fontWeight="700">−Q</text>
                  <text x="181" y="130" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">V₁</text>

                  {/* C2 */}
                  <line x1="282" y1="64" x2="282" y2="112" stroke="#f43f5e" strokeWidth="4" />
                  <line x1="296" y1="64" x2="296" y2="112" stroke="#38bdf8" strokeWidth="4" />
                  <text x="289" y="54" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="800">C₂</text>
                  <text x="268" y="82" textAnchor="end" fill="#fda4af" fontSize="9.5" fontWeight="700">+Q</text>
                  <text x="308" y="82" fill="#7dd3fc" fontSize="9.5" fontWeight="700">−Q</text>
                  <text x="289" y="130" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">V₂</text>

                  <rect
                    className="cc-pulse"
                    x="74"
                    y="198"
                    width="322"
                    height="24"
                    rx="8"
                    fill="#4c0519"
                    stroke="#fb7185"
                    strokeWidth="1.2"
                  />
                  <text x="235" y="214" textAnchor="middle" fill="#ffe4e6" fontSize="10.2" fontWeight="700">
                    1/Cₛ = 1/C₁ + 1/C₂  ⇒  Cₛ = (C₁·C₂) / (C₁ + C₂)
                  </text>
                </g>
              )}

              {/* Step 2: Detailed Parallel schematic */}
              {activeStep === 2 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    সমান্তরাল সমবায়: দুই প্রান্তের বিভব V সমান, চার্জ যোগ হয়!
                  </text>

                  {/* Left vertical rail and right vertical rail */}
                  <line x1="150" y1="68" x2="150" y2="162" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="320" y1="68" x2="320" y2="162" stroke="#94a3b8" strokeWidth="3.5" />
                  <circle cx="150" cy="68" r="4.5" fill="#fb7185" />
                  <circle cx="320" cy="68" r="4.5" fill="#38bdf8" />
                  <circle cx="150" cy="118" r="4" fill="#fb7185" />
                  <circle cx="320" cy="118" r="4" fill="#38bdf8" />

                  {/* C1 branch (top) */}
                  <line x1="150" y1="68" x2="227" y2="68" stroke="#94a3b8" strokeWidth="3" />
                  <line x1="243" y1="68" x2="320" y2="68" stroke="#94a3b8" strokeWidth="3" />
                  <line x1="227" y1="48" x2="227" y2="88" stroke="#f43f5e" strokeWidth="4" />
                  <line x1="243" y1="48" x2="243" y2="88" stroke="#38bdf8" strokeWidth="4" />
                  <text x="192" y="59" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">+Q₁</text>
                  <text x="278" y="59" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">−Q₁</text>
                  <text x="235" y="42" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="800">C₁ (V)</text>

                  {/* C2 branch (mid) */}
                  <line x1="150" y1="118" x2="227" y2="118" stroke="#94a3b8" strokeWidth="3" />
                  <line x1="243" y1="118" x2="320" y2="118" stroke="#94a3b8" strokeWidth="3" />
                  <line x1="227" y1="98" x2="227" y2="138" stroke="#f43f5e" strokeWidth="4" />
                  <line x1="243" y1="98" x2="243" y2="138" stroke="#38bdf8" strokeWidth="4" />
                  <text x="192" y="109" textAnchor="middle" fill="#fda4af" fontSize="9.5" fontWeight="700">+Q₂</text>
                  <text x="278" y="109" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">−Q₂</text>
                  <text x="235" y="150" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="800">C₂ (V)</text>

                  {/* Battery bottom */}
                  <line x1="150" y1="162" x2="222" y2="162" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="242" y1="162" x2="320" y2="162" stroke="#94a3b8" strokeWidth="3.5" />
                  <line x1="224" y1="147" x2="224" y2="177" stroke="#fb7185" strokeWidth="3.5" />
                  <line x1="240" y1="154" x2="240" y2="170" stroke="#38bdf8" strokeWidth="4" />
                  <text x="232" y="191" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="700">
                    V ভোল্ট (উভয়েই সমান!)
                  </text>

                  <rect
                    className="cc-pulse"
                    x="74"
                    y="198"
                    width="322"
                    height="24"
                    rx="8"
                    fill="#14532d"
                    stroke="#4ade80"
                    strokeWidth="1.2"
                  />
                  <text x="235" y="214" textAnchor="middle" fill="#dcfce7" fontSize="10.2" fontWeight="700">
                    Cₚ = C₁ + C₂  ·  মোট চার্জ Q = Q₁ + Q₂
                  </text>
                </g>
              )}

              {/* Step 3: Interactive live calculator */}
              {activeStep === 3 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    {mode === "series"
                      ? "লাইভ শ্রেণি সমবায় (Series) হিসাব"
                      : "লাইভ সমান্তরাল সমবায় (Parallel) হিসাব"}
                  </text>

                  {/* Equivalent capacitance big badge */}
                  <rect
                    x="24"
                    y="44"
                    width="202"
                    height="62"
                    rx="12"
                    fill={mode === "series" ? "#4c0519" : "#14532d"}
                    stroke={mode === "series" ? "#fb7185" : "#4ade80"}
                    strokeWidth="1.4"
                  />
                  <text
                    x="125"
                    y="64"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="9.8"
                    fontWeight="700"
                  >
                    {mode === "series" ? "তুল্য ধারকত্ব (Cₛ)" : "তুল্য ধারকত্ব (Cₚ)"}
                  </text>
                  <text
                    x="125"
                    y="90"
                    textAnchor="middle"
                    fill={mode === "series" ? "#fda4af" : "#4ade80"}
                    fontSize="18"
                    fontWeight="800"
                  >
                    {toBanglaDigits(
                      (mode === "series" ? cSeries : cParallel).toFixed(2)
                    )}{" "}
                    µF
                  </text>

                  {/* Total charge big badge */}
                  <rect
                    x="244"
                    y="44"
                    width="202"
                    height="62"
                    rx="12"
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeWidth="1.4"
                  />
                  <text
                    x="345"
                    y="64"
                    textAnchor="middle"
                    fill="#bae6fd"
                    fontSize="9.8"
                    fontWeight="700"
                  >
                    মোট সঞ্চিত চার্জ (Q)
                  </text>
                  <text
                    x="345"
                    y="90"
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="18"
                    fontWeight="800"
                  >
                    {toBanglaDigits(
                      (mode === "series" ? qSeries : qTotalPar).toFixed(1)
                    )}{" "}
                    µC
                  </text>

                  {/* Individual capacitor cards */}
                  <rect
                    x="24"
                    y="120"
                    width="202"
                    height="66"
                    rx="10"
                    fill="#0f172a"
                    stroke="#475569"
                    strokeWidth="1.2"
                  />
                  <text x="125" y="139" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">
                    C₁ = {toBanglaDigits(c1)} µF
                  </text>
                  <text x="125" y="158" textAnchor="middle" fill="#e2e8f0" fontSize="10">
                    চার্জ Q₁ ={" "}
                    {toBanglaDigits(
                      (mode === "series" ? qSeries : q1Par).toFixed(1)
                    )}{" "}
                    µC
                  </text>
                  <text x="125" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    বিভব V₁ ={" "}
                    {toBanglaDigits(
                      (mode === "series" ? v1Series : sourceV).toFixed(2)
                    )}{" "}
                    V
                  </text>

                  <rect
                    x="244"
                    y="120"
                    width="202"
                    height="66"
                    rx="10"
                    fill="#0f172a"
                    stroke="#475569"
                    strokeWidth="1.2"
                  />
                  <text x="345" y="139" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="800">
                    C₂ = {toBanglaDigits(c2)} µF
                  </text>
                  <text x="345" y="158" textAnchor="middle" fill="#e2e8f0" fontSize="10">
                    চার্জ Q₂ ={" "}
                    {toBanglaDigits(
                      (mode === "series" ? qSeries : q2Par).toFixed(1)
                    )}{" "}
                    µC
                  </text>
                  <text x="345" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    বিভব V₂ ={" "}
                    {toBanglaDigits(
                      (mode === "series" ? v2Series : sourceV).toFixed(2)
                    )}{" "}
                    V
                  </text>

                  {/* Sanity check footer */}
                  <text
                    x="235"
                    y="210"
                    textAnchor="middle"
                    fill="#bbf7d0"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {mode === "series"
                      ? `চেক: V₁ + V₂ = ${toBanglaDigits(v1Series.toFixed(2))} + ${toBanglaDigits(v2Series.toFixed(2))} = ১২.০০ V (Q সমান ✓)`
                      : `চেক: Q₁ + Q₂ = ${toBanglaDigits(q1Par.toFixed(1))} + ${toBanglaDigits(q2Par.toFixed(1))} = ${toBanglaDigits(qTotalPar.toFixed(1))} µC (V সমান ✓)`}
                  </text>
                </g>
              )}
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
