"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface EsStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: EsStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "স্বাভাবিক অবস্থা",
    title: "স্বাভাবিক অবস্থায় ধাতব বডিতে কোনো ভোল্টেজ থাকে না",
    body: (
      <>
        ফ্রিজ, ওয়াশিং মেশিন, ইলেকট্রিক ইস্ত্রি বা কম্পিউটারের মতো ধাতব বডির
        যন্ত্রগুলোতে স্বাভাবিক অবস্থায় বিদ্যুৎ ভেতরের ইনসুলেটেড তার দিয়েই চলে।
        তাই বাইরের ধাতব বডিতে <strong>০ V</strong> থাকে এবং হাত দিয়ে স্পর্শ করা
        সম্পূর্ণ নিরাপদ।
      </>
    ),
    caption: "স্বাভাবিক অবস্থায় ধাতব বডি নিরাপদ (০ V) ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "তারের ত্রুটি",
    title: "ভেতরের লাইভ তার ছিঁড়ে ধাতব বডিতে ছুঁয়ে গেলে!",
    body: (
      <>
        দীর্ঘদিন ব্যবহারে বা আঘাতে অনেক সময় যন্ত্রের ভেতরের{" "}
        <strong>লাইভ তারের (২২০ V)</strong> আবরণ নষ্ট হয়ে সরাসরি বাইরের{" "}
        <strong>ধাতব বডির</strong> সাথে লেগে যেতে পারে! তখন পুরো যন্ত্রটির
        ধাতব আবরণই বিপজ্জনকভাবে ২২০ ভোল্টে বিদ্যুতায়িত হয়ে পড়ে।
      </>
    ),
    caption: "ত্রুটি: লাইভ তার ধাতব বডিতে লাগলে বডি ২২০ V হয়ে যায়!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "আর্থিং না থাকলে!",
    title: "আর্থিং না থাকলে মানুষের শরীর বেয়ে বিদ্যুৎ মাটিতে যায়!",
    body: (
      <>
        যন্ত্রটিতে যদি <strong>গ্রাউন্ড বা আর্থিং তার</strong> না থাকে, তবে
        বাইরে থেকে কোনো মানুষ ধাতব বডিটি ছোঁয়া মাত্রই তার শরীর হয়ে ওঠে বিদ্যুৎ
        মাটিতে নামার একমাত্র পথ! ফলে মুহূর্তের মধ্যে{" "}
        <strong>প্রাণঘাতী বৈদ্যুতিক শক</strong> লাগতে পারে!
      </>
    ),
    caption: "আর্থিং নেই ⇒ বিদ্যুৎ মানুষের শরীর দিয়ে মাটিতে যায় → বৈদ্যুতিক শক!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "আর্থিং থাকলে ✓",
    title: "আর্থিং তার বিদ্যুৎকে নিরাপদে মাটিতে পাঠিয়ে জীবন বাঁচায়!",
    body: (
      <>
        কিন্তু তিন-পিন প্লাগের মোটা ও লম্বা{" "}
        <strong>সবুজ-হলুদ আর্থিং (গ্রাউন্ড) তারটি</strong> ধাতব বডিকে খুব কম
        রোধের তার দিয়ে সরাসরি মাটির গভীরে পুঁতে রাখা ধাতব প্লেটের সাথে যুক্ত
        করে রাখে! তাই কোনো ত্রুটি হলেই অতিরিক্ত বিদ্যুৎ মানুষের শরীরের বদলে সহজ
        পথ হিসেবে <strong>আর্থিং তার বেয়ে সোজা মাটিতে চলে যায়</strong> এবং
        ফিউজ বা সার্কিট ব্রেকার ট্রিপ করে আমাদের সম্পূর্ণ নিরাপদ রাখে!
      </>
    ),
    caption: "আর্থিং তার ⇒ অতিরিক্ত বিদ্যুৎ নিরাপদে মাটিতে চলে যায় → মানুষ সুরক্ষিত ✓",
  },
];

