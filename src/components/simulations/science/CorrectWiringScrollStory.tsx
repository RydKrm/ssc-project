"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface CwStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: CwStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "লাইভ ও নিউট্রাল",
    title: "বাসাবাড়ির সার্কিটে থাকে দুটি মূল তার: লাইভ ও নিউট্রাল",
    body: (
      <>
        আমাদের ঘরের সাধারণ বৈদ্যুতিক সংযোগে মূলত দুটি তার কাজ করে। একটি হলো{" "}
        <strong>লাইভ তার (Live Wire — সাধারণত লাল বা বাদামি, ২২০ V)</strong>,
        যা বিদ্যুৎ নিয়ে আসে; অন্যটি হলো{" "}
        <strong>নিউট্রাল তার (Neutral Wire — সাধারণত নীল বা কালো, ০ V)</strong>,
        যা বর্তনীটি সম্পূর্ণ করে বিদ্যুৎ ফিরিয়ে নেয়।
      </>
    ),
    caption: "লাল তার = লাইভ (২২০ V) · নীল তার = নিউট্রাল (০ V)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "সঠিক সংযোগ ✓",
    title: "সুইচ সবসময় লাইভ তারে লাগালে বাল্ব অফে ০ V হয়!",
    body: (
      <>
        সঠিক ও নিরাপদ নিয়ম হলো —{" "}
        <strong>সুইচ, ফিউজ ও সার্কিট ব্রেকার সবসময় লাইভ তারে</strong> যুক্ত
        রাখা। তখন সুইচ <strong>অফ</strong> করার সাথে সাথেই লাল লাইভ তারের ২২০
        ভোল্ট বাল্বের আগেই বিচ্ছিন্ন হয়ে যায়! ফলে বাল্ব ও হোল্ডারে তখন{" "}
        <strong>০ V</strong> থাকে — অর্থাৎ বাল্ব বদলাতে হাত লাগলেও কোনো শক
        লাগবে না!
      </>
    ),
    caption: "সঠিক সংযোগ: সুইচ লাইভ তারে ⇒ সুইচ অফ করলে বাল্বে ০ V (নিরাপদ ✓)",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ভুল সংযোগ!",
    title: "সুইচ ভুল করে নিউট্রালে লাগালে বাল্ব অফেও ২২০ V থাকে!",
    body: (
      <>
        এবার দেখো ভুল হলে কী ঘটে! সুইচ যদি ভুল করে{" "}
        <strong>নিউট্রাল তারে</strong> লাগানো থাকে, তবে সুইচ <strong>অফ</strong>{" "}
        করলে বর্তনী খোলা হয়ে বাল্বটি নিভে যাবে ঠিকই — তাই বাইরে থেকে দেখে মনে
        হবে সংযোগ বন্ধ! কিন্তু আসলে লাল <strong>লাইভ তারের ২২০ ভোল্ট</strong>{" "}
        তখনও সরাসরি বাল্ব ও হোল্ডারের ভেতরে যুক্ত হয়েই থাকে!
      </>
    ),
    caption: "ভুল সংযোগ: সুইচ নিউট্রালে ⇒ বাল্ব নেভানো থাকলেও ভেতরে ২২০ V উপস্থিত!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "কেন বিপজ্জনক?",
    title: "নিরাপদ ভেবে হাত দিলেই ভয়াবহ বৈদ্যুতিক শক!",
    body: (
      <>
        ভুল সংযোগে যেহেতু বাল্ব নিভে থাকে, তাই কেউ যদি মনে করে &ldquo;সুইচ তো
        অফ!&rdquo; বলে বাল্ব বদলাতে যায় বা হোল্ডারের ধাতব অংশে হাত দেয় — তবে
        তার শরীরের মধ্য দিয়েই লাইভ তারের <strong>২২০ V</strong> সরাসরি মাটিতে
        প্রবাহিত হয়ে <strong>মারাত্মক বৈদ্যুতিক শক</strong> লাগবে! এজন্যই সুইচ
        সবসময় লাইভ তারেই সংযোগ দেওয়া বাধ্যতামূলক।
      </>
    ),
    caption: "তাই সুইচ, ফিউজ ও ব্রেকার কখনোই নিউট্রাল তারে লাগানো যাবে না!",
  },
];

