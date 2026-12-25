"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface StepItem {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: StepItem[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মিশ্রণে তাপ দেওয়া",
    title: "লবণ-পানির মিশ্রণকে পাতন ফ্লাস্কে নিয়ে তাপ দেওয়া শুরু!",
    body: (
      <>
        ধরো সমুদ্রের লোনা পানি (বা লবণ মেশানো পানি) থেকে তুমি{" "}
        <strong>একেবারে বিশুদ্ধ খাবার পানি</strong> আলাদা করতে চাও। শুধু ছাঁকনি
        দিয়ে ছাঁকলে লবণ আলাদা হবে না, কারণ লবণ পানিতে পুরোপুরি দ্রবীভূত হয়ে
        থাকে! তাই প্রথমে মিশ্রণটিকে একটি ফ্লাস্কে নিয়ে নিচে তাপ দেওয়া শুরু করা
        হয়।
      </>
    ),
    caption: "লবণ-পানির মিশ্রণকে উত্তপ্ত করে পাতন প্রক্রিয়ার সূচনা।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "বাষ্পীভবন",
    title: "১০০°C-এ বিশুদ্ধ পানি বাষ্প হয়, লবণ নিচে থেকে যায়!",
    body: (
      <>
        তাপমাত্রা <strong>১০০°C</strong>-এ পৌঁছালে কেবল পানিই ফুটে{" "}
        <strong>জলীয় বাষ্প</strong> হয়ে ওপরে উঠে নলের ভেতরে ঢুকে পড়ে। লবণের
        স্ফুটনাঙ্ক অনেক বেশি (প্রায় ১৪১৩°C!) বলে{" "}
        <strong>লবণ ফ্লাস্কের তলাতেই কঠিন অবস্থায় পড়ে থাকে</strong>!
      </>
    ),
    caption: "বাষ্পীভবন: তরল → বায়বীয় (শুধু বিশুদ্ধ পানির বাষ্প নলে ঢুকছে)।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ঘনীভবন (শীতক নল)",
    title: "শীতক নলের ভেতর দিয়ে যাওয়ার সময় বাষ্প ঠান্ডা হয়ে তরল হয়!",
    body: (
      <>
        গরম জলীয় বাষ্পটি এরপর একটি বাঁকানো কাঁচনল বা{" "}
        <strong>শীতক নলের (Condenser)</strong> ভেতর দিয়ে যায়, যার চারপাশে
        ঠান্ডা পানি প্রবাহিত হয়। ঠান্ডার সংস্পর্শে বাষ্পের কণাগুলো তাপ হারিয়ে
        আবার <strong>তরল পানির ফোঁটায়</strong> পরিণত হয় — এটাই{" "}
        <strong>ঘনীভবন (Condensation)</strong>!
      </>
    ),
    caption: "ঘনীভবন: বায়বীয় বাষ্প ঠান্ডা হয়ে আবার বিশুদ্ধ তরল ফোঁটায় পরিণত।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "পাতিত পানি সংগ্রহ",
    title: "অন্য পাত্রে জমা হয় ১০০% বিশুদ্ধ পাতিত পানি!",
    body: (
      <>
        ফোঁটা ফোঁটা সেই বিশুদ্ধ পানি গিয়ে জমা হয় পাশের পরিষ্কার ফ্লাস্কে —
        একেই বলে <strong>পাতিত পানি (Distilled Water)</strong>! অর্থাৎ{" "}
        <strong>পাতন = বাষ্পীভবন + ঘনীভবন</strong>। এভাবেই দুটি ভিন্ন
        স্ফুটনাঙ্কের পদার্থ বা দ্রবণ থেকে বিশুদ্ধ তরল আলাদা করা হয়!
      </>
    ),
    caption: "পাতন (Distillation) = বাষ্পীভবন (তাপ) + ঘনীভবন (শীতলীকরণ) ✓",
  },
];

