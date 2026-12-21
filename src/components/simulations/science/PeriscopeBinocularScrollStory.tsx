"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface PbStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: PbStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "৪৫°-৯০°-৪৫° প্রিজম",
    title: "সমকোণী প্রিজমে ৪৫° আপতনে পূর্ণ অভ্যন্তরীণ প্রতিফলন!",
    body: (
      <>
        কাচের প্রতিসরাঙ্ক প্রায় <span className="font-mono text-[0.92em]">n = 1.50</span>{" "}
        হওয়ায় এর সংকট কোণ{" "}
        <span className="font-mono text-[0.92em]">θc ≈ 41.8°</span>। একটি{" "}
        <strong>৪৫°-৯০°-৪৫° সমদ্বিবাহু সমকোণী প্রিজমের</strong> খাড়া তলে আলো
        লম্বভাবে (<span className="font-mono text-[0.92em]">i = 0°</span>) ঢুকলে
        কোনো বাঁক ছাড়াই অতিভুজ পৃষ্ঠে <strong>৪৫° কোণে</strong> আঘাত করে।
        যেহেতু <span className="font-mono text-[0.92em]">45° &gt; 41.8°</span>,
        তাই আলো <strong>শতভাগ প্রতিফলিত</strong> হয়ে ঠিক ৯০° ঘুরে যায়!
      </>
    ),
    caption: "লম্ব প্রবেশ (i = 0°) → অতিভুজে 45° > 41.8° → ৯০° পূর্ণ অভ্যন্তরীণ প্রতিফলন ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "পেরিস্কোপ",
    title: "প্রিজম পেরিস্কোপ: দুটি প্রিজমে উঁচু আড়াল পেরিয়ে দেখা!",
    body: (
      <>
        সাবমেরিন বা ট্যাংকে সাধারণ আয়নার বদলে{" "}
        <strong>দুটি ৪৫°-৯০°-৪৫° প্রিজম</strong> বসানো হয়। ওপরের প্রিজম দূরের
        আলোকে ৯০° নিচে নামিয়ে দেয়, আর নিচের প্রিজম তাকে আবার ৯০° ঘুরিয়ে সোজা
        দর্শকের চোখে পাঠায়!
      </>
    ),
    caption: "দুটি সমকোণী প্রিজম: ৯০° নিচে → ৯০° ডানে → উঁচু দেয়াল বা পানির ওপরের দৃশ্য স্পষ্ট ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বাইনোকুলার",
    title: "বাইনোকুলার (পোরো প্রিজম): ১৮০° ঘুরিয়ে সোজা ও ছোট নকশা!",
    body: (
      <>
        বাইনোকুলারের ভেতরে প্রিজমের <strong>অতিভুজ পৃষ্ঠে</strong> আলো লম্বভাবে
        ঢুকে ভেতরের দুটি হেলানো তলে <strong>দুইবার ৪৫° কোণে</strong> পূর্ণ
        অভ্যন্তরীণ প্রতিফলিত হয়! এতে আলোর পথ <strong>১৮০° উল্টে</strong> যায় —
        ফলে লম্বা আলোকপথকে ছোট্ট বাইনোকুলারের ভেতর ভাঁজ করে রাখা যায় এবং উল্টো
        প্রতিবিম্বকে সোজাও করা যায়!
      </>
    ),
    caption: "দুইবার ৪৫° পূর্ণ অভ্যন্তরীণ প্রতিফলন → ১৮০° U-টার্ন (ছোট আকার + স্পষ্ট প্রতিবিম্ব) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "আয়না বনাম প্রিজম",
    title: "সাধারণ আয়নার চেয়ে প্রিজম কেন অনেক ভালো?",
    body: (
      <>
        সাধারণ কাচের আয়নায় পেছনের রূপার প্রলেপ কিছু আলো শোষণ করে (প্রায় ৪%–১০%
        ক্ষতি) এবং কাচের সামনের পৃষ্ঠ থেকে <strong>অস্পষ্ট দ্বৈত প্রতিবিম্ব</strong>{" "}
        তৈরি হতে পারে। কিন্তু প্রিজমের পূর্ণ অভ্যন্তরীণ প্রতিফলনে কোনো প্রলেপের
        দরকার নেই — <strong>প্রায় ১০০% আলো</strong> প্রতিফলিত হয়ে অনেক উজ্জ্বল
        ও ঝকঝকে ছবি তৈরি করে!
      </>
    ),
    caption: "প্রিজম: প্রলেপ ছাড়াই ~১০০% প্রতিফলন ও ঝকঝকে ছবি — তাই দামি অপটিক্যাল যন্ত্রে প্রিজম সেরা ✓",
  },
];

