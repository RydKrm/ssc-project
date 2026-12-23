"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface LightningStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: LightningStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মেঘে চার্জ",
    title: "ঝড়ের মেঘের ভেতর ঘর্ষণে বিপুল স্থির চার্জ তৈরি হয়",
    body: (
      <>
        বজ্রপাত আসলে প্রকৃতির সবচেয়ে ভয়ংকর ও বিশাল{" "}
        <strong>স্থির বিদ্যুতের</strong> প্রকাশ! ঝড়ের সময় আকাশের ঘন কালো মেঘের
        ভেতর প্রবল বায়ুপ্রবাহে পানির ফোঁটা ও বরফকুচিগুলোর মধ্যে বারবার সংঘর্ষ ও
        ঘর্ষণ ঘটে। এতে চার্জ আলাদা হয়ে যায় — সাধারণত হালকা{" "}
        <strong>ধনাত্মক (+) চার্জযুক্ত</strong> কণাগুলো মেঘের ওপরের দিকে উঠে
        যায়, আর ভারী <strong>ঋণাত্মক (−) চার্জযুক্ত</strong> কণাগুলো মেঘের
        নিচের অংশে জমা হতে থাকে।
      </>
    ),
    caption: "মেঘের ওপরে (+) চার্জ, আর নিচের অংশে বিশাল (−) চার্জ জমা হয়।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "আবেশ ও বিভব",
    title: "মেঘের (−) চার্জ নিচের উঁচু ভবনে (+) চার্জ টেনে আনে!",
    body: (
      <>
        মেঘের নিচের অংশে জমা হওয়া প্রচণ্ড ঋণাত্মক (−) চার্জ{" "}
        <strong>স্থির বৈদ্যুতিক আবেশের (Induction)</strong> কারণে ঠিক নিচের
        মাটি, গাছপালা এবং বিশেষ করে উঁচু দালানের ছাদ থেকে ইলেকট্রনগুলোকে নিচের
        দিকে ঠেলে দেয়। ফলে ভবনের চূড়ায় বিপুল পরিমাণ{" "}
        <strong>ধনাত্মক (+) চার্জ</strong> জমে ওঠে। সাধারণত বাতাস বিদ্যুৎ
        অপরিবাহী হলেও, মেঘ ও মাটির মধ্যবর্তী বিভব পার্থক্য কোটি কোটি ভোল্টে
        পৌঁছে গেলে বাতাস আয়নিত হয়ে হঠাৎ পরিবাহী পথ তৈরি করে ফেলে!
      </>
    ),
    caption: "আবেশের ফলে উঁচু ভবনের চূড়ায় বিপুল (+) চার্জ জমা হয় → তীব্র বিভব পার্থক্য!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বজ্রপাত!",
    title: "সুরক্ষা না থাকলে ভবনে সরাসরি বজ্রপাত আঘাত হানে!",
    body: (
      <>
        উঁচু ভবনে কোনো বজ্রনিরোধক ব্যবস্থা না থাকলে মেঘের বিশাল (−) চার্জ
        বাতাস চিরে একটি আঁকাবাঁকা আলোকিত পথে সরাসরি ভবনের ছাদে বা চূড়ায় আছড়ে
        পড়ে — এটাই <strong>বজ্রপাত (Lightning)</strong>। এই মুহূর্তে হাজার
        হাজার অ্যাম্পিয়ার তড়িৎপ্রবাহ ও প্রচণ্ড তাপে (সূর্যের পৃষ্ঠের চেয়েও
        কয়েক গুণ বেশি!) আশপাশের বাতাস হঠাৎ প্রসারিত হয়ে বিকট{" "}
        <strong>বজ্রনাদ</strong> সৃষ্টি করে। এর ফলে দেয়াল ফেটে যাওয়া, আগুন
        লেগে যাওয়া কিংবা ভেতরের সব বৈদ্যুতিক যন্ত্রপাতি পুড়ে যাওয়ার মতো মারাত্মক
        বিপদ ঘটে!
      </>
    ),
    caption: "অরক্ষিত ভবনের ভেতর দিয়ে বজ্রের তীব্র প্রবাহ → আগুন ও কাঠামোগত ক্ষতি!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বজ্রনিরোধক",
    title: "ভবন বাঁচাতে বসানো হয় সূচালো বজ্রনিরোধক দণ্ড!",
    body: (
      <>
        বিজ্ঞানী বেঞ্জামিন ফ্রাঙ্কলিন এই ভয়াবহ বিপদ থেকে দালানকোঠাকে বাঁচাতে{" "}
        <strong>বজ্রনিরোধক দণ্ড (Lightning Rod)</strong> উদ্ভাবন করেন। এর
        মূলত তিনটি অংশ থাকে: প্রথমত, ভবনের সবচেয়ে উঁচু জায়গার ওপরে বসানো একটি
        সূচালো ধাতব (তামার) <strong>শলাকা বা মাথা</strong>; দ্বিতীয়ত, ভবনের
        বাইরের দেয়াল বেয়ে নিচে নেমে আসা একটি মোটা{" "}
        <strong>পরিবাহী তামার তার বা পাত</strong>; এবং তৃতীয়ত, মাটির অনেক গভীরে
        পুঁতে রাখা একটি বড় ধাতব <strong>আর্থিং প্লেট (ভূসংযোগ)</strong>।
      </>
    ),
    caption: "সূচালো তামার দণ্ড + মোটা পরিবাহী তার + মাটির গভীরের আর্থিং প্লেট।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "নিরাপদ পথ",
    title: "বিশাল বিদ্যুৎ ভবনকে না ছুঁয়ে নিরাপদে মাটিতে চলে যায়!",
    body: (
      <>
        পদার্থবিজ্ঞানের নিয়ম অনুযায়ী পরিবাহীর <strong>সূচালো অগ্রভাগে</strong>{" "}
        তড়িৎ ক্ষেত্র সবচেয়ে বেশি শক্তিশালী হয়। তাই আকাশে বজ্রপাত শুরু হলে
        বিদ্যুৎ আশপাশের ভবনের ছাদের বদলে সবচেয়ে সহজ ও উঁচু পথ হিসেবে{" "}
        <strong>বজ্রনিরোধকের সূচালো মাথায়ই</strong> আঘাত হানে। এরপর ওই মোটা
        তামার তার বেয়ে মুহূর্তের মধ্যে বিশাল তড়িৎপ্রবাহ ভবনের দেয়াল, বৈদ্যুতিক
        তার বা ভেতরের মানুষজনকে কোনো ক্ষতি না করেই সোজা{" "}
        <strong>মাটির গভীরে</strong> ছড়িয়ে পড়ে। এভাবেই একটি সাধারণ ধাতব দণ্ড
        বড় বড় দালানকে নিশ্চিত ধ্বংসের হাত থেকে রক্ষা করে!
      </>
    ),
    caption: "বজ্রপাত → সূচালো মাথা → তামার তার → নিরাপদে মাটিতে চলে যায় ✓",
  },
];