export function EarthingSafetyScrollStory() {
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

      if (activeStep === 2) {
        const dots = root.querySelectorAll<SVGGElement>(".ess-shock-dot");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 1.5,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              let x = 230;
              let y = 108;
              if (p < 0.4) {
                x = 230 + (p / 0.4) * 90;
                y = 108;
              } else {
                x = 320;
                y = 108 + ((p - 0.4) / 0.6) * 68;
              }
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            });
          },
        });
      } else if (activeStep === 3) {
        const dots = root.querySelectorAll<SVGGElement>(".ess-earth-dot");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 1.4,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = 154;
              const y = 140 + p * 44;
              g.setAttribute("transform", `translate(${x}, ${y.toFixed(1)})`);
            });
          },
        });
      }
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
      data-earthing-safety-story="true"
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
                অ্যানিমেশন · গ্রাউন্ড / আর্থিং সুরক্ষা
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
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="আর্থিং তার কীভাবে ত্রুটিপূর্ণ ধাতব যন্ত্র থেকে অতিরিক্ত বিদ্যুৎ নিরাপদে মাটিতে পাঠায়"
            >
              <text
                x="235"
                y="24"
                textAnchor="middle"
                fill={activeStep === 1 || activeStep === 2 ? "#fca5a5" : "#86efac"}
                fontSize="11"
                fontWeight="700"
              >
                {activeStep === 0 && "স্বাভাবিক অবস্থা: ধাতব বডি নিরাপদ (০ V) ✓"}
                {activeStep === 1 && "ত্রুটি: লাইভ তার ধাতব বডিতে ছুঁয়ে গেছে (২২০ V!)"}
                {activeStep === 2 && "আর্থিং নেই → বিদ্যুৎ মানুষের শরীর বেয়ে মাটিতে যাচ্ছে!"}
                {activeStep === 3 && "আর্থিং তার → বিদ্যুৎ নিরাপদে মাটিতে চলে যাচ্ছে ✓"}
              </text>

              <line x1="20" y1="180" x2="450" y2="180" stroke="#64748b" strokeWidth="3" />
              <line x1="28" y1="88" x2="112" y2="88" stroke="#ef4444" strokeWidth="3.5" />
              <text x="58" y="78" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">লাইভ</text>

              {/* Appliance casing */}
              <rect
                x="112"
                y="58"
                width="120"
                height="84"
                rx="10"
                fill={activeStep === 1 || activeStep === 2 ? "#7f1d1d" : "#1e293b"}
                stroke={activeStep === 1 || activeStep === 2 ? "#ef4444" : activeStep === 3 ? "#4ade80" : "#94a3b8"}
                strokeWidth="3"
              />
              <text x="172" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
                ফ্রিজ / ওয়াশিং মেশিন
              </text>
              <text
                x="172"
                y="114"
                textAnchor="middle"
                fill={activeStep === 1 || activeStep === 2 ? "#fca5a5" : "#94a3b8"}
                fontSize="9.4"
                fontWeight="700"
              >
                {activeStep === 0
                  ? "ধাতব বডি: ০ V"
                  : activeStep === 3
                    ? "ত্রুটি → আর্থিং তার"
                    : "বডিতে ২২০ V লিক!"}
              </text>

              {/* Earth wire on steps 0 & 3 */}
              {(activeStep === 0 || activeStep === 3) && (
                <g>
                  <line
                    x1="154"
                    y1="142"
                    x2="154"
                    y2="184"
                    stroke="#4ade80"
                    strokeWidth="4"
                    strokeDasharray={activeStep === 0 ? "5 4" : undefined}
                  />
                  <line x1="134" y1="188" x2="174" y2="188" stroke="#4ade80" strokeWidth="2.5" />
                  <line x1="142" y1="195" x2="166" y2="195" stroke="#4ade80" strokeWidth="2" />
                  <line x1="148" y1="202" x2="160" y2="202" stroke="#4ade80" strokeWidth="1.6" />
                  <text x="206" y="198" fill="#86efac" fontSize="9.4" fontWeight="700">আর্থিং তার</text>
                </g>
              )}

              {/* Person */}
              <circle cx="320" cy="74" r="14" fill="#475569" stroke={activeStep === 2 ? "#fb7185" : "#94a3b8"} strokeWidth="2" />
              <line x1="320" y1="88" x2="320" y2="138" stroke={activeStep === 2 ? "#fb7185" : "#94a3b8"} strokeWidth="4.2" strokeLinecap="round" />
              <line x1="320" y1="108" x2="232" y2="108" stroke={activeStep === 2 ? "#fb7185" : "#94a3b8"} strokeWidth="3.5" strokeLinecap="round" />
              <line x1="320" y1="108" x2="352" y2="126" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="320" y1="138" x2="300" y2="179" stroke={activeStep === 2 ? "#fb7185" : "#94a3b8"} strokeWidth="3.5" strokeLinecap="round" />
              <line x1="320" y1="138" x2="340" y2="179" stroke={activeStep === 2 ? "#fb7185" : "#94a3b8"} strokeWidth="3.5" strokeLinecap="round" />

              <text
                x="394"
                y="112"
                textAnchor="middle"
                fill={activeStep === 2 ? "#fca5a5" : "#86efac"}
                fontSize="10.2"
                fontWeight="800"
              >
                {activeStep === 2 ? "বৈদ্যুতিক শক!" : activeStep === 1 ? "সাবধান!" : "নিরাপদ ✓"}
              </text>

              {activeStep === 2 &&
                [0, 1, 2].map((i) => (
                  <g key={i} className="ess-shock-dot">
                    <circle r="5.5" fill="#fde047" />
                  </g>
                ))}

              {activeStep === 3 &&
                [0, 1, 2].map((i) => (
                  <g key={i} className="ess-earth-dot">
                    <circle r="5.5" fill="#4ade80" />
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
