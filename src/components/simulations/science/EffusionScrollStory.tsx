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
    tag: "উচ্চ চাপে আবদ্ধ",
    title: "একটি বদ্ধ পাত্রে গ্যাস কণাগুলো খুব উচ্চ চাপে জমে আছে!",
    body: (
      <>
        একটি ফোলানো বেলুন বা রান্নার গ্যাস সিলিন্ডারের কথা ভাবো। এর ভেতরে প্রচুর
        গ্যাস কণা <strong>খুব চাপাচাপি করে (উচ্চ চাপে)</strong> আটকে রাখা
        আছে। কণাগুলো সারাক্ষণ ভেতরের দেয়ালে ধাক্কা দিচ্ছে আর বাইরে বেরিয়ে যাওয়ার
        পথ খুঁজছে!
      </>
    ),
    caption: "পাত্রের ভেতরে চাপ অনেক বেশি, বাইরে চাপ কম।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "সরু ছিদ্র তৈরি",
    title: "দেয়ালে হঠাৎ খুব ছোট একটি সরু ছিদ্র তৈরি হলো!",
    body: (
      <>
        এবার ধরো, আলপিনের খোঁচায় বেলুনের গায়ে বা সিলিন্ডারের ভালভে{" "}
        <strong>অত্যন্ত ছোট একটি সরু ছিদ্র</strong> তৈরি হলো। এখন উচ্চ চাপের
        কণাগুলোর সামনে বাইরে যাওয়ার একমাত্র রাস্তা হলো এই সরু ছিদ্রপথটি!
      </>
    ),
    caption: "নিঃসরণের জন্য একটি সরু ছিদ্রপথ থাকা আবশ্যক।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সজোরে বেরিয়ে আসা",
    title: "উচ্চ চাপের ধাক্কায় গ্যাস সরু ছিদ্র দিয়ে সজোরে বেরিয়ে আসে!",
    body: (
      <>
        ভেতরে চাপ বেশি আর বাইরে চাপ কম বলে কণাগুলো ধীরে ধীরে নয় — বরং{" "}
        <strong>সজোরে, তীব্র বেগে</strong> ওই সরু ছিদ্রপথ দিয়ে বাইরের দিকে ছুটে
        বেরোতে থাকে! ঠিক যেমন বেলুন ফুটো হলে “সোঁ সোঁ” শব্দ করে বাতাস বেরিয়ে
        আসে!
      </>
    ),
    caption: "উচ্চ চাপ → সরু ছিদ্র → নিম্ন চাপের দিকে সজোরে নির্গমন = নিঃসরণ!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "চাপ সমান হওয়া",
    title: "ভেতর ও বাইরের চাপ সমান না হওয়া পর্যন্ত বেরোতেই থাকে!",
    body: (
      <>
        যতক্ষণ ভেতরে চাপ বেশি থাকে, ততক্ষণ ছিদ্র দিয়ে গ্যাস বেরোতে থাকে। যেই
        মুহূর্তে ভেতর ও বাইরের চাপ সমান হয়ে যায়, তখন সজোরে বেরোনো থেমে যায়।
        ব্যাপন ও নিঃসরণের আসল পার্থক্য এটাই: <strong>ব্যাপন</strong> ঘটে নিজে
        থেকে খোলা জায়গায়, আর <strong>নিঃসরণ</strong> ঘটে উচ্চ চাপের কারণে{" "}
        <strong>সরু ছিদ্র দিয়ে সজোরে!</strong>
      </>
    ),
    caption: "উদাহরণ: ফোলানো বেলুন ফুটো হওয়া বা LPG গ্যাস সিলিন্ডার লিক হওয়া ✓",
  },
];

