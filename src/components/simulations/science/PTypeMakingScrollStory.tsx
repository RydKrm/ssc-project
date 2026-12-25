"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface PStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: PStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ত্রিযোজী প্রতিস্থাপন",
    title: "১টি সিলিকন সরিয়ে ১টি বোরন (B) পরমাণু বসানো হলো!",
    body: (
      <>
        <strong>p-টাইপ</strong> সেমিকন্ডাক্টর বানাতে বিশুদ্ধ সিলিকনে{" "}
        <strong>ত্রিযোজী</strong> মৌল — যেমন <strong>বোরন (B)</strong> (বা
        অ্যালুমিনিয়াম Al / গ্যালিয়াম Ga / ইন্ডিয়াম In) মেশানো হয়, যার সর্বশেষ
        কক্ষপথে মাত্র <strong>৩টি</strong> ইলেকট্রন আছে!
      </>
    ),
    caption: "বোরনের (B) কাছে মাত্র ৩টি যোজ্যতা ইলেকট্রন থাকে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "১টি বন্ধন অসম্পূর্ণ!",
    title: "৩টি বন্ধন পূর্ণ হয়, কিন্তু ৪র্থ বন্ধনে ১টি ইলেকট্রনের ঘাটতি!",
    body: (
      <>
        বোরনের ৩টি ইলেকট্রন পাশের ৩টি সিলিকনের সাথে বন্ধন গড়ে ফেলে ঠিকই —
        কিন্তু ৪র্থ সিলিকনের সাথে বন্ধন গড়ার জন্য <strong>১টি ইলেকট্রন কম</strong>{" "}
        পড়ে যায়! এই ফাঁকা আসনটিকেই বলে একটি <strong>হোল (Hole)</strong>।
      </>
    ),
    caption: "৪র্থ সমযোজী বন্ধনে একটি ফাঁকা স্থান বা হোল সৃষ্টি হয়।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "হোলের চলাচল!",
    title: "পাশের ইলেকট্রন লাফিয়ে এসে হোল ভরাট করে — ফলে হোল সরে যায়!",
    body: (
      <>
        খুব সামান্য তাপশক্তি পেলেই (প্রায়{" "}
        <span className="font-mono text-[0.92em]">≈ 0.045 eV</span>) পাশের
        একটি সিলিকন-সিলিকন বন্ধন থেকে একটি ইলেকট্রন লাফিয়ে এসে বোরনের ওই ফাঁকা
        আসনটি পূরণ করে ফেলে! এতে বোরনের বন্ধন পূর্ণ হয় ঠিকই, কিন্তু পাশের
        জায়গাটিতে <strong>নতুন একটি হোল</strong> তৈরি হয়! ঠিক সিনেমা হলের ফাঁকা
        সিটে মানুষ সরে বসলে ফাঁকা সিটটি যেমন উল্টো দিকে সরে যায়, তেমনি{" "}
        <strong>হোলটিই স্ফটিক জুড়ে ঘুরে বেড়ায়!</strong>
      </>
    ),
    caption: "পাশের ইলেকট্রন বোরনে এলে হোলটি সরে যায় — যেন ধনাত্মক (+) বাহক চলছে ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "স্থির B⁻ আয়ন ও নিরপেক্ষতা",
    title: "স্থির B⁻ আয়ন + মুক্ত হোল = নিট চার্জ শূন্য (নিরপেক্ষ ✓)!",
    body: (
      <>
        বাইরে থেকে একটি অতিরিক্ত ইলেকট্রন গ্রহণ করায় বোরন পরমাণুটি নিজেই একটি{" "}
        <strong>স্থির ঋণাত্মক গ্রহীতা আয়ন (B⁻)</strong> হয়ে নিজের জায়গায় আটকে
        থাকে — আর তার বিনিময়ে তৈরি হওয়া <strong>মুক্ত হোলটি (+)</strong>{" "}
        স্ফটিক জুড়ে বিদ্যুৎ বহন করে! তাই প্রতিটি <strong>B⁻</strong> আয়নের সাথে
        একটি <strong>হোল (+)</strong> থাকায় পুরো p-টাইপ টুকরোটিরও{" "}
        <strong>নিট চার্জ শূন্য (সম্পূর্ণ নিরপেক্ষ)!</strong>
      </>
    ),
    caption: "B⁻ (স্থির আয়ন) + হোল (+) ⇒ নিট চার্জ = ০ · সংখ্যাগরিষ্ঠ = হোল ✓",
  },
];

export function PTypeMakingScrollStory() {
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
        const hole = root.querySelector<SVGGElement>(".ptm-hole");
        if (hole) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .fromTo(hole, { x: 0 }, { x: 88, duration: 1.3, ease: "power1.inOut" });
        }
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
      data-p-type-making-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-rose-500 sm:text-[11px]">
                GSAP অ্যানিমেশন · p-টাইপ তৈরি · {current.badge}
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
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="সিলিকন স্ফটিকে বোরন পরমাণু বসিয়ে কীভাবে p-টাইপ সেমিকন্ডাক্টর ও চলমান হোল তৈরি হয়"
            >
              <text x="235" y="24" textAnchor="middle" fill="#fda4af" fontSize="11.2" fontWeight="700">
                {activeStep === 0 && "ত্রিযোজী বোরন (B) পরমাণু: ৩টি যোজ্যতা ইলেকট্রন"}
                {activeStep === 1 && "৩টি বন্ধন পূর্ণ, ৪র্থ বন্ধনে ১টি ফাঁকা হোল (+)"}
                {activeStep === 2 && "পাশের ইলেকট্রন ঢুকলে হোলটি সরে যায় →"}
                {activeStep === 3 && "স্থির B⁻ আয়ন + চলমান হোল (+) ⇒ নিট চার্জ শূন্য ✓"}
              </text>

              {/* 4 neighbor Si atoms */}
              {[[136, 114], [334, 114], [235, 58], [235, 170]].map(([cx, cy], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="20" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  <text x={cx} y={cy + 5} textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="800">Si</text>
                </g>
              ))}
              {/* Bonds */}
              <line x1="156" y1="114" x2="213" y2="114" stroke="#38bdf8" strokeWidth="3.8" />
              <line x1="257" y1="114" x2="314" y2="114" stroke={activeStep >= 1 ? "#fb7185" : "#38bdf8"} strokeWidth="3.8" strokeDasharray={activeStep >= 1 ? "6 4" : undefined} />
              <line x1="235" y1="78" x2="235" y2="92" stroke="#38bdf8" strokeWidth="3.8" />
              <line x1="235" y1="136" x2="235" y2="150" stroke="#38bdf8" strokeWidth="3.8" />

              {/* Center Boron atom */}
              <circle cx="235" cy="114" r="22" fill="#e11d48" stroke="#fde047" strokeWidth="2.5" />
              <text x="235" y="119" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
                {activeStep === 3 ? "B⁻" : "B (3)"}
              </text>

              {/* Hole */}
              {activeStep >= 1 && (
                <g className={activeStep >= 2 ? "ptm-hole" : undefined}>
                  <circle cx="284" cy="114" r="10.5" fill="#0f172a" stroke="#fb7185" strokeWidth="2.6" strokeDasharray="3 2" />
                  <text x="284" y="118" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="800">+</text>
                </g>
              )}

              <text x="235" y="206" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                {activeStep === 3
                  ? "স্থির B⁻ আয়নের −1 ও হোলের +1 কাটাকাটি ⇒ চার্জ = ০ ✓"
                  : "গ্রহীতা মৌল (Acceptor): বোরন (B), অ্যালুমিনিয়াম (Al), গ্যালিয়াম (Ga)"}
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
