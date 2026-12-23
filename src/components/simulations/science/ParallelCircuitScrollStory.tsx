"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ParallelStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ParallelStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "সমান্তরাল সংযোগ",
    title: "একাধিক আলাদা পথ থাকলে সেটি সমান্তরাল বর্তনী!",
    body: (
      <>
        যখন রোধক বা বাল্বগুলোর সব এক প্রান্ত এক বিন্দুতে এবং অন্য প্রান্ত আরেক
        বিন্দুতে যুক্ত থাকে, তখন বিদ্যুৎ চলার জন্য <strong>একাধিক শাখা পথ</strong>{" "}
        তৈরি হয় — একেই বলে{" "}
        <strong>সমান্তরাল বর্তনী (Parallel Circuit)</strong>! প্রতিটি শাখাই
        সরাসরি ব্যাটারির দুই প্রান্তে যুক্ত থাকে বলে সব শাখার বিভব পার্থক্য{" "}
        <strong>একই থাকে</strong> (
        <span className="font-mono text-[0.92em]">V = V₁ = V₂</span>)!
      </>
    ),
    caption: "একাধিক শাখা ⇒ প্রতিটি শাখায় একই ভোল্টেজ (V = V₁ = V₂) থাকে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "প্রবাহ ভাগ",
    title: "মোট প্রবাহ (I) শাখাগুলোর রোধ অনুযায়ী ভাগ হয়ে যায়!",
    body: (
      <>
        নদী যেমন দুটি শাখায় ভাগ হলে প্রশস্ত শাখা দিয়ে বেশি পানি যায়, ঠিক তেমনি
        সমান্তরাল বর্তনীতে মোট প্রবাহ (<strong>I</strong>) শাখাগুলোতে ভাগ হয়ে
        যায়:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">I = I₁ + I₂</span>
        </strong>{" "}
        (যেখানে <span className="font-mono text-[0.92em]">I₁ = V/R₁</span> ও{" "}
        <span className="font-mono text-[0.92em]">I₂ = V/R₂</span>)। যে শাখার{" "}
        <strong>রোধ কম</strong>, তার ভেতর দিয়ে <strong>বেশি প্রবাহ</strong>{" "}
        প্রবাহিত হয়!
      </>
    ),
    caption: "I = I₁ + I₂ — কম রোধের শাখায় বেশি প্রবাহ যায় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "তুল্য রোধ (Rₚ)",
    title: "সমান্তরালে তুল্য রোধ সবচেয়ে ছোট রোধের চেয়েও কমে যায়!",
    body: (
      <>
        বিদ্যুৎ চলার জন্য নতুন শাখা খুলে দিলে চলাচল আরও সহজ হয়ে যায় — তাই
        সমান্তরাল বর্তনীর <strong>তুল্য রোধ (Rₚ)</strong> বের করার সূত্র হলো:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            1/Rₚ = 1/R₁ + 1/R₂ + ...
          </span>
        </strong>{" "}
        (দুটি রোধের জন্য শর্টকাট:{" "}
        <span className="font-mono text-[0.92em]">Rₚ = (R₁×R₂)/(R₁+R₂)</span>)।
        মজার ব্যাপার হলো — সমান্তরালে তুল্য রোধ সবসময়{" "}
        <strong>সবচেয়ে ছোট রোধটির চেয়েও ছোট হয়!</strong>
      </>
    ),
    caption: "1/Rₚ = 1/R₁ + 1/R₂ — নতুন শাখা মানেই মোট রোধ কমে যাওয়া ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "ঘরবাড়িতে কেন?",
    title: "একটি বাল্ব নষ্ট হলেও অন্যগুলো ঠিকই জ্বলতে থাকে!",
    body: (
      <>
        সমান্তরাল বর্তনীর সবচেয়ে বড় সুবিধা হলো — প্রতিটি শাখা{" "}
        <strong>স্বাধীনভাবে</strong> কাজ করে! উপরের শাখার বাল্বটি কেটে গেলে বা
        সুইচ অফ করলেও নিচের শাখায় বিদ্যুৎ প্রবাহে কোনো বাধা আসে না — সেটি পূর্ণ
        ভোল্টেজে ঠিকই জ্বলতে থাকে! ঠিক এই কারণেই আমাদের{" "}
        <strong>বাসাবাড়ি, স্কুল ও অফিসের</strong> সব লাইট, ফ্যান ও সকেট সবসময়{" "}
        <strong>সমান্তরাল সমবায়ে</strong> যুক্ত করা হয়।
      </>
    ),
    caption: "একটি শাখা বন্ধ ⇒ অন্য শাখা সম্পূর্ণ সচল ও পূর্ণ ভোল্টেজে চালু ✓",
  },
];

const V_SRC = 12;

