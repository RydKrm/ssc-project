"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface SeriesStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: SeriesStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "শ্রেণি সংযোগ",
    title: "একটির পর একটি লাইন ধরে যুক্ত থাকলেই সেটি শ্রেণি বর্তনী!",
    body: (
      <>
        যখন দুটি বা তার বেশি রোধক বা বাল্বকে একটার পর একটা এমনভাবে যুক্ত করা হয়
        যে বিদ্যুৎ চলার <strong>মাত্র একটিই পথ</strong> থাকে, তাকে{" "}
        <strong>শ্রেণি সংযোগ বা শ্রেণি বর্তনী (Series Circuit)</strong> বলে।
        রাস্তা একটাই হওয়ায় সবকটি রোধকের ভেতর দিয়ে ঠিক{" "}
        <strong>একই মানের বিদ্যুৎ প্রবাহ (I)</strong> যেতে বাধ্য হয় (
        <span className="font-mono text-[0.92em]">I = I₁ = I₂</span>)!
      </>
    ),
    caption: "একটাই পথ ⇒ প্রতিটি রোধকের ভেতর দিয়ে একই প্রবাহ (I) চলে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "তুল্য রোধ (Rₛ)",
    title: "শ্রেণিতে সবগুলো রোধ সরাসরি যোগ হয়ে যায়!",
    body: (
      <>
        একটি রাস্তায় যদি পরপর দুটি স্পিডব্রেকার (<strong>R₁</strong> ও{" "}
        <strong>R₂</strong>) থাকে, তবে গাড়িকে দুটির বাধাই পার হতে হয়! ঠিক
        তেমনি শ্রেণি বর্তনীতে মোট বা <strong>তুল্য রোধ (Rₛ)</strong> হয় সবগুলো
        রোধের সাধারণ যোগফল:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">Rₛ = R₁ + R₂ + ...</span>
        </strong>
        । তাই শ্রেণিতে রোধ যত বাড়ানো হয়, মোট রোধ তত বাড়ে এবং প্রবাহমাত্রা (
        <span className="font-mono text-[0.92em]">I = V / Rₛ</span>) তত কমে যায়!
      </>
    ),
    caption: "Rₛ = R₁ + R₂ — তুল্য রোধ সবচেয়ে বড় রোধের চেয়েও বড় হয় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ভোল্টেজ ভাগ",
    title: "মোট ভোল্টেজ (V) রোধ অনুযায়ী ভাগ হয়ে যায়!",
    body: (
      <>
        ব্যাটারির মোট ভোল্টেজ (<span className="font-mono text-[0.92em]">V</span>)
        শ্রেণিতে থাকা রোধকগুলোর মাঝে ভাগ হয়ে যায়:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">V = V₁ + V₂</span>
        </strong>{" "}
        (যেখানে <span className="font-mono text-[0.92em]">V₁ = I·R₁</span> ও{" "}
        <span className="font-mono text-[0.92em]">V₂ = I·R₂</span>)। যে রোধকের
        মান বড়, সে বেশি ভোল্টেজ &ldquo;খেয়ে নেয়&rdquo;; কিন্তু সবগুলোর ভোল্টেজ
        ড্রপ যোগ করলে ঠিক ব্যাটারির মোট ভোল্টেজের সমান হয়!
      </>
    ),
    caption: "V = V₁ + V₂ (V₁ = IR₁, V₂ = IR₂) — বড় রোধে বেশি ভোল্টেজ পড়ে ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বড় অসুবিধা!",
    title: "একটি বাল্ব নষ্ট হলে পুরো শ্রেণি বর্তনীই বন্ধ হয়ে যায়!",
    body: (
      <>
        যেহেতু বিদ্যুৎ চলার পথ মাত্র একটিই, তাই শ্রেণি বর্তনীতে যদি{" "}
        <strong>একটি মাত্র বাল্বও কেটে যায় বা সুইচ বন্ধ হয়</strong>, তবে পুরো
        পথটিই ভেঙে যায় (খোলা বর্তনী) এবং <strong>বাকি সবগুলো বাল্বও নিভে যায়!</strong>{" "}
        ঠিক এই অসুবিধার কারণেই আমাদের ঘরবাড়িতে কখনো শ্রেণি সংযোগ ব্যবহার করা হয়
        না (শুধু বিয়ের বাড়ির ছোট্ট মরিচবাতির মতো কিছু ক্ষেত্রেই দেখা যায়)।
      </>
    ),
    caption: "একটি বাল্ব নষ্ট ⇒ পথ বিচ্ছিন্ন ⇒ পুরো সার্কিট বন্ধ (I = 0)!",
  },
];

