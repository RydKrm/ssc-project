"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface VdgStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: VdgStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "গঠন",
    title: "ভ্যান ডি গ্রাফ মেশিনের মূল অংশগুলো",
    body: (
      <>
        ১৯৩১ সালে বিজ্ঞানী রবার্ট ভ্যান ডি গ্রাফ অতি উচ্চ বিভব (লক্ষ লক্ষ ভোল্ট)
        তৈরি করার জন্য এই অসাধারণ যন্ত্রটি উদ্ভাবন করেন। এর একদম ওপরে একটি
        অন্তরক স্তম্ভের (যাতে চার্জ মাটিতে পালিয়ে যেতে না পারে) ওপর বসানো থাকে
        একটি বড় ফাঁপা মসৃণ <strong>ধাতব গোলক (Dome)</strong>। স্তম্ভটির নিচে ও
        ওপরে থাকে দুটি ঘূর্ণায়মান <strong>পুলি</strong>, যাদের ওপর দিয়ে একটা
        <strong>অন্তরক রাবার বেল্ট</strong> লাগাতার ঘুরতে থাকে (একটি মোটরের
        সাহায্যে)। আর বেল্টের খুব কাছে নিচে ও ওপরে বসানো থাকে দুটি সূচালো দাঁতযুক্ত
        ধাতব চিরুনি বা <strong>ব্রাশ (Comb)</strong>।
      </>
    ),
    caption: "অন্তরক স্তম্ভ + ফাঁপা ধাতব গোলক + রাবার বেল্ট + নিচের ও ওপরের চিরুনি।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চার্জ তৈরি",
    title: "নিচের চিরুনি থেকে বেল্টে (+) চার্জ স্প্রে করা হয়",
    body: (
      <>
        যন্ত্রের নিচের সূচালো ধাতব চিরুনিটিকে একটি সাধারণ উচ্চ-ভোল্টেজ উৎস
        (যেমন কয়েক হাজার ভোল্টের ডিসি সাপ্লাই) থেকে{" "}
        <strong>ধনাত্মক (+) চার্জ</strong> দেওয়া হয়। যেকোনো পরিবাহীর সূচালো
        অগ্রভাগে তড়িৎ ক্ষেত্র অসম্ভব শক্তিশালী হয়ে ওঠে — ফলে চিরুনির দাঁতের
        চারপাশের বাতাস আয়নিত হয়ে যায় (একে <strong>করোনাক্ষরণ</strong> বলে)।
        এর ফলে ধনাত্মক (+) চার্জ যেন &ldquo;স্প্রে&rdquo; করার মতো করে ঠিক
        সামনে দিয়ে চলতে থাকা <strong>অন্তরক রাবার বেল্টের</strong> পৃষ্ঠে উঠে
        এসে আটকে যায়।
      </>
    ),
    caption: "সূচালো অগ্রভাগ থেকে করোনাক্ষরণে (+) চার্জ অন্তরক বেল্টে লেগে যায়।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "চার্জ পরিবহন",
    title: "ঘূর্ণায়মান বেল্ট চার্জকে ধাতব গোলকের ভেতরে বয়ে নিয়ে যায়",
    body: (
      <>
        নিচের মোটরটি চালু থাকলে রাবার বেল্টটি নিচ থেকে ক্রমাগত ওপরে উঠতে থাকে
        এবং কনভেয়ার বেল্টের মতো করে গায়ে লেগে থাকা <strong>(+) চার্জগুলোকে</strong>{" "}
        সরাসরি ওপরের <strong>ফাঁপা ধাতব গোলকের ভেতরে</strong> পৌঁছে দেয়। এখানে
        বেল্টটি <strong>অন্তরক</strong> (রাবার) হওয়াটা খুব গুরুত্বপূর্ণ — কারণ
        বেল্ট যদি ধাতব হতো তবে চার্জগুলো বেল্ট বেয়েই নিচে নেমে আসত এবং ওপরে জমা
        হতে পারত না! অন্তরক হওয়ার কারণে চার্জগুলো বেল্টের সাথেই ওপরে উঠে যেতে
        বাধ্য হয়।
      </>
    ),
    caption: "অন্তরক বেল্ট (+) চার্জগুলোকে ওপরে ধাতব গোলকের ভেতরে পৌঁছে দেয় ↑",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লক্ষ ভোল্ট!",
    title: "বাইরের পৃষ্ঠে চার্জ জমে লক্ষ লক্ষ ভোল্ট বিভব তৈরি হয়!",
    body: (
      <>
        বেল্টটি যখন ওপরে ধাতব গোলকের ভেতরে পৌঁছায়, তখন ভেতরে বসানো ওপরের
        সূচালো চিরুনিটি বেল্ট থেকে <strong>(+) চার্জগুলো</strong> টেনে নিয়ে
        ফাঁপা ধাতব গোলকের সাথে যুক্ত করে দেয়। এখানে স্থির বিদ্যুতের একটি চমৎকার
        নিয়ম কাজ করে — যেকোনো ফাঁপা পরিবাহীতে চার্জ দিলে পারস্পরিক বিকর্ষণে তা
        ভেতরে না থেকে <strong>সরাসরি বাইরের পৃষ্ঠে</strong> চলে যায়! তাই
        গোলকের ভেতরটি সবসময় চার্জ-শূন্য থাকে এবং নিচ থেকে বেল্ট বারবার নতুন
        চার্জ এনে জমাতে পারে। এভাবে জমতে জমতে গোলকের বাইরে{" "}
        <strong>লক্ষ লক্ষ ভোল্ট (১০⁵–১০⁷ V)</strong> বিভব তৈরি হয় এবং কাছে
        কোনো বস্তু আনলে বাতাস চিরে উজ্জ্বল <strong>স্পার্ক</strong> লাফ দিয়ে
        ওঠে! বিজ্ঞান গবেষণায় পরমাণুর কণাকে প্রচণ্ড গতি দেওয়ার (কণা ত্বরক) কাজে
        এবং ক্লাসরুমে মজার পরীক্ষায় (গোলকে হাত রাখলে প্রতিটি চুল সমধর্মী চার্জের
        বিকর্ষণে খাড়া হয়ে যাওয়া!) এটি ব্যবহৃত হয়।
      </>
    ),
    caption: "সব (+) চার্জ গোলকের বাইরে জমা হয় → লক্ষ লক্ষ ভোল্ট বিভব ও স্পার্ক ✓",
  },
];

