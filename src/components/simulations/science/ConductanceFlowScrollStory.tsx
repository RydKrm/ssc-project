"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface CondStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetR?: number;
}

const STEPS: CondStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মূল ধারণা",
    title: "পরিবাহিতা (Conductance, G) কী?",
    body: (
      <>
        রোধ (<span className="font-mono text-[0.92em]">R</span>) আমাদের বলে
        বিদ্যুৎ চলার পথে <strong>কতটা বাধা</strong> আছে — আর ঠিক তার উল্টোটি
        হলো <strong>পরিবাহিতা (Conductance, G)</strong>, যা আমাদের বলে কোনো
        পরিবাহী বিদ্যুৎকে <strong>কতটা সহজে</strong> যেতে দেয়! এটি রোধের
        বিপরীত রাশি:{" "}
        <span className="font-mono text-[0.92em]">G = 1 / R</span>। এর এসআই একক{" "}
        <strong>সিমেন্স (S)</strong> (পুরোনো নাম <strong>মোহ বা ℧</strong>,
        যেখানে <span className="font-mono text-[0.92em]">1 S = 1 Ω⁻¹</span>)।
      </>
    ),
    caption: "G = 1 / R (একক: সিমেন্স, S) — রোধের ঠিক বিপরীত রাশি হলো পরিবাহিতা।",
    presetR: 4,
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "বিপরীত সম্পর্ক",
    title: "রোধ কম হলে পরিবাহিতা বেশি, রোধ বেশি হলে পরিবাহিতা কম!",
    body: (
      <>
        একটি তামার তারের রোধ যদি খুব কম হয় (যেমন{" "}
        <span className="font-mono text-[0.92em]">R = 2 Ω</span>), তবে তার
        পরিবাহিতা বেশি (<span className="font-mono text-[0.92em]">G = 0.5 S</span>
        )। আবার রোধ বেড়ে যদি{" "}
        <span className="font-mono text-[0.92em]">R = 12 Ω</span> হয়, তবে
        পরিবাহিতা কমে দাঁড়ায় মাত্র{" "}
        <span className="font-mono text-[0.92em]">G = 0.083 S</span>! আর কাচ বা
        রাবারের মতো অন্তরকের রোধ অসীমের কাছাকাছি বলে তাদের পরিবাহিতা প্রায়{" "}
        <strong>শূন্য</strong>।
      </>
    ),
    caption: "R ↓ ⇒ G ↑ (ভালো পরিবাহী) · R ↑ ⇒ G ↓ (খারাপ পরিবাহী / অন্তরক) ✓",
    presetR: 2,
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "I = G · V",
    title: "বিদ্যুৎ প্রবাহ কীভাবে পরিবাহিতার ওপর নির্ভর করে?",
    body: (
      <>
        ওহমের সূত্র{" "}
        <span className="font-mono text-[0.92em]">I = V / R</span>-এ{" "}
        <span className="font-mono text-[0.92em]">1/R = G</span> বসালেই আমরা
        পাই খুব সুন্দর একটি সূত্র:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">I = G × V</span>
        </strong>
        ! এর মানে হলো — ব্যাটারির বিভব পার্থক্য (
        <span className="font-mono text-[0.92em]">V</span>) স্থির থাকলে কোনো
        তারের <strong>পরিবাহিতা (G) যত গুণ বাড়বে</strong>, তার ভেতর দিয়ে{" "}
        <strong>বিদ্যুৎ প্রবাহও (I) ঠিক তত গুণই বাড়বে</strong> (সমানুপাতিক
        সম্পর্ক, <span className="font-mono text-[0.92em]">I ∝ G</span>)!
      </>
    ),
    caption: "স্থির বিভব পার্থক্যে (V) ⇒ I = G · V, অর্থাৎ প্রবাহ পরিবাহিতার সমানুপাতিক (I ∝ G) ✓",
    presetR: 6,
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ স্লাইডার",
    title: "নিজেই রোধ (R) বদলে পরিবাহিতা ও প্রবাহের পরিবর্তন দেখো!",
    body: (
      <>
        ব্যাটারির ভোল্টেজ{" "}
        <span className="font-mono text-[0.92em]">V = 12 V</span> স্থির রেখে
        ওপরের স্লাইডার দিয়ে রোধ (<strong>R</strong>) কমিয়ে ও বাড়িয়ে দেখো! রোধ{" "}
        <strong>কমালে</strong> পরিবাহিতা (<strong>G</strong>) লাফিয়ে বাড়ে এবং
        সাথে সাথে তারের ভেতরের ইলেকট্রনের গতি ও প্রবাহমাত্রা (<strong>I</strong>)
        বেড়ে যায়। আর রোধ <strong>বাড়ালে</strong> পরিবাহিতা কমে গিয়ে প্রবাহ ধীর
        হয়ে যায়!
      </>
    ),
    caption: "V = 12 V স্থির রেখে নিজেই G = 1/R ও I = G·V পরীক্ষা করো ✓",
    presetR: 4,
  },
];

