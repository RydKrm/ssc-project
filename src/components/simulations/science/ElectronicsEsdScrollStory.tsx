"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface EsdStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: EsdStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "চার্জ জমা হওয়া",
    title: "মানুষের শরীরে নিঃশব্দেই হাজার হাজার ভোল্ট জমে যায়!",
    body: (
      <>
        শুকনো আবহাওয়ায় কার্পেটের ওপর দিয়ে হাঁটা, প্লাস্টিকের চেয়ারে বসে ওঠা
        বা পশমি ও নাইলন কাপড়ের ঘর্ষণের ফলে আমাদের শরীরে সহজেই{" "}
        <strong>স্থির বৈদ্যুতিক চার্জ</strong> জমে যায়। মজার (এবং ভয়ের!) বিষয়
        হলো — শরীরে প্রায়{" "}
        <span className="font-mono text-[0.92em]">3,000 V</span>-এর কম বিভব
        থাকলে আমরা কোনো স্পার্ক বা ঝাঁকুনি টেরই পাই না। অথচ একটি আধুনিক
        মাইক্রোচিপ বা র‍্যাম মাত্র{" "}
        <span className="font-mono text-[0.92em]">30–100 V</span>-এর একটি
        ছোট্ট চার্জ ঝাঁকুনিতেই চিরতরে নষ্ট হয়ে যেতে পারে!
      </>
    ),
    caption:
      "আমরা স্পার্ক টের না পেলেও শরীরে জমে থাকা চার্জ চিপের জন্য মারাত্মক হতে পারে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "অদৃশ্য বিপদ (ESD)",
    title: "আঙুল ছোঁয়ালেই সূক্ষ্ম মাইক্রোচিপ পুড়ে যেতে পারে!",
    body: (
      <>
        কোনো সুরক্ষা ছাড়া যখন একজন ব্যক্তি কম্পিউটারের র‍্যাম (RAM), প্রসেসর
        (CPU) বা সার্কিট বোর্ডের (PCB) ধাতব অংশে হাত দেন, তখন শরীরে জমে থাকা
        অতিরিক্ত চার্জ মুহূর্তের মধ্যে চিপের ভেতর দিয়ে মাটিতে যাওয়ার চেষ্টা করে।
        একে <strong>স্থির বৈদ্যুতিক ক্ষরণ বা ESD (Electrostatic Discharge)</strong>{" "}
        বলে। চিপের ভেতরে থাকা লক্ষ লক্ষ অতিক্ষুদ্র ট্রানজিস্টর এই হঠাৎ তড়িৎপ্রবাহ
        ও তাপ সহ্য করতে পারে না — ফলে চিপটি হয় সাথে সাথেই কাজ করা বন্ধ করে
        দেয়, নতুবা আংশিক ক্ষতিগ্রস্ত হয়ে কিছুদিন পর হঠাৎ নষ্ট হয়ে যায়!
      </>
    ),
    caption:
      "ESD: শরীরের জমে থাকা (−) চার্জ আঙুল দিয়ে চিপে লাফ দেয় ⇒ ট্রানজিস্টর ক্ষতিগ্রস্ত!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সুরক্ষা ১",
    title: "অ্যান্টি-স্ট্যাটিক রিস্ট স্ট্র্যাপ ও গ্রাউন্ডিং ম্যাট",
    body: (
      <>
        এই অদৃশ্য বিপদ এড়াতে ইলেকট্রনিকস কারখানা ও সার্ভিসিং ল্যাবে
        টেকনিশিয়ানরা কবজিতে একটি বিশেষ{" "}
        <strong>অ্যান্টি-স্ট্যাটিক রিস্ট স্ট্র্যাপ (Anti-static wrist strap)</strong>{" "}
        পড়ে নেন এবং কাজের টেবিলে বিছিয়ে রাখেন{" "}
        <strong>অ্যান্টি-স্ট্যাটিক ম্যাট</strong>। স্ট্র্যাপের তারটি সরাসরি{" "}
        <strong>ভূসংযোগের (Ground)</strong> সাথে যুক্ত থাকে, ফলে শরীরে যত
        স্থির চার্জই তৈরি হোক না কেন, তা চিপে যাওয়ার আগেই ধীরে ও নিরাপদে মাটিতে
        চলে যায়। (নিরাপত্তার জন্য এই তারে একটি উচ্চ মানের রোধক, সাধারণত{" "}
        <span className="font-mono text-[0.92em]">1 MΩ</span>, লাগানো থাকে —
        যাতে হঠাৎ বিদ্যুৎ লাইনের শক লাগা থেকেও মানুষ সুরক্ষিত থাকে!)
      </>
    ),
    caption:
      "রিস্ট স্ট্র্যাপ ও ম্যাট → চার্জ নিরাপদে মাটিতে চলে যায় → চিপ সম্পূর্ণ অক্ষত থাকে ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সুরক্ষা ২",
    title: "অ্যান্টি-স্ট্যাটিক শিল্ডিং ব্যাগ (ফ্যারাডে খাঁচার মতো সুরক্ষা)",
    body: (
      <>
        নতুন মাদারবোর্ড, গ্রাফিক্স কার্ড বা র‍্যাম কিনলে দেখবে সেগুলো সাধারণ
        স্বচ্ছ প্লাস্টিক ব্যাগের বদলে এক ধরনের ধূসর বা রুপালি{" "}
        <strong>অ্যান্টি-স্ট্যাটিক শিল্ডিং ব্যাগে (ESD Shielding Bag)</strong>{" "}
        প্যাক করা থাকে। সাধারণ প্লাস্টিক ঘর্ষণে নিজেই চার্জ তৈরি করে, যা
        চিপের জন্য বিপজ্জনক। কিন্তু এই বিশেষ ব্যাগে একটি পাতলা পরিবাহী ধাতব
        স্তর থাকায় এটি একটি ছোট <strong>ফ্যারাডে খাঁচার</strong> মতো কাজ করে —
        বাইরের যেকোনো স্থির চার্জ ব্যাগের বাইরের পৃষ্ঠেই থেকে যায়, ভেতরের
        মূল্যবান চিপকে কোনোভাবেই ছুঁতে পারে না!
      </>
    ),
    caption:
      "ESD ব্যাগের পরিবাহী আবরণ বাইরের চার্জকে আটকে রেখে ভেতরের চিপকে রক্ষা করে ✓",
  },
];

