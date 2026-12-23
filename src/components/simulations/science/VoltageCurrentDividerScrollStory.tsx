"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface DividerStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: DividerStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "Voltage Divider",
    title: "ভোল্টেজ ডিভাইডার রুল (শ্রেণি বর্তনীর শর্টকাট!)",
    body: (
      <>
        শ্রেণি বর্তনীতে মোট প্রবাহ (I) বের না করেই সরাসরি যেকোনো রোধকের দুই
        প্রান্তের ভোল্টেজ বের করতে পারো:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            V₁ = V × R₁ / (R₁ + R₂)
          </span>
        </strong>{" "}
        এবং{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            V₂ = V × R₂ / (R₁ + R₂)
          </span>
        </strong>
        । খেয়াল রাখো — <strong>যে রোধটি যত বড়</strong>, সে মোট ভোল্টেজের{" "}
        <strong>তত বেশি অংশ</strong> পায়!
      </>
    ),
    caption: "শ্রেণিতে V₁ = V × R₁ / (R₁ + R₂) — লবে নিজের রোধটি বসে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "Current Divider",
    title: "কারেন্ট ডিভাইডার রুল (সমান্তরাল বর্তনীর শর্টকাট!)",
    body: (
      <>
        সমান্তরাল বর্তনীতে দুটি শাখার ভোল্টেজ বের না করেই সরাসরি প্রতিটি শাখার
        কারেন্ট বের করতে পারো:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            I₁ = I × R₂ / (R₁ + R₂)
          </span>
        </strong>{" "}
        এবং{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            I₂ = I × R₁ / (R₁ + R₂)
          </span>
        </strong>
        ! এখানে খুব সাবধান — লবে <strong>উল্টো শাখার রোধটি</strong> বসে, কারণ
        যে শাখার রোধ কম, তার ভেতর দিয়েই <strong>বেশি কারেন্ট</strong> যায়!
      </>
    ),
    caption: "সমান্তরালে I₁ = I × R₂ / (R₁ + R₂) — লবে উল্টো শাখার রোধটি বসে ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "মনে রাখার কৌশল",
    title: "কখন লবে R₁ বসবে আর কখন R₂ বসবে?",
    body: (
      <>
        পরীক্ষার হলে অনেকেই এই দুটো সূত্র গুলিয়ে ফেলে! তাই একটি সহজ বাক্য মনে
        রাখো: <strong>ভোল্টেজ ডিভাইডারে &ldquo;নিজের রোধ&rdquo;</strong> উপরে
        বসে (কারণ বড় রোধ বেশি ভোল্টেজ খায়), আর{" "}
        <strong>কারেন্ট ডিভাইডারে &ldquo;অন্য শাখার রোধ&rdquo;</strong> উপরে
        বসে (কারণ ছোট রোধ বেশি কারেন্ট টানে)!
      </>
    ),
    caption: "Voltage → উপরে নিজের রোধ · Current → উপরে অন্য শাখার রোধ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ ক্যালকুলেটর",
    title: "স্লাইডারে R₁ ও R₂ বদলে দুটি রুলের বিপরীত আচরণ দেখো!",
    body: (
      <>
        ওপরের স্লাইডার দিয়ে <strong>R₁</strong>-কে বড় করে দেখো! ডানের চিত্রে
        একই সাথে দেখবে: শ্রেণি বর্তনীতে <strong>V₁ বেড়ে যাচ্ছে</strong> (কারণ
        বড় রোধ বেশি ভোল্টেজ নেয়), অথচ সমান্তরাল বর্তনীতে{" "}
        <strong>I₁ কমে যাচ্ছে</strong> (কারণ বড় রোধ দিয়ে কম কারেন্ট যায়)!
      </>
    ),
    caption: "R₁ ↑ ⇒ V₁ ↑ (শ্রেণি), কিন্তু I₁ ↓ (সমান্তরাল) — লাইভ তুলনা ✓",
  },
];

const V_TOTAL = 12;
const I_TOTAL = 6;