const V_FIXED = 12;

export function ConductanceFlowScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [resR, setResR] = useState<number>(4);

  const condG = 1 / resR;
  const currentI = V_FIXED * condG; // same as V_FIXED / resR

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
          const preset = STEPS[closestIdx]?.presetR;
          if (typeof preset === "number" && closestIdx !== 3) {
            setResR(preset);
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

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;

      const dots = root.querySelectorAll<SVGGElement>(".cf-dot");
      if (dots.length === 0) return;

      // Faster motion for higher conductance (lower R)
      const dur = Math.max(0.8, Math.min(5.0, resR * 0.45));
      const sim = { t: 0 };

      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 1,
        duration: dur,
        ease: "none",
        onUpdate: () => {
          dots.forEach((g, i) => {
            const p = (sim.t + i / dots.length) % 1;
            const x = 68 + p * 334;
            g.setAttribute("transform", `translate(${x.toFixed(1)}, 104)`);
          });
        },
      });
    },
    { scope: stageRef, dependencies: [resR], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const preset = STEPS[idx]?.presetR;
    if (typeof preset === "number" && idx !== 3) {
      setResR(preset);
    }
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  // Normalized bar widths (max 150px)
  const gBarW = Math.min(150, Math.max(8, (condG / 1.0) * 150));
  const iBarW = Math.min(150, Math.max(8, (currentI / 12.0) * 150));

  return (
    <div
      data-conductance-flow-story="true"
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
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
                লাইভ ল্যাব · পরিবাহিতা (G) ও বিদ্যুৎ প্রবাহ (I)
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

          {/* Interactive R slider */}
          <div className="mb-2.5 flex items-center gap-3 rounded-xl border border-border bg-surface-muted/60 px-3 py-2 text-xs">
            <span className="shrink-0 font-semibold text-foreground">
              রোধ R ={" "}
              <span className="font-mono text-amber-600 dark:text-amber-400">
                {toBanglaDigits(String(resR))} Ω
              </span>
            </span>
            <input
              type="range"
              min={1}
              max={12}
              step={1}
              value={resR}
              onChange={(e) => setResR(Number(e.target.value))}
              aria-label="রোধের মান পরিবর্তন করো"
              className="h-1.5 w-full cursor-pointer accent-accent"
            />
            <span className="shrink-0 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              V = ১২ V
            </span>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="রোধের সাথে পরিবাহিতার বিপরীত সম্পর্ক এবং স্থির ভোল্টেজে পরিবাহিতার সাথে বিদ্যুৎ প্রবাহের সমানুপাতিক পরিবর্তন"
            >
              <text x="235" y="26" textAnchor="middle" fill="#a7f3d0" fontSize="11.4" fontWeight="700">
                V = 12 V স্থির ⇒ পরিবাহিতা (G = 1/R) যত বেশি, প্রবাহ (I = G·V) তত বেশি!
              </text>

              {/* Wire pipe showing flow speed */}
              <rect
                x="56"
                y="84"
                width="358"
                height="40"
                rx="20"
                fill="#1e293b"
                stroke="#34d399"
                strokeWidth="2.4"
              />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <g key={i} className="cf-dot">
                  <circle r="7" fill="#38bdf8" />
                  <text y="3.5" textAnchor="middle" fill="#082f49" fontSize="10" fontWeight="800">
                    −
                  </text>
                </g>
              ))}
              <text x="235" y="72" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700">
                প্রবাহের গতি (G বাড়লে দ্রুত চলে →)
              </text>

              {/* Bars for G and I */}
              <text x="58" y="156" fill="#6ee7b7" fontSize="10.5" fontWeight="700">
                পরিবাহিতা (G = 1/R):
              </text>
              <rect x="196" y="144" width="150" height="16" rx="6" fill="#1e293b" />
              <rect x="196" y="144" width={gBarW} height="16" rx="6" fill="#10b981" />
              <text x="358" y="156" fill="#a7f3d0" fontSize="10.5" fontWeight="800">
                {toBanglaDigits(condG.toFixed(2))} S
              </text>

              <text x="58" y="186" fill="#7dd3fc" fontSize="10.5" fontWeight="700">
                বিদ্যুৎ প্রবাহ (I = G·V):
              </text>
              <rect x="196" y="174" width="150" height="16" rx="6" fill="#1e293b" />
              <rect x="196" y="174" width={iBarW} height="16" rx="6" fill="#38bdf8" />
              <text x="358" y="186" fill="#bae6fd" fontSize="10.5" fontWeight="800">
                {toBanglaDigits(currentI.toFixed(1))} A
              </text>

              <text x="235" y="212" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                R = {toBanglaDigits(String(resR))} Ω → G = {toBanglaDigits(condG.toFixed(2))} S → I = {toBanglaDigits(currentI.toFixed(1))} A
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
