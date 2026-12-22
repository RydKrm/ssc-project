"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TermKey =
  | "centers"
  | "radius"
  | "axis"
  | "opticalCenter"
  | "aperture"
  | "focus"
  | "focalLength"
  | "power"
  | "all";

interface TermStep {
  id: number;
  key: TermKey;
  badge: string;
  symbol: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: TermStep[] = [
  {
    id: 0,
    key: "centers",
    badge: "ধাপ ১",
    symbol: "C₁, C₂",
    title: "বক্রতার কেন্দ্র (Center of Curvature)",
    body: (
      <>
        লেন্সের দুটি গোলীয় পৃষ্ঠ যে দুটি কাল্পনিক কাচের গোলকের অংশ, সেই গোলক
        দুটির কেন্দ্রকে <strong>বক্রতার কেন্দ্র (C₁, C₂)</strong> বলে। (প্রতিটি
        গোলীয় পৃষ্ঠের নিজস্ব একটি করে বক্রতার কেন্দ্র থাকে।)
      </>
    ),
    caption: "বক্রতার কেন্দ্র (C₁, C₂): দুটি গোলকের কেন্দ্র যেগুলো থেকে লেন্সের পৃষ্ঠ তৈরি।",
  },
  {
    id: 1,
    key: "radius",
    badge: "ধাপ ২",
    symbol: "R₁, R₂",
    title: "বক্রতার ব্যাসার্ধ (Radius of Curvature)",
    body: (
      <>
        লেন্সের যেকোনো গোলীয় পৃষ্ঠ যে গোলকের অংশ, সেই গোলকের ব্যাসার্ধকে ওই
        পৃষ্ঠের <strong>বক্রতার ব্যাসার্ধ (R₁, R₂)</strong> বলে। পৃষ্ঠ যত বেশি
        বাঁকানো (গোল) হবে, বক্রতার ব্যাসার্ধ তত ছোট হবে।
      </>
    ),
    caption: "বক্রতার ব্যাসার্ধ (R₁, R₂): কেন্দ্র C₁/C₂ থেকে লেন্সের পৃষ্ঠ পর্যন্ত দূরত্ব।",
  },
  {
    id: 2,
    key: "axis",
    badge: "ধাপ ৩",
    symbol: "C₁C₂",
    title: "প্রধান অক্ষ (Principal Axis)",
    body: (
      <>
        লেন্সের দুটি বক্রতার কেন্দ্র (<strong>C₁</strong> ও <strong>C₂</strong>)
        দিয়ে আঁকা সরলরেখাকে <strong>প্রধান অক্ষ (Principal Axis)</strong> বলে।
        (একটি পৃষ্ঠ সমতল হলে, বক্রতার কেন্দ্র থেকে সমতল পৃষ্ঠের ওপর অঙ্কিত
        লম্বরেখাই প্রধান অক্ষ।)
      </>
    ),
    caption: "প্রধান অক্ষ: C₁ ও C₂ সংযোগকারী অসীম কাল্পনিক সরলরেখা।",
  },
  {
    id: 3,
    key: "opticalCenter",
    badge: "ধাপ ৪",
    symbol: "O",
    title: "আলোককেন্দ্র (Optical Center)",
    body: (
      <>
        লেন্সের ভেতরে প্রধান অক্ষের ওপর অবস্থিত যে নির্দিষ্ট বিন্দু দিয়ে কোনো
        আলোকরশ্মি গেলে প্রতিসরণের পর তার দিক পরিবর্তন হয় না (পাতলা লেন্সে
        একেবারে সোজা বেরিয়ে যায়), তাকে <strong>আলোককেন্দ্র (O)</strong> বলে।
      </>
    ),
    caption: "আলোককেন্দ্র (O): এই বিন্দু দিয়ে যাওয়া রশ্মি সোজা পথে বেরিয়ে যায়।",
  },
  {
    id: 4,
    key: "aperture",
    badge: "ধাপ ৫",
    symbol: "MM'",
    title: "উন্মেষ বা অ্যাপারচার (Aperture)",
    body: (
      <>
        লেন্সের দুটি প্রান্তবিন্দুর (<strong>M</strong> ও{" "}
        <strong>M&apos;</strong>) মধ্যবর্তী সরলরৈখিক ব্যাস বা কার্যকর অংশটিকে
        (যেখান দিয়ে আলো প্রবেশ করে) লেন্সের <strong>উন্মেষ (Aperture)</strong>{" "}
        বলে। উন্মেষ যত বড় হবে, লেন্স দিয়ে তত বেশি আলো ঢুকতে পারবে।
      </>
    ),
    caption: "উন্মেষ (MM'): লেন্সের কার্যকর ব্যাস যেখান দিয়ে আলো প্রতিসরিত হয়।",
  },
  {
    id: 5,
    key: "focus",
    badge: "ধাপ ৬",
    symbol: "F₁, F₂",
    title: "প্রধান ফোকাস বা ফোকাস বিন্দু (Principal Focus)",
    body: (
      <>
        প্রধান অক্ষের সমান্তরাল আলোকরশ্মিগুলো লেন্সে প্রতিসরণের পর প্রধান
        অক্ষের ওপর প্রকৃতপক্ষে যে বিন্দুতে <strong>মিলিত হয়</strong> (উত্তল
        লেন্সে বাস্তব), অথবা যে বিন্দু থেকে <strong>ছড়িয়ে পড়ছে বলে মনে হয়</strong>{" "}
        (অবতল লেন্সে অবাস্তব), তাকে <strong>প্রধান ফোকাস (F)</strong> বলে।
        আলো দুই দিক থেকেই যেতে পারে বলে প্রতিটি লেন্সে দুটি ফোকাস (
        <strong>F₁</strong> ও <strong>F₂</strong>) থাকে।
      </>
    ),
    caption: "প্রধান ফোকাস (F₁, F₂): সমান্তরাল রশ্মিগুলো যেখানে মিলিত হয়।",
  },
  {
    id: 6,
    key: "focalLength",
    badge: "ধাপ ৭",
    symbol: "f",
    title: "ফোকাস দূরত্ব (Focal Length) ও ফোকাস তল",
    body: (
      <>
        লেন্সের <strong>আলোককেন্দ্র (O)</strong> থেকে{" "}
        <strong>প্রধান ফোকাস (F)</strong> পর্যন্ত দূরত্বকে{" "}
        <strong>ফোকাস দূরত্ব (f)</strong> বলে। আর প্রধান ফোকাস দিয়ে প্রধান
        অক্ষের ওপর লম্বভাবে কল্পনা করা সমতলটিকে বলা হয়{" "}
        <strong>ফোকাস তল (Focal Plane)</strong>। উত্তল লেন্সে{" "}
        <span className="font-mono text-[0.92em]">f &gt; 0</span> এবং অবতল
        লেন্সে <span className="font-mono text-[0.92em]">f &lt; 0</span>।
      </>
    ),
    caption: "ফোকাস দূরত্ব (f = OF) এবং F বিন্দুতে খাড়া কল্পিত ফোকাস তল।",
  },
  {
    id: 7,
    key: "power",
    badge: "ধাপ ৮",
    symbol: "P = 1/f",
    title: "লেন্সের ক্ষমতা (Power of a Lens)",
    body: (
      <>
        একগুচ্ছ সমান্তরাল আলোকরশ্মিকে কোনো লেন্স কতটা বেশি{" "}
        <strong>একত্রিত (অভিসারী)</strong> বা <strong>ছড়িয়ে (অপসারী)</strong>{" "}
        দিতে পারে, তার পরিমাপকেই <strong>লেন্সের ক্ষমতা (P)</strong> বলে। এর
        সূত্র হলো{" "}
        <span className="font-mono text-[0.92em]">P = 1 / f</span> (যেখানে{" "}
        <span className="font-mono text-[0.92em]">f</span> অবশ্যই{" "}
        <strong>মিটার</strong> এককে)। ক্ষমতার এসআই একক হলো{" "}
        <strong>ডায়াপ্টার (D)</strong> — উত্তল লেন্সের ক্ষমতা ধনাত্মক (
        <span className="font-mono text-[0.92em]">+D</span>) এবং অবতল লেন্সের
        ক্ষমতা ঋণাত্মক (<span className="font-mono text-[0.92em]">−D</span>)।
      </>
    ),
    caption: "f যত ছোট, লেন্সের ক্ষমতা P তত বেশি (যেমন f = 0.25 m ⇒ P = +4.0 D)।",
  },
  {
    id: 8,
    key: "all",
    badge: "সবগুলো",
    symbol: "পূর্ণাঙ্গ চিত্র",
    title: "সবগুলো রাশি একসাথে (এক নজরে পূর্ণাঙ্গ চিত্র)",
    body: (
      <>
        এবার ডান পাশের চিত্রে লেন্সের সবগুলো রাশি একসাথে মিলিয়ে দেখে নাও:{" "}
        <strong>বক্রতার কেন্দ্র (C₁, C₂)</strong>,{" "}
        <strong>বক্রতার ব্যাসার্ধ (R₁, R₂)</strong>,{" "}
        <strong>প্রধান অক্ষ</strong>, <strong>আলোককেন্দ্র (O)</strong>,{" "}
        <strong>উন্মেষ (MM&apos;)</strong>,{" "}
        <strong>প্রধান ফোকাস (F₁, F₂)</strong> এবং{" "}
        <strong>ফোকাস দূরত্ব (f)</strong>। এই রাশিগুলো পরিষ্কার থাকলে উত্তল ও
        অবতল লেন্সের পরের আলোচনাগুলো একেবারে সহজ হয়ে যাবে!
      </>
    ),
    caption: "পূর্ণাঙ্গ চিত্র: C₁, C₂, R₁, R₂, O, MM', F₁, F₂ ও f একসাথে ✓",
  },
];

// Shared geometry for the thin/conceptual biconvex lens diagram
const LX = 235;
const LY = 116;
const F_DIST = 64; // F1 at 171, F2 at 299
const C_DIST = 128; // C2 at 107, C1 at 363
const LENS_TOP = 42;
const LENS_BOT = 190;

export function LensTermsScrollStory() {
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

      const currentKey = STEPS[activeStep]?.key;
      if (currentKey === "opticalCenter") {
        const dot = root.querySelector<SVGCircleElement>(".lt-o-dot");
        if (dot) {
          const sim = { p: 0 };
          tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
            p: 1,
            duration: 2.2,
            ease: "none",
            onUpdate: () => {
              dot.setAttribute("cx", (68 + 334 * sim.p).toFixed(1));
              dot.setAttribute("cy", (66 + 100 * sim.p).toFixed(1));
            },
          });
        }
      } else if (currentKey === "focus" || currentKey === "all") {
        const dots = root.querySelectorAll<SVGCircleElement>(".lt-f-dot");
        if (dots.length) {
          const sim = { t: 0 };
          const ys = [72, 160];
          tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
            t: 3.2,
            duration: 3.2,
            ease: "none",
            onUpdate: () => {
              dots.forEach((dot, i) => {
                const p = (sim.t * 0.45 + i * 0.1) % 1;
                const y0 = ys[i % ys.length];
                if (p <= 0.52) {
                  const q = p / 0.52;
                  dot.setAttribute("cx", (36 + (LX - 36) * q).toFixed(1));
                  dot.setAttribute("cy", y0.toFixed(1));
                } else {
                  const q = (p - 0.52) / 0.48;
                  const xEnd = LX + F_DIST * 1.9;
                  const yEnd = LY + ((LY - y0) / F_DIST) * (xEnd - (LX + F_DIST));
                  dot.setAttribute("cx", (LX + (xEnd - LX) * q).toFixed(1));
                  dot.setAttribute("cy", (y0 + (yEnd - y0) * q).toFixed(1));
                }
              });
            },
          });
        }
      } else if (currentKey === "centers") {
        const rings = root.querySelectorAll<SVGCircleElement>(".lt-c-ring");
        if (rings.length) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            rings,
            { opacity: 0.25 },
            { opacity: 0.95, duration: 1.1, ease: "sine.inOut" }
          );
        }
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const k = current.key;
  const showAll = k === "all";

  const hiCenters = showAll || k === "centers";
  const hiRadius = showAll || k === "radius";
  const hiAxis = showAll || k === "axis";
  const hiO = showAll || k === "opticalCenter";
  const hiAperture = showAll || k === "aperture";
  const hiFocus = showAll || k === "focus";
  const hiFocalLen = showAll || k === "focalLength";

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-lens-terms-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: scrolling step cards */}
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
                    "font-mono text-[10px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.symbol}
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

      {/* Right column: sticky stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · লেন্সের মূল রাশি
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
                      ? "w-4 bg-accent"
                      : idx < activeStep
                        ? "w-1.5 bg-accent/45"
                        : "w-1.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="লেন্সের মূল রাশিসমূহ: বক্রতার কেন্দ্র, ব্যাসার্ধ, প্রধান অক্ষ, আলোককেন্দ্র, উন্মেষ, ফোকাস ও ক্ষমতা"
            >
              <defs>
                <filter id="ltGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 7: Dedicated Lens Power comparison */}
              {k === "power" ? (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    লেন্সের ক্ষমতা (P = 1 / f, মিটারে) — ফোকাস যত ছোট, ক্ষমতা তত বেশি!
                  </text>

                  {/* Left: Weak lens (long f) */}
                  <rect x="18" y="42" width="210" height="170" rx="12" fill="#0c2238" stroke="#38bdf8" strokeOpacity="0.45" />
                  <line x1="30" y1="118" x2="216" y2="118" stroke="#64748b" strokeDasharray="3 3" strokeWidth="1" />
                  <path d="M 96 68 Q 108 118 96 168 Q 84 118 96 68 Z" fill="#38bdf8" fillOpacity="0.32" stroke="#7dd3fc" strokeWidth="1.8" />
                  <line x1="34" y1="86" x2="96" y2="86" stroke="#fde047" strokeWidth="2" />
                  <line x1="34" y1="150" x2="96" y2="150" stroke="#fde047" strokeWidth="2" />
                  <line x1="96" y1="86" x2="200" y2="118" stroke="#4ade80" strokeWidth="2" />
                  <line x1="96" y1="150" x2="200" y2="118" stroke="#4ade80" strokeWidth="2" />
                  <circle cx="200" cy="118" r="3.5" fill="#4ade80" />
                  <text x="123" y="186" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
                    বড় f = 0.50 m
                  </text>
                  <text x="123" y="201" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">
                    কম ক্ষমতা: P = +2.0 D
                  </text>

                  {/* Right: Strong lens (short f) */}
                  <rect x="242" y="42" width="210" height="170" rx="12" fill="#042f2e" stroke="#2dd4bf" strokeOpacity="0.5" />
                  <line x1="254" y1="118" x2="440" y2="118" stroke="#64748b" strokeDasharray="3 3" strokeWidth="1" />
                  <path d="M 320 68 Q 340 118 320 168 Q 300 118 320 68 Z" fill="#2dd4bf" fillOpacity="0.4" stroke="#99f6e4" strokeWidth="2" />
                  <line x1="258" y1="86" x2="320" y2="86" stroke="#fde047" strokeWidth="2" />
                  <line x1="258" y1="150" x2="320" y2="150" stroke="#fde047" strokeWidth="2" />
                  <line x1="320" y1="86" x2="378" y2="118" stroke="#4ade80" strokeWidth="2" />
                  <line x1="320" y1="150" x2="378" y2="118" stroke="#4ade80" strokeWidth="2" />
                  <circle cx="378" cy="118" r="3.5" fill="#4ade80" />
                  <text x="347" y="186" textAnchor="middle" fill="#99f6e4" fontSize="10" fontWeight="700">
                    ছোট f = 0.25 m
                  </text>
                  <text x="347" y="201" textAnchor="middle" fill="#4ade80" fontSize="10" fontWeight="700">
                    বেশি ক্ষমতা: P = +4.0 D ✓
                  </text>
                </g>
              ) : (
                <g>
                  {/* Ghost spheres for centers & radii */}
                  {(k === "centers" || k === "radius" || showAll) && (
                    <g opacity={showAll ? "0.28" : "0.6"}>
                      <circle cx={LX - C_DIST} cy={LY} r={C_DIST + 14} fill="none" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1" />
                      <circle cx={LX + C_DIST} cy={LY} r={C_DIST + 14} fill="none" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1" />
                    </g>
                  )}

                  {/* Principal Axis */}
                  <line
                    x1="14"
                    y1={LY}
                    x2="456"
                    y2={LY}
                    stroke={hiAxis ? "#fde047" : "#64748b"}
                    strokeWidth={k === "axis" ? "2.8" : hiAxis ? "1.6" : "1.1"}
                    strokeDasharray={k === "axis" ? undefined : "4 4"}
                    strokeOpacity={hiAxis ? "1" : "0.55"}
                  />
                  {hiAxis && (
                    <text x="454" y={LY - 8} textAnchor="end" fill="#fef08a" fontSize="9.2" fontWeight="700">
                      প্রধান অক্ষ
                    </text>
                  )}

                  {/* Convex Lens */}
                  <path
                    d={`M ${LX} ${LENS_TOP} Q ${LX + 34} ${LY} ${LX} ${LENS_BOT} Q ${LX - 34} ${LY} ${LX} ${LENS_TOP} Z`}
                    fill="#38bdf8"
                    fillOpacity="0.24"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />

                  {/* Aperture MM' */}
                  {hiAperture && (
                    <g>
                      <line
                        x1={LX}
                        y1={LENS_TOP}
                        x2={LX}
                        y2={LENS_BOT}
                        stroke="#fb923c"
                        strokeWidth={k === "aperture" ? "3" : "1.4"}
                        strokeDasharray="3 3"
                      />
                      <circle cx={LX} cy={LENS_TOP} r="3.2" fill="#fb923c" />
                      <circle cx={LX} cy={LENS_BOT} r="3.2" fill="#fb923c" />
                      <text x={LX + 8} y={LENS_TOP + 6} fill="#fdba74" fontSize="10" fontWeight="700">
                        M
                      </text>
                      <text x={LX + 8} y={LENS_BOT + 2} fill="#fdba74" fontSize="10" fontWeight="700">
                        M&apos;
                      </text>
                    </g>
                  )}

                  {/* Radii of curvature R1, R2 */}
                  {hiRadius && (
                    <g>
                      <line
                        x1={LX - C_DIST}
                        y1={LY}
                        x2={LX + 8}
                        y2={LENS_TOP + 34}
                        stroke="#f472b6"
                        strokeWidth={k === "radius" ? "2.6" : "1.5"}
                        strokeDasharray="4 3"
                      />
                      <text x={LX - C_DIST / 2} y={LY - 24} textAnchor="middle" fill="#f9a8d4" fontSize="9.8" fontWeight="700">
                        R₁
                      </text>
                      <line
                        x1={LX + C_DIST}
                        y1={LY}
                        x2={LX - 8}
                        y2={LENS_TOP + 34}
                        stroke="#f472b6"
                        strokeWidth={k === "radius" ? "2.6" : "1.5"}
                        strokeDasharray="4 3"
                      />
                      <text x={LX + C_DIST / 2} y={LY - 24} textAnchor="middle" fill="#f9a8d4" fontSize="9.8" fontWeight="700">
                        R₂
                      </text>
                    </g>
                  )}

                  {/* Centers of curvature C1, C2 */}
                  {hiCenters && (
                    <g>
                      {k === "centers" && (
                        <>
                          <circle className="lt-c-ring" cx={LX - C_DIST} cy={LY} r="10" fill="none" stroke="#fb923c" strokeWidth="1.8" />
                          <circle className="lt-c-ring" cx={LX + C_DIST} cy={LY} r="10" fill="none" stroke="#fb923c" strokeWidth="1.8" />
                        </>
                      )}
                      <circle cx={LX - C_DIST} cy={LY} r="4.2" fill="#fb923c" />
                      <text x={LX - C_DIST} y={LY + 18} textAnchor="middle" fill="#fdba74" fontSize="10.2" fontWeight="700">
                        C₂
                      </text>
                      <circle cx={LX + C_DIST} cy={LY} r="4.2" fill="#fb923c" />
                      <text x={LX + C_DIST} y={LY + 18} textAnchor="middle" fill="#fdba74" fontSize="10.2" fontWeight="700">
                        C₁
                      </text>
                    </g>
                  )}

                  {/* Optical Center O (+ straight ray when highlighted) */}
                  {k === "opticalCenter" && (
                    <g>
                      <line x1="68" y1="66" x2="402" y2="166" stroke="#fde047" strokeWidth="2.4" />
                      <circle className="lt-o-dot" r="4.4" fill="#fde047" filter="url(#ltGlow)" />
                    </g>
                  )}
                  {hiO && (
                    <g>
                      {k === "opticalCenter" && (
                        <circle cx={LX} cy={LY} r="9" fill="none" stroke="#f43f5e" strokeWidth="1.8" />
                      )}
                      <circle cx={LX} cy={LY} r={k === "opticalCenter" ? "4.8" : "3.6"} fill={k === "opticalCenter" ? "#f43f5e" : "#ffffff"} />
                      <text x={LX - 11} y={LY + 16} fill={k === "opticalCenter" ? "#fda4af" : "#e2e8f0"} fontSize="10.2" fontWeight="700">
                        O
                      </text>
                    </g>
                  )}

                  {/* Parallel rays converging to F2 (focus step & all step) */}
                  {(k === "focus" || showAll) && (
                    <g opacity={showAll ? "0.7" : "1"}>
                      {[72, 160].map((y0, i) => {
                        const xEnd = LX + F_DIST * 1.9;
                        const yEnd = LY + ((LY - y0) / F_DIST) * (xEnd - (LX + F_DIST));
                        return (
                          <g key={i}>
                            <line x1="36" y1={y0} x2={LX} y2={y0} stroke="#fde047" strokeWidth={showAll ? "1.6" : "2.2"} />
                            <line x1={LX} y1={y0} x2={xEnd} y2={yEnd} stroke="#4ade80" strokeWidth={showAll ? "1.6" : "2.2"} />
                            <circle className="lt-f-dot" r="3.4" fill="#fde047" filter="url(#ltGlow)" />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {/* Principal foci F1, F2 */}
                  {(hiFocus || hiFocalLen) && (
                    <g>
                      <circle cx={LX - F_DIST} cy={LY} r="3.8" fill="#4ade80" />
                      <text x={LX - F_DIST} y={LY + 17} textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700">
                        F₁
                      </text>
                      <circle cx={LX + F_DIST} cy={LY} r="3.8" fill="#4ade80" />
                      <text x={LX + F_DIST} y={LY + 17} textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700">
                        F₂
                      </text>
                      {k === "focus" && (
                        <circle cx={LX + F_DIST} cy={LY} r="9" fill="none" stroke="#4ade80" strokeWidth="1.8" />
                      )}
                    </g>
                  )}

                  {/* Focal length f & focal plane */}
                  {hiFocalLen && (
                    <g>
                      <line
                        x1={LX + F_DIST}
                        y1="54"
                        x2={LX + F_DIST}
                        y2="178"
                        stroke="#a78bfa"
                        strokeWidth={k === "focalLength" ? "2" : "1.1"}
                        strokeDasharray="4 4"
                      />
                      {k === "focalLength" && (
                        <text x={LX + F_DIST + 6} y="66" fill="#c4b5fd" fontSize="9.2" fontWeight="700">
                          ফোকাস তল
                        </text>
                      )}
                      <line x1={LX} y1="152" x2={LX + F_DIST} y2="152" stroke="#4ade80" strokeWidth="2" />
                      <text x={LX + F_DIST / 2} y="166" textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700">
                        f
                      </text>
                    </g>
                  )}

                  {/* Header badge inside SVG */}
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    {showAll
                      ? "সব রাশি একসাথে: C₁, C₂, R₁, R₂, প্রধান অক্ষ, O, MM', F₁, F₂ ও f ✓"
                      : `${current.title} (${current.symbol})`}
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
