"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface NStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: NStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "শুরুর অবস্থা",
    title: "বিশুদ্ধ সিলিকন (Si) স্ফটিক: প্রতিটি পরমাণুর ৪টি ইলেকট্রন",
    body: (
      <>
        শুরুতে আমাদের কাছে আছে একদম বিশুদ্ধ <strong>সিলিকন (Si)</strong>{" "}
        স্ফটিক। প্রতিটি সিলিকন পরমাণুর শেষ কক্ষপথে <strong>৪টি</strong> ইলেকট্রন
        থাকে — ফলে পাশের ৪টি পরমাণুর সাথে মিলে চারপাশে নিখুঁত{" "}
        <strong>৪টি সমযোজী বন্ধন</strong> গড়ে ওঠে এবং সবাই মিলে ৮টি ইলেকট্রনের
        স্থিতিশীল অষ্টক পূর্ণ করে।
      </>
    ),
    caption: "বিশুদ্ধ Si স্ফটিক: ৪টি সমযোজী বন্ধন পূর্ণ → সাধারণত মুক্ত ইলেকট্রন খুব কম।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "পঞ্চযোজী প্রতিস্থাপন",
    title: "১টি সিলিকন সরিয়ে ১টি ফসফরাস (P) পরমাণু বসানো হলো!",
    body: (
      <>
        এবার ডোপিংয়ের মাধ্যমে একটি সিলিকন পরমাণুর জায়গায় বসানো হলো{" "}
        <strong>পঞ্চযোজী</strong> মৌল — যেমন <strong>ফসফরাস (P)</strong> (বা
        আর্সেনিক As / অ্যান্টিমনি Sb), যার শেষ কক্ষপথে <strong>৫টি</strong>{" "}
        ইলেকট্রন আছে! এর মধ্যে <strong>৪টি ইলেকট্রন</strong> পাশের ৪টি
        সিলিকন পরমাণুর সাথে অনায়াসে সমযোজী বন্ধন তৈরি করে ফেলে।
      </>
    ),
    caption: "ফসফরাসের (P) ৪টি ইলেকট্রন বন্ধনে লাগে — ১টি ইলেকট্রন অতিরিক্ত থেকে যায়!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "৫ম ইলেকট্রনের মুক্তি!",
    title: "সামান্য তাপশক্তিতেই ৫ম ইলেকট্রনটি মুক্ত হয়ে ঘুরে বেড়ায়!",
    body: (
      <>
        ওই অতিরিক্ত <strong>৫ম ইলেকট্রনটি</strong> কোনো বন্ধনে আটকা নয় — তাই
        ঘরের সাধারণ তাপমাত্রার সামান্য শক্তি পেলেই (সিলিকনে মাত্র{" "}
        <span className="font-mono text-[0.92em]">≈ 0.045 eV</span>, যেখানে
        সিলিকনের বন্ধন ভাঙতে লাগে{" "}
        <span className="font-mono text-[0.92em]">1.1 eV</span>!) সেটি
        ফসফরাস থেকে ছুটে বেরিয়ে গিয়ে <strong>মুক্ত ইলেকট্রন</strong> হয়ে যায়!
      </>
    ),
    caption: "মাত্র ~0.045 eV শক্তিতেই ৫ম ইলেকট্রন মুক্ত → পরিবাহিতা লক্ষ গুণ বাড়ে ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "স্থির P⁺ আয়ন ও নিরপেক্ষতা",
    title: "স্থির P⁺ আয়ন + মুক্ত e⁻ = সামগ্রিকভাবে সম্পূর্ণ নিরপেক্ষ!",
    body: (
      <>
        একটি ইলেকট্রন ছেড়ে দেওয়ায় ফসফরাস পরমাণুটি নিজেই হয়ে যায় একটি{" "}
        <strong>স্থির ধনাত্মক দাতা আয়ন (P⁺)</strong> — যেটি স্ফটিকের জায়গা
        ছেড়ে নড়তে পারে না। আর মুক্ত ইলেকট্রনটি (<strong>e⁻</strong>) সারা
        স্ফটিকে ঘুরে বিদ্যুৎ বহন করে! খেয়াল করো: প্রতিটি <strong>P⁺</strong>{" "}
        আয়নের সাথে একটি <strong>e⁻</strong> আছে — তাই পুরো n-টাইপ টুকরোটির{" "}
        <strong>নিট চার্জ শূন্য (নিরপেক্ষ)</strong>!
      </>
    ),
    caption: "P⁺ (স্থির আয়ন) + e⁻ (মুক্ত বাহক) ⇒ নিট চার্জ = ০ · সংখ্যাগরিষ্ঠ = e⁻ ✓",
  },
];

