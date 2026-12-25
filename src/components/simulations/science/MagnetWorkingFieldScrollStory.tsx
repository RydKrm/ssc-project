"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface FieldStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: FieldStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "চৌম্বক ক্ষেত্র",
    title: "অদৃশ্য প্রভাবের অঞ্চলটিই হলো চৌম্বক ক্ষেত্র!",
    body: (
      <>
        চুম্বকের সারিবদ্ধ ডোমেইনগুলো মিলে চারপাশের শূন্যস্থানে এক ধরনের অদৃশ্য
        বৈশিষ্ট্য তৈরি করে — ঠিক যেমন পৃথিবীর চারপাশে মহাকর্ষ ক্ষেত্র থাকে বা
        চার্জের চারপাশে তড়িৎ ক্ষেত্র থাকে! চুম্বকের চারপাশের যে অঞ্চলের মধ্যে
        অন্য কোনো চুম্বক বা লোহার টুকরো আনলে তার ওপর <strong>আকর্ষণ বা বিকর্ষণ
        বল</strong> অনুভূত হয়, তাকেই বলে{" "}
        <strong>চৌম্বক ক্ষেত্র (Magnetic Field, B)</strong>।
      </>
    ),
    caption: "চুম্বক এই অদৃশ্য ক্ষেত্রের মাধ্যমেই কোনো স্পর্শ ছাড়াই বল প্রয়োগ করে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চৌম্বক বলরেখা",
    title: "বাইরে N → S, আর চুম্বকের ভেতরে S → N (বদ্ধ লুপ!)",
    body: (
      <>
        চৌম্বক ক্ষেত্র চোখে দেখা যায় না বলে এর দিক ও গঠন বোঝাতে আমরা কাল্পনিক
        রেখা আঁকি — এদের বলে{" "}
        <strong>চৌম্বক বলরেখা (Magnetic Field Lines)</strong>।{" "}
        <em>(মনে রাখবে এগুলো মানচিত্রের রেখার মতো কাল্পনিক, বাস্তব তার নয়!)</em>{" "}
        একটি চুম্বকের <strong>বাইরে</strong> বলরেখাগুলো উত্তর মেরু (<strong>N</strong>)
        থেকে বের হয়ে দক্ষিণ মেরুতে (<strong>S</strong>) প্রবেশ করে — আর
        চুম্বকের <strong>ভেতর</strong> দিয়ে আবার <strong>S → N</strong> পথে
        ফিরে এসে <strong>অবিচ্ছিন্ন বদ্ধ লুপ</strong> তৈরি করে! ঠিক এজন্যই
        চুম্বকের তড়িৎ বলরেখার মতো কোনো খোলা শুরু বা শেষ নেই।
      </>
    ),
    caption: "চৌম্বক বলরেখা সর্বদা বদ্ধ লুপ: বাইরে N → S, ভেতরে S → N ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ঘনত্ব ও শক্তি",
    title: "মেরুর কাছে রেখাগুলো ঘন — তাই শক্তিও সেখানে সবচেয়ে বেশি!",
    body: (
      <>
        বলরেখার ছবি দেখে শুধু দিকই নয়, ক্ষেত্রের শক্তিও সহজেই বোঝা যায়।
        চুম্বকের দুই মেরুর (<strong>N</strong> ও <strong>S</strong>) ঠিক কাছে
        বলরেখাগুলো একদম <strong>গায়ে গায়ে ঘন</strong> হয়ে থাকে — তাই সেখানে
        চৌম্বক বল সবচেয়ে প্রবল। কিন্তু দূরে সরে গেলে রেখাগুলো ছড়িয়ে পড়ে{" "}
        <strong>পাতলা</strong> হয়ে যায়, ফলে আকর্ষণও দ্রুত দুর্বল হয়ে পড়ে! আর
        দুটি চৌম্বক বলরেখা <strong>কখনোই একে অপরকে ছেদ করে না</strong>।
      </>
    ),
    caption: "কাছে বলরেখা ঘন → প্রবল ক্ষেত্র · দূরে পাতলা → দুর্বল ক্ষেত্র ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "আকর্ষণ ও বিকর্ষণের ব্যাখ্যা",
    title: "বলরেখার এই বিন্যাসেই তৈরি হয় আকর্ষণ আর বিকর্ষণ!",
    body: (
      <>
        যখন দুটি চুম্বকের <strong>বিপরীত মেরু (N–S)</strong> মুখোমুখি আসে, তখন
        একটির <strong>N</strong> মেরু থেকে বের হওয়া বলরেখাগুলো অনায়াসে
        অন্যটির <strong>S</strong> মেরুতে ঢুকে পড়ে — যেন অদৃশ্য রাবার ব্যান্ড
        তাদের টেনে কাছে আনে! কিন্তু দুটি <strong>সমমেরু (N–N)</strong> কাছে আনলে
        উভয়ের বলরেখাই বাইরের দিকে বের হয়ে পরস্পরকে ঠেলে পাশে বেঁকে যায় — মাঝখানে
        তৈরি হয় এক <strong>নিরপেক্ষ ফাঁকা অঞ্চল (Null Point)</strong>, আর
        চুম্বক দুটি পরস্পরকে বিকর্ষণ করে!
      </>
    ),
    caption: "N–S: বলরেখা একত্রে যুক্ত হয় (আকর্ষণ) · N–N: রেখা বেঁকে দূরে সরে (বিকর্ষণ) ✓",
  },
];

