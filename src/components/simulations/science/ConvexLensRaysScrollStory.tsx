"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface RayRuleStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: RayRuleStep[] = [
  {
    id: 0,
    badge: "নিয়ম ১",
    tag: "সমান্তরাল → ফোকাস",
    title: "প্রধান অক্ষের সমান্তরাল রশ্মি প্রতিসরণের পর ফোকাস (F₂) দিয়ে যায়",
    body: (
      <>
        বস্তুর শীর্ষ থেকে প্রধান অক্ষের <strong>সমান্তরাল</strong> হয়ে আসা
        যেকোনো আলোকরশ্মি উত্তল লেন্সে প্রতিসরিত হওয়ার পর অপর পাশের{" "}
        <strong>প্রধান ফোকাস (F₂)</strong> দিয়ে অতিক্রম করে।
      </>
    ),
    caption: "নিয়ম ১: সমান্তরাল রশ্মি → লেন্সে প্রতিসরণের পর F₂ বিন্দু দিয়ে যায়।",
  },
  {
    id: 1,
    badge: "নিয়ম ২",
    tag: "আলোককেন্দ্র (O)",
    title: "আলোককেন্দ্র (O) দিয়ে যাওয়া রশ্মি সোজা পথে বেরিয়ে যায়",
    body: (
      <>
        কোনো আলোকরশ্মি যদি সরাসরি লেন্সের <strong>আলোককেন্দ্র (O)</strong> দিয়ে
        প্রবেশ করে, তবে পাতলা লেন্সের ক্ষেত্রে সেটি কোনো দিক পরিবর্তন না করেই{" "}
        <strong>একই সরলরেখা বরাবর সোজা</strong> বেরিয়ে যায়।
      </>
    ),
    caption: "নিয়ম ২: আলোককেন্দ্র (O) দিয়ে যাওয়া রশ্মি কোনো বাঁক ছাড়াই সোজা চলে।",
  },
  {
    id: 2,
    badge: "নিয়ম ৩",
    tag: "ফোকাস → সমান্তরাল",
    title: "প্রথম ফোকাস (F₁) দিয়ে যাওয়া রশ্মি প্রতিসরণের পর সমান্তরাল হয়",
    body: (
      <>
        প্রথম প্রধান ফোকাস (<strong>F₁</strong>) দিয়ে লেন্সে আপতিত আলোকরশ্মি
        প্রতিসরণের পর <strong>প্রধান অক্ষের সমান্তরাল</strong> হয়ে বেরিয়ে যায়।
        (এটি আসলে নিয়ম ১-এর ঠিক উল্টো রূপ!)
      </>
    ),
    caption: "নিয়ম ৩: F₁ দিয়ে আসা রশ্মি → প্রতিসরণের পর প্রধান অক্ষের সমান্তরাল হয়।",
  },
  {
    id: 3,
    badge: "একসাথে",
    tag: "প্রতিবিম্ব গঠন",
    title: "যেকোনো ২টি রশ্মি আঁকলেই তৈরি হয় সম্পূর্ণ প্রতিবিম্ব!",
    body: (
      <>
        বস্তুর শীর্ষ থেকে বের হওয়া যেকোনো <strong>২টি রশ্মি</strong> (এখানে
        নিয়ম ১ ও নিয়ম ২) প্রতিসরণের পর অপর পাশে ঠিক যে বিন্দুতে একে অপরকে ছেদ
        করে, সেটিই হলো প্রতিবিম্বের শীর্ষ। এখান থেকে প্রধান অক্ষের ওপর লম্ব
        আঁকলেই সম্পূর্ণ প্রতিবিম্ব পাওয়া যায় — এখানে এটি{" "}
        <strong>বাস্তব, উল্টো ও বস্তুর চেয়ে ছোট (খর্বিত)</strong>!
      </>
    ),
    caption: "দুটি প্রতিসৃত রশ্মি প্রকৃতপক্ষে মিলিত হয়েছে → বাস্তব, উল্টো ও খর্বিত প্রতিবিম্ব ✓",
  },
];