export function NTypeMakingScrollStory() {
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
        const e = root.querySelector<SVGGElement>(".ntm-free-e");
        if (e) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .fromTo(e, { x: 0, y: 0 }, { x: 90, y: -26, duration: 1.4, ease: "sine.inOut" });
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
      data-n-type-making-story="true"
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
                GSAP অ্যানিমেশন · n-টাইপ তৈরি · {current.badge}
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
              aria-label="সিলিকন স্ফটিকে ফসফরাস পরমাণু বসিয়ে কীভাবে n-টাইপ সেমিকন্ডাক্টর ও মুক্ত ইলেকট্রন তৈরি হয়"
            >
              <text x="235" y="24" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="700">
                {activeStep === 0 && "বিশুদ্ধ সিলিকন: ৪টি সমযোজী বন্ধন পূর্ণ"}
                {activeStep === 1 && "ফসফরাস (P): ৪টি বন্ধন গড়ে ৫ম ইলেকট্রন অতিরিক্ত!"}
                {activeStep === 2 && "মাত্র ০.০৪৫ eV তাপে ৫ম ইলেকট্রন মুক্ত হয়ে ছোটে!"}
                {activeStep === 3 && "স্থির P⁺ আয়ন + মুক্ত e⁻ ⇒ নিট চার্জ শূন্য (নিরপেক্ষ ✓)"}
              </text>

              {/* 4 neighbor Si atoms */}
              {[[136, 114], [334, 114], [235, 58], [235, 170]].map(([cx, cy], i) => (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="20" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                  <text x={cx} y={cy + 5} textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="800">Si</text>
                </g>
              ))}
              {/* 4 Covalent bonds */}
              <line x1="156" y1="114" x2="213" y2="114" stroke="#38bdf8" strokeWidth="3.8" />
              <line x1="257" y1="114" x2="314" y2="114" stroke="#38bdf8" strokeWidth="3.8" />
              <line x1="235" y1="78" x2="235" y2="92" stroke="#38bdf8" strokeWidth="3.8" />
              <line x1="235" y1="136" x2="235" y2="150" stroke="#38bdf8" strokeWidth="3.8" />

              {/* Center atom */}
              <circle
                cx="235"
                cy="114"
                r="22"
                fill={activeStep === 0 ? "#1e293b" : "#0284c7"}
                stroke={activeStep === 0 ? "#38bdf8" : "#fde047"}
                strokeWidth="2.5"
              />
              <text x="235" y="119" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
                {activeStep === 0 ? "Si" : activeStep === 3 ? "P⁺" : "P (5)"}
              </text>

              {/* 5th Electron */}
              {activeStep === 1 && (
                <g>
                  <circle cx="268" cy="84" r="9.5" fill="#fde047" stroke="#0f172a" strokeWidth="1.5" />
                  <text x="268" y="88" textAnchor="middle" fill="#0f172a" fontSize="9.5" fontWeight="800">e⁻</text>
                  <text x="334" y="76" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontWeight="700">৫ম ইলেকট্রন</text>
                </g>
              )}

              {(activeStep === 2 || activeStep === 3) && (
                <g className="ntm-free-e">
                  <circle cx="272" cy="84" r="9.5" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.8" />
                  <text x="272" y="88" textAnchor="middle" fill="#082f49" fontSize="9.5" fontWeight="800">e⁻</text>
                </g>
              )}

              <text x="235" y="206" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                {activeStep === 3
                  ? "স্থির P⁺ আয়নের +1 ও মুক্ত ইলেকট্রনের −1 কাটাকাটি ⇒ চার্জ = ০ ✓"
                  : "দাতা মৌল (Donor): ফসফরাস (P), আর্সেনিক (As), অ্যান্টিমনি (Sb)"}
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