export function ParallelCircuitScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [r1, setR1] = useState<number>(4);
  const [r2, setR2] = useState<number>(6);

  const i1 = activeStep === 3 ? 0 : V_SRC / r1;
  const i2 = V_SRC / r2;
  const iTotal = i1 + i2;
  const rp = (r1 * r2) / (r1 + r2);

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

      const b1Dots = root.querySelectorAll<SVGGElement>(".pc-dot-1");
      const b2Dots = root.querySelectorAll<SVGGElement>(".pc-dot-2");

      const tl = gsap.timeline({ repeat: -1 });
      if (activeStep !== 3 && b1Dots.length > 0) {
        const s1 = { t: 0 };
        const d1 = Math.max(1.0, Math.min(4.0, r1 * 0.45));
        tl.to(
          s1,
          {
            t: 1,
            duration: d1,
            ease: "none",
            onUpdate: () => {
              b1Dots.forEach((g, i) => {
                const p = (s1.t + i / b1Dots.length) % 1;
                const x = 112 + p * 246;
                g.setAttribute("transform", `translate(${x.toFixed(1)}, 70)`);
              });
            },
          },
          0
        );
      }

      if (b2Dots.length > 0) {
        const s2 = { t: 0 };
        const d2 = Math.max(1.0, Math.min(4.0, r2 * 0.45));
        tl.to(
          s2,
          {
            t: 1,
            duration: d2,
            ease: "none",
            onUpdate: () => {
              b2Dots.forEach((g, i) => {
                const p = (s2.t + i / b2Dots.length) % 1;
                const x = 112 + p * 246;
                g.setAttribute("transform", `translate(${x.toFixed(1)}, 124)`);
              });
            },
          },
          0
        );
      }

      tlRef.current = tl;
    },
    { scope: stageRef, dependencies: [r1, r2, activeStep], revertOnUpdate: true }
  );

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
      data-parallel-circuit-story="true"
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
                লাইভ ল্যাব · সমান্তরাল বর্তনী (Parallel Circuit)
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
                min={2}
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
                min={2}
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
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="সমান্তরাল বর্তনীতে সমান ভোল্টেজ, প্রবাহ বিভাজন, তুল্য রোধ এবং একটি শাখা বন্ধ হলেও অন্য শাখা চালু থাকা"
            >
              <text x="235" y="24" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                {activeStep === 3
                  ? "শাখা ১ কাটা! তবু শাখা ২ পূর্ণ ১২ V-তে সচল ✓"
                  : `Rₚ = ${toBanglaDigits(rp.toFixed(2))} Ω (< ${toBanglaDigits(String(Math.min(r1, r2)))} Ω) · I = ${toBanglaDigits(iTotal.toFixed(2))} A`}
              </text>

              {/* Vertical rails */}
              <line x1="112" y1="70" x2="112" y2="176" stroke="#64748b" strokeWidth="3.5" />
              <line x1="358" y1="70" x2="358" y2="176" stroke="#64748b" strokeWidth="3.5" />
              {/* Horizontal branches */}
              <line x1="112" y1="70" x2="358" y2="70" stroke="#64748b" strokeWidth="3.5" />
              <line x1="112" y1="124" x2="358" y2="124" stroke="#64748b" strokeWidth="3.5" />
              <line x1="112" y1="176" x2="358" y2="176" stroke="#64748b" strokeWidth="3.5" />

              {/* Junction dots */}
              <circle cx="112" cy="70" r="4" fill="#cbd5e1" />
              <circle cx="358" cy="70" r="4" fill="#cbd5e1" />
              <circle cx="112" cy="124" r="4" fill="#cbd5e1" />
              <circle cx="358" cy="124" r="4" fill="#cbd5e1" />

              {/* Moving dots on Branch 1 & 2 */}
              {activeStep !== 3 &&
                [0, 1, 2].map((i) => (
                  <g key={i} className="pc-dot-1">
                    <circle r="5" fill="#fde047" />
                  </g>
                ))}
              {[0, 1, 2].map((i) => (
                <g key={i} className="pc-dot-2">
                  <circle r="5" fill="#38bdf8" />
                </g>
              ))}

              {/* R1 box on top branch */}
              <rect x="190" y="54" width="90" height="32" rx="6" fill="#1e293b" stroke={activeStep === 3 ? "#ef4444" : "#f59e0b"} strokeWidth="2.4" />
              {activeStep === 3 ? (
                <text x="235" y="74" textAnchor="middle" fill="#fca5a5" fontSize="10.8" fontWeight="800">কাটা! ✕</text>
              ) : (
                <text x="235" y="74" textAnchor="middle" fill="#fde047" fontSize="10.8" fontWeight="800">
                  R₁ = {toBanglaDigits(String(r1))} Ω
                </text>
              )}
              <text x="412" y="74" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                I₁ = {toBanglaDigits(i1.toFixed(1))} A
              </text>

              {/* R2 box on middle branch */}
              <rect x="190" y="108" width="90" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.4" />
              <text x="235" y="128" textAnchor="middle" fill="#7dd3fc" fontSize="10.8" fontWeight="800">
                R₂ = {toBanglaDigits(String(r2))} Ω
              </text>
              <text x="412" y="128" textAnchor="middle" fill="#bae6fd" fontSize="9.8" fontWeight="700">
                I₂ = {toBanglaDigits(i2.toFixed(1))} A
              </text>

              {/* Battery at bottom */}
              <rect x="180" y="160" width="110" height="32" rx="8" fill="#1e293b" stroke="#fb7185" strokeWidth="2.2" />
              <text x="235" y="180" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800">
                V = ১২ V
              </text>

              {/* Summary */}
              <text x="235" y="212" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                I_মোট = I₁ + I₂ = {toBanglaDigits(i1.toFixed(1))} + {toBanglaDigits(i2.toFixed(1))} = {toBanglaDigits(iTotal.toFixed(1))} A (উভয় শাখায় V = ১২ V)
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