export function VoltageCurrentDividerScrollStory() {
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [r1, setR1] = useState<number>(4);
  const [r2, setR2] = useState<number>(8);

  const v1 = (V_TOTAL * r1) / (r1 + r2);
  const v2 = (V_TOTAL * r2) / (r1 + r2);
  const i1 = (I_TOTAL * r2) / (r1 + r2);
  const i2 = (I_TOTAL * r1) / (r1 + r2);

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

  const v1W = (v1 / V_TOTAL) * 168;
  const v2W = (v2 / V_TOTAL) * 168;
  const i1W = (i1 / I_TOTAL) * 168;
  const i2W = (i2 / I_TOTAL) * 168;

  return (
    <div
      data-voltage-current-divider-story="true"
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
                লাইভ তুলনা · ভোল্টেজ ও কারেন্ট ডিভাইডার রুল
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

          <div className="mb-2.5 grid grid-cols-2 gap-2.5 rounded-xl border border-border bg-surface-muted/60 px-3 py-2 text-[11px]">
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-foreground">
                রোধ R₁ ={" "}
                <span className="font-mono text-amber-600 dark:text-amber-400">
                  {toBanglaDigits(String(r1))} Ω
                </span>
              </span>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={r1}
                onChange={(e) => setR1(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-amber-500"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-foreground">
                রোধ R₂ ={" "}
                <span className="font-mono text-sky-600 dark:text-sky-400">
                  {toBanglaDigits(String(r2))} Ω
                </span>
              </span>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={r2}
                onChange={(e) => setR2(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-sky-500"
              />
            </label>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="শ্রেণি বর্তনীতে ভোল্টেজ বিভাজন ও সমান্তরাল বর্তনীতে কারেন্ট বিভাজনের সরাসরি তুলনা"
            >
              {/* Voltage Divider Card */}
              <rect
                x="18"
                y="22"
                width="206"
                height="174"
                rx="12"
                fill="#1e293b"
                stroke={activeStep === 0 ? "#fde047" : "#475569"}
                strokeWidth={activeStep === 0 ? "2.6" : "1.8"}
              />
              <text x="121" y="46" textAnchor="middle" fill="#fde047" fontSize="11.2" fontWeight="800">
                Voltage Divider (মোট ১২ V)
              </text>
              <text x="121" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
                শ্রেণি · লবে নিজের রোধ বসে
              </text>

              <text x="36" y="92" fill="#fde68a" fontSize="10" fontWeight="700">
                V₁ = {toBanglaDigits(v1.toFixed(1))} V (R₁)
              </text>
              <rect x="36" y="100" width="168" height="18" rx="6" fill="#0f172a" />
              <rect x="36" y="100" width={v1W} height="18" rx="6" fill="#f59e0b" />

              <text x="36" y="142" fill="#bae6fd" fontSize="10" fontWeight="700">
                V₂ = {toBanglaDigits(v2.toFixed(1))} V (R₂)
              </text>
              <rect x="36" y="150" width="168" height="18" rx="6" fill="#0f172a" />
              <rect x="36" y="150" width={v2W} height="18" rx="6" fill="#38bdf8" />

              <text x="121" y="185" textAnchor="middle" fill="#a7f3d0" fontSize="9.2" fontWeight="700">
                বড় রোধ ⇒ বেশি ভোল্টেজ ✓
              </text>

              {/* Current Divider Card */}
              <rect
                x="246"
                y="22"
                width="206"
                height="174"
                rx="12"
                fill="#1e293b"
                stroke={activeStep === 1 ? "#34d399" : "#475569"}
                strokeWidth={activeStep === 1 ? "2.6" : "1.8"}
              />
              <text x="349" y="46" textAnchor="middle" fill="#6ee7b7" fontSize="11.2" fontWeight="800">
                Current Divider (মোট ৬ A)
              </text>
              <text x="349" y="64" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">
                সমান্তরাল · লবে উল্টো রোধ বসে
              </text>

              <text x="264" y="92" fill="#fde68a" fontSize="10" fontWeight="700">
                I₁ = {toBanglaDigits(i1.toFixed(1))} A (R₁)
              </text>
              <rect x="264" y="100" width="168" height="18" rx="6" fill="#0f172a" />
              <rect x="264" y="100" width={i1W} height="18" rx="6" fill="#f59e0b" />

              <text x="264" y="142" fill="#bae6fd" fontSize="10" fontWeight="700">
                I₂ = {toBanglaDigits(i2.toFixed(1))} A (R₂)
              </text>
              <rect x="264" y="150" width="168" height="18" rx="6" fill="#0f172a" />
              <rect x="264" y="150" width={i2W} height="18" rx="6" fill="#38bdf8" />

              <text x="349" y="185" textAnchor="middle" fill="#a7f3d0" fontSize="9.2" fontWeight="700">
                ছোট রোধ ⇒ বেশি কারেন্ট ✓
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