const V_SRC = 12;

export function SeriesCircuitScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [r1, setR1] = useState<number>(2);
  const [r2, setR2] = useState<number>(4);

  const rs = r1 + r2;
  const currI = activeStep === 3 ? 0 : V_SRC / rs;
  const v1 = currI * r1;
  const v2 = currI * r2;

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
      if (!root || activeStep === 3) return;

      const dots = root.querySelectorAll<SVGGElement>(".sc-dot");
      const dur = Math.max(1.2, Math.min(4.8, 5.2 / Math.max(0.4, currI)));
      const sim = { t: 0 };

      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 1,
        duration: dur,
        ease: "none",
        onUpdate: () => {
          dots.forEach((g, i) => {
            const p = (sim.t + i / dots.length) % 1;
            let x = 76;
            let y = 74;
            if (p < 0.35) {
              x = 76 + (p / 0.35) * 318;
              y = 74;
            } else if (p < 0.5) {
              x = 394;
              y = 74 + ((p - 0.35) / 0.15) * 86;
            } else if (p < 0.85) {
              x = 394 - ((p - 0.5) / 0.35) * 318;
              y = 160;
            } else {
              x = 76;
              y = 160 - ((p - 0.85) / 0.15) * 86;
            }
            g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
          });
        },
      });
    },
    { scope: stageRef, dependencies: [currI, activeStep], revertOnUpdate: true }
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
      data-series-circuit-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                লাইভ ল্যাব · শ্রেণি বর্তনী (Series Circuit)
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
                max={8}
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
                max={8}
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
              aria-label="শ্রেণি বর্তনীতে একক প্রবাহ, তুল্য রোধ যোগফল এবং ভোল্টেজ বিভাজন"
            >
              <text
                x="235"
                y="24"
                textAnchor="middle"
                fill={activeStep === 3 ? "#fca5a5" : "#fde68a"}
                fontSize="11.2"
                fontWeight="700"
              >
                {activeStep === 3
                  ? "R₁ বিচ্ছিন্ন ⇒ পুরো শ্রেণি বর্তনী বন্ধ (I = ০ A)!"
                  : `Rₛ = ${toBanglaDigits(String(r1))} + ${toBanglaDigits(String(r2))} = ${toBanglaDigits(String(rs))} Ω · I = ${toBanglaDigits(currI.toFixed(2))} A`}
              </text>

              {/* Loop wire */}
              <rect
                x="76"
                y="74"
                width="318"
                height="86"
                rx="8"
                fill="none"
                stroke="#64748b"
                strokeWidth="3.8"
              />

              {/* Resistor R1 on top-left */}
              <rect x="130" y="58" width="76" height="32" rx="6" fill="#1e293b" stroke={activeStep === 3 ? "#ef4444" : "#f59e0b"} strokeWidth="2.4" />
              {activeStep === 3 ? (
                <text x="168" y="79" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="800">কাটা! ✕</text>
              ) : (
                <text x="168" y="78" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">
                  R₁ = {toBanglaDigits(String(r1))} Ω
                </text>
              )}
              <text x="168" y="48" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                V₁ = {toBanglaDigits(v1.toFixed(1))} V
              </text>

              {/* Resistor R2 on top-right */}
              <rect x="266" y="58" width="76" height="32" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.4" />
              <text x="304" y="78" textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">
                R₂ = {toBanglaDigits(String(r2))} Ω
              </text>
              <text x="304" y="48" textAnchor="middle" fill="#bae6fd" fontSize="9.8" fontWeight="700">
                V₂ = {toBanglaDigits(v2.toFixed(1))} V
              </text>

              {/* Battery at bottom */}
              <rect x="180" y="144" width="110" height="32" rx="8" fill="#1e293b" stroke="#fb7185" strokeWidth="2.2" />
              <text x="235" y="164" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800">
                V = ১২ V
              </text>

              {/* Moving dots */}
              {activeStep !== 3 &&
                [0, 1, 2, 3, 4].map((i) => (
                  <g key={i} className="sc-dot">
                    <circle r="5.5" fill="#38bdf8" />
                    <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">
                      +
                    </text>
                  </g>
                ))}

              {/* Summary strip */}
              <text x="235" y="205" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">
                {activeStep === 3
                  ? "একটি রোধক/বাল্ব নষ্ট হলে অন্যটিও কাজ করে না!"
                  : `V₁ + V₂ = ${toBanglaDigits(v1.toFixed(1))} + ${toBanglaDigits(v2.toFixed(1))} = ১২.০ V (সবখানে একই প্রবাহ I)`}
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
