"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface TruckStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: TruckStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "চার্জ জমে যাওয়া",
    title: "জ্বালানি ট্রাক চলার সময় কীভাবে স্থির চার্জ জমে যায়?",
    body: (
      <>
        একটি পেট্রোল বা ডিজেলবাহী ট্রাক যখন মহাসড়ক দিয়ে দ্রুত গতিতে চলে, তখন
        একসাথে কয়েকটি জায়গায় <strong>ঘর্ষণ</strong> ঘটে। প্রথমত, ট্রাকের
        রাবারের টায়ার ও রাস্তার ঘর্ষণে এবং বাতাসের সাথে ধাতব বডির ক্রমাগত
        ঘর্ষণে ট্রাকের গায়ে স্থির চার্জ জমতে পারে। এর চেয়েও বড় কারণ হলো —
        ট্যাংকের ভেতরের পেট্রোল বা ডিজেল অন্তরক তরল হওয়ায় ট্রাক চলার সময় তা
        ট্যাংকের দেয়ালের সাথে বারবার <strong>ছলকে (sloshing)</strong> ও ধাক্কা
        খেয়ে প্রচুর স্থির চার্জ তৈরি করে। এমনকি পাম্পের পাইপ দিয়ে যখন দ্রুত
        জ্বালানি প্রবাহিত হয়, তখনও পাইপ ও জ্বালানির ঘর্ষণে বিপুল{" "}
        <strong>স্থির চার্জ</strong> জমে যায়!
      </>
    ),
    caption: "টায়ার-রাস্তা-বাতাসের ঘর্ষণ ও জ্বালানির নড়াচড়া ⇒ ট্রাকে স্থির চার্জ জমে যায়!",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ভয়াবহ বিপদ!",
    title: "সতর্কতা না নিলে স্পার্ক থেকে আগুন ও বিস্ফোরণ!",
    body: (
      <>
        ফটোকপি মেশিন বা ভ্যান ডি গ্রাফ যন্ত্রে স্থির বিদ্যুৎ আমাদের উপকার
        করেছিল, কিন্তু <strong>জ্বালানি ট্রাকে</strong> এটি হয়ে ওঠে মারাত্মক
        এক <strong>বিপদ</strong>! ট্রাকের সাধারণ টায়ারগুলো রাবারের (অন্তরক)
        হলে জমে থাকা অতিরিক্ত চার্জগুলো মাটিতে যেতে না পেরে ট্রাকের বডিতেই জমা
        হয়ে বিভব অনেক বাড়িয়ে দেয়। এখন জ্বালানি ঢালার বা ভরার সময় যখন পাম্পের
        ধাতব নজল ট্যাংকের মুখের কাছে আনা হয়, তখন এই বড় বিভব পার্থক্যের কারণে
        হঠাৎ একটি চার্জ <strong>বাতাস চিরে লাফ দিয়ে</strong> একটি ছোট্ট কিন্তু
        খুব গরম <strong>বৈদ্যুতিক স্ফুলিঙ্গ (Spark)</strong> তৈরি করতে পারে!
        আর ট্যাংকের মুখে সবসময় বাতাসের সাথে মেশানো অত্যন্ত দাহ্য{" "}
        <strong>জ্বালানি বাষ্প</strong> ভাসতে থাকে — ওই একটা ছোট্ট স্পার্কই
        সেই বাষ্পে মুহূর্তের মধ্যে আগুন ধরিয়ে ভয়াবহ <strong>বিস্ফোরণ</strong>{" "}
        ঘটাতে পারে!
      </>
    ),
    caption: "জমে থাকা চার্জ → স্পার্ক → দাহ্য জ্বালানি বাষ্পে মুহূর্তেই আগুন/বিস্ফোরণ!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সমাধান ১",
    title: "জ্বালানি নামানোর আগেই ভূসংযোগ তার (Grounding) লাগানো হয়!",
    body: (
      <>
        এই ভয়াবহ দুর্ঘটনা এড়ানোর সবচেয়ে নির্ভরযোগ্য ও বাধ্যতামূলক নিয়ম হলো{" "}
        <strong>ভূসংযোগ (Grounding) ও বন্ডিং (Bonding)</strong>। পেট্রোল বা
        ডিজেল ভরার বা নামানোর ঠিক <strong>আগেই</strong> ট্রাকের ধাতব ট্যাংককে
        একটি পরিবাহী তার ও ক্লিপের মাধ্যমে <strong>মাটির সাথে</strong> (এবং
        জ্বালানি স্টেশনের ধাতব পাইপের সাথে) যুক্ত করে দেওয়া হয়। মাটি বা পৃথিবী
        একটি বিশাল আধার — তাই ট্রাকে জমে থাকা সমস্ত অতিরিক্ত ইলেকট্রন ওই তার
        বেয়ে নিরাপদে ও নিঃশব্দে <strong>মাটিতে চলে যায়</strong>। ফলে ট্রাক ও
        জ্বালানি পাইপের মধ্যে কোনো বিভব পার্থক্য থাকে না এবং কোনো{" "}
        <strong>স্পার্ক তৈরি হওয়ার সুযোগই থাকে না</strong>!
      </>
    ),
    caption: "ভূসংযোগ তার → অতিরিক্ত চার্জ নিরাপদে মাটিতে চলে যায় → স্পার্ক প্রতিরোধ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সমাধান ২",
    title: "ধাতব শিকল ও অ্যান্টি-স্ট্যাটিক টায়ার",
    body: (
      <>
        শুধু জ্বালানি নামানোর সময়ই নয়, ট্রাক যখন রাস্তায় চলে তখনও যেন কখনো
        বিপজ্জনক পরিমাণ চার্জ জমে না ওঠে, তার জন্যও আলাদা ব্যবস্থা নেওয়া হয়।
        অনেক পুরনো জ্বালানি ট্রাকের পেছন দিকে একটি <strong>ধাতব শিকল</strong>{" "}
        ঝুলিয়ে রাখা হতো, যা রাস্তার গায়ে ছুঁয়ে চলত এবং জমে থাকা চার্জকে সাথে
        সাথেই মাটিতে পাঠিয়ে দিত। আর আজকালকার আধুনিক জ্বালানি ট্রাকে তৈরি করা
        হয় বিশেষ <strong>অ্যান্টি-স্ট্যাটিক টায়ার</strong> — রাবারের সাথে
        নির্দিষ্ট পরিমাণ কার্বন মিশিয়ে টায়ারগুলোকে হালকা পরিবাহী করা হয়। ফলে
        রাস্তায় চলতে চলতেই অতিরিক্ত চার্জ ধীরে ধীরে মাটিতে চলে যায় এবং ট্রাকটি
        সবসময় নিরাপদ থাকে!
      </>
    ),
    caption: "অ্যান্টি-স্ট্যাটিক টায়ার / ধাতব শিকল → চলন্ত অবস্থায়ই চার্জ মাটিতে চলে যায় ✓",
  },
];

