"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface AbsStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const ABS_STEPS: AbsStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "পরমাণু জগৎ",
    title: "প্রতিটি তলই অসংখ্য পরমাণু দিয়ে তৈরি",
    body: (
      <>
        আমাদের চোখে আয়না, কাঠ বা দেয়ালের পৃষ্ঠকে একটানা মসৃণ মনে হলেও, ভেতরের
        জগতে প্রতিটি জিনিসই তৈরি অসংখ্য ছোট ছোট <strong>পরমাণু</strong> দিয়ে!
      </>
    ),
    caption: "মসৃণ মনে হলেও জুম করে দেখলে প্রতিটি তল অসংখ্য পরমাণু দিয়ে সাজানো!",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "শক্তি শোষণ",
    title: "পরমাণুগুলো কিছু ফোটনের শক্তি টেনে নেয়",
    body: (
      <>
        কোটি কোটি ফোটন (শক্তির প্যাকেট) এসে যখন তলের পরমাণুগুলোতে ধাক্কা দেয়,
        তখন কিছু ফোটনের শক্তি পরমাণুর সাথে মিলে যায় — ফলে পরমাণুগুলো ওই ফোটনের{" "}
        <strong>শক্তিটুকু নিজের ভেতরে টেনে নেয়</strong>! তাই ওই ফোটনটি আর বাইরে
        ফেরত আসতে পারে না।
      </>
    ),
    caption: "যে ফোটনটির শক্তি পরমাণু টেনে নেয়, সেটি আর প্রতিফলিত হয়ে ফিরে আসে না!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "তাপ শক্তিতে রূপান্তর",
    title: "শোষিত ফোটনের শক্তি তাপ শক্তিতে বদলে যায়!",
    body: (
      <>
        ফোটন থেকে পাওয়া বাড়তি শক্তির কারণে তলের ভেতরের পরমাণুগুলো একটু{" "}
        <strong>বেশি জোরে কাঁপতে শুরু করে</strong> — অর্থাৎ শোষিত আলোর শক্তি
        ধীরে ধীরে <strong>তাপ শক্তিতে</strong> বদলে যায়! এজন্যই রোদে রাখা{" "}
        <strong>কালো কাপড়</strong> (৮৫%–৯৫% শোষণ) সাদা কাপড়ের চেয়ে দ্রুত গরম
        হয়ে ওঠে!
      </>
    ),
    caption: "বাড়তি শক্তি → পরমাণুগুলোর দ্রুত কম্পন → বস্তুটি গরম হয়ে ওঠে (তাপ শক্তি) ✓",
  },
];

export function PhotonAbsorptionScrollStory() {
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

      if (activeStep === 1) {
        // Photon flies down and gets absorbed into central atom
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
        tl.fromTo(
          ".abs-photon",
          { x: 0, y: 0, opacity: 1 },
          { x: 0, y: 86, duration: 0.9, ease: "power1.in" }
        )
          .to(".abs-photon", { opacity: 0, duration: 0.15 })
          .fromTo(
            ".abs-target-atom",
            { fill: "#334155" },
            { fill: "#f97316", duration: 0.25, yoyo: true, repeat: 1 }
          );
      }

      if (activeStep === 2) {
        // Atoms vibrate faster emitting warm heat glow
        gsap.to(".heat-atom", {
          x: "+=3",
          y: "-=2",
          duration: 0.12,
          repeat: -1,
          yoyo: true,
          stagger: 0.03,
          ease: "sine.inOut",
        });
        gsap.fromTo(
          ".heat-glow-ring",
          { opacity: 0.2 },
          {
            opacity: 0.6,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = ABS_STEPS[activeStep] ?? ABS_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  const atoms: Array<{ cx: number; cy: number; center?: boolean }> = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 7; col++) {
      atoms.push({
        cx: 108 + col * 42,
        cy: 126 + row * 34,
        center: row === 0 && col === 3,
      });
    }
  }

  return (
    <div
      data-absorption-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 3 scrolling cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {ABS_STEPS.map((step, idx) => {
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
                  {step.badge} / {toBanglaDigits(ABS_STEPS.length)}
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

      {/* Right column: sticky GSAP atomic absorption stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                GSAP অ্যানিমেশন · ফোটন শোষণের বিজ্ঞান
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="শোষণ সূচক">
              {ABS_STEPS.map((s, idx) => (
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
            <svg viewBox="0 0 470 206" className="w-full" role="img" aria-label={current.title}>
              {/* Surface slab outline */}
              <rect x="74" y="102" width="322" height="78" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="1.6" />

              {/* Heat glow overlay in Step 3 */}
              {activeStep === 2 && (
                <rect
                  className="heat-glow-ring"
                  x="74"
                  y="102"
                  width="322"
                  height="78"
                  rx="10"
                  fill="#f97316"
                  opacity="0.28"
                />
              )}

              {/* Atoms grid */}
              {atoms.map((a, i) => (
                <circle
                  key={i}
                  cx={a.cx}
                  cy={a.cy}
                  r="11"
                  fill={
                    activeStep === 2
                      ? "#fb923c"
                      : a.center && activeStep === 1
                        ? "#334155"
                        : "#1e293b"
                  }
                  stroke={activeStep === 2 ? "#fde047" : "#64748b"}
                  strokeWidth="1.8"
                  className={cn(
                    activeStep === 2 && "heat-atom",
                    a.center && activeStep === 1 && "abs-target-atom"
                  )}
                />
              ))}

              {/* Incoming photon being absorbed in Step 2 */}
              {activeStep === 1 && (
                <g>
                  <line x1="234" y1="34" x2="234" y2="112" stroke="#fde047" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.5" />
                  <circle className="abs-photon" cx="234" cy="36" r="7" fill="#fde047" stroke="#f59e0b" strokeWidth="2" />
                  <text x="250" y="54" fontSize="9.8" fontWeight="700" fill="#fde047">
                    ফোটন (শক্তি)
                  </text>
                </g>
              )}

              {activeStep === 0 && (
                <text x="235" y="76" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                  বাইরে মসৃণ মনে হলেও ভেতরে অসংখ্য পরমাণু!
                </text>
              )}

              {activeStep === 2 && (
                <text x="235" y="76" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fdba74">
                  পরমাণু জোরে কাঁপছে → তাপ শক্তি ↑ (গরম হয়ে যাচ্ছে!)
                </text>
              )}

              <text x="235" y="196" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#cbd5e1">
                {activeStep === 0
                  ? "আয়না, কাঠ বা কালো কাপড় — সব তলই পরমাণু দিয়ে তৈরি"
                  : activeStep === 1
                    ? "পরমাণু ফোটনের শক্তি শুষে নিলে সেটি আর ফেরত আসতে পারে না"
                    : "কালো তল ৮৫%–৯৫% ফোটন শোষণ করে, তাই রোদে দ্রুত গরম হয় ✓"}
              </text>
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