const LX = 235;
const LY = 114;
const F_LEN = 58;
const OBJ_X = 75; // u = 160 (outside 2F1 = 119)
const OBJ_H = 34;
const OBJ_TIP_Y = LY - OBJ_H;

// Exact thin-lens image position for u=160, f=58
const V_DIST = (160 * F_LEN) / (160 - F_LEN); // ~90.98
const IMG_X = LX + V_DIST; // ~326
const IMG_H = OBJ_H * (V_DIST / 160); // ~19.33
const IMG_TIP_Y = LY + IMG_H; // inverted!

// Exact height where ray 3 (through F1) hits lens center line
const R3_LENS_Y = LY + ((LY - OBJ_TIP_Y) / (LX - F_LEN - OBJ_X)) * F_LEN;

export function ConvexLensRaysScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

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

      const sim = { p: 0 };
      const dot1 = root.querySelector<SVGCircleElement>(".clr-d1");
      const dot2 = root.querySelector<SVGCircleElement>(".clr-d2");
      const dot3 = root.querySelector<SVGCircleElement>(".clr-d3");

      const lerp = (ax: number, ay: number, bx: number, by: number, t: number) => ({
        x: ax + (bx - ax) * t,
        y: ay + (by - ay) * t,
      });

      const render = () => {
        const p = sim.p;
        if (dot1 && (activeStep === 0 || activeStep === 3)) {
          const pt =
            p < 0.5
              ? lerp(OBJ_X, OBJ_TIP_Y, LX, OBJ_TIP_Y, p / 0.5)
              : lerp(LX, OBJ_TIP_Y, IMG_X + 38 * (activeStep === 0 ? 1 : 0), activeStep === 0 ? LY + ((LY - OBJ_TIP_Y) / F_LEN) * (IMG_X + 38 - (LX + F_LEN)) : IMG_TIP_Y, (p - 0.5) / 0.5);
          dot1.setAttribute("cx", pt.x.toFixed(1));
          dot1.setAttribute("cy", pt.y.toFixed(1));
        }
        if (dot2 && (activeStep === 1 || activeStep === 3)) {
          const pt = lerp(OBJ_X, OBJ_TIP_Y, IMG_X, IMG_TIP_Y, p);
          dot2.setAttribute("cx", pt.x.toFixed(1));
          dot2.setAttribute("cy", pt.y.toFixed(1));
        }
        if (dot3 && activeStep === 2) {
          const pt =
            p < 0.55
              ? lerp(OBJ_X, OBJ_TIP_Y, LX, R3_LENS_Y, p / 0.55)
              : lerp(LX, R3_LENS_Y, 412, R3_LENS_Y, (p - 0.55) / 0.45);
          dot3.setAttribute("cx", pt.x.toFixed(1));
          dot3.setAttribute("cy", pt.y.toFixed(1));
        }
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        p: 1,
        duration: 2.6,
        ease: "none",
        onUpdate: render,
      });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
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
      data-convex-lens-rays-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · প্রতিবিম্ব আঁকার ৩টি রশ্মি-নিয়ম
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="উত্তল লেন্সে প্রতিবিম্ব আঁকার ৩টি প্রধান রশ্মি-নিয়ম"
            >
              <defs>
                <filter id="clrGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Principal axis */}
              <line x1="16" y1={LY} x2="454" y2={LY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />

              {/* Thin convex lens */}
              <path
                d={`M ${LX} 40 Q ${LX + 28} ${LY} ${LX} 188 Q ${LX - 28} ${LY} ${LX} 40 Z`}
                fill="#38bdf8"
                fillOpacity="0.24"
                stroke="#7dd3fc"
                strokeWidth="2.1"
              />

              {/* Key points */}
              {[
                { x: LX - 2 * F_LEN, label: "2F₁", color: "#fb923c" },
                { x: LX - F_LEN, label: "F₁", color: "#fde047" },
                { x: LX, label: "O", color: "#ffffff" },
                { x: LX + F_LEN, label: "F₂", color: "#4ade80" },
                { x: LX + 2 * F_LEN, label: "2F₂", color: "#fb923c" },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy={LY} r="3.1" fill={pt.color} />
                  <text
                    x={pt.x}
                    y={pt.label === "O" ? LY + 14 : LY - 8}
                    textAnchor="middle"
                    fill={pt.color}
                    fontSize="9"
                    fontWeight="700"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}

              {/* Object arrow */}
              <line x1={OBJ_X} y1={LY} x2={OBJ_X} y2={OBJ_TIP_Y} stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
              <polygon points={`${OBJ_X},${OBJ_TIP_Y - 4} ${OBJ_X - 5},${OBJ_TIP_Y + 5} ${OBJ_X + 5},${OBJ_TIP_Y + 5}`} fill="#fde047" />
              <text x={OBJ_X} y={LY + 16} textAnchor="middle" fill="#fef08a" fontSize="9.2" fontWeight="700">বস্তু</text>

              {/* Rule 1: parallel -> F2 */}
              {(activeStep === 0 || activeStep === 3) && (
                <g>
                  <line x1={OBJ_X} y1={OBJ_TIP_Y} x2={LX} y2={OBJ_TIP_Y} stroke="#fde047" strokeWidth="2.2" />
                  <line
                    x1={LX}
                    y1={OBJ_TIP_Y}
                    x2={activeStep === 0 ? IMG_X + 38 : IMG_X}
                    y2={activeStep === 0 ? LY + ((LY - OBJ_TIP_Y) / F_LEN) * (IMG_X + 38 - (LX + F_LEN)) : IMG_TIP_Y}
                    stroke="#4ade80"
                    strokeWidth="2.2"
                  />
                  <circle className="clr-d1" r="3.8" fill="#fde047" filter="url(#clrGlow)" />
                </g>
              )}

              {/* Rule 2: straight through optical center O */}
              {(activeStep === 1 || activeStep === 3) && (
                <g>
                  <line
                    x1={OBJ_X}
                    y1={OBJ_TIP_Y}
                    x2={activeStep === 1 ? IMG_X + 46 : IMG_X}
                    y2={activeStep === 1 ? LY + ((LY - OBJ_TIP_Y) / 160) * (IMG_X + 46 - LX) : IMG_TIP_Y}
                    stroke="#38bdf8"
                    strokeWidth="2.2"
                  />
                  <circle className="clr-d2" r="3.8" fill="#38bdf8" filter="url(#clrGlow)" />
                </g>
              )}

              {/* Rule 3: through F1 -> parallel */}
              {activeStep === 2 && (
                <g>
                  <line x1={OBJ_X} y1={OBJ_TIP_Y} x2={LX} y2={R3_LENS_Y} stroke="#f472b6" strokeWidth="2.2" />
                  <line x1={LX} y1={R3_LENS_Y} x2="412" y2={R3_LENS_Y} stroke="#c4b5fd" strokeWidth="2.2" />
                  <circle className="clr-d3" r="3.8" fill="#f472b6" filter="url(#clrGlow)" />
                </g>
              )}

              {/* Formed inverted real image (step 3) */}
              {activeStep === 3 && (
                <g>
                  <line x1={IMG_X} y1={LY} x2={IMG_X} y2={IMG_TIP_Y} stroke="#fb923c" strokeWidth="3.2" strokeLinecap="round" />
                  <polygon points={`${IMG_X},${IMG_TIP_Y + 4} ${IMG_X - 5},${IMG_TIP_Y - 5} ${IMG_X + 5},${IMG_TIP_Y - 5}`} fill="#fb923c" />
                  <text x={IMG_X} y={IMG_TIP_Y + 17} textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="700">
                    প্রতিবিম্ব (বাস্তব ও উল্টো)
                  </text>
                </g>
              )}

              <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
                {current.title}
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
