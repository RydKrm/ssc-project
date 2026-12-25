"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface EtfStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: EtfStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "একটি তারের অংশ",
    title: "বিদ্যুৎ প্রবাহ মানেই চলমান চার্জ — যার চারপাশে ক্ষুদ্র চুম্বক ক্ষেত্র!",
    body: (
      <>
        তারের ভেতর দিয়ে যখন বিদ্যুৎ চলে, তখন আসলে অসংখ্য ইলেকট্রন একদিকে ছুটে
        চলে। চলমান চার্জের এই গতির কারণেই তারটির প্রতিটি ছোট্ট অংশের চারপাশে
        একটি ক্ষুদ্র <strong>বৃত্তাকার চৌম্বক ক্ষেত্র</strong> জন্ম নেয় — ঠিক
        যেমন নৌকা চললে পানিতে ঢেউ তৈরি হয়। তবে একা একটি সোজা তারের এই ক্ষেত্রটি
        চারদিকে ছড়িয়ে পড়ে বলে খুব দুর্বল হয়।
      </>
    ),
    caption: "সোজা তারের চারপাশে ক্ষুদ্র বৃত্তাকার ক্ষেত্র — একা থাকলে দুর্বল।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "একটি বৃত্তাকার লুপ",
    title: "তারটিকে গোল করে বাঁকালেই মাঝখানের ক্ষেত্রগুলো যোগ হয়ে যায়!",
    body: (
      <>
        এবার ওই তারটিকে একটি <strong>গোল আংটির (Loop)</strong> মতো বাঁকিয়ে
        ফেলো! ডান হাতের বুড়ো আঙুলের নিয়ম মিলিয়ে দেখলেই অবাক হবে — লুপের বাম
        পাশের বলরেখাগুলো মাঝখানে যেদিকে ঢুকছে, ডান পাশের বলরেখাগুলোও ঠিক{" "}
        <strong>একই দিকে</strong> ঢুকছে! অর্থাৎ গোল লুপের <strong>কেন্দ্রে</strong>{" "}
        সব দিকের ক্ষেত্র পরস্পরকে বাতিল না করে বরং <strong>যোগ হয়ে শক্তিশালী</strong>{" "}
        হয়ে ওঠে!
      </>
    ),
    caption: "বৃত্তাকার লুপে সব দিকের বলরেখা কেন্দ্রে একই দিকে এসে যোগ হয় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "একাধিক পাক (কয়েল)",
    title: "শত শত লুপ একসাথে সাজালে তৈরি হয় সুষম ও প্রবল ক্ষেত্র!",
    body: (
      <>
        এমন একটি লুপের বদলে যদি ১০০টি লুপ স্প্রিংয়ের মতো পরপর সাজিয়ে দেওয়া হয়
        (<strong>সলিনয়েড</strong>), তবে প্রতি পাকের ভেতরের চৌম্বক ক্ষেত্র
        একের পর এক যোগ হয়ে কয়েলের ভেতর দিয়ে সোজা ও অত্যন্ত{" "}
        <strong>শক্তিশালী সুষম ক্ষেত্র</strong> তৈরি করে। অন্যদিকে দুই পাকের
        মাঝখানের বাইরের বিপরীত ক্ষেত্রগুলো পরস্পরকে কাটাকাটি করে দুর্বল হয়ে
        যায়!
      </>
    ),
    caption: "একাধিক পাক ⇒ ভেতরের ক্ষেত্র যোগ হয়ে বহুগুণ বড় হয়, বাইরে অনেকটা কমে যায় ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "নরম লোহার জাদু",
    title: "নরম লোহার মজ্জা ক্ষেত্রটিকে কয়েক শত গুণ ঘন করে তোলে!",
    body: (
      <>
        সবশেষ ও সবচেয়ে চমৎকার ধাপ: কয়েলটির ফাঁকা ভেতরে একটি{" "}
        <strong>নরম লোহার দণ্ড (Soft Iron Core)</strong> ঢুকিয়ে দাও! কয়েলের
        তৈরি চৌম্বক ক্ষেত্রটি লোহার ভেতরে থাকা অসংখ্য এলোমেলো{" "}
        <strong>ডোমেইনকে</strong> মুহূর্তেই একই দিকে সারিবদ্ধ করে ফেলে। তখন
        কয়েলের নিজের ক্ষেত্রের সাথে লোহার সারিবদ্ধ ডোমেইনগুলোর ক্ষেত্রও যুক্ত
        হয়ে মোট চৌম্বক ক্ষেত্রকে <strong>কয়েক শত গুণ</strong> বেশি শক্তিশালী
        করে তোলে!
      </>
    ),
    caption: "কয়েলের ক্ষেত্র + লোহার সারিবদ্ধ ডোমেইন = প্রবল তাড়িতচুম্বক ক্ষেত্র ✓",
  },
];