export function FuelTruckScrollStory() {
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
        const spark = root.querySelector<SVGElement>(".ft-spark");
        if (spark) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            spark,
            { opacity: 0.2 },
            { opacity: 1, duration: 0.45, ease: "sine.inOut" }
          );
        }
      } else if (activeStep === 2) {
        const dots = root.querySelectorAll<SVGGElement>(".ft-ground-e");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 3,
          duration: 3,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t * 0.5 + i * 0.33) % 1;
              const x = p < 0.4 ? 326 + (p / 0.4) * 58 : 384;
              const y = p < 0.4 ? 128 : 128 + ((p - 0.4) / 0.6) * 58;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
            });
          },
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
      data-fuel-truck-story="true"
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
                অ্যানিমেশন · জ্বালানি ট্রাক (স্থির বিদ্যুতের বিপদ)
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
              aria-label="জ্বালানি ট্রাকে স্থির চার্জ জমা হওয়া, স্পার্কের বিপদ এবং ভূসংযোগের মাধ্যমে নিরাপত্তা"
            >
              {/* Road */}
              <line x1="16" y1="186" x2="454" y2="186" stroke="#64748b" strokeWidth="4" />

              {/* Fuel tanker body */}
              <rect x="86" y="78" width="182" height="72" rx="22" fill="#1e293b" stroke={activeStep === 1 ? "#fb7185" : "#94a3b8"} strokeWidth="2.4" />
              <text x="177" y="118" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                পেট্রোল / ডিজেল ট্যাংক
              </text>
              {/* Cab */}
              <path d="M 274 96 L 318 96 L 330 124 L 330 150 L 274 150 Z" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
              {/* Chassis */}
              <rect x="82" y="150" width="248" height="10" rx="4" fill="#475569" />

              {/* Wheels */}
              {[124, 174, 304].map((wx) => (
                <circle
                  key={wx}
                  cx={wx}
                  cy="169"
                  r="17"
                  fill={activeStep === 3 ? "#0f766e" : "#0f172a"}
                  stroke={activeStep === 3 ? "#5eead4" : "#94a3b8"}
                  strokeWidth="3.5"
                />
              ))}

              {/* Static charge buildup on Step 0 & 1 */}
              {(activeStep === 0 || activeStep === 1) && (
                <g fill="#c084fc" fontSize="15" fontWeight="800" textAnchor="middle">
                  <text x="112" y="70">−</text>
                  <text x="150" y="70">−</text>
                  <text x="190" y="70">−</text>
                  <text x="230" y="70">−</text>
                  <text x="262" y="92">−</text>
                </g>
              )}

              {/* Step 1: Spark & fire hazard */}
              {activeStep === 1 && (
                <g className="ft-spark">
                  <path d="M 334 114 L 366 96 L 356 120 L 392 104" fill="none" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="378" cy="112" r="24" fill="#ef4444" fillOpacity="0.45" />
                  <text x="394" y="64" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">
                    স্পার্ক → আগুন!
                  </text>
                </g>
              )}

              {/* Step 2: Grounding wire carrying electrons safely into earth */}
              {activeStep === 2 && (
                <g>
                  <path d="M 326 128 L 384 128 L 384 186" fill="none" stroke="#4ade80" strokeWidth="3" />
                  <line x1="364" y1="194" x2="404" y2="194" stroke="#4ade80" strokeWidth="2.5" />
                  <line x1="372" y1="201" x2="396" y2="201" stroke="#4ade80" strokeWidth="2" />
                  <line x1="378" y1="208" x2="390" y2="208" stroke="#4ade80" strokeWidth="1.6" />
                  <text x="384" y="222" textAnchor="middle" fill="#86efac" fontSize="9.2" fontWeight="700">ভূসংযোগ</text>
                  {[0, 1, 2].map((i) => (
                    <g key={i} className="ft-ground-e">
                      <circle r="5.5" fill="#38bdf8" />
                      <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">−</text>
                    </g>
                  ))}
                  <text x="235" y="26" textAnchor="middle" fill="#bbf7d0" fontSize="11.2" fontWeight="700">
                    অতিরিক্ত চার্জ নিরাপদে মাটিতে চলে যাচ্ছে ✓
                  </text>
                </g>
              )}

              {/* Step 3: Metal chain & anti-static tires */}
              {activeStep === 3 && (
                <g>
                  <line x1="92" y1="160" x2="92" y2="186" stroke="#fde047" strokeWidth="3.5" strokeDasharray="4 3" />
                  <text x="58" y="176" textAnchor="middle" fill="#fde047" fontSize="8.6" fontWeight="700">ধাতব শিকল</text>
                  <text x="235" y="26" textAnchor="middle" fill="#5eead4" fontSize="11.2" fontWeight="700">
                    অ্যান্টি-স্ট্যাটিক টায়ার ও ধাতব শিকল → চলন্ত অবস্থায়ই নিরাপদ ✓
                  </text>
                </g>
              )}

              {activeStep === 0 && (
                <text x="235" y="26" textAnchor="middle" fill="#e9d5ff" fontSize="11.2" fontWeight="700">
                  ঘর্ষণ ও জ্বালানির নড়াচড়ায় ট্রাকে স্থির চার্জ জমা হয়
                </text>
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
