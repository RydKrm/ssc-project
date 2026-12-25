"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MethodStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: MethodStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "পদ্ধতি ১: গলিত অবস্থায়",
    title: "মেল্ট ডোপিং (Melt Doping): পুরো ওয়েফারটাই n বা p বানানো!",
    body: (
      <>
        পুরো একটি সিলিকন ওয়েফারকে একসাথে n-টাইপ বা p-টাইপ বানাতে হলে{" "}
        <strong>চক্রালস্কি পদ্ধতিতে</strong>{" "}
        <span className="font-mono text-[0.92em]">1425°C</span> তাপমাত্রায়
        গলিত সিলিকনের ভেতরেই অতি সামান্য পরিমাণ <strong>ফসফরাস (P)</strong>{" "}
        অথবা <strong>বোরন (B)</strong> মিশিয়ে দেওয়া হয়! ফলে দণ্ড বা ইঙ্গটটি
        তৈরি হওয়ার সময় থেকেই পুরো ওয়েফারটি নিখুঁত n-টাইপ বা p-টাইপ হয়ে বের
        হয়।
      </>
    ),
    caption: "গলিত Si + সামান্য P/B ⇒ পুরো ওয়েফারটিই তৈরি হয় n-টাইপ বা p-টাইপ ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "পদ্ধতি ২: তাপীয় ব্যাপন",
    title: "থার্মাল ডিফিউশন: মাস্ক দিয়ে ঢাকা ওয়েফারে গ্যাসীয় ডোপিং!",
    body: (
      <>
        একটি চিপের কিছু জায়গায় n-টাইপ আর ঠিক পাশেই p-টাইপ বানাতে হয়! এজন্য
        ওয়েফারের ওপরে <strong>সিলিকন ডাইঅক্সাইড (SiO₂)</strong>-এর প্রতিরক্ষামূলক
        আস্তরণ দিয়ে যেটুকু অংশে ডোপিং দরকার শুধু সেটি খোলা রাখা হয় (মাস্কিং)।
        তারপর প্রায় <span className="font-mono text-[0.92em]">900–1100°C</span>{" "}
        তাপমাত্রার চুল্লিতে ফসফরাস বা বোরনের গ্যাস পাঠালে পরমাণুগুলো ধীরে ধীরে
        খোলা সিলিকনের ভেতরে ঢুকে পড়ে (ব্যাপন)!
      </>
    ),
    caption: "SiO₂ মাস্ক + উচ্চ তাপ + গ্যাসীয় ডোপ্যান্ট ⇒ নির্দিষ্ট অংশে n বা p অঞ্চল ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "পদ্ধতি ৩: আয়ন ইমপ্ল্যান্টেশন",
    title: "আধুনিক চিপ কারখানা: আয়ন বন্দুক দিয়ে সরাসরি নিক্ষেপ!",
    body: (
      <>
        আজকের ন্যানোমিটার চিপ বানাতে ব্যবহৃত হয় সবচেয়ে নিখুঁত পদ্ধতি —{" "}
        <strong>আয়ন ইমপ্ল্যান্টেশন (Ion Implantation)</strong>! এতে ফসফরাস বা
        বোরনের <strong>আয়ন</strong> তৈরি করে বৈদ্যুতিক ক্ষেত্রে প্রচণ্ড বেগে
        ছুড়ে সরাসরি ওয়েফারের ঠিক নির্দিষ্ট জায়গায় ও গভীরতায় গেঁথে দেওয়া হয়!
        সবশেষে <strong>অ্যানিলিং (Annealing)</strong> নামের নিয়ন্ত্রিত তাপে
        আঘাতপ্রাপ্ত স্ফটিকটিকে আবার নিখুঁতভাবে সাজিয়ে নেওয়া হয়!
      </>
    ),
    caption: "আয়ন বিম → নিখুঁত গভীরতায় প্রবেশ → অ্যানিলিং তাপে স্ফটিক পুনরুদ্ধার ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "পরবর্তী ধাপ: p–n জাংশন!",
    title: "একই চিপে পাশাপাশি p ও n অঞ্চল ⇒ ডায়োড ও ট্রানজিস্টর!",
    body: (
      <>
        দেখো কত অসাধারণ! এই পদ্ধতিগুলো দিয়ে একটিমাত্র সিলিকন ওয়েফারেই{" "}
        <strong>পাশাপাশি p-টাইপ ও n-টাইপ</strong> অঞ্চল তৈরি করা হয় — আর ঠিক
        সেখান থেকেই জন্ম নেয় আধুনিক ইলেকট্রনিকসের প্রাণ: <strong>p–n জাংশন ডায়োড,
        LED, সৌরকোষ</strong> এবং বিলিয়ন বিলিয়ন <strong>ট্রানজিস্টর</strong>!
      </>
    ),
    caption: "একই সিলিকন চিপে p ও n অঞ্চল তৈরি ⇒ ডায়োড, LED ও মাইক্রোচিপ ✓",
  },
];