export function EffusionScrollStory() {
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
      gsap.to(".eff-inside", {
        x: (i) => (i % 2 === 0 ? 5 : -5),
        y: (i) => (i % 3 === 0 ? -5 : 5),
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        stagger: 0.04,
        ease: "sine.inOut",
      });

      if (activeStep === 2) {
        gsap.fromTo(
          ".eff-jet",
          { x: 0, opacity: 1 },
          {
            x: 155,
            opacity: 0.15,
            duration: 0.85,
            repeat: -1,
            stagger: 0.16,
            ease: "power1.in",
          }
        );
      } else if (activeStep === 3) {
        gsap.to(".eff-out", {
          x: (i) => (i % 2 === 0 ? 6 : -6),
          y: (i) => (i % 2 === 0 ? -4 : 4),
          duration: 1.0,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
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
  const insideDots: Array<[number, number]> =
    activeStep === 3
      ? [
          [78, 84], [128, 78], [164, 118], [92, 146], [142, 152],
        ]
      : [
          [74, 72], [104, 66], [136, 72], [168, 78],
          [82, 102], [116, 98], [148, 108], [176, 112],
          [76, 134], [110, 128], [142, 138], [172, 144],
          [92, 160], [130, 160],
        ];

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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-rose-600 sm:text-[11px] dark:text-rose-400">
                GSAP অ্যানিমেশন · নিঃসরণ (Effusion) · {current.badge}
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
              aria-label="নিঃসরণের ধাপে ধাপে স্ক্রল অ্যানিমেশন: উচ্চ চাপের গ্যাস সরু ছিদ্র দিয়ে সজোরে বাইরে বেরিয়ে আসছে"
            >
              <text x="235" y="26" textAnchor="middle" fill="#fecdd3" fontSize="11.8" fontWeight="700">
                {activeStep === 0 && "বদ্ধ পাত্রে উচ্চ চাপে ঠাসাঠাসি গ্যাস"}
                {activeStep === 1 && "দেয়ালে ছোট্ট একটি সরু ছিদ্র তৈরি হলো"}
                {activeStep === 2 && "উচ্চ চাপের কারণে সরু ছিদ্র দিয়ে সজোরে নির্গমন!"}
                {activeStep === 3 && "চাপ সমান হলেই সজোরে বেরোনো থেমে যায় ✓"}
              </text>

              {/* Left High-Pressure Tank */}
              <rect
                x="50"
                y="46"
                width="156"
                height="136"
                rx="12"
                fill="#0f172a"
                stroke="#f43f5e"
                strokeWidth="3"
              />
              {/* Pinhole opening on right wall of tank (Steps 1, 2, 3) */}
              {activeStep >= 1 ? (
                <g>
                  <rect x="200" y="102" width="12" height="24" fill="#020617" />
                  <text x="218" y="96" fill="#fda4af" fontSize="9.2" fontWeight="700">
                    সরু ছিদ্র
                  </text>
                </g>
              ) : null}

              {/* Pressure labels */}
              <text x="128" y="198" textAnchor="middle" fill={activeStep === 3 ? "#94a3b8" : "#fda4af"} fontSize="9.8" fontWeight="700">
                {activeStep === 3 ? "চাপ এখন সমান" : "উচ্চ চাপ (ভেতরে)"}
              </text>
              <text x="342" y="198" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontWeight="700">
                {activeStep === 3 ? "চাপ এখন সমান" : "নিম্ন চাপ (বাইরে)"}
              </text>

              {/* Particles inside tank */}
              {insideDots.map(([cx, cy], i) => (
                <circle
                  key={`in-${i}`}
                  className="eff-inside"
                  cx={cx}
                  cy={cy}
                  r="6.8"
                  fill="#fb7185"
                  stroke="#ffe4e6"
                  strokeWidth="1"
                />
              ))}

              {/* Step 2: Jet of particles shooting straight through the pinhole */}
              {activeStep === 2 ? (
                <g>
                  <line x1="214" y1="114" x2="365" y2="114" stroke="#f43f5e" strokeWidth="2" strokeDasharray="6 5" opacity="0.5" />
                  {[0, 1, 2, 3, 4].map((i) => (
                    <circle
                      key={`jet-${i}`}
                      className="eff-jet"
                      cx={208}
                      cy={114 + (i % 2 === 0 ? -3 : 3)}
                      r="6.5"
                      fill="#fde047"
                      stroke="#f43f5e"
                      strokeWidth="1.2"
                    />
                  ))}
                  <text x="315" y="142" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                    সজোরে বেরোচ্ছে →
                  </text>
                </g>
              ) : null}

              {/* Step 3: Balanced particles outside */}
              {activeStep === 3
                ? [
                    [272, 78], [328, 74], [386, 86],
                    [288, 120], [348, 118], [404, 126],
                    [278, 158], [342, 156], [392, 154],
                  ].map(([cx, cy], i) => (
                    <circle
                      key={`out-${i}`}
                      className="eff-out"
                      cx={cx}
                      cy={cy}
                      r="6.8"
                      fill="#fb7185"
                      stroke="#ffe4e6"
                      strokeWidth="1"
                    />
                  ))
                : null}

              <text x="235" y="214" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontWeight="600">
                {activeStep === 0 && "বেলুন বা LPG সিলিন্ডারের ভেতরের অবস্থা"}
                {activeStep === 1 && "ছিদ্রপথটি অতি ক্ষুদ্র — এটাই নিঃসরণের মূল শর্ত"}
                {activeStep === 2 && "বেলুন ফুটো হলে যেভাবে “সোঁ সোঁ” শব্দে বাতাস বেরোয়!"}
                {activeStep === 3 && "উচ্চ চাপ → নিম্ন চাপ = নিঃসরণ সম্পন্ন"}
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
