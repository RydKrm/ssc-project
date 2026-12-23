"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ChargeDischargeStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ChargeDischargeStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "শুরুতে খালি",
    title: "চার্জ করার আগে দুটি পাতই সম্পূর্ণ নিরপেক্ষ",
    body: (
      <>
        ব্যাটারি লাগানোর আগে একটি খালি ধারকের দুটি পাতেই (<strong>A</strong> ও{" "}
        <strong>B</strong>) সমান সংখ্যক ধনাত্মক ও ঋণাত্মক চার্জ থাকে। তাই দুই
        পাতের মাঝে কোনো বিভব পার্থক্য (<strong>0 V</strong>) থাকে না এবং কোনো
        তড়িৎ ক্ষেত্রও তৈরি হয় না।
      </>
    ),
    caption: "নিরপেক্ষ অবস্থা: দুই পাতেই সমান চার্জ ⇒ বিভব পার্থক্য 0 V।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চার্জিং (সঞ্চয়)",
    title: "ব্যাটারি লাগালে ইলেকট্রন A থেকে তার ঘুরে B-তে জমা হয়!",
    body: (
      <>
        ধারকের দুই পাতকে একটি <strong>ব্যাটারির</strong> সাথে যুক্ত করার সাথে
        সাথে ব্যাটারির ধনাত্মক (<strong>+</strong>) প্রান্ত পাত{" "}
        <strong>A</strong> থেকে <strong>মুক্ত ইলেকট্রনগুলো</strong> তারের
        মাধ্যমে টেনে নেয় এবং ঋণাত্মক (<strong>−</strong>) প্রান্ত দিয়ে সেগুলোকে
        পাত <strong>B</strong>-তে পাঠিয়ে দেয়। ফলে পাত A হয়ে যায়{" "}
        <strong>+Q</strong> এবং পাত B হয়ে যায় <strong>−Q</strong>! মাঝখানে
        অন্তরক থাকায় ইলেকট্রনগুলো সরাসরি B থেকে A-তে ফিরতে পারে না — তাই তারা
        পাতেই আটকে থাকে।
      </>
    ),
    caption: "চার্জিং: ইলেকট্রন A পাত → ব্যাটারি → B পাত (মাঝের অন্তরক পেরোতে পারে না) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "পূর্ণ চার্জ",
    title: "বিভব ব্যাটারির সমান (V_C = V_B) হলেই চার্জিং থেমে যায়!",
    body: (
      <>
        চার্জ জমতে জমতে দুই পাতের মধ্যবর্তী বিভব পার্থক্য বাড়তে থাকে। যখনই এটি{" "}
        <strong>ব্যাটারির বিভবের (যেমন 12 V) সমান</strong> হয়ে যায়, তখন আর
        কোনো ইলেকট্রন প্রবাহিত হয় না — ধারকটি <strong>পূর্ণ চার্জ</strong> হয়ে
        যায়! ব্যাটারিটি খুলে নিলেও শক্তি দুই পাতের মাঝের{" "}
        <strong>তড়িৎ ক্ষেত্রে</strong> নিরাপদে জমা থাকে।
      </>
    ),
    caption: "V_capacitor = V_battery = 12 V ⇒ চার্জিং সম্পন্ন, তড়িৎ ক্ষেত্রে শক্তি জমা ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "ডিসচার্জিং (ছাড়া)",
    title: "বাল্ব বা ফ্ল্যাশ লাগালেই মুহূর্তে সব বিদ্যুৎ ছেড়ে দেয়!",
    body: (
      <>
        এবার ব্যাটারি খুলে পূর্ণ চার্জযুক্ত ধারকের দুই পাতের সাথে একটি{" "}
        <strong>বাল্ব, LED বা ক্যামেরার ফ্ল্যাশ টিউব</strong> যুক্ত করো। তখন
        পাত <strong>B</strong>-তে জমে থাকা অতিরিক্ত ইলেকট্রনগুলো{" "}
        <strong>বাইরের তার ও বাল্ব ঘুরে</strong> তীব্র গতিতে পাত{" "}
        <strong>A</strong>-তে ফিরে আসে! ইলেকট্রনের এই দ্রুত প্রবাহেই বাল্ব বা
        ফ্ল্যাশ টিউবটি <strong>এক পলকে উজ্জ্বল আলো</strong> দিয়ে জ্বলে ওঠে। দুই
        পাতের বিভব পার্থক্য শূন্য হয়ে গেলে ধারকটি আবার নিরপেক্ষ (ডিসচার্জড) হয়ে
        যায়!
      </>
    ),
    caption: "ডিসচার্জিং: ইলেকট্রন B পাত → বাল্ব/ফ্ল্যাশ → A পাত (মুহূর্তে তীব্র আলো) ✓",
  },
];

