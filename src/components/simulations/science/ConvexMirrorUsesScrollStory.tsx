"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ConvexUseStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const CONVEX_USE_STEPS: ConvexUseStep[] = [
  {
    id: 0,
    badge: "ব্যবহার ১",
    tag: "বিশাল দৃষ্টিক্ষেত্র",
    title: "গাড়ি ও মোটরসাইকেলের সাইড / রিয়ার ভিউ মিরর",
    body: (
      <>
        উত্তল আয়না ছোট জায়গার মধ্যে পেছনের <strong>অনেক চওড়া রাস্তার</strong> সব
        গাড়িকে <strong>সোজা ও ছোট</strong> আকারে দেখায়! ফলে চালক সহজেই বুঝতে
        পারেন পেছনে কোন লেনে কোন গাড়ি আসছে।{" "}
        <em>
          (সমতল আয়না দিলে খুব সরু অংশ দেখা যেত, আর অবতল আয়না দিলে দূরের গাড়ি
          উল্টো দেখাত!)
        </em>
      </>
    ),
    caption: "সমান মাপের সমতল আয়নার চেয়ে উত্তল আয়না অনেক চওড়া এলাকা দেখায় ✓",
  },
  {
    id: 1,
    badge: "ব্যবহার ২",
    tag: "নিরাপত্তা নজরদারি",
    title: "সুপারশপ, মল ও এটিএম বুথে নিরাপত্তা আয়না",
    body: (
      <>
        বড় দোকান বা সুপারশপের কোণায় উঁচুতে গোল উত্তল আয়না ঝোলানো থাকে — এতে
        একজন কর্মী এক জায়গায় বসেই পুরো দোকানের প্রায়{" "}
        <strong>সব গলি একসাথে</strong> নজরে রাখতে পারেন! এটিএম বুথের স্ক্রিনের
        পাশেও পেছনে কেউ দাঁড়িয়ে আছে কি না দেখতে এটি ব্যবহার হয়।
      </>
    ),
    caption: "দোকানের কোণায় লাগানো উত্তল আয়না দিয়ে চারদিকের প্রায় সব গলি একসাথে দেখা যায়!",
  },
  {
    id: 2,
    badge: "ব্যবহার ৩",
    tag: "অপসারী প্রতিফলক",
    title: "রাস্তার ল্যাম্পপোস্টের প্রতিফলক",
    body: (
      <>
        রাস্তার ল্যাম্পপোস্টের বাল্বের আলোকে এক জায়গায় আটকে না রেখে রাস্তার{" "}
        <strong>অনেকটা জায়গাজুড়ে সমানভাবে ছড়িয়ে দিতে</strong> উত্তল প্রতিফলক
        ব্যবহার করা হয়!
      </>
    ),
    caption: "উত্তল প্রতিফলক আলোকে চারদিকে বিস্তৃত জায়গায় ছড়িয়ে দেয় ✓",
  },
];