export function LightningRodScrollStory() {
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

      if (activeStep === 2) {
        const bolt = root.querySelector<SVGElement>(".lr-bolt-danger");
        if (bolt) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .fromTo(
              bolt,
              { opacity: 0.2 },
              { opacity: 1, duration: 0.42, ease: "sine.inOut" }
            );
        }
      } else if (activeStep === 4) {
        const bolt = root.querySelector<SVGElement>(".lr-bolt-safe");
        const dots = root.querySelectorAll<SVGGElement>(".lr-safe-e");
        const tl = gsap.timeline({ repeat: -1 });
        if (bolt) {
          tl.fromTo(
            bolt,
            { opacity: 0.35 },
            { opacity: 1, duration: 0.4, yoyo: true, repeat: 4, ease: "sine.inOut" },
            0
          );
        }
        const sim = { t: 0 };
        tl.to(
          sim,
          {
            t: 1,
            duration: 2.2,
            ease: "none",
            onUpdate: () => {
              dots.forEach((g, i) => {
                const p = (sim.t + i * 0.33) % 1;
                let x = 280;
                let y = 76;
                if (p < 0.14) {
                  const k = p / 0.14;
                  x = 280;
                  y = 76 + k * 20;
                } else if (p < 0.3) {
                  const k = (p - 0.14) / 0.16;
                  x = 280 + k * 24;
                  y = 96;
                } else {
                  const k = (p - 0.3) / 0.7;
                  x = 304;
                  y = 96 + k * 110;
                }
                g.setAttribute(
                  "transform",
                  `translate(${x.toFixed(1)}, ${y.toFixed(1)})`
                );
              });
            },
          },
          0
        );
        tlRef.current = tl;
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
      data-lightning-rod-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                অ্যানিমেশন · বজ্রপাত ও বজ্রনিরোধক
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
              aria-label="মেঘে চার্জ তৈরি, ভবনে বজ্রপাতের বিপদ এবং বজ্রনিরোধক দণ্ডের মাধ্যমে নিরাপদে মাটিতে পাঠানো"
            >
              {/* Ground */}
              <rect x="0" y="192" width="470" height="34" fill="#1e293b" />
              <line x1="0" y1="192" x2="470" y2="192" stroke="#64748b" strokeWidth="2.5" />

              {/* Storm Cloud */}
              <g transform="translate(0, -14)">
                <path
                  d="M 118 68 C 98 68 92 42 118 38 C 128 18 164 14 182 28 C 204 12 246 16 258 34 C 284 22 316 32 316 52 C 334 56 328 76 306 76 L 122 76 C 110 76 106 68 118 68 Z"
                  fill="#334155"
                  stroke="#64748b"
                  strokeWidth="2"
                />
                {/* Cloud top (+) */}
                <g fill="#fb7185" fontSize="13" fontWeight="800" textAnchor="middle">
                  <text x="152" y="42">+</text>
                  <text x="208" y="34">+</text>
                  <text x="266" y="42">+</text>
                </g>
                {/* Cloud bottom (−) */}
                <g fill="#38bdf8" fontSize="15" fontWeight="800" textAnchor="middle">
                  <text x="136" y="68">−</text>
                  <text x="176" y="68">−</text>
                  <text x="216" y="68">−</text>
                  <text x="256" y="68">−</text>
                  <text x="292" y="68">−</text>
                </g>
              </g>

              {/* Building */}
              <rect
                x="184"
                y="112"
                width="104"
                height="80"
                rx="3"
                fill="#1e293b"
                stroke={activeStep === 2 ? "#fb7185" : "#94a3b8"}
                strokeWidth="2.2"
              />
              {/* Windows */}
              {[198, 224, 250].map((wx) =>
                [126, 148, 170].map((wy) => (
                  <rect
                    key={`${wx}-${wy}`}
                    x={wx}
                    y={wy}
                    width="18"
                    height="12"
                    rx="2"
                    fill="#334155"
                  />
                ))
              )}

              {/* Step 1: Induced (+) on building roof */}
              {activeStep === 1 && (
                <g>
                  <g fill="#fb7185" fontSize="14" fontWeight="800" textAnchor="middle">
                    <text x="200" y="106">+</text>
                    <text x="224" y="106">+</text>
                    <text x="248" y="106">+</text>
                    <text x="272" y="106">+</text>
                  </g>
                  <text x="380" y="128" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">
                    আবেশে ছাদে
                  </text>
                  <text x="380" y="142" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">
                    (+) চার্জ জমা!
                  </text>
                </g>
              )}

              {/* Step 2: Lightning strikes unprotected building */}
              {activeStep === 2 && (
                <g className="lr-bolt-danger">
                  <path
                    d="M 226 62 L 208 82 L 236 88 L 222 112"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="222" cy="114" r="18" fill="#ef4444" fillOpacity="0.45" />
                  <text x="378" y="122" textAnchor="middle" fill="#fca5a5" fontSize="10.8" fontWeight="800">
                    ভবনে আঘাত!
                  </text>
                  <text x="378" y="138" textAnchor="middle" fill="#fde047" fontSize="9.6" fontWeight="700">
                    আগুন ও যন্ত্রপাতি নষ্ট
                  </text>
                </g>
              )}

              {/* Step 3 & 4: Lightning Rod + Copper Cable + Earthing Plate */}
              {(activeStep === 3 || activeStep === 4) && (
                <g>
                  {/* Pointed rod above building */}
                  <line x1="280" y1="112" x2="280" y2="86" stroke="#fde047" strokeWidth="3.5" />
                  <polygon points="280,76 274,88 286,88" fill="#fde047" />
                  {/* Thick copper down-conductor outside the building */}
                  <path d="M 280 96 L 304 96 L 304 206" fill="none" stroke="#f59e0b" strokeWidth="4" />
                  {/* Earthing plate deep underground */}
                  <line x1="284" y1="206" x2="324" y2="206" stroke="#4ade80" strokeWidth="3" />
                  <line x1="292" y1="212" x2="316" y2="212" stroke="#4ade80" strokeWidth="2.2" />
                  <line x1="298" y1="218" x2="310" y2="218" stroke="#4ade80" strokeWidth="1.6" />
                  <text x="374" y="96" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="700">
                    সূচালো ধাতব দণ্ড
                  </text>
                  <text x="380" y="146" textAnchor="middle" fill="#fdba74" fontSize="9.6" fontWeight="700">
                    মোটা তামার তার
                  </text>
                  <text x="382" y="213" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                    ভূসংযোগ (আর্থিং)
                  </text>
                </g>
              )}

              {/* Step 4: Safe strike redirected to earth */}
              {activeStep === 4 && (
                <g>
                  <path
                    className="lr-bolt-safe"
                    d="M 288 60 L 272 67 L 286 71 L 280 76"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {[0, 1, 2].map((i) => (
                    <g key={i} className="lr-safe-e">
                      <circle r="5.5" fill="#38bdf8" />
                      <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">
                        −
                      </text>
                    </g>
                  ))}
                  <text x="104" y="146" textAnchor="middle" fill="#bbf7d0" fontSize="10.4" fontWeight="700">
                    ভবন সম্পূর্ণ
                  </text>
                  <text x="104" y="162" textAnchor="middle" fill="#bbf7d0" fontSize="10.4" fontWeight="700">
                    নিরাপদ ✓
                  </text>
                </g>
              )}

              {/* Top scene note */}
              <text x="72" y="22" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontWeight="600">
                {activeStep === 0 && "ঘর্ষণে মেঘ আহিত হয়"}
                {activeStep === 1 && "আবেশে চার্জ জমা"}
                {activeStep === 2 && "অরক্ষিত ভবন!"}
                {activeStep === 3 && "সুরক্ষিত ভবন"}
                {activeStep === 4 && "নিরাপদে মাটিতে ✓"}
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
