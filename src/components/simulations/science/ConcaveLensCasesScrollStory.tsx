"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ConcaveCaseStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetU: number;
  isInfinity?: boolean;
}

const F_LEN = 62;
const LX = 235;
const LY = 114;

const STEPS: ConcaveCaseStep[] = [
  {
    id: 0,
    badge: "অবস্থান ১",
    tag: "u = ∞",
    title: "বস্তু অসীম দূরত্বে (At Infinity)",
    body: (
      <>
        বস্তু অনেক দূরে (অসীম দূরত্বে) থাকলে সেখান থেকে আসা আলোকরশ্মিগুলো
        প্রধান অক্ষের <strong>সমান্তরাল</strong> হয়ে অবতল লেন্সে পড়ে। প্রতিসরণের
        পর প্রতিটি রশ্মিই প্রধান অক্ষ থেকে <strong>বাইরের দিকে ছড়িয়ে (অপসারী হয়ে)</strong>{" "}
        পড়ে, তাই লেন্সের অপর পাশে তারা কখনোই মিলিত হয় না। কিন্তু ছড়িয়ে যাওয়া
        রশ্মিগুলোকে পেছনের দিকে ডটেড রেখায় বাড়ালে সবগুলোই ঠিক বস্তুর পাশের{" "}
        <strong>প্রধান ফোকাসে (F₁)</strong> একত্রে মিলিত হচ্ছে বলে মনে হয়।
        যেহেতু রশ্মিগুলো প্রকৃতপক্ষে মিলিত হয়নি এবং একটি বিন্দুতে জড়ো হয়েছে বলে
        মনে হচ্ছে, তাই প্রতিবিম্বটি হয় <strong>F₁-এ</strong>,{" "}
        <strong>অত্যন্ত খর্বিত (বিন্দুবৎ)</strong> এবং{" "}
        <strong>অবাস্তব (অসদ) ও সোজা</strong>।
      </>
    ),
    caption: "অসীম দূরত্ব → ছড়িয়ে পড়া রশ্মি পেছনে F₁-এ মেলে → বিন্দুবৎ, অবাস্তব ও সোজা ✓",
    presetU: 200,
    isInfinity: true,
  },
  {
    id: 1,
    badge: "অবস্থান ২",
    tag: "u > 2f",
    title: "বস্তু 2F₁-এর বাইরে (দূরে থাকলে)",
    body: (
      <>
        বস্তুটিকে <strong>2F₁-এর বাইরে</strong> রাখলে শীর্ষ থেকে আসা সমান্তরাল
        রশ্মিটি লেন্সে বেঁকে বাইরের দিকে ছড়িয়ে পড়ে (যাকে পেছনে বাড়ালে{" "}
        <strong>F₁-এর দিকে</strong> যায়), আর দ্বিতীয় রশ্মিটি{" "}
        <strong>আলোককেন্দ্র (O)</strong> দিয়ে সোজা এগিয়ে যায়। লেন্সের অপর পাশে
        রশ্মি দুটি দূরে সরে যায় বলে পেছনের ডটেড রেখাটি ও O-গামী রশ্মিটি বস্তুর
        একই পাশে, <strong>F₁-এর বেশ কাছে (O ও F₁-এর মাঝে)</strong> প্রধান অক্ষের
        ওপরে ছেদ করে। এখানে প্রতিবিম্বটি বস্তুর তুলনায় লেন্সের অনেক কাছে গঠিত
        হয়েছে বলে এর আকার হয় <strong>অনেক ছোট (খর্বিত)</strong> — এবং প্রকৃতি
        হয় <strong>অবাস্তব ও সোজা</strong>।
      </>
    ),
    caption: "2F₁-এর বাইরে → O ও F₁-এর মাঝে (F₁-এর কাছে), অনেক ছোট, অবাস্তব ও সোজা ✓",
    presetU: 162,
  },
  {
    id: 2,
    badge: "অবস্থান ৩",
    tag: "u = f",
    title: "বস্তু ঠিক প্রধান ফোকাসে (At F₁)",
    body: (
      <>
        বস্তুটিকে কাছে এনে ঠিক <strong>F₁ বিন্দুতে</strong> রাখলে উত্তল লেন্সের
        মতো প্রতিবিম্ব অসীমে চলে যায় না! বরং সমান্তরাল রশ্মিটির ডটেড রেখা (যা F₁
        দিকে যায়) এবং আলোককেন্দ্রগামী (O) রশ্মিটি ঠিক{" "}
        <strong>O ও F₁-এর মাঝখানে</strong> (
        <span className="font-mono text-[0.92em]">v = f/2</span> দূরত্বে) ছেদ
        করে। জ্যামিতিক প্রতিসাম্যের কারণে ঠিক এই অবস্থানে প্রতিবিম্বের আকার হয়{" "}
        <strong>মূল বস্তুর ঠিক অর্ধেক</strong> (বিবর্ধন{" "}
        <span className="font-mono text-[0.92em]">m = 0.5</span>)। আর ডটেড
        রেখা প্রধান অক্ষের ওপরে মিলিত হয়েছে বলে প্রকৃতি আগের মতোই{" "}
        <strong>অবাস্তব ও সোজা</strong> থাকে।
      </>
    ),
    caption: "ঠিক F₁-এ → O ও F₁-এর ঠিক মাঝে (v = f/2), বস্তুর অর্ধেক (m = 0.5), অবাস্তব ও সোজা ✓",
    presetU: 62,
  },
  {
    id: 3,
    badge: "অবস্থান ৪",
    tag: "u < f",
    title: "বস্তু O ও F₁-এর মাঝে (খুব কাছে আনলে)",
    body: (
      <>
        বস্তুটিকে আরও কাছে এনে <strong>O ও F₁-এর মাঝখানে</strong> রাখলেও
        অবতল লেন্সের আচরণ পাল্টায় না! সমান্তরাল রশ্মিটি প্রতিসরণের পর ছড়িয়ে পড়ে
        এবং তার পেছনের ডটেড রেখা O-গামী রশ্মিকে আগের চেয়ে{" "}
        <strong>লেন্সের (O) আরও কাছে</strong> ছেদ করে। বস্তু কাছে আসার সাথে
        সাথে প্রতিবিম্বটি একটু একটু করে <strong>বড় হতে থাকে</strong> (যেমন{" "}
        <span className="font-mono text-[0.92em]">u = 34</span> হলে আকার হয়
        বস্তুর প্রায় ৬৫%), কিন্তু তা{" "}
        <strong>কখনোই মূল বস্তুর সমান বা বড় হতে পারে না</strong>। অর্থাৎ অসীম
        ছাড়া যে কোনো অবস্থানেই অবতল লেন্সের প্রতিবিম্ব{" "}
        <strong>O ও F₁-এর মাঝে, অবাস্তব, সোজা ও ছোট (খর্বিত)</strong> হয়।
      </>
    ),
    caption: "O ও F₁-এর মাঝে → প্রতিবিম্ব একটু বড় হয়, কিন্তু তবুও বস্তুর চেয়ে ছোট (খর্বিত) ✓",
    presetU: 34,
  },
];