const SINGLE_PRISM_PATH = "M 64 68 L 210 68 L 210 198";
const PERISCOPE_PATH = "M 64 68 L 210 68 L 210 168 L 366 168";
const BINOCULAR_PATH = "M 80 80 L 254 80 L 254 152 L 80 152";

export function PeriscopeBinocularScrollStory() {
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
      const rayPath = root.querySelector<SVGPathElement>(".pb-ray-path");
      const dots = root.querySelectorAll<SVGCircleElement>(".pb-pulse-dot");
      if (!rayPath || !dots.length) return;

      const totalLen = rayPath.getTotalLength();
      const sim = { t: 0 };

      const render = () => {
        dots.forEach((dot, idx) => {
          const p = (sim.t * 0.36 + idx * 0.33) % 1;
          const pt = rayPath.getPointAtLength(totalLen * p);
          dot.setAttribute("cx", pt.x.toFixed(1));
          dot.setAttribute("cy", pt.y.toFixed(1));
        });
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 5,
        duration: 5,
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
      data-periscope-binocular-story="true"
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
                অ্যানিমেশন · পেরিস্কোপ ও বাইনোকুলার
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
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="৪৫-৯০-৪৫ প্রিজম ব্যবহার করে পেরিস্কোপ ও বাইনোকুলারে পূর্ণ অভ্যন্তরীণ প্রতিফলন"
            >
              <defs>
                <filter id="pbGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 0: Single 45-90-45 prism turning light 90° */}
              {activeStep === 0 && (
                <g>
                  <polygon
                    points="176,34 176,102 244,102"
                    fill="#0284c7"
                    fillOpacity="0.28"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  <text x="150" y="24" fill="#bae6fd" fontSize="10.5" fontWeight="700">
                    ৪৫°-৯০°-৪৫° কাচের প্রিজম (θc ≈ ৪১.৮°)
                  </text>
                  <path
                    className="pb-ray-path"
                    d={SINGLE_PRISM_PATH}
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[0, 1, 2].map((i) => (
                    <circle key={i} className="pb-pulse-dot" r="4.2" fill="#fde047" filter="url(#pbGlow)" />
                  ))}
                  <circle cx="210" cy="68" r="5" fill="none" stroke="#fb923c" strokeWidth="1.6" />
                  <text x="256" y="72" fill="#fdba74" fontSize="10.2" fontWeight="700">
                    আপতন i = ৪৫° &gt; ৪১.৮°
                  </text>
                  <text x="256" y="88" fill="#fed7aa" fontSize="9.5">
                    → ৯০° পূর্ণ অভ্যন্তরীণ প্রতিফলন
                  </text>
                  <text x="96" y="56" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="600">
                    লম্ব প্রবেশ (i = ০°)
                  </text>
                  <text x="210" y="216" textAnchor="middle" fill="#e2e8f0" fontSize="10">
                    লম্ব নির্গমন (i = ০°) ↓
                  </text>
                </g>
              )}

              {/* Step 1: Prism Periscope (two 45-90-45 prisms) */}
              {activeStep === 1 && (
                <g>
                  {/* Periscope housing outline */}
                  <path
                    d="M 152 24 L 256 24 L 256 124 L 288 124 L 288 212 L 166 212 L 166 112 L 152 112 Z"
                    fill="#1e293b"
                    fillOpacity="0.45"
                    stroke="#475569"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  {/* Top prism (right angle bottom-left) */}
                  <polygon
                    points="176,34 176,102 244,102"
                    fill="#0284c7"
                    fillOpacity="0.32"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  {/* Bottom prism (right angle top-right) */}
                  <polygon
                    points="176,134 244,134 244,202"
                    fill="#0284c7"
                    fillOpacity="0.32"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  <path
                    className="pb-ray-path"
                    d={PERISCOPE_PATH}
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[0, 1, 2].map((i) => (
                    <circle key={i} className="pb-pulse-dot" r="4.2" fill="#fde047" filter="url(#pbGlow)" />
                  ))}
                  {/* Incoming object label */}
                  <text x="86" y="54" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700">
                    ওপরের দৃশ্য →
                  </text>
                  {/* Eye on right */}
                  <ellipse cx="384" cy="168" rx="14" ry="9" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.8" />
                  <circle cx="380" cy="168" r="4" fill="#38bdf8" />
                  <text x="384" y="191" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="600">
                    দর্শকের চোখ
                  </text>
                  <text x="320" y="68" fill="#7dd3fc" fontSize="10" fontWeight="700">
                    প্রিজম ১: ৯০° নিচে
                  </text>
                  <text x="86" y="172" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
                    প্রিজম ২: ৯০° ডানে
                  </text>
                </g>
              )}

              {/* Step 2: Binocular Porro Prism (180° U-turn via two TIR bounces) */}
              {activeStep === 2 && (
                <g>
                  <polygon
                    points="216,42 290,116 216,190"
                    fill="#6366f1"
                    fillOpacity="0.28"
                    stroke="#a5b4fc"
                    strokeWidth="2.2"
                  />
                  <path
                    className="pb-ray-path"
                    d={BINOCULAR_PATH}
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[0, 1, 2].map((i) => (
                    <circle key={i} className="pb-pulse-dot" r="4.2" fill="#fde047" filter="url(#pbGlow)" />
                  ))}
                  <circle cx="254" cy="80" r="5" fill="none" stroke="#fb923c" strokeWidth="1.6" />
                  <circle cx="254" cy="152" r="5" fill="none" stroke="#fb923c" strokeWidth="1.6" />
                  <text x="116" y="68" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700">
                    লম্ব প্রবেশ →
                  </text>
                  <text x="116" y="172" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="700">
                    ← ১৮০° ঘুরে বের হয়
                  </text>
                  <text x="366" y="108" textAnchor="middle" fill="#c7d2fe" fontSize="10.2" fontWeight="700">
                    দুইবার ৪৫°
                  </text>
                  <text x="366" y="124" textAnchor="middle" fill="#c7d2fe" fontSize="9.8">
                    পূর্ণ অভ্যন্তরীণ প্রতিফলন
                  </text>
                  <text x="235" y="216" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    পোরো প্রিজম: বাইনোকুলার ছোট রাখে ও উল্টো ছবি সোজা করে ✓
                  </text>
                </g>
              )}

              {/* Step 3: Mirror vs Prism comparison */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    সাধারণ আয়না বনাম প্রিজম (তুলনা)
                  </text>

                  {/* Left: Mirror */}
                  <rect x="22" y="46" width="200" height="162" rx="12" fill="#1e293b" stroke="#64748b" />
                  <text x="122" y="68" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">
                    সাধারণ কাচের আয়না
                  </text>
                  <line x1="60" y1="138" x2="184" y2="138" stroke="#94a3b8" strokeWidth="6" />
                  <line x1="60" y1="142" x2="184" y2="142" stroke="#cbd5e1" strokeWidth="2" />
                  <line x1="72" y1="88" x2="118" y2="135" stroke="#fde047" strokeWidth="2.5" />
                  <line x1="118" y1="135" x2="164" y2="90" stroke="#fde047" strokeWidth="1.2" strokeOpacity="0.4" strokeDasharray="3 3" />
                  <line x1="122" y1="139" x2="172" y2="90" stroke="#fde047" strokeWidth="2.2" strokeOpacity="0.82" />
                  <text x="122" y="168" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">
                    • রূপার প্রলেপ কিছু আলো শোষণ করে
                  </text>
                  <text x="122" y="185" textAnchor="middle" fill="#fca5a5" fontSize="9.5">
                    • অস্পষ্ট দ্বৈত প্রতিবিম্ব হতে পারে
                  </text>

                  {/* Right: TIR Prism */}
                  <rect x="248" y="46" width="200" height="162" rx="12" fill="#0c2238" stroke="#38bdf8" />
                  <text x="348" y="68" textAnchor="middle" fill="#bbf7d0" fontSize="11" fontWeight="700">
                    পূর্ণ প্রতিফলন প্রিজম
                  </text>
                  <polygon points="310,88 310,146 368,146" fill="#0284c7" fillOpacity="0.3" stroke="#7dd3fc" strokeWidth="1.8" />
                  <line x1="274" y1="116" x2="338" y2="116" stroke="#fde047" strokeWidth="2.8" />
                  <line x1="338" y1="116" x2="338" y2="156" stroke="#fde047" strokeWidth="2.8" />
                  <text x="348" y="168" textAnchor="middle" fill="#e2e8f0" fontSize="9.5">
                    • প্রলেপ ছাড়াই ~১০০% প্রতিফলন
                  </text>
                  <text x="348" y="185" textAnchor="middle" fill="#bbf7d0" fontSize="9.5">
                    • উজ্জ্বল, ঝকঝকে ও নিখুঁত ছবি ✓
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