export function VanDeGraaffScrollStory() {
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
      const charges = root.querySelectorAll<SVGTextElement>(".vdg-belt-plus");
      if (!charges.length || activeStep < 1) return;

      const sim = { t: 0 };
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 3.2,
        duration: 3.2,
        ease: "none",
        onUpdate: () => {
          charges.forEach((el, i) => {
            const p = (sim.t * 0.45 + i * 0.25) % 1;
            const y = 186 - p * 116;
            el.setAttribute("y", y.toFixed(1));
          });
        },
      });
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
      data-vdg-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · ভ্যান ডি গ্রাফ মেশিন (উপকারী ব্যবহার)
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
              viewBox="0 0 470 228"
              className="h-auto w-full"
              role="img"
              aria-label="ভ্যান ডি গ্রাফ জেনারেটরের গঠন এবং লক্ষ লক্ষ ভোল্ট স্থির চার্জ তৈরির প্রক্রিয়া"
            >
              {/* Insulating column */}
              <rect x="206" y="96" width="58" height="106" fill="#0f172a" stroke="#64748b" strokeWidth="1.5" />

              {/* Rubber belt */}
              <rect x="220" y="66" width="30" height="128" rx="14" fill="none" stroke="#94a3b8" strokeWidth="4" />

              {/* Pulleys */}
              <circle cx="235" cy="74" r="10" fill="#334155" stroke="#cbd5e1" strokeWidth="1.5" />
              <circle cx="235" cy="186" r="10" fill="#334155" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* Hollow metal dome */}
              <circle
                cx="235"
                cy="68"
                r="42"
                fill={activeStep === 3 ? "#881337" : "#334155"}
                fillOpacity="0.45"
                stroke={activeStep === 3 ? "#fb7185" : "#cbd5e1"}
                strokeWidth="3"
              />

              {/* Lower & Upper pointed combs */}
              <polygon points="184,186 216,182 216,190" fill="#fde047" />
              <polygon points="282,74 252,70 252,78" fill="#fde047" />

              {/* Moving + charges climbing the left side of the belt */}
              {activeStep >= 1 &&
                [0, 1, 2, 3].map((i) => (
                  <text
                    key={i}
                    className="vdg-belt-plus"
                    x="217"
                    y="160"
                    textAnchor="middle"
                    fill="#fb7185"
                    fontSize="13"
                    fontWeight="800"
                  >
                    +
                  </text>
                ))}

              {/* Outer surface + charges on Step 3 */}
              {activeStep === 3 && (
                <g fontSize="14" fontWeight="800" textAnchor="middle" fill="#fda4af">
                  <text x="235" y="21">+</text>
                  <text x="192" y="42">+</text>
                  <text x="278" y="42">+</text>
                  <text x="184" y="74">+</text>
                  <text x="286" y="74">+</text>
                  <text x="196" y="102">+</text>
                  <text x="274" y="102">+</text>
                  {/* Electric spark bolt */}
                  <path d="M 284 56 L 314 48 L 304 62 L 338 54" fill="none" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="384" y="60" fill="#fef08a" fontSize="10" fontWeight="700">লক্ষ ভোল্ট স্পার্ক!</text>
                </g>
              )}

              {/* Labels */}
              <text x="172" y="189" textAnchor="end" fill="#fde047" fontSize="9.2" fontWeight="700">
                নিচের চিরুনি (+) →
              </text>
              <text x="292" y="78" fill="#fde047" fontSize="9.2" fontWeight="700">
                ← ওপরের চিরুনি
              </text>
              <text x="150" y="64" textAnchor="end" fill="#e2e8f0" fontSize="9.5" fontWeight="700">
                ধাতব গোলক →
              </text>
              <text x="235" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="600">
                {activeStep === 3
                  ? "সব চার্জ বাইরের পৃষ্ঠে জমা → ১০⁵–১০⁷ ভোল্ট বিভব ✓"
                  : "অন্তরক বেল্ট (+) চার্জ নিচ থেকে ওপরে বয়ে নিয়ে যায় ↑"}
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