export function ConvexMirrorUsesScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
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

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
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
      if (!stageRef.current) return;
      if (activeStep === 0 || activeStep === 1) {
        gsap.fromTo(
          ".cvx-fov-cone",
          { opacity: 0.14 },
          {
            opacity: 0.34,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }
      if (activeStep === 2) {
        gsap.fromTo(
          ".lamp-ray-dot",
          { y: 0, opacity: 1 },
          {
            y: 112,
            opacity: 0.18,
            duration: 1.3,
            stagger: 0.18,
            repeat: -1,
            ease: "power1.out",
          }
        );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = CONVEX_USE_STEPS[activeStep] ?? CONVEX_USE_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-convex-uses-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 3 scrolling cards (text stays crisp foreground) */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {CONVEX_USE_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-4 transition-all duration-300",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge} / {toBanglaDigits(CONVEX_USE_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "rounded bg-surface-muted px-1.5 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>

              <div className="text-base font-bold leading-snug text-foreground">
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                GSAP অ্যানিমেশন · উত্তল আয়নার ব্যবহার
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="ব্যবহার সূচক">
              {CONVEX_USE_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`${s.badge}: ${s.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/50"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 470 214"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1: Field of view comparison — Plane vs Convex */}
              {activeStep === 0 && (
                <g>
                  {/* Plane Mirror (Left panel) */}
                  <rect x="20" y="24" width="205" height="156" rx="12" fill="#0f172a" stroke="#475569" />
                  <text x="122" y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    সমতল আয়না (সরু দৃষ্টিক্ষেত্র)
                  </text>
                  <line x1="60" y1="88" x2="60" y2="128" stroke="#bae6fd" strokeWidth="4.5" />
                  <polygon points="60,88 198,74 198,142 60,128" fill="#38bdf8" opacity="0.2" />
                  <rect x="164" y="98" width="26" height="18" rx="4" fill="#22c55e" />
                  <rect x="164" y="52" width="26" height="16" rx="4" fill="#ef4444" opacity="0.35" />
                  <text x="122" y="168" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fca5a5">
                    পাশের গাড়ি দেখা যায় না ✗
                  </text>

                  {/* Convex Mirror (Right panel) */}
                  <rect x="245" y="24" width="205" height="156" rx="12" fill="#0f172a" stroke="#10b981" strokeWidth="1.6" />
                  <text x="347" y="42" textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
                    উত্তল আয়না (বিশাল দৃষ্টিক্ষেত্র)
                  </text>
                  <path d="M286,88 Q274,108 286,128" fill="none" stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
                  <polygon className="cvx-fov-cone" points="282,88 430,48 430,164 282,128" fill="#34d399" opacity="0.24" />
                  <rect x="394" y="98" width="26" height="18" rx="4" fill="#22c55e" />
                  <rect x="394" y="56" width="26" height="16" rx="4" fill="#f59e0b" />
                  <rect x="394" y="138" width="26" height="16" rx="4" fill="#38bdf8" />
                  <text x="347" y="168" textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#6ee7b7">
                    সব লেনের গাড়ি দেখা যায় ✓
                  </text>

                  <text x="235" y="200" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    উত্তল আয়নায় ছোট্ট জায়গায় পেছনের পুরো রাস্তা সোজা ও স্পষ্ট দেখা যায়!
                  </text>
                </g>
              )}

              {/* STEP 2: Supermarket / ATM Security Mirror */}
              {activeStep === 1 && (
                <g>
                  {/* Store aisles */}
                  <rect x="36" y="42" width="110" height="32" rx="6" fill="#1e293b" stroke="#475569" />
                  <text x="91" y="62" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">গলি ১</text>
                  <rect x="36" y="96" width="110" height="32" rx="6" fill="#1e293b" stroke="#475569" />
                  <text x="91" y="116" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">গলি ২</text>
                  <rect x="36" y="150" width="110" height="32" rx="6" fill="#1e293b" stroke="#475569" />
                  <text x="91" y="170" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">গলি ৩</text>

                  {/* Wide security coverage cone */}
                  <polygon className="cvx-fov-cone" points="392,86 150,38 150,184" fill="#10b981" opacity="0.22" />

                  {/* Dome convex mirror in corner */}
                  <circle cx="404" cy="86" r="24" fill="#064e3b" stroke="#34d399" strokeWidth="3" />
                  <text x="404" y="90" textAnchor="middle" fontSize="9" fontWeight="800" fill="#6ee7b7">
                    উত্তল আয়না
                  </text>

                  <text x="235" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6ee7b7">
                    একটি মাত্র গোল উত্তল আয়না দিয়ে পুরো দোকানের সব গলি নজরে রাখা যায় ✓
                  </text>
                </g>
              )}

              {/* STEP 3: Street Lamp Convex Reflector */}
              {activeStep === 2 && (
                <g>
                  {/* Lamp pole */}
                  <line x1="235" y1="24" x2="235" y2="54" stroke="#64748b" strokeWidth="4" />
                  {/* Convex reflector dome */}
                  <path d="M170,76 Q235,34 300,76" fill="none" stroke="#a7f3d0" strokeWidth="5.5" strokeLinecap="round" />
                  <circle cx="235" cy="70" r="10" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
                  <text x="330" y="54" fontSize="9.5" fontWeight="700" fill="#fde047">
                    উত্তল প্রতিফলক
                  </text>

                  {/* Spreading light cone */}
                  <polygon points="184,74 286,74 426,184 44,184" fill="#fde047" opacity="0.12" />
                  {[-120, -60, 0, 60, 120].map((dx) => (
                    <g key={dx}>
                      <line x1="235" y1="74" x2={235 + dx * 1.4} y2="184" stroke="#fde047" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
                      <circle className="lamp-ray-dot" cx={235 + dx * 0.4} cy="82" r="4" fill="#fde047" />
                    </g>
                  ))}

                  {/* Road line */}
                  <rect x="24" y="182" width="422" height="10" rx="4" fill="#334155" />
                  <text x="235" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde68a">
                    আলো এক জায়গায় না জমে রাস্তার অনেক বড় এলাকাজুড়ে ছড়িয়ে পড়ে ✓
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="mt-3 hidden rounded-lg bg-slate-50 px-3 py-2 text-xs sm:block font-medium text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