export function MagnetWorkingFieldScrollStory() {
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

      const lines = root.querySelectorAll<SVGElement>(".mwf-flow");
      if (lines.length > 0 && activeStep <= 2) {
        tlRef.current = gsap.timeline({ repeat: -1 }).to(lines, {
          strokeDashoffset: -32,
          duration: 1.6,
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
      data-magnet-working-field-story="true"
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
                GSAP অ্যানিমেশন · চৌম্বক ক্ষেত্র · {current.badge}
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
              aria-label="চুম্বকের চারপাশে চৌম্বক বলরেখা, বদ্ধ লুপ, মেরুর কাছে ঘনত্ব এবং সমমেরুর বিকর্ষণ"
            >
              {activeStep <= 2 ? (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700">
                    {activeStep === 0 && "চুম্বকের চারপাশের অদৃশ্য প্রভাব = চৌম্বক ক্ষেত্র (B)"}
                    {activeStep === 1 && "বাইরে N → S, ভেতরে S → N (বদ্ধ লুপ!)"}
                    {activeStep === 2 && "মেরুর কাছে বলরেখা ঘন → শক্তি সবচেয়ে বেশি!"}
                  </text>

                  {/* Field line loops (closed ellipses around bar magnet) */}
                  <ellipse
                    cx="235"
                    cy="116"
                    rx="116"
                    ry="40"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="2"
                    strokeDasharray="10 6"
                    className="mwf-flow"
                  />
                  <ellipse
                    cx="235"
                    cy="116"
                    rx="154"
                    ry="66"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="1.8"
                    strokeDasharray="10 6"
                    className="mwf-flow"
                  />
                  <ellipse
                    cx="235"
                    cy="116"
                    rx="184"
                    ry="86"
                    fill="none"
                    stroke="#0369a1"
                    strokeWidth="1.4"
                    strokeDasharray="8 6"
                    className="mwf-flow"
                  />

                  {/* Bar magnet */}
                  <rect x="155" y="96" width="80" height="40" rx="5" fill="#e11d48" />
                  <rect x="235" y="96" width="80" height="40" rx="5" fill="#2563eb" />
                  <text x="195" y="122" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">N</text>
                  <text x="275" y="122" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">S</text>

                  {/* Internal S -> N arrow on Step 1 */}
                  {activeStep === 1 && (
                    <g>
                      <line x1="262" y1="116" x2="210" y2="116" stroke="#fde047" strokeWidth="2.5" />
                      <polygon points="204,116 213,111 213,121" fill="#fde047" />
                      <text x="235" y="150" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">
                        ভেতরে S → N
                      </text>
                    </g>
                  )}

                  {/* Direction chevrons on top & bottom */}
                  <text x="235" y="79" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="800">N → S</text>
                  <text x="235" y="198" textAnchor="middle" fill="#94a3b8" fontSize="9.4">
                    {activeStep === 2
                      ? "দুটি বলরেখা কখনোই একে অপরকে ছেদ করে না ✓"
                      : "বলরেখার দিক: চুম্বকের বাইরে উত্তর (N) থেকে দক্ষিণ (S) মেরুর দিকে"}
                  </text>
                </g>
              ) : (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">
                    সমমেরু (N–N): বলরেখাগুলো পরস্পরকে ঠেলে পাশে বেঁকে যায়!
                  </text>
                  {/* Left magnet */}
                  <rect x="38" y="96" width="66" height="40" rx="5" fill="#2563eb" />
                  <rect x="104" y="96" width="66" height="40" rx="5" fill="#e11d48" />
                  <text x="71" y="122" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">S</text>
                  <text x="137" y="122" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">N</text>

                  {/* Right magnet */}
                  <rect x="300" y="96" width="66" height="40" rx="5" fill="#e11d48" />
                  <rect x="366" y="96" width="66" height="40" rx="5" fill="#2563eb" />
                  <text x="333" y="122" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">N</text>
                  <text x="399" y="122" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">S</text>

                  {/* Repelling field curves bending away from center */}
                  <path d="M 170 104 Q 222 104 222 46" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
                  <path d="M 170 128 Q 222 128 222 184" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
                  <path d="M 300 104 Q 248 104 248 46" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
                  <path d="M 300 128 Q 248 128 248 184" fill="none" stroke="#38bdf8" strokeWidth="2.2" />

                  {/* Null point */}
                  <circle cx="235" cy="116" r="6" fill="#fde047" />
                  <text x="235" y="150" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">
                    নিরপেক্ষ বিন্দু
                  </text>
                  <text x="235" y="202" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontWeight="700">
                    মাঝখানে ফাঁকা অঞ্চল → প্রবল বিকর্ষণ বল!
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
