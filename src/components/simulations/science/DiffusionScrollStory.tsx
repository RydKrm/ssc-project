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
    tag: "শুরুতে এক জায়গায় ঘন",
    title: "এক কোণে অনেকগুলো কণা ঘন হয়ে জমে আছে!",
    body: (
      <>
        ধরো ঘরের এক কোণে তুমি একটু <strong>পারফিউম স্প্রে</strong> করলে, অথবা
        এক গ্লাস স্থির পানিতে এক ফোঁটা <strong>কালি</strong> ফেললে। একদম শুরুতে
        সুগন্ধ বা কালির সব কণাই কেবল ওই একটি জায়গায় খুব{" "}
        <strong>ঘন হয়ে</strong> জমে থাকে — ঘরের বাকি অংশে তখনো একটি কণাও
        পৌঁছায়নি।
      </>
    ),
    caption: "শুরুতে এক পাশে ঘনত্ব অনেক বেশি, অন্য পাশে প্রায় শূন্য।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "কণাগুলোর নিজস্ব গতি",
    title: "কেউ ধাক্কা না দিলেও কণাগুলো নিজেরাই নড়তে থাকে!",
    body: (
      <>
        তুমি বাতাসকে হাত দিয়ে নাড়াওনি, গ্লাসের পানিও চামচ দিয়ে ঘোরোনি। তবুও
        কণাগুলো স্থির বসে থাকে না! প্রতিটি কণারই নিজস্ব গতি থাকায় তারা একে
        অপরের সাথে ধাক্কা খেতে খেতে <strong>খালি জায়গার দিকে</strong> এগোতে
        শুরু করে।
      </>
    ),
    caption: "কোনো চাপ বা ছিদ্র ছাড়াই কণাগুলো নিজস্ব গতিতে ছড়ানো শুরু করে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বেশি থেকে কমের দিকে",
    title: "ঘন জায়গা থেকে ফাঁকা জায়গার দিকে ধীরে ধীরে ছড়িয়ে পড়ে!",
    body: (
      <>
        যে পাশে কণার ভিড় বেশি, সেখান থেকে কণাগুলো ক্রমাগত যে পাশে ভিড় কম সেই
        দিকে যেতে থাকে। তাই কিছুক্ষণের মধ্যেই ঘরের মাঝখানেও পারফিউমের গন্ধ
        পাওয়া যায়, অথবা গ্লাসের অর্ধেক পানি কালির রঙে হালকা নীল হয়ে যায়।
      </>
    ),
    caption: "বেশি ঘনত্বের জায়গা → কম ঘনত্বের জায়গার দিকে স্বতঃস্ফূর্ত চলাচল।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সমানভাবে মিশে যাওয়া",
    title: "পুরো জায়গায় সমানভাবে ছড়িয়ে পড়াই হলো ব্যাপন!",
    body: (
      <>
        অল্প কিছুক্ষণের মধ্যেই কণাগুলো ঘরের বা গ্লাসের{" "}
        <strong>সব জায়গায় সমানভাবে</strong> ছড়িয়ে পড়ে। এখন ঘরের যে কোণেই
        দাঁড়াও না কেন, প্রায় একই গন্ধ পাবে! কোনো চাপ বা জোর ছাড়াই কণাগুলোর এই
        নিজে থেকে ছড়িয়ে পড়াকেই বলে <strong>ব্যাপন (Diffusion)</strong>।
      </>
    ),
    caption: "সমান ঘনত্ব তৈরি হলেও কণাগুলো থামে না — অবিরাম এলোমেলো ছুটতে থাকে ✓",
  },
];

