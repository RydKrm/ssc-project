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
    tag: "সমান্তরাল → F₁ থেকে অপসারী",
    title: "প্রধান অক্ষের সমান্তরাল রশ্মি F₁ থেকে ছড়িয়ে পড়ছে বলে মনে হয়",
    body: (
      <>
        বস্তুর শীর্ষ থেকে প্রধান অক্ষের <strong>সমান্তরাল</strong> হয়ে আসা
        আলোকরশ্মি অবতল লেন্সে প্রতিসরিত হওয়ার পর বাইরের দিকে ছড়িয়ে (অপসারী হয়ে)
        পড়ে। কিন্তু ছড়িয়ে যাওয়া রশ্মিটিকে পেছনের দিকে ডটেড রেখায় বাড়ালে মনে হয়
        যেন এটি বস্তুর পাশের <strong>প্রধান ফোকাস (F₁)</strong> থেকে বেরিয়ে
        আসছে।
      </>
    ),
    caption: "নিয়ম ১: সমান্তরাল রশ্মি → বাইরের দিকে ছড়িয়ে পড়ে (পেছনে F₁ বিন্দুতে মেলে)।",
  },
  {
    id: 1,
    badge: "নিয়ম ২",
    tag: "আলোককেন্দ্র (O)",
    title: "আলোককেন্দ্র (O) দিয়ে যাওয়া রশ্মি সোজা পথে বেরিয়ে যায়",
    body: (
      <>
        কোনো আলোকরশ্মি সরাসরি লেন্সের <strong>আলোককেন্দ্র (O)</strong> দিয়ে
        প্রবেশ করলে পাতলা লেন্সের ক্ষেত্রে সেটি কোনো দিক পরিবর্তন না করেই{" "}
        <strong>একই সরলরেখা বরাবর সোজা</strong> বেরিয়ে যায়।
      </>
    ),
    caption: "নিয়ম ২: আলোককেন্দ্র (O) দিয়ে যাওয়া রশ্মি কোনো বাঁক ছাড়াই সোজা চলে।",
  },
  {
    id: 2,
    badge: "নিয়ম ৩",
    tag: "F₂-মুখী → সমান্তরাল",
    title: "অপর ফোকাসের (F₂) দিকে যাওয়া রশ্মি প্রতিসরণের পর সমান্তরাল হয়",
    body: (
      <>
        কোনো আলোকরশ্মি যদি লেন্সের অপর পাশের <strong>ফোকাসের (F₂)</strong>{" "}
        দিকে তাক করে লেন্সে আপতিত হয়, তবে প্রতিসরণের পর সেটি{" "}
        <strong>প্রধান অক্ষের সমান্তরাল</strong> হয়ে বেরিয়ে যায়। (এটি আসলে
        নিয়ম ১-এর ঠিক উল্টো রূপ!)
      </>
    ),
    caption: "নিয়ম ৩: F₂-মুখী রশ্মি → প্রতিসরণের পর প্রধান অক্ষের সমান্তরাল হয়।",
  },
  {
    id: 3,
    badge: "একসাথে",
    tag: "প্রতিবিম্ব গঠন",
    title: "যেকোনো ২টি রশ্মি আঁকলেই তৈরি হয় অবাস্তব, সোজা ও ছোট প্রতিবিম্ব!",
    body: (
      <>
        বস্তুর শীর্ষ থেকে বের হওয়া যেকোনো <strong>২টি রশ্মি</strong> (এখানে
        নিয়ম ১ ও নিয়ম ২) প্রতিসরণের পর লেন্সের অপর পাশে একে অপরের থেকে{" "}
        <strong>দূরে ছড়িয়ে পড়ে</strong> — তাই সেখানে কোনো বাস্তব প্রতিবিম্ব হয়
        না। কিন্তু নিয়ম ১-এর ছড়িয়ে যাওয়া রশ্মিটিকে পেছনে (ডটেড রেখায় F₁-এর
        দিকে) বাড়ালে সেটি <strong>O-গামী রশ্মিকে</strong> বস্তুর একই পাশে{" "}
        <strong>O ও F₁-এর মাঝখানে</strong> প্রধান অক্ষের ওপরে ছেদ করে। তাই
        অবতল লেন্সের প্রতিবিম্ব হয় <strong>অবাস্তব, সোজা ও ছোট (খর্বিত)</strong>!
      </>
    ),
    caption: "পেছনে ডটেড মিলন (O ও F₁-এর মাঝে) → অবাস্তব, সোজা ও খর্বিত প্রতিবিম্ব ✓",
  },
];

