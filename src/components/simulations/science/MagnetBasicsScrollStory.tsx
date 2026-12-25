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
    tag: "পর্যবেক্ষণ",
    title: "দূর থেকেই কাজ করা এক অদৃশ্য বল!",
    body: (
      <>
        ফ্রিজের গায়ে লাগানো ছোট্ট চুম্বকটি কাগজ আটকে রাখে, আবার একটি কম্পাসের
        কাঁটা কোনো কিছু না ছুঁয়েই সবসময় উত্তর-দক্ষিণ মুখ করে দাঁড়ায়। সবচেয়ে
        অবাক করা বিষয় হলো — দুটি চুম্বককে একে অপরের কাছে আনলে স্পর্শ করার{" "}
        <strong>আগেই</strong> তারা যেন বাতাসের মাঝখানেই পরস্পরকে টানে অথবা দূরে
        ঠেলে দেয়! যে বস্তু কোনো সংস্পর্শ ছাড়াই এই বিশেষ{" "}
        <strong>চৌম্বক বল (Magnetic Force)</strong> প্রয়োগ করতে পারে এবং লোহা,
        নিকেল বা কোবাল্টের মতো পদার্থকে আকর্ষণ করে, তাকেই আমরা বলি{" "}
        <strong>চুম্বক (Magnet)</strong>।
      </>
    ),
    caption: "চুম্বক একটি অস্পর্শ বল প্রয়োগ করে — লোহা, নিকেল ও কোবাল্টকে আকর্ষণ করে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "দুটি মেরু (N ও S)",
    title: "প্রতিটি চুম্বকের দুই প্রান্তে থাকে দুটি বিপরীত মেরু",
    body: (
      <>
        একটি দণ্ডচুম্বককে লোহার গুঁড়ার ওপর রাখলে দেখবে গুঁড়াগুলো মাঝখানে নয়,
        বরং ঠিক <strong>দুই প্রান্তে</strong> সবচেয়ে বেশি জমে আছে। এই প্রান্ত
        দুটিতেই চুম্বকের শক্তি সবচেয়ে বেশি থাকে — এদের বলা হয়{" "}
        <strong>চৌম্বক মেরু (Magnetic Poles)</strong>। চুম্বককে মুক্তভাবে
        ঝুলিয়ে দিলে যে প্রান্তটি পৃথিবীর ভৌগোলিক উত্তরের দিকে মুখ করে থাকে, সেটি{" "}
        <strong>উত্তর মেরু (North Pole, N)</strong>, আর বিপরীত প্রান্তটি{" "}
        <strong>দক্ষিণ মেরু (South Pole, S)</strong>।
      </>
    ),
    caption: "চুম্বকের মাঝখানে আকর্ষণ প্রায় শূন্য, দুই প্রান্তে (N ও S) সবচেয়ে বেশি।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "আকর্ষণ ও বিকর্ষণ",
    title: "বিপরীত মেরু টানে, সমমেরু পরস্পরকে ঠেলে দেয়!",
    body: (
      <>
        দুটি চুম্বকের একটির <strong>উত্তর মেরু (N)</strong> আর অন্যটির{" "}
        <strong>দক্ষিণ মেরু (S)</strong> কাছাকাছি আনলে তারা মুহূর্তেই পরস্পরকে
        জোরে <strong>আকর্ষণ</strong> করে লেগে যায়। কিন্তু দুটি{" "}
        <strong>উত্তর মেরু (N–N)</strong> বা দুটি{" "}
        <strong>দক্ষিণ মেরু (S–S)</strong> মুখোমুখি আনলে তারা অদৃশ্য কোনো
        স্প্রিংয়ের মতো পরস্পরকে <strong>বিকর্ষণ</strong> করে দূরে ঠেলে দেয়!
        বস্তুটি সত্যিই চুম্বক কি না তা নিশ্চিতভাবে বোঝার সেরা পরীক্ষা হলো এই{" "}
        <strong>বিকর্ষণ</strong> — কারণ সাধারণ লোহা কখনোই চুম্বককে বিকর্ষণ করে
        না!
      </>
    ),
    caption: "বিপরীত মেরু (N–S) ⇒ আকর্ষণ · সমমেরু (N–N বা S–S) ⇒ বিকর্ষণ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "অবিচ্ছেদ্য জোড়া",
    title: "চুম্বক কাটলেও কখনো একা N বা একা S মেরু পাওয়া যায় না!",
    body: (
      <>
        মনে প্রশ্ন জাগতেই পারে — একটি দণ্ডচুম্বককে ঠিক মাঝখান থেকে কেটে দুই
        টুকরো করলে কি এক টুকরোতে শুধু উত্তর মেরু আর অন্য টুকরোতে শুধু দক্ষিণ
        মেরু পাওয়া যাবে? একদমই না! কাটার সাথে সাথেই প্রতিটি ছোট টুকরোর দুই
        প্রান্তে নতুন করে <strong>N ও S</strong> উভয় মেরুই দেখা দেয় — অর্থাৎ
        একটি চুম্বককে যতই ভাঙো না কেন, তা সবসময়{" "}
        <strong>দ্বিমেরু (Dipole)</strong> হয়েই থাকে। প্রকৃতিতে কখনো{" "}
        <strong>একক চৌম্বক মেরু (Magnetic Monopole)</strong> পাওয়া যায় না।
        কেন? এর আসল রহস্য লুকিয়ে আছে চুম্বকের ঠিক ভেতরে!
      </>
    ),
    caption: "দণ্ডচুম্বক ভাঙলে দুটি নতুন পূর্ণাঙ্গ চুম্বক (N–S ও N–S) তৈরি হয়!",
  },
];

