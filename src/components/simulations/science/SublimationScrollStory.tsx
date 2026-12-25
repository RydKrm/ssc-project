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
    tag: "ব্যতিক্রমী কঠিন পদার্থ",
    title: "কিছু কঠিন পদার্থ তাপ দিলে তরল হয়ই না!",
    body: (
      <>
        সাধারণত বরফকে তাপ দিলে আগে পানি (তরল) হয়, তারপর বাষ্প হয়। কিন্তু{" "}
        <strong>ন্যাপথলিন, কর্পূর, আয়োডিন (I₂), কঠিন CO₂ (ড্রাই আইস)</strong>{" "}
        এবং <strong>নিশাদল (NH₄Cl)</strong> হলো ব্যতিক্রমী পদার্থ — এরা{" "}
        <strong>তরল অবস্থাটি পুরোপুরি বাদ দেয়!</strong>
      </>
    ),
    caption: "কঠিন → (তরল ছাড়াই!) সরাসরি বায়বীয় = ঊর্ধ্বপাতন।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "সরাসরি বায়বীয়",
    title: "তাপ দিলেই কঠিন আয়োডিন সরাসরি বেগুনি বাষ্পে পরিণত হয়!",
    body: (
      <>
        একটি বিকারে কঠিন <strong>আয়োডিন (I₂)</strong> রেখে নিচে মৃদু তাপ দিলে
        কোনো তরল ফোঁটা তৈরি হয় না — বরং কঠিন দানা থেকে সরাসরি{" "}
        <strong>বেগুনি রঙের বাষ্প</strong> ওপরে উঠতে থাকে! এই প্রক্রিয়াকেই বলে{" "}
        <strong>ঊর্ধ্বপাতন (Sublimation)</strong>।
      </>
    ),
    caption: "বিকারে কোনো তরল নেই — কঠিন সরাসরি বেগুনি বাষ্প হয়ে উঠছে!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বিপরীত প্রক্রিয়া",
    title: "ঠান্ডা পৃষ্ঠে লাগলেই বাষ্প আবার সরাসরি কঠিন হয়ে জমে!",
    body: (
      <>
        বিকারের মুখে বরফ-ভর্তি ঠান্ডা ফ্লাস্ক রাখলে ওপরে ওঠা গরম বাষ্প সেই
        ঠান্ডা তলায় লেগে <strong>তরল না হয়েই</strong> আবার সরাসরি উজ্জ্বল{" "}
        <strong>কঠিন কেলাসে</strong> পরিণত হয়!
      </>
    ),
    caption: "বায়বীয় → সরাসরি কঠিন (নিক্ষেপণ / Deposition)।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বাস্তব উদাহরণ",
    title: "আলমারির ন্যাপথলিন কখনো কাপড় ভিজিয়ে দেয় না কেন?",
    body: (
      <>
        আলমারিতে রাখা <strong>ন্যাপথলিন</strong> কয়েক মাস পর ছোট হতে হতে উধাও
        হয়ে যায়, অথচ কাপড় একটুও ভিজে না! কারণ এটি সাধারণ তাপমাত্রাতেই{" "}
        <strong>ঊর্ধ্বপাতনের</strong> মাধ্যমে তরল না হয়ে সরাসরি বাষ্প হয়ে
        বাতাসে মিশে যায়!
      </>
    ),
    caption: "ন্যাপথলিন, কর্পূর, আয়োডিন, ড্রাই আইস ও NH₄Cl — সবাই ঊর্ধ্বপাতিত পদার্থ ✓",
  },
];

export function SublimationScrollStory() {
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
          ".sub-vapor",
          { y: 0, opacity: 0.9 },
          {
            y: -76,
            opacity: 0.15,
            duration: 1.6,
            repeat: -1,
            stagger: 0.2,
            ease: "sine.out",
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-purple-600 sm:text-[11px] dark:text-purple-400">
                GSAP অ্যানিমেশন · ঊর্ধ্বপাতন (Sublimation) · {current.badge}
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
              aria-label="ঊর্ধ্বপাতন: কঠিন আয়োডিন তরল না হয়ে সরাসরি বেগুনি বাষ্পে এবং ঠান্ডা পৃষ্ঠে লেগে সরাসরি কঠিন কেলাসে পরিণত হচ্ছে"
            >
              <text x="235" y="26" textAnchor="middle" fill="#e9d5ff" fontSize="11.8" fontWeight="700">
                {activeStep === 0 && "কঠিন ⇄ সরাসরি বায়বীয় (তরল ধাপ নেই!)"}
                {activeStep === 1 && "তাপ দিলে সরাসরি বেগুনি বাষ্পে রূপান্তর!"}
                {activeStep === 2 && "ঠান্ডা পৃষ্ঠে জমে আবার সরাসরি কঠিন কেলাস!"}
                {activeStep === 3 && "ন্যাপথলিন, কর্পূর, আয়োডিন ও ড্রাই আইস ✓"}
              </text>

              {/* Beaker */}
              <path
                d="M 150 66 L 150 176 Q 150 186 160 186 L 260 186 Q 270 186 270 176 L 270 66"
                fill="#0f172a"
                stroke="#94a3b8"
                strokeWidth="2.8"
              />

              {/* Cold dish / lid on top (Steps 2 & 3) */}
              {activeStep >= 2 ? (
                <g>
                  <path
                    d="M 142 64 Q 210 92 278 64 Z"
                    fill="#38bdf8"
                    fillOpacity="0.35"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  {/* Re-solidified violet crystals underneath cold dish */}
                  {[186, 200, 214, 228].map((cx) => (
                    <circle key={`cry-${cx}`} cx={cx} cy="79" r="4.5" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1" />
                  ))}
                  <text x="348" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontWeight="700">
                    ঠান্ডা পৃষ্ঠে সরাসরি কঠিন!
                  </text>
                </g>
              ) : null}

              {/* Solid iodine crystals at bottom */}
              {[180, 198, 216, 234, 248].map((ix, i) => (
                <polygon
                  key={ix}
                  points={`${ix},168 ${ix + 8},176 ${ix},182 ${ix - 8},176`}
                  fill="#7e22ce"
                  stroke="#d8b4fe"
                  strokeWidth="1"
                  opacity={activeStep === 3 && i % 2 === 0 ? 0.35 : 1}
                />
              ))}

              {/* Flame underneath (Steps 1 & 2) */}
              {activeStep === 1 || activeStep === 2 ? (
                <g>
                  <path d="M 198 206 Q 210 186 222 206 Z" fill="#f97316" />
                  <path d="M 203 206 Q 210 192 217 206 Z" fill="#fde047" />
                </g>
              ) : null}

              {/* Rising violet vapor */}
              {activeStep >= 1
                ? [0, 1, 2, 3, 4].map((i) => (
                    <circle
                      key={`sv-${i}`}
                      className="sub-vapor"
                      cx={176 + i * 16}
                      cy="162"
                      r="5.5"
                      fill="#c084fc"
                    />
                  ))
                : null}

              {/* Right side note pill */}
              <rect x="296" y="106" width="146" height="58" rx="10" fill="#1e1b4b" stroke="#a855f7" strokeWidth="1.5" />
              <text x="369" y="128" textAnchor="middle" fill="#f3e8ff" fontSize="10" fontWeight="700">
                কঠিন → বায়বীয়
              </text>
              <text x="369" y="148" textAnchor="middle" fill="#d8b4fe" fontSize="9.2">
                (কোনো তরল অবস্থা নেই!)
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