export function ElectricityToMagnetFieldScrollStory() {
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

      const flows = root.querySelectorAll<SVGElement>(".etf-flow");
      if (flows.length > 0) {
        tlRef.current = gsap.timeline({ repeat: -1 }).to(flows, {
          strokeDashoffset: -30,
          duration: 1.5,
          ease: "none",
        });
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
      data-electricity-to-magnet-field-story="true"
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
                GSAP অ্যানিমেশন · বিদ্যুৎ থেকে চুম্বক ক্ষেত্র · {current.badge}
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
              aria-label="একটি সোজা তার থেকে বৃত্তাকার লুপ, সলিনয়েড ও নরম লোহার মজ্জা যোগ করে কীভাবে শক্তিশালী চৌম্বক ক্ষেত্র তৈরি করা হয়"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    ধাপ ১: সোজা তারে প্রবাহ → চারপাশে বৃত্তাকার ক্ষেত্র (দুর্বল)
                  </text>
                  <ellipse cx="235" cy="116" rx="56" ry="20" fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="8 5" className="etf-flow" />
                  <ellipse cx="235" cy="116" rx="102" ry="34" fill="none" stroke="#0284c7" strokeWidth="1.8" strokeDasharray="8 5" className="etf-flow" />
                  <line x1="235" y1="48" x2="235" y2="180" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
                  <polygon points="235,40 227,54 243,54" fill="#fde047" />
                  <text x="262" y="56" fill="#fde047" fontSize="11" fontWeight="800">I ↑</text>
                  <text x="235" y="200" textAnchor="middle" fill="#94a3b8" fontSize="9.8">
                    ক্ষেত্রটি চারদিকে ছড়িয়ে পড়ে → একক সোজা তারে শক্তি কম
                  </text>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    ধাপ ২: বৃত্তাকার লুপের ভেতরে সব বলরেখা একই দিকে যোগ হয়!
                  </text>
                  {/* Circular wire loop */}
                  <ellipse cx="235" cy="114" rx="84" ry="56" fill="none" stroke="#f59e0b" strokeWidth="6" />
                  {/* Field lines passing straight through the center */}
                  {[94, 114, 134].map((ly) => (
                    <line key={ly} x1="120" y1={ly} x2="350" y2={ly} stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="9 5" className="etf-flow" />
                  ))}
                  <polygon points="358,114 344,106 344,122" fill="#38bdf8" />
                  <text x="235" y="198" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">
                    লুপের বাম ও ডান অংশের ক্ষেত্র মাঝখানে একত্রে শক্তিশালী হয় ✓
                  </text>
                </g>
              )}

              {(activeStep === 2 || activeStep === 3) && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill={activeStep === 3 ? "#86efac" : "#bae6fd"} fontSize="11.2" fontWeight="700">
                    {activeStep === 2
                      ? "ধাপ ৩: অনেক পাক (সলিনয়েড) → ভেতরে সুষম ও শক্তিশালী ক্ষেত্র"
                      : "ধাপ ৪: নরম লোহার মজ্জা → ক্ষেত্র কয়েক শত গুণ শক্তিশালী ✓"}
                  </text>
                  <ellipse cx="235" cy="114" rx="176" ry="60" fill="none" stroke={activeStep === 3 ? "#4ade80" : "#38bdf8"} strokeWidth="1.8" strokeDasharray="9 5" className="etf-flow" />
                  {activeStep === 3 && (
                    <rect x="116" y="92" width="238" height="44" rx="6" fill="#334155" stroke="#4ade80" strokeWidth="2.6" />
                  )}
                  {(activeStep === 3 ? [100, 110, 118, 128] : [104, 114, 124]).map((ly) => (
                    <line
                      key={ly}
                      x1="98"
                      y1={ly}
                      x2="372"
                      y2={ly}
                      stroke={activeStep === 3 ? "#4ade80" : "#7dd3fc"}
                      strokeWidth={activeStep === 3 ? "2.6" : "2"}
                      strokeDasharray="10 5"
                      className="etf-flow"
                    />
                  ))}
                  {[142, 172, 202, 232, 262, 292, 322].map((cx, i) => (
                    <ellipse key={i} cx={cx} cy="114" rx="11" ry="30" fill="none" stroke="#f59e0b" strokeWidth="3.4" />
                  ))}
                  <text x="80" y="119" textAnchor="middle" fill="#93c5fd" fontSize="15" fontWeight="800">S</text>
                  <text x="390" y="119" textAnchor="middle" fill="#fda4af" fontSize="15" fontWeight="800">N</text>
                  <text x="235" y="198" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontWeight="700">
                    {activeStep === 2
                      ? "প্রতি পাকের বলরেখা যোগ হয়ে সুষম S → N ক্ষেত্র তৈরি করে"
                      : "লোহার সারিবদ্ধ ডোমেইন + কয়েলের ক্ষেত্র = প্রবল তাড়িতচুম্বক ✓"}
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