export function MagnetBasicsScrollStory() {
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

      if (activeStep === 0) {
        const needle = root.querySelector<SVGGElement>(".mb-compass-needle");
        if (needle) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .fromTo(
              needle,
              { rotation: -14, svgOrigin: "348 118" },
              { rotation: 10, svgOrigin: "348 118", duration: 1.5, ease: "sine.inOut" }
            );
        }
      } else if (activeStep === 2) {
        const l1 = root.querySelector<SVGGElement>(".mb-rep-l");
        const r1 = root.querySelector<SVGGElement>(".mb-rep-r");
        if (l1 && r1) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .to(l1, { x: -12, duration: 0.9, ease: "sine.inOut" }, 0)
            .to(r1, { x: 12, duration: 0.9, ease: "sine.inOut" }, 0);
        }
      } else if (activeStep === 3) {
        const halfL = root.querySelector<SVGGElement>(".mb-half-l");
        const halfR = root.querySelector<SVGGElement>(".mb-half-r");
        if (halfL && halfR) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true, repeatDelay: 0.6 })
            .to(halfL, { x: -18, duration: 1.0, ease: "power2.inOut" }, 0)
            .to(halfR, { x: 18, duration: 1.0, ease: "power2.inOut" }, 0);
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
      data-magnet-basics-story="true"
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
                GSAP অ্যানিমেশন · চুম্বক কী · {current.badge}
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
              aria-label="চুম্বকের দুটি মেরু, আকর্ষণ ও বিকর্ষণ এবং চুম্বক ভাঙলেও দুটি মেরু থেকে যাওয়া"
            >
              {/* Step 0: Magnet attracting compass needle from a distance */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#cbd5e1" fontSize="11.2" fontWeight="700">
                    স্পর্শ ছাড়াই অদৃশ্য চৌম্বক বল কাজ করছে!
                  </text>
                  <rect x="66" y="96" width="84" height="44" rx="5" fill="#e11d48" />
                  <rect x="150" y="96" width="84" height="44" rx="5" fill="#2563eb" />
                  <text x="108" y="124" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="800">N</text>
                  <text x="192" y="124" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="800">S</text>
                  {/* Distance gap */}
                  <line x1="242" y1="118" x2="294" y2="118" stroke="#64748b" strokeWidth="1.6" strokeDasharray="4 4" />
                  <text x="268" y="109" textAnchor="middle" fill="#94a3b8" fontSize="9">ফাঁকা স্থান</text>
                  {/* Compass */}
                  <circle cx="348" cy="118" r="42" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
                  <text x="348" y="88" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">N</text>
                  <text x="348" y="154" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">S</text>
                  <g className="mb-compass-needle">
                    <polygon points="348,88 341,118 355,118" fill="#fb7185" />
                    <polygon points="348,148 341,118 355,118" fill="#38bdf8" />
                    <circle cx="348" cy="118" r="4" fill="#fde047" />
                  </g>
                  <text x="235" y="192" textAnchor="middle" fill="#7dd3fc" fontSize="10.2" fontWeight="700">
                    কোনো ছোঁয়া ছাড়াই কম্পাসের কাঁটা চুম্বকের প্রভাবে ঘুরে যাচ্ছে
                  </text>
                </g>
              )}

              {/* Step 1: Iron filings clustered at the two poles */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    দুই প্রান্তে (মেরুতে) চুম্বকের আকর্ষণ শক্তি সবচেয়ে বেশি!
                  </text>
                  <rect x="105" y="92" width="130" height="52" rx="6" fill="#e11d48" />
                  <rect x="235" y="92" width="130" height="52" rx="6" fill="#2563eb" />
                  <text x="170" y="124" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">N</text>
                  <text x="300" y="124" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">S</text>
                  {/* Dense iron filings at N pole */}
                  {[
                    [98, 92], [92, 106], [96, 120], [90, 134], [102, 144],
                    [108, 84], [120, 86], [116, 150], [86, 114], [102, 100],
                    [128, 88], [126, 148],
                  ].map(([fx, fy], i) => (
                    <circle key={`n-${i}`} cx={fx} cy={fy} r="3.4" fill="#cbd5e1" />
                  ))}
                  {/* Dense iron filings at S pole */}
                  {[
                    [372, 92], [378, 106], [374, 120], [380, 134], [368, 144],
                    [362, 84], [350, 86], [354, 150], [384, 114], [368, 100],
                    [342, 88], [344, 148],
                  ].map(([fx, fy], i) => (
                    <circle key={`s-${i}`} cx={fx} cy={fy} r="3.4" fill="#cbd5e1" />
                  ))}
                  {/* Very few in the middle */}
                  <circle cx="233" cy="87" r="2.2" fill="#64748b" />
                  <text x="235" y="178" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontWeight="700">
                    মাঝখানের অঞ্চলে (নিরপেক্ষ অঞ্চল) লোহার গুঁড়া প্রায় আটকায় না
                  </text>
                  <text x="108" y="68" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700">উত্তর মেরু (N)</text>
                  <text x="362" y="68" textAnchor="middle" fill="#93c5fd" fontSize="9.8" fontWeight="700">দক্ষিণ মেরু (S)</text>
                </g>
              )}

              {/* Step 2: Attraction vs Repulsion */}
              {activeStep === 2 && (
                <g>
                  {/* Top row: Attraction N-S */}
                  <text x="235" y="24" textAnchor="middle" fill="#86efac" fontSize="10.6" fontWeight="700">
                    বিপরীত মেরু (S–N): তীব্র আকর্ষণ →
                  </text>
                  <rect x="86" y="40" width="66" height="36" rx="4" fill="#e11d48" />
                  <rect x="152" y="40" width="66" height="36" rx="4" fill="#2563eb" />
                  <text x="119" y="63" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
                  <text x="185" y="63" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
                  <text x="235" y="63" textAnchor="middle" fill="#4ade80" fontSize="15" fontWeight="800">⇄</text>
                  <rect x="252" y="40" width="66" height="36" rx="4" fill="#e11d48" />
                  <rect x="318" y="40" width="66" height="36" rx="4" fill="#2563eb" />
                  <text x="285" y="63" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
                  <text x="351" y="63" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>

                  {/* Bottom row: Repulsion N-N */}
                  <text x="235" y="114" textAnchor="middle" fill="#fca5a5" fontSize="10.6" fontWeight="700">
                    সমমেরু (N–N): বিকর্ষণ করে দূরে ঠেলে দেয়!
                  </text>
                  <g className="mb-rep-l">
                    <rect x="78" y="130" width="66" height="36" rx="4" fill="#2563eb" />
                    <rect x="144" y="130" width="66" height="36" rx="4" fill="#e11d48" />
                    <text x="111" y="153" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
                    <text x="177" y="153" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
                  </g>
                  <text x="235" y="153" textAnchor="middle" fill="#fb7185" fontSize="13" fontWeight="800">← →</text>
                  <g className="mb-rep-r">
                    <rect x="260" y="130" width="66" height="36" rx="4" fill="#e11d48" />
                    <rect x="326" y="130" width="66" height="36" rx="4" fill="#2563eb" />
                    <text x="293" y="153" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
                    <text x="359" y="153" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
                  </g>
                  <text x="235" y="198" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                    বিকর্ষণই হলো কোনো বস্তু চুম্বক কি না তা যাচাইয়ের আসল পরীক্ষা ✓
                  </text>
                </g>
              )}

              {/* Step 3: Cutting a magnet yields two complete magnets */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    চুম্বক কাটলেও একা N বা একা S মেরু পাওয়া যায় না!
                  </text>
                  <g className="mb-half-l">
                    <rect x="110" y="88" width="62" height="46" rx="5" fill="#e11d48" />
                    <rect x="172" y="88" width="62" height="46" rx="5" fill="#2563eb" />
                    <text x="141" y="117" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">N</text>
                    <text x="203" y="117" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">S</text>
                  </g>
                  <line x1="235" y1="68" x2="235" y2="154" stroke="#fde047" strokeWidth="2" strokeDasharray="5 4" />
                  <g className="mb-half-r">
                    <rect x="236" y="88" width="62" height="46" rx="5" fill="#e11d48" />
                    <rect x="298" y="88" width="62" height="46" rx="5" fill="#2563eb" />
                    <text x="267" y="117" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">N</text>
                    <text x="329" y="117" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">S</text>
                  </g>
                  <text x="235" y="180" textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700">
                    প্রতিটি টুকরোই নতুন একটি পূর্ণাঙ্গ চুম্বক (N–S) হয়ে যায় ✓
                  </text>
                  <text x="235" y="198" textAnchor="middle" fill="#94a3b8" fontSize="9.4">
                    একক চৌম্বক মেরু (Monopole) প্রকৃতিতে পাওয়া যায় না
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