export function DistillationScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const isDesktop = window.innerWidth >= 768;
      const focalY = window.innerHeight * (isDesktop ? 0.46 : 0.68);
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveStep(closestIdx);
    };

    const onScrollOrResize = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useGSAP(
    () => {
      if (activeStep >= 1) {
        gsap.fromTo(
          ".dist-vapor",
          { y: 0, opacity: 0.9 },
          {
            y: -48,
            opacity: 0.1,
            duration: 1.3,
            repeat: -1,
            stagger: 0.25,
            ease: "sine.out",
          }
        );
      }
      if (activeStep >= 2) {
        gsap.fromTo(
          ".dist-drop",
          { x: 0, y: 0, opacity: 0.95 },
          {
            x: 112,
            y: 44,
            opacity: 0.2,
            duration: 1.5,
            repeat: -1,
            stagger: 0.35,
            ease: "none",
          }
        );
      }
      if (activeStep === 3) {
        gsap.fromTo(
          ".dist-fall",
          { y: 0, opacity: 1 },
          {
            y: 36,
            opacity: 0.2,
            duration: 0.9,
            repeat: -1,
            stagger: 0.25,
            ease: "power1.in",
          }
        );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const scrollToStep = (idx: number) => {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const current = STEPS[activeStep];

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      <div className="order-2 space-y-4 md:order-1 md:space-y-12 md:py-6">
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
                "w-full cursor-pointer rounded-2xl border border-l-4 p-4 text-left transition-all duration-300 sm:p-5",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={cn(
                    "rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors",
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
                    "text-[11px] font-medium transition-colors",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>

              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-2 text-[13.5px] leading-relaxed sm:text-sm",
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-600 sm:text-[11px] dark:text-sky-400">
                GSAP অ্যানিমেশন · পাতন (Distillation) · {current.badge}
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="পাতন যন্ত্র: লবণ-পানিতে তাপ দিয়ে বাষ্পীভবন এবং শীতক নলে ঠান্ডা করে ঘনীভবনের মাধ্যমে বিশুদ্ধ পানি সংগ্রহ"
            >
              {/* Left distillation flask */}
              <circle cx="96" cy="134" r="38" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.6" />
              <rect x="86" y="64" width="20" height="36" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.2" />
              {/* Salt water inside left flask */}
              <path d="M 62 140 A 35 35 0 0 0 130 140 Z" fill="#0284c7" fillOpacity="0.55" />
              {/* Salt dots left behind */}
              {[82, 92, 102, 112].map((sx) => (
                <circle key={sx} cx={sx} cy="162" r="2.8" fill="#f8fafc" />
              ))}

              {/* Flame underneath left flask */}
              <path d="M 86 196 Q 96 172 106 196 Z" fill="#f97316" />
              <path d="M 90 196 Q 96 180 102 196 Z" fill="#fde047" />
              <text x="96" y="212" textAnchor="middle" fill="#fdba74" fontSize="9.2" fontWeight="700">
                লবণ + পানি (তাপ)
              </text>

              {/* Connecting side tube + Condenser cooling jacket */}
              <line x1="106" y1="74" x2="352" y2="128" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
              <line x1="106" y1="74" x2="352" y2="128" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />

              {/* Condenser jacket (Steps 2 & 3 highlighted) */}
              <rect
                x="182"
                y="84"
                width="124"
                height="28"
                rx="10"
                transform="rotate(12.4 244 98)"
                fill="#0284c7"
                fillOpacity={activeStep >= 2 ? 0.35 : 0.14}
                stroke="#38bdf8"
                strokeWidth={activeStep >= 2 ? 2.2 : 1.2}
              />
              <text x="252" y="72" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontWeight="700">
                শীতক নল (ঠান্ডা পানি)
              </text>

              {/* Right receiving flask */}
              <path
                d="M 352 126 L 344 176 Q 344 186 354 186 L 404 186 Q 414 186 414 176 L 392 126 Z"
                fill="#0f172a"
                stroke="#94a3b8"
                strokeWidth="2.4"
              />
              {/* Pure distilled water collected */}
              {activeStep >= 2 ? (
                <path
                  d={
                    activeStep === 3
                      ? "M 346 154 L 346 176 Q 346 184 354 184 L 404 184 Q 412 184 412 176 L 412 154 Z"
                      : "M 346 170 L 346 176 Q 346 184 354 184 L 404 184 Q 412 184 412 176 L 412 170 Z"
                  }
                  fill="#22d3ee"
                  fillOpacity="0.65"
                />
              ) : null}
              <text x="379" y="212" textAnchor="middle" fill="#67e8f9" fontSize="9.4" fontWeight="700">
                বিশুদ্ধ পাতিত পানি
              </text>

              {/* Animated vapor rising */}
              {activeStep >= 1
                ? [0, 1, 2].map((i) => (
                    <circle
                      key={`v-${i}`}
                      className="dist-vapor"
                      cx={90 + i * 6}
                      cy="126"
                      r="4"
                      fill="#e2e8f0"
                    />
                  ))
                : null}

              {/* Condensed drops rolling through condenser */}
              {activeStep >= 2
                ? [0, 1, 2].map((i) => (
                    <circle
                      key={`cd-${i}`}
                      className="dist-drop"
                      cx="188"
                      cy="88"
                      r="4"
                      fill="#38bdf8"
                    />
                  ))
                : null}

              {/* Pure drops falling into receiving flask */}
              {activeStep === 3
                ? [0, 1].map((i) => (
                    <circle
                      key={`df-${i}`}
                      className="dist-fall"
                      cx="372"
                      cy="126"
                      r="4.2"
                      fill="#22d3ee"
                    />
                  ))
                : null}

              <text x="235" y="24" textAnchor="middle" fill="#e0f2fe" fontSize="11.6" fontWeight="700">
                {activeStep === 0 && "লবণ ও পানির মিশ্রণে তাপ দেওয়া হচ্ছে"}
                {activeStep === 1 && "বাষ্পীভবন: ১০০°C-এ পানি বাষ্প, লবণ তলায় পড়ে আছে"}
                {activeStep === 2 && "ঘনীভবন: ঠান্ডা শীতক নলে বাষ্প → তরল ফোঁটা"}
                {activeStep === 3 && "পাতন সম্পন্ন: ১০০% বিশুদ্ধ পাতিত পানি সংগৃহীত ✓"}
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