const LX = 235;
const LY = 114;
const F_LEN = 62;
const OBJ_X = 115; // u = 120
const OBJ_H = 40;
const OBJ_TIP_Y = LY - OBJ_H;

// Exact concave thin-lens image math for u=120, f=-62
const V_SIGNED = -(120 * F_LEN) / (120 + F_LEN); // -40.88
const MAG = -V_SIGNED / 120; // 0.3407
const IMG_X = LX + V_SIGNED; // ~194.1
const IMG_TIP_Y = LY - OBJ_H * MAG; // ~100.4

// Ray 3 aimed at right focus F2 (LX + F_LEN, LY)
const R3_LENS_Y = OBJ_TIP_Y + ((LY - OBJ_TIP_Y) / (LX + F_LEN - OBJ_X)) * (LX - OBJ_X);

export function ConcaveLensRaysScrollStory() {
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
      const d1 = root.querySelector<SVGCircleElement>(".ccr-d1");
      const d2 = root.querySelector<SVGCircleElement>(".ccr-d2");
      const d3 = root.querySelector<SVGCircleElement>(".ccr-d3");

      const lerp = (ax: number, ay: number, bx: number, by: number, t: number) => ({
        x: ax + (bx - ax) * t,
        y: ay + (by - ay) * t,
      });

      const r1EndX = 370;
      const r1EndY = OBJ_TIP_Y + ((OBJ_TIP_Y - LY) / F_LEN) * (r1EndX - LX);
      const r2EndX = 380;
      const r2EndY = LY + ((LY - OBJ_TIP_Y) / 120) * (r2EndX - LX);

      const render = () => {
        const p = sim.p;
        if (d1 && (activeStep === 0 || activeStep === 3)) {
          const pt =
            p < 0.48
              ? lerp(OBJ_X, OBJ_TIP_Y, LX, OBJ_TIP_Y, p / 0.48)
              : lerp(LX, OBJ_TIP_Y, r1EndX, r1EndY, (p - 0.48) / 0.52);
          d1.setAttribute("cx", pt.x.toFixed(1));
          d1.setAttribute("cy", pt.y.toFixed(1));
        }
        if (d2 && (activeStep === 1 || activeStep === 3)) {
          const pt = lerp(OBJ_X, OBJ_TIP_Y, r2EndX, r2EndY, p);
          d2.setAttribute("cx", pt.x.toFixed(1));
          d2.setAttribute("cy", pt.y.toFixed(1));
        }
        if (d3 && activeStep === 2) {
          const pt =
            p < 0.48
              ? lerp(OBJ_X, OBJ_TIP_Y, LX, R3_LENS_Y, p / 0.48)
              : lerp(LX, R3_LENS_Y, 412, R3_LENS_Y, (p - 0.48) / 0.52);
          d3.setAttribute("cx", pt.x.toFixed(1));
          d3.setAttribute("cy", pt.y.toFixed(1));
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
  const r1EndX = 370;
  const r1EndY = OBJ_TIP_Y + ((OBJ_TIP_Y - LY) / F_LEN) * (r1EndX - LX);
  const r2EndX = 380;
  const r2EndY = LY + ((LY - OBJ_TIP_Y) / 120) * (r2EndX - LX);

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-concave-lens-rays-story="true"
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
                অ্যানিমেশন · অবতল লেন্সে রশ্মি-নিয়ম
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
              viewBox="0 0 470 228"
              className="h-auto w-full"
              role="img"
              aria-label="অবতল লেন্সে প্রতিবিম্ব আঁকার ৩টি প্রধান রশ্মি-নিয়ম"
            >
              <defs>
                <filter id="ccrGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <line x1="16" y1={LY} x2="454" y2={LY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />

              {/* Biconcave lens */}
              <path
                d={`M ${LX - 18} 40 L ${LX + 18} 40 Q ${LX - 2} ${LY} ${LX + 18} 188 L ${LX - 18} 188 Q ${LX + 2} ${LY} ${LX - 18} 40 Z`}
                fill="#2dd4bf"
                fillOpacity="0.26"
                stroke="#5eead4"
                strokeWidth="2.1"
              />

              {/* Markers */}
              {[
                { x: LX - 2 * F_LEN, label: "2F₁", color: "#fb923c" },
                { x: LX - F_LEN, label: "F₁", color: "#c4b5fd" },
                { x: LX, label: "O", color: "#ffffff" },
                { x: LX + F_LEN, label: "F₂", color: "#fde047" },
                { x: LX + 2 * F_LEN, label: "2F₂", color: "#fb923c" },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy={LY} r="3" fill={pt.color} />
                  <text
                    x={pt.x}
                    y={LY + 16}
                    textAnchor="middle"
                    fill={pt.color}
                    fontSize="8.9"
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

              {/* Rule 1: parallel -> diverges outward (dotted backward to F1) */}
              {(activeStep === 0 || activeStep === 3) && (
                <g>
                  <line x1={OBJ_X} y1={OBJ_TIP_Y} x2={LX} y2={OBJ_TIP_Y} stroke="#fde047" strokeWidth="2.2" />
                  <line x1={LX} y1={OBJ_TIP_Y} x2={r1EndX} y2={r1EndY} stroke="#5eead4" strokeWidth="2.2" />
                  <line x1={LX} y1={OBJ_TIP_Y} x2={LX - F_LEN} y2={LY} stroke="#c4b5fd" strokeDasharray="4 3" strokeWidth="1.5" />
                  <circle className="ccr-d1" r="3.8" fill="#fde047" filter="url(#ccrGlow)" />
                </g>
              )}

              {/* Rule 2: straight through optical center O */}
              {(activeStep === 1 || activeStep === 3) && (
                <g>
                  <line x1={OBJ_X} y1={OBJ_TIP_Y} x2={r2EndX} y2={r2EndY} stroke="#38bdf8" strokeWidth="2.2" />
                  <circle className="ccr-d2" r="3.8" fill="#38bdf8" filter="url(#ccrGlow)" />
                </g>
              )}

              {/* Rule 3: aimed toward F2 -> exits parallel */}
              {activeStep === 2 && (
                <g>
                  <line x1={OBJ_X} y1={OBJ_TIP_Y} x2={LX} y2={R3_LENS_Y} stroke="#f472b6" strokeWidth="2.2" />
                  <line x1={LX} y1={R3_LENS_Y} x2={LX + F_LEN} y2={LY} stroke="#f472b6" strokeDasharray="4 3" strokeWidth="1.4" strokeOpacity="0.7" />
                  <line x1={LX} y1={R3_LENS_Y} x2="412" y2={R3_LENS_Y} stroke="#c4b5fd" strokeWidth="2.2" />
                  <circle className="ccr-d3" r="3.8" fill="#f472b6" filter="url(#ccrGlow)" />
                </g>
              )}

              {/* Virtual erect diminished image (step 3) */}
              {activeStep === 3 && (
                <g>
                  <line x1={IMG_X} y1={LY} x2={IMG_X} y2={IMG_TIP_Y} stroke="#c4b5fd" strokeWidth="3.2" strokeDasharray="3 2" strokeLinecap="round" />
                  <polygon points={`${IMG_X},${IMG_TIP_Y - 3} ${IMG_X - 4},${IMG_TIP_Y + 4} ${IMG_X + 4},${IMG_TIP_Y + 4}`} fill="#c4b5fd" />
                  <text x={IMG_X} y={IMG_TIP_Y - 10} textAnchor="middle" fill="#ddd6fe" fontSize="9.2" fontWeight="700">
                    প্রতিবিম্ব
                  </text>
                </g>
              )}

              <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="10.8" fontWeight="700">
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