export function CapacitorChargeDischargeScrollStory() {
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

      const wirePath = root.querySelector<SVGPathElement>(".cd-wire-path");
      const dots = root.querySelectorAll<SVGGElement>(".cd-e-dot");
      if (!wirePath || !dots.length) return;

      const len = wirePath.getTotalLength();
      const sim = { t: 0 };

      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 4,
        duration: 4,
        ease: "none",
        onUpdate: () => {
          dots.forEach((g, i) => {
            const p = (sim.t * 0.42 + i * 0.25) % 1;
            const pt = wirePath.getPointAtLength(len * p);
            g.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);
          });
        },
      });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const isDischarging = activeStep === 3;

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-capacitor-charge-discharge-story="true"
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
                অ্যানিমেশন · চার্জিং ও ডিসচার্জিং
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
              aria-label="ধারকের চার্জিং (বিদ্যুৎ সঞ্চয়) ও ডিসচার্জিং (বিদ্যুৎ ছাড়া) অ্যানিমেশন"
            >
              <defs>
                <filter id="cdGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Outer circuit wire */}
              <path
                d="M 196 90 L 122 90 L 122 184 L 348 184 L 348 90 L 274 90"
                fill="none"
                stroke="#64748b"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />

              {/* Electron travel paths (hidden) for GSAP */}
              {activeStep === 1 && (
                <path
                  className="cd-wire-path"
                  d="M 196 90 L 122 90 L 122 184 L 348 184 L 348 90 L 274 90"
                  fill="none"
                  stroke="none"
                />
              )}
              {isDischarging && (
                <path
                  className="cd-wire-path"
                  d="M 274 90 L 348 90 L 348 184 L 122 184 L 122 90 L 196 90"
                  fill="none"
                  stroke="none"
                />
              )}

              {/* Capacitor Plates A & B */}
              <rect
                x="196"
                y="46"
                width="16"
                height="90"
                rx="3"
                fill={activeStep >= 1 ? "#e11d48" : "#475569"}
                stroke={activeStep >= 1 ? "#fda4af" : "#94a3b8"}
                strokeWidth="1.8"
              />
              <rect
                x="258"
                y="46"
                width="16"
                height="90"
                rx="3"
                fill={activeStep >= 1 ? "#0284c7" : "#475569"}
                stroke={activeStep >= 1 ? "#7dd3fc" : "#94a3b8"}
                strokeWidth="1.8"
              />
              <text x="204" y="38" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">পাত A</text>
              <text x="266" y="38" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">পাত B</text>

              {/* Stored electric field lines between plates on Step 2 & 3 */}
              {(activeStep === 1 || activeStep === 2) &&
                [66, 90, 114].map((y) => (
                  <line
                    key={y}
                    x1="216"
                    y1={y}
                    x2="254"
                    y2={y}
                    stroke="#fde047"
                    strokeDasharray="3 3"
                    strokeWidth={activeStep === 2 ? "2.2" : "1.4"}
                  />
                ))}

              {/* Charges on plates */}
              {activeStep === 0 ? (
                <text x="235" y="154" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">
                  V = 0 V (খালি)
                </text>
              ) : (
                <g fontSize="12" fontWeight="800" textAnchor="middle">
                  <text x="184" y="72" fill="#fda4af">+</text>
                  <text x="184" y="114" fill="#fda4af">+</text>
                  <text x="286" y="72" fill="#7dd3fc">−</text>
                  <text x="286" y="114" fill="#7dd3fc">−</text>
                  <text x="235" y="154" textAnchor="middle" fill={activeStep === 2 ? "#86efac" : "#fde047"} fontSize="9.8" fontWeight="700">
                    {activeStep === 2 ? "পূর্ণ চার্জ: 12 V ✓" : isDischarging ? "বিদ্যুৎ ছাড়ছে..." : "চার্জ জমছে..."}
                  </text>
                </g>
              )}

              {/* Bottom element: Battery (Steps 0,1,2) OR Glowing Bulb (Step 3) */}
              {!isDischarging ? (
                <g>
                  <rect x="192" y="166" width="86" height="36" rx="8" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
                  <text x="235" y="188" textAnchor="middle" fill="#fde047" fontSize="10.2" fontWeight="700">
                    ব্যাটারি (12 V)
                  </text>
                  <text x="180" y="179" textAnchor="end" fill="#fda4af" fontSize="12" fontWeight="800">+</text>
                  <text x="290" y="179" fill="#7dd3fc" fontSize="12" fontWeight="800">−</text>
                </g>
              ) : (
                <g>
                  <circle cx="235" cy="184" r="28" fill="#fef08a" fillOpacity="0.35" />
                  <circle cx="235" cy="184" r="18" fill="#fde047" stroke="#ffffff" strokeWidth="2" />
                  <text x="235" y="188" textAnchor="middle" fill="#713f12" fontSize="9.5" fontWeight="800">বাল্ব</text>
                </g>
              )}

              {/* Animated electron dots on Steps 1 & 3 */}
              {(activeStep === 1 || isDischarging) &&
                [0, 1, 2, 3].map((i) => (
                  <g key={i} className="cd-e-dot">
                    <circle r="5.8" fill="#38bdf8" filter="url(#cdGlow)" />
                    <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">−</text>
                  </g>
                ))}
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