export function ConcaveLensCasesScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [objU, setObjU] = useState<number>(162);
  const [isInfMode, setIsInfMode] = useState<boolean>(true);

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
          const next = STEPS[closestIdx];
          if (next) {
            setObjU(next.presetU);
            setIsInfMode(Boolean(next.isInfinity));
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

  // Exact concave thin-lens math
  const objH = 40;
  const objX = LX - objU;
  const objTipY = LY - objH;
  const vSigned = -(objU * F_LEN) / (objU + F_LEN); // always in (-F_LEN, 0)
  const mag = -vSigned / objU; // always in (0, 1)
  const imgX = LX + vSigned;
  const imgTipY = LY - objH * mag;

  const statusLabel = isInfMode
    ? "F₁-এ · বিন্দুবৎ · অবাস্তব ও সোজা"
    : `O–F₁ মাঝে · m = ${mag.toFixed(2)}× (ছোট) · অবাস্তব ও সোজা`;

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;
      const dots = root.querySelectorAll<SVGCircleElement>(".ccc-inf-dot");
      if (!dots.length || !isInfMode) return;

      const sim = { t: 0 };
      const ys = [72, 92, 136, 156];
      const render = () => {
        dots.forEach((dot, i) => {
          const p = (sim.t * 0.45 + i * 0.1) % 1;
          const y0 = ys[i % ys.length];
          if (p <= 0.55) {
            const q = p / 0.55;
            dot.setAttribute("cx", (26 + (LX - 26) * q).toFixed(1));
            dot.setAttribute("cy", y0.toFixed(1));
          } else {
            const q = (p - 0.55) / 0.45;
            const xEnd = LX + 140;
            const yEnd = y0 + ((y0 - LY) / F_LEN) * (xEnd - LX);
            dot.setAttribute("cx", (LX + (xEnd - LX) * q).toFixed(1));
            dot.setAttribute("cy", (y0 + (yEnd - y0) * q).toFixed(1));
          }
        });
      };
      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 3.4,
        duration: 3.4,
        ease: "none",
        onUpdate: render,
      });
    },
    { scope: stageRef, dependencies: [isInfMode, activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = STEPS[idx];
    if (next) {
      setObjU(next.presetU);
      setIsInfMode(Boolean(next.isInfinity));
    }
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-concave-lens-cases-story="true"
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
                লাইভ ল্যাব · অবতল লেন্সে প্রতিবিম্ব গঠন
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

          <div className="mb-2 flex items-center gap-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-1.5 sm:mb-3 sm:px-3">
            <label
              htmlFor="ccc-u-slider"
              className="shrink-0 text-[10.5px] font-semibold text-foreground sm:text-[11.5px]"
            >
              দূরত্ব (u):{" "}
              <span className="font-mono text-accent">
                {isInfMode ? "∞" : toBanglaDigits(objU)}
              </span>{" "}
              <span className="text-muted">(f=−{toBanglaDigits(F_LEN)})</span>
            </label>
            <input
              id="ccc-u-slider"
              type="range"
              min={26}
              max={186}
              step={2}
              value={objU}
              onChange={(e) => {
                setIsInfMode(false);
                setObjU(Number(e.target.value));
              }}
              className="h-1.5 w-full cursor-pointer accent-accent"
            />
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="অবতল লেন্সে ভিন্ন ভিন্ন অবস্থানে প্রতিবিম্ব গঠন"
            >
              <defs>
                <filter id="cccGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <line x1="12" y1={LY} x2="458" y2={LY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />

              {/* Biconcave lens */}
              <path
                d={`M ${LX - 18} 36 L ${LX + 18} 36 Q ${LX - 2} ${LY} ${LX + 18} 192 L ${LX - 18} 192 Q ${LX + 2} ${LY} ${LX - 18} 36 Z`}
                fill="#2dd4bf"
                fillOpacity="0.26"
                stroke="#5eead4"
                strokeWidth="2.1"
              />

              {[
                { x: LX - 2 * F_LEN, label: "2F₁", color: "#fb923c" },
                { x: LX - F_LEN, label: "F₁", color: "#c4b5fd" },
                { x: LX, label: "O", color: "#ffffff" },
                { x: LX + F_LEN, label: "F₂", color: "#fde047" },
                { x: LX + 2 * F_LEN, label: "2F₂", color: "#fb923c" },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy={LY} r="3" fill={pt.color} />
                  <text x={pt.x} y={LY + 16} textAnchor="middle" fill={pt.color} fontSize="8.8" fontWeight="700">
                    {pt.label}
                  </text>
                </g>
              ))}

              {isInfMode ? (
                <g>
                  {[72, 92, 136, 156].map((y0, i) => (
                    <g key={i}>
                      <line x1="26" y1={y0} x2={LX} y2={y0} stroke="#fde047" strokeWidth="2.1" />
                      <line x1={LX} y1={y0} x2={LX + 140} y2={y0 + ((y0 - LY) / F_LEN) * 140} stroke="#5eead4" strokeWidth="2.1" />
                      <line x1={LX} y1={y0} x2={LX - F_LEN} y2={LY} stroke="#c4b5fd" strokeDasharray="3 3" strokeWidth="1.4" />
                      <circle className="ccc-inf-dot" r="3.6" fill="#fde047" filter="url(#cccGlow)" />
                    </g>
                  ))}
                  <circle cx={LX - F_LEN} cy={LY} r="6.5" fill="none" stroke="#c4b5fd" strokeWidth="2" />
                  <text x={LX - F_LEN} y={LY - 12} textAnchor="middle" fill="#ddd6fe" fontSize="9.4" fontWeight="700">
                    বিন্দুবৎ প্রতিবিম্ব (F₁-এ)
                  </text>
                </g>
              ) : (
                <g>
                  {/* Object arrow */}
                  <line x1={objX} y1={LY} x2={objX} y2={objTipY} stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
                  <polygon points={`${objX},${objTipY - 4} ${objX - 5},${objTipY + 5} ${objX + 5},${objTipY + 5}`} fill="#fde047" />
                  <text x={objX} y={LY + 16} textAnchor="middle" fill="#fef08a" fontSize="9" fontWeight="700">বস্তু</text>

                  {/* Ray 1: parallel -> diverges from F1 */}
                  <line x1={objX} y1={objTipY} x2={LX} y2={objTipY} stroke="#fde047" strokeWidth="1.9" />
                  <line x1={LX} y1={objTipY} x2={LX + 140} y2={objTipY + ((objTipY - LY) / F_LEN) * 140} stroke="#5eead4" strokeWidth="1.9" />
                  <line x1={LX} y1={objTipY} x2={LX - F_LEN} y2={LY} stroke="#c4b5fd" strokeDasharray="4 3" strokeWidth="1.4" />

                  {/* Ray 2: straight through optical center O */}
                  <line x1={objX} y1={objTipY} x2={LX + 140} y2={LY + ((LY - objTipY) / objU) * 140} stroke="#38bdf8" strokeWidth="1.9" />

                  {/* Virtual upright diminished image between O and F1 */}
                  <line x1={imgX} y1={LY} x2={imgX} y2={imgTipY} stroke="#c4b5fd" strokeWidth="3.2" strokeDasharray="3 2" strokeLinecap="round" />
                  <polygon points={`${imgX},${imgTipY - 3} ${imgX - 4},${imgTipY + 4} ${imgX + 4},${imgTipY + 4}`} fill="#c4b5fd" />
                  <text x={imgX} y={imgTipY - 9} textAnchor="middle" fill="#ddd6fe" fontSize="8.8" fontWeight="700">
                    প্রতিবিম্ব
                  </text>
                </g>
              )}

              {/* Live readout bar */}
              <rect x="64" y="203" width="342" height="22" rx="7" fill="#0f172a" stroke="#334155" />
              <text x="235" y="217.5" textAnchor="middle" fill="#ddd6fe" fontSize="9.8" fontWeight="700">
                {statusLabel}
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