export function ElectronicsEsdScrollStory() {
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

      if (activeStep === 1) {
        const spark = root.querySelector<SVGElement>(".esd-spark");
        const warn = root.querySelector<SVGElement>(".esd-chip-glow");
        if (spark && warn) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .fromTo(
              spark,
              { opacity: 0.15 },
              { opacity: 1, duration: 0.4, ease: "sine.inOut" }
            )
            .fromTo(
              warn,
              { opacity: 0.25 },
              { opacity: 0.9, duration: 0.4, ease: "sine.inOut" },
              "<"
            );
        }
      } else if (activeStep === 2) {
        const dots = root.querySelectorAll<SVGGElement>(".esd-ground-e");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 3,
          duration: 3,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t * 0.55 + i * 0.33) % 1;
              let x = 136;
              let y = 122;
              if (p < 0.38) {
                const k = p / 0.38;
                x = 136 + k * 72;
                y = 122 + k * 34;
              } else {
                const k = (p - 0.38) / 0.62;
                x = 208;
                y = 156 + k * 36;
              }
              g.setAttribute(
                "transform",
                `translate(${x.toFixed(1)}, ${y.toFixed(1)})`
              );
            });
          },
        });
      } else if (activeStep === 3) {
        const shield = root.querySelector<SVGElement>(".esd-shield-pulse");
        if (shield) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .fromTo(
              shield,
              { opacity: 0.45 },
              { opacity: 1, duration: 0.9, ease: "sine.inOut" }
            );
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
      data-electronics-esd-story="true"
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
                অ্যানিমেশন · ইলেকট্রনিকস ও ESD সুরক্ষা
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
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="ইলেকট্রনিকস চিপে স্থির বিদ্যুতের ক্ষতি (ESD) এবং রিস্ট স্ট্র্যাপ ও শিল্ডিং ব্যাগের মাধ্যমে সুরক্ষা"
            >
              {/* Bench / Ground line */}
              <line
                x1="18"
                y1="194"
                x2="452"
                y2="194"
                stroke="#475569"
                strokeWidth="3"
              />

              {/* Step 0: Person building up static charge */}
              {activeStep === 0 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e9d5ff"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    ঘর্ষণে শরীরে স্থির চার্জ জমা হয় (কয়েক হাজার ভোল্ট!)
                  </text>
                  {/* Carpet */}
                  <rect
                    x="36"
                    y="180"
                    width="196"
                    height="14"
                    rx="4"
                    fill="#334155"
                    stroke="#64748b"
                    strokeWidth="1.5"
                  />
                  <text
                    x="134"
                    y="212"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="10"
                  >
                    কার্পেটে হাঁটা ও কাপড়ের ঘর্ষণ
                  </text>
                  {/* Simple person silhouette */}
                  <circle cx="134" cy="68" r="15" fill="#475569" stroke="#c084fc" strokeWidth="2" />
                  <line x1="134" y1="83" x2="134" y2="138" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
                  <line x1="134" y1="98" x2="104" y2="122" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="134" y1="98" x2="164" y2="118" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="134" y1="138" x2="114" y2="180" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
                  <line x1="134" y1="138" x2="154" y2="180" stroke="#94a3b8" strokeWidth="3.5" strokeLinecap="round" />
                  {/* Charges on person */}
                  <g fill="#c084fc" fontSize="14" fontWeight="800" textAnchor="middle">
                    <text x="108" y="68">−</text>
                    <text x="160" y="68">−</text>
                    <text x="98" y="106">−</text>
                    <text x="170" y="104">−</text>
                    <text x="106" y="156">−</text>
                    <text x="162" y="156">−</text>
                  </g>

                  {/* Comparison gauge card */}
                  <rect
                    x="262"
                    y="56"
                    width="174"
                    height="114"
                    rx="12"
                    fill="#1e293b"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                  <text x="349" y="79" textAnchor="middle" fill="#cbd5e1" fontSize="10.2" fontWeight="700">
                    সংবেদনশীলতার তুলনা
                  </text>
                  <text x="278" y="104" fill="#fca5a5" fontSize="9.8" fontWeight="700">
                    মাইক্রোচিপ নষ্ট হয়:
                  </text>
                  <text x="278" y="120" fill="#fde047" fontSize="12" fontWeight="800">
                    ৩০–১০০ V
                  </text>
                  <line x1="278" y1="130" x2="420" y2="130" stroke="#334155" strokeWidth="1.5" />
                  <text x="278" y="146" fill="#c4b5fd" fontSize="9.8" fontWeight="700">
                    মানুষ স্পার্ক টের পায়:
                  </text>
                  <text x="278" y="162" fill="#e9d5ff" fontSize="12" fontWeight="800">
                    ~৩,০০০+ V
                  </text>
                </g>
              )}

              {/* Step 1: ESD Discharge damaging IC chip */}
              {activeStep === 1 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#fca5a5"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    ESD ক্ষরণ: আঙুল থেকে চিপে স্পার্ক → স্থায়ী ক্ষতি!
                  </text>
                  {/* Hand / Finger pointing right */}
                  <rect x="34" y="88" width="112" height="34" rx="17" fill="#475569" stroke="#c084fc" strokeWidth="2.2" />
                  <rect x="128" y="96" width="52" height="18" rx="9" fill="#64748b" stroke="#c084fc" strokeWidth="2" />
                  <g fill="#c084fc" fontSize="14" fontWeight="800" textAnchor="middle">
                    <text x="58" y="109">−</text>
                    <text x="88" y="109">−</text>
                    <text x="118" y="109">−</text>
                    <text x="150" y="109">−</text>
                  </g>
                  <text x="104" y="76" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontWeight="700">
                    চার্জিত হাত
                  </text>

                  {/* ESD Spark */}
                  <g className="esd-spark">
                    <path
                      d="M 183 105 L 204 91 L 198 112 L 222 98 L 218 115 L 244 105"
                      fill="none"
                      stroke="#fde047"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <text x="214" y="78" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="800">
                      ESD স্পার্ক!
                    </text>
                  </g>

                  {/* PCB + IC Chip */}
                  <rect x="248" y="60" width="184" height="106" rx="10" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                  {/* IC chip pins */}
                  {[284, 304, 324, 344, 364, 384].map((px) => (
                    <g key={px}>
                      <rect x={px} y="76" width="6" height="12" fill="#cbd5e1" />
                      <rect x={px} y="138" width="6" height="12" fill="#cbd5e1" />
                    </g>
                  ))}
                  <rect x="274" y="88" width="128" height="50" rx="6" fill="#0f172a" stroke="#94a3b8" strokeWidth="2" />
                  <rect className="esd-chip-glow" x="284" y="96" width="108" height="34" rx="5" fill="#ef4444" fillOpacity="0.4" />
                  <text x="338" y="117" textAnchor="middle" fill="#fef08a" fontSize="11.2" fontWeight="800">
                    মাইক্রোচিপ (নষ্ট!)
                  </text>
                  <text x="340" y="182" textAnchor="middle" fill="#86efac" fontSize="9.8">
                    সার্কিট বোর্ড (PCB)
                  </text>
                </g>
              )}

              {/* Step 2: Anti-static wrist strap & mat grounding */}
              {activeStep === 2 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#bbf7d0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    রিস্ট স্ট্র্যাপ ও ম্যাট → অতিরিক্ত চার্জ নিরাপদে মাটিতে যাচ্ছে ✓
                  </text>
                  {/* Anti-static mat */}
                  <rect x="190" y="144" width="234" height="16" rx="4" fill="#0f766e" stroke="#5eead4" strokeWidth="2" />
                  <text x="338" y="176" textAnchor="middle" fill="#5eead4" fontSize="9.8" fontWeight="700">
                    অ্যান্টি-স্ট্যাটিক ম্যাট
                  </text>
                  {/* Safe PCB + chip */}
                  <rect x="266" y="78" width="138" height="66" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
                  <rect x="296" y="96" width="78" height="30" rx="5" fill="#0f172a" stroke="#5eead4" strokeWidth="1.8" />
                  <text x="335" y="115" textAnchor="middle" fill="#a7f3d0" fontSize="10.2" fontWeight="700">
                    নিরাপদ চিপ ✓
                  </text>

                  {/* Wrist + strap */}
                  <rect x="38" y="96" width="102" height="32" rx="14" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
                  <rect x="108" y="92" width="28" height="40" rx="6" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2" />
                  <text x="122" y="84" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontWeight="700">
                    রিস্ট স্ট্র্যাপ
                  </text>

                  {/* Grounding cord with 1MΩ resistor */}
                  <path d="M 136 122 L 208 156 L 208 192" fill="none" stroke="#4ade80" strokeWidth="3" />
                  <rect x="155" y="128" width="34" height="14" rx="3" fill="#1e293b" stroke="#fde047" strokeWidth="1.6" />
                  <text x="172" y="138" textAnchor="middle" fill="#fde047" fontSize="7.4" fontWeight="700">1 MΩ</text>

                  {/* Ground symbol */}
                  <line x1="188" y1="199" x2="228" y2="199" stroke="#4ade80" strokeWidth="2.5" />
                  <line x1="196" y1="206" x2="220" y2="206" stroke="#4ade80" strokeWidth="2" />
                  <line x1="202" y1="213" x2="214" y2="213" stroke="#4ade80" strokeWidth="1.6" />
                  <text x="208" y="224" textAnchor="middle" fill="#86efac" fontSize="8.8" fontWeight="700">
                    ভূসংযোগ
                  </text>

                  {[0, 1, 2].map((i) => (
                    <g key={i} className="esd-ground-e">
                      <circle r="5.5" fill="#38bdf8" />
                      <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">
                        −
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {/* Step 3: ESD Shielding Bag */}
              {activeStep === 3 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    ESD শিল্ডিং ব্যাগ: বাইরের চার্জ ভেতরে ঢুকতে পারে না ✓
                  </text>
                  {/* Shielding bag outer glowing barrier */}
                  <rect
                    className="esd-shield-pulse"
                    x="132"
                    y="48"
                    width="206"
                    height="126"
                    rx="14"
                    fill="#334155"
                    fillOpacity="0.45"
                    stroke="#38bdf8"
                    strokeWidth="3.5"
                  />
                  {/* Inner safe PCB + chip */}
                  <rect x="166" y="76" width="138" height="70" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
                  <rect x="196" y="96" width="78" height="30" rx="5" fill="#0f172a" stroke="#5eead4" strokeWidth="1.8" />
                  <text x="235" y="115" textAnchor="middle" fill="#a7f3d0" fontSize="10.2" fontWeight="700">
                    সুরক্ষিত চিপ ✓
                  </text>
                  {/* Outside static charges kept outside */}
                  <g fill="#c084fc" fontSize="15" fontWeight="800" textAnchor="middle">
                    <text x="114" y="82">−</text>
                    <text x="108" y="122">−</text>
                    <text x="116" y="158">−</text>
                    <text x="356" y="82">−</text>
                    <text x="362" y="122">−</text>
                    <text x="354" y="158">−</text>
                  </g>
                  <text x="235" y="189" textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="700">
                    পরিবাহী ধাতব স্তর (ফ্যারাডে খাঁচার মতো সুরক্ষা)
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