export function IndustrialDopingMethodsScrollStory() {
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
      data-industrial-doping-methods-story="true"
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
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                চিত্র · কারখানায় ডোপিংয়ের পদ্ধতি · {current.badge}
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 214"
              className="h-auto w-full"
              role="img"
              aria-label="মেল্ট ডোপিং, থার্মাল ডিফিউশন, আয়ন ইমপ্ল্যান্টেশন ও অ্যানিলিং এবং একই চিপে p-n জাংশন তৈরি"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    পদ্ধতি ১: মেল্ট ডোপিং (গলিত সিলিকনে P/B মেশানো)
                  </text>
                  <rect x="135" y="68" width="200" height="96" rx="14" fill="#450a0a" stroke="#f59e0b" strokeWidth="2.6" />
                  <text x="235" y="108" textAnchor="middle" fill="#fde047" fontSize="11.4" fontWeight="800">গলিত Si (১৪২৫ °C)</text>
                  <text x="235" y="132" textAnchor="middle" fill="#bae6fd" fontSize="10.2">+ সামান্য P বা B অপদ্রব্য</text>
                  <text x="235" y="190" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="700">
                    পুরো ওয়েফারটিই একসাথে n বা p টাইপ হয়ে বের হয় ✓
                  </text>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    পদ্ধতি ২: তাপীয় ব্যাপন (SiO₂ মাস্ক + উচ্চ তাপ)
                  </text>
                  {/* Silicon wafer base */}
                  <rect x="74" y="114" width="322" height="58" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  {/* SiO2 mask with middle window */}
                  <rect x="74" y="96" width="110" height="18" fill="#64748b" />
                  <rect x="286" y="96" width="110" height="18" fill="#64748b" />
                  {/* Diffused n-region */}
                  <rect x="184" y="114" width="102" height="32" rx="12" fill="#0284c7" />
                  <text x="235" y="134" textAnchor="middle" fill="#fff" fontSize="10.2" fontWeight="800">n-অঞ্চল</text>
                  {/* Incoming gas arrows */}
                  {[204, 235, 266].map((ax) => (
                    <g key={ax}>
                      <line x1={ax} y1="54" x2={ax} y2="104" stroke="#fde047" strokeWidth="2.8" />
                      <polygon points={`${ax},110 ${ax - 5},100 ${ax + 5},100`} fill="#fde047" />
                    </g>
                  ))}
                  <text x="235" y="46" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontWeight="700">ফসফরাস / বোরন গ্যাস (৯০০–১১০০ °C)</text>
                  <text x="235" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">
                    SiO₂ মাস্ক বাকি অংশ ঢেকে রাখে → শুধু খোলা অংশেই ডোপিং হয় ✓
                  </text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    পদ্ধতি ৩: আয়ন ইমপ্ল্যান্টেশন + অ্যানিলিং (আধুনিক চিপ)
                  </text>
                  <rect x="165" y="42" width="140" height="24" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
                  <text x="235" y="58" textAnchor="middle" fill="#bae6fd" fontSize="9.6" fontWeight="800">আয়ন অ্যাক্সিলারেটর</text>
                  {[200, 235, 270].map((ax) => (
                    <line key={ax} x1={ax} y1="66" x2={ax} y2="122" stroke="#34d399" strokeWidth="3.2" strokeDasharray="5 3" />
                  ))}
                  <rect x="74" y="122" width="322" height="54" rx="6" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  <rect x="176" y="122" width="118" height="28" rx="4" fill="#064e3b" stroke="#4ade80" strokeWidth="2" />
                  <text x="235" y="140" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="800">নিখুঁত ডোপড স্তর</text>
                  <text x="235" y="198" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                    অত্যন্ত নিখুঁত গভীরতা ও সংখ্যা → অ্যানিলিং তাপে স্ফটিক ঠিক করা হয় ✓
                  </text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    একই সিলিকন ওয়েফারে পাশাপাশি p ও n অঞ্চল ⇒ p–n জাংশন!
                  </text>
                  <rect x="82" y="68" width="153" height="88" rx="8" fill="#4c0519" stroke="#fb7185" strokeWidth="2.6" />
                  <rect x="235" y="68" width="153" height="88" rx="8" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.6" />
                  <text x="158" y="114" textAnchor="middle" fill="#fecdd3" fontSize="16" fontWeight="800">p-টাইপ</text>
                  <text x="312" y="114" textAnchor="middle" fill="#bae6fd" fontSize="16" fontWeight="800">n-টাইপ</text>
                  <line x1="235" y1="62" x2="235" y2="162" stroke="#fde047" strokeWidth="3.5" strokeDasharray="5 4" />
                  <text x="235" y="186" textAnchor="middle" fill="#fde047" fontSize="10.2" fontWeight="800">
                    p–n জাংশন = ডায়োড, LED, সৌরকোষ ও ট্রানজিস্টরের প্রাণ ✓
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