export function CorrectWiringScrollStory() {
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

      if (activeStep === 2 || activeStep === 3) {
        const warn = root.querySelector<SVGElement>(".cws-warn");
        if (warn) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            warn,
            { opacity: 0.25 },
            { opacity: 1, duration: 0.5, ease: "sine.inOut" }
          );
        }
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const isWrong = activeStep >= 2;
  const switchOn = activeStep === 0;

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-correct-wiring-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-500 sm:text-[11px]">
                অ্যানিমেশন · সঠিক সংযোগ (লাইভ ও নিউট্রাল তার)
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
              aria-label="সুইচ লাইভ তারে লাগালে কেন নিরাপদ এবং নিউট্রাল তারে লাগালে কেন শকের ঝুঁকি থাকে"
            >
              <text
                x="235"
                y="24"
                textAnchor="middle"
                fill={isWrong ? "#fca5a5" : activeStep === 1 ? "#86efac" : "#bae6fd"}
                fontSize="11"
                fontWeight="700"
              >
                {activeStep === 0 && "লাইভ (২২০ V) ও নিউট্রাল (০ V) — সুইচ অন"}
                {activeStep === 1 && "সঠিক সংযোগ: সুইচ অফ ⇒ বাল্বে ০ V (নিরাপদ ✓)"}
                {activeStep === 2 && "ভুল সংযোগ: সুইচ অফ হলেও বাল্বে ২২০ V আছে!"}
                {activeStep === 3 && "হাত ছোঁয়ালেই শরীর দিয়ে ২২০ V ⇒ মারাত্মক শক!"}
              </text>

              {/* Live wire (top) */}
              <line x1="40" y1="74" x2={isWrong ? 356 : 172} y2="74" stroke="#ef4444" strokeWidth="4.2" />
              {!isWrong && (
                <line
                  x1="232"
                  y1="74"
                  x2="356"
                  y2="74"
                  stroke={switchOn ? "#ef4444" : "#475569"}
                  strokeWidth="4.2"
                />
              )}

              {/* Neutral wire (bottom) */}
              <line x1="40" y1="152" x2={isWrong ? 172 : 356} y2="152" stroke="#38bdf8" strokeWidth="4.2" />
              {isWrong && (
                <line x1="232" y1="152" x2="356" y2="152" stroke="#475569" strokeWidth="4.2" />
              )}

              <text x="40" y="60" fill="#fca5a5" fontSize="9.6" fontWeight="700">লাইভ (২২০ V)</text>
              <text x="40" y="174" fill="#7dd3fc" fontSize="9.6" fontWeight="700">নিউট্রাল (০ V)</text>

              {/* Switch */}
              {(() => {
                const sy = isWrong ? 152 : 74;
                return (
                  <g>
                    <circle cx="172" cy={sy} r="4.5" fill="#e2e8f0" />
                    <circle cx="232" cy={sy} r="4.5" fill="#e2e8f0" />
                    {switchOn ? (
                      <line x1="172" y1={sy} x2="232" y2={sy} stroke="#4ade80" strokeWidth="4" strokeLinecap="round" />
                    ) : (
                      <line x1="172" y1={sy} x2="222" y2={sy - 20} stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
                    )}
                    <text
                      x="202"
                      y={isWrong ? 182 : 48}
                      textAnchor="middle"
                      fill="#fde68a"
                      fontSize="9.4"
                      fontWeight="700"
                    >
                      সুইচ ({switchOn ? "অন" : "অফ"})
                    </text>
                  </g>
                );
              })()}

              {/* Right vertical & Bulb */}
              <line x1="356" y1="74" x2="356" y2="152" stroke={switchOn || isWrong ? "#ef4444" : "#64748b"} strokeWidth="3.5" />
              <circle
                cx="356"
                cy="113"
                r="28"
                fill={switchOn ? "#fef08a" : isWrong ? "#7f1d1d" : "#1e293b"}
                fillOpacity={switchOn ? "0.4" : "1"}
                stroke={switchOn ? "#fde047" : isWrong ? "#ef4444" : "#34d399"}
                strokeWidth="3"
              />
              <text x="356" y="117" textAnchor="middle" fill={switchOn ? "#fef08a" : isWrong ? "#fecdd3" : "#a7f3d0"} fontSize="11" fontWeight="800">
                বাল্ব
              </text>

              <text
                x="424"
                y="107"
                textAnchor="middle"
                fill={isWrong ? "#fca5a5" : "#6ee7b7"}
                fontSize="10.4"
                fontWeight="800"
                className={isWrong ? "cws-warn" : undefined}
              >
                {switchOn ? "চালু" : isWrong ? "২২০ V!" : "০ V ✓"}
              </text>
              <text
                x="424"
                y="123"
                textAnchor="middle"
                fill={isWrong ? "#fda4af" : "#86efac"}
                fontSize="8.8"
                fontWeight="700"
              >
                {switchOn ? "জ্বলছে" : isWrong ? "শকের ঝুঁকি!" : "নিরাপদ"}
              </text>

              {activeStep === 3 && (
                <text x="235" y="204" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="800">
                  স্পর্শ করলেই শরীর দিয়ে বিদ্যুৎ মাটিতে যাবে → প্রাণঘাতী শক!
                </text>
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