export function DiffusionScrollStory() {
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
      gsap.to(".diff-dot", {
        x: (i) => (i % 2 === 0 ? 7 : -7),
        y: (i) => (i % 3 === 0 ? -6 : 6),
        duration: 1.0,
        repeat: -1,
        yoyo: true,
        stagger: 0.06,
        ease: "sine.inOut",
      });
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

  // Particle coordinates per step (12 particles clearly spreading left -> all over)
  const positions: Array<[number, number]> =
    activeStep === 0
      ? [
          [72, 74], [96, 66], [116, 84], [80, 102],
          [104, 112], [68, 128], [92, 138], [118, 128],
          [78, 158], [106, 156], [128, 100], [64, 96],
        ]
      : activeStep === 1
        ? [
            [80, 72], [118, 66], [156, 88], [88, 106],
            [132, 116], [76, 136], [114, 148], [164, 130],
            [94, 166], [148, 160], [182, 102], [108, 90],
          ]
        : activeStep === 2
          ? [
              [82, 72], [144, 68], [218, 86], [106, 108],
              [176, 118], [88, 148], [162, 158], [254, 128],
              [298, 84], [276, 156], [202, 138], [128, 134],
            ]
          : [
              [78, 72], [168, 68], [272, 74], [374, 72],
              [96, 116], [198, 112], [308, 118], [398, 114],
              [84, 162], [186, 160], [292, 164], [388, 160],
            ];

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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-cyan-600 sm:text-[11px] dark:text-cyan-400">
                GSAP অ্যানিমেশন · ব্যাপন (Diffusion) · {current.badge}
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
              aria-label="ব্যাপনের ধাপে ধাপে স্ক্রল অ্যানিমেশন: কণাগুলো বেশি ঘনত্ব থেকে কম ঘনত্বের দিকে সমানভাবে ছড়িয়ে পড়ছে"
            >
              <text x="235" y="26" textAnchor="middle" fill="#a5f3fc" fontSize="11.8" fontWeight="700">
                {activeStep === 0 && "শুরুতে সব কণা এক কোণে ঘন হয়ে আছে"}
                {activeStep === 1 && "কণাগুলো নিজস্ব গতিতে খালি জায়গার দিকে এগোচ্ছে"}
                {activeStep === 2 && "বেশি ঘনত্ব → কম ঘনত্বের দিকে ছড়িয়ে পড়ছে"}
                {activeStep === 3 && "পুরো জায়গায় সমানভাবে ছড়িয়ে পড়েছে (ব্যাপন সম্পন্ন ✓)"}
              </text>

              {/* Open room / beaker */}
              <rect x="42" y="46" width="386" height="140" rx="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.2" />

              {/* Subtle density shading on left when not yet uniform */}
              {activeStep < 3 ? (
                <rect
                  x="44"
                  y="48"
                  width={activeStep === 0 ? 105 : activeStep === 1 ? 165 : 265}
                  height="136"
                  rx="10"
                  fill="#06b6d4"
                  fillOpacity={activeStep === 0 ? 0.16 : activeStep === 1 ? 0.12 : 0.08}
                />
              ) : (
                <rect
                  x="44"
                  y="48"
                  width="382"
                  height="136"
                  rx="10"
                  fill="#06b6d4"
                  fillOpacity="0.06"
                />
              )}

              {/* Spread direction arrows during middle steps */}
              {(activeStep === 1 || activeStep === 2) && (
                <g opacity="0.85">
                  <line x1="158" y1="116" x2="226" y2="116" stroke="#67e8f9" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 4" />
                  <polygon points="234,116 222,109 222,123" fill="#67e8f9" />
                  <text x="196" y="102" textAnchor="middle" fill="#a5f3fc" fontSize="9.5" fontWeight="700">
                    ফাঁকা দিকে
                  </text>
                </g>
              )}

              {/* Particles */}
              {positions.map(([cx, cy], i) => (
                <circle
                  key={i}
                  className="diff-dot"
                  cx={cx}
                  cy={cy}
                  r="8"
                  fill="#22d3ee"
                  stroke="#cffafe"
                  strokeWidth="1.2"
                />
              ))}

              <text x="235" y="206" textAnchor="middle" fill="#67e8f9" fontSize="10" fontWeight="600">
                {activeStep === 0 && "বাম পাশে ঘনত্ব বেশি · ডান পাশে ফাঁকা"}
                {activeStep === 1 && "কোনো চাপ বা ছিদ্র নেই — শুধু নিজস্ব গতির খেলা"}
                {activeStep === 2 && "উদাহরণ: ঘরে পারফিউমের গন্ধ বা পানিতে কালির ছড়িয়ে পড়া"}
                {activeStep === 3 && "সব জায়গায় সমান ঘনত্ব তৈরি হয়েছে!"}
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
