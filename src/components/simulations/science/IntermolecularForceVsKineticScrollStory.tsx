"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ForceStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ForceStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "কণা ও আকর্ষণ বল",
    title: "প্রত্যেক পদার্থ অসংখ্য কণা দিয়ে তৈরি — তাদের মধ্যে আকর্ষণ আছে!",
    body: (
      <>
        প্রত্যেক পদার্থই অসংখ্য অতি ক্ষুদ্র <strong>কণা</strong> (অণু, পরমাণু বা
        আয়ন) দিয়ে তৈরি। এই কণাগুলোর ভেতরে থাকা{" "}
        <strong>ধনাত্মক (+) ও ঋণাত্মক (−) চার্জের</strong> সূক্ষ্ম বৈদ্যুতিক
        টানের কারণে একটি কণা আরেকটি কণাকে নিজের দিকে টেনে ধরে রাখে — একেই বলে{" "}
        <strong>আন্তঃকণা আকর্ষণ বল (Intermolecular Force)</strong>!
      </>
    ),
    caption:
      "অসংখ্য ক্ষুদ্র কণার মধ্যে থাকা বৈদ্যুতিক টানই আন্তঃকণা আকর্ষণ বল — এটি কণাগুলোকে কাছে ধরে রাখে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "দূরত্বের প্রভাব",
    title: "দূরত্ব বাড়লে আকর্ষণ বল খুব দ্রুত দুর্বল হয়ে পড়ে!",
    body: (
      <>
        আন্তঃকণা আকর্ষণ বলের সবচেয়ে বড় নিয়ম হলো —{" "}
        <strong>কণা দুটি যত কাছাকাছি থাকে, টান তত বেশি শক্তিশালী হয়</strong>।
        কিন্তু একবার কোনোভাবে এদের মাঝের দূরত্ব বেড়ে গেলে সেই আকর্ষণ বল{" "}
        <strong>খুব দ্রুত দুর্বল</strong> হয়ে যায় এবং তারা আর সহজে পরস্পরকে ধরে
        রাখতে পারে না।
      </>
    ),
    caption:
      "কাছাকাছি → শক্ত আকর্ষণ বল | দূরে সরে গেলে → আকর্ষণ বল দ্রুত দুর্বল হয়ে পড়ে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "গতিশক্তি ও ফাঁকা স্থান",
    title: "গতিশক্তি কণাগুলোকে দূরে ছুটতে ও ফাঁকা স্থান বাড়াতে চায়!",
    body: (
      <>
        থেমে থাকা ফুটবলের চেয়ে জোরে ছোড়া ফুটবলে অনেক বেশি শক্তি থাকে — গতির
        কারণে থাকা এই শক্তিকেই বলে{" "}
        <strong>গতিশক্তি (Kinetic Energy)</strong>। পদার্থের কণাগুলো কখনোই
        স্থির থাকে না; তারা কাঁপে, গড়ায় বা ছুটে চলে। কণার গতিশক্তি যত বাড়ে,
        আকর্ষণের বন্ধন ভেঙে দূরে যাওয়ার প্রবণতা এবং{" "}
        <strong>মধ্যবর্তী ফাঁকা স্থান (Intermolecular Space)</strong>-ও ততই
        বেড়ে যায়!
      </>
    ),
    caption:
      "কমলা তীর = কণার গতিশক্তি (দূরে ছুটতে চায়) · বেগুনি মাপক = মধ্যবর্তী ফাঁকা স্থান।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "কঠিন বনাম তরল",
    title: "আকর্ষণ জিতলে কঠিন, আর সমান লড়াই হলে তরল!",
    body: (
      <>
        এবার দুই শক্তির লড়াইয়ের ফলাফল দেখো! যখন{" "}
        <strong>আকর্ষণ বল &gt; গতিশক্তি</strong>, তখন কণাগুলো খুব ঘন হয়ে নিজ
        জায়গায় কাঁপে — এটি <strong>কঠিন পদার্থ</strong>। আর যখন দুটি শক্তি{" "}
        <strong>প্রায় সমান</strong> হয়ে যায়, তখন আকর্ষণ কণাগুলোকে পুরো ছাড়ে
        না, আবার গতিশক্তিও এক জায়গায় বেঁধে রাখতে দেয় না — কণাগুলো কাছাকাছি
        থেকে গড়িয়ে চলে, এটি <strong>তরল পদার্থ</strong>!
      </>
    ),
    caption:
      "আকর্ষণ বল জয়ী ⇒ কঠিন (কম্পন) | প্রায় সমান লড়াই ⇒ তরল (গড়িয়ে চলা)।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "গতিশক্তি জয়ী (বায়বীয়)",
    title: "গতিশক্তি জিতে গেলে বন্ধন ছিঁড়ে বায়বীয় অবস্থা তৈরি হয়!",
    body: (
      <>
        তাপ দিলে কণাগুলোর গতিশক্তি অনেক বেড়ে যায়। একসময়{" "}
        <strong>গতিশক্তি &gt; আকর্ষণ বল</strong> হয়ে গেলে দুর্বল বন্ধন ছিঁড়ে
        কণাগুলো পরস্পর থেকে অনেক দূরে ছিটকে যায়! মাঝখানের{" "}
        <strong>ফাঁকা স্থান বিশাল</strong> হয়ে যায় এবং তারা পুরো পাত্রে অবাধে
        ছুটতে থাকে — এটাই <strong>বায়বীয় বা গ্যাসীয় পদার্থ</strong>। এক লাইনে:
        <strong> আকর্ষণ বল বেঁধে রাখে, আর গতিশক্তি মুক্ত করে!</strong>
      </>
    ),
    caption:
      "গতিশক্তি ≫ আকর্ষণ বল ⇒ বিশাল ফাঁকা স্থান ও অবাধ ছোটাছুটি (বায়বীয় পদার্থ) ✓",
  },
];

export function IntermolecularForceVsKineticScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

  // Scroll sync listener throttled with requestAnimationFrame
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
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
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

  // GSAP animations scoped to the active step inside stageRef
  useGSAP(
    () => {
      if (activeStep === 0) {
        // Gentle pull-together vibration with strong spring pulse
        gsap.to(".ifk-p1", {
          x: 6,
          duration: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".ifk-p2", {
          x: -6,
          duration: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".ifk-spring", {
          opacity: 0.55,
          duration: 0.7,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      } else if (activeStep === 1) {
        // Particles separate and attraction fades
        gsap.fromTo(
          ".ifk-far-left",
          { x: 46 },
          { x: 0, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
        gsap.fromTo(
          ".ifk-far-right",
          { x: -46 },
          { x: 0, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
        gsap.fromTo(
          ".ifk-far-bond",
          { opacity: 0.95 },
          {
            opacity: 0.16,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      } else if (activeStep === 2) {
        // Kinetic arrows pulse outward while particles oscillate with growing gap
        gsap.to(".ifk-k-left", {
          x: -14,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".ifk-k-right", {
          x: 14,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".ifk-k-arrow-l", {
          x: -12,
          opacity: 0.65,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
        gsap.to(".ifk-k-arrow-r", {
          x: 12,
          opacity: 0.65,
          duration: 0.65,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
        });
      } else if (activeStep === 3) {
        // Solid vibrates tightly; liquid glides smoothly
        gsap.to(".ifk-solid-dot", {
          x: 2.5,
          y: -1.8,
          duration: 0.25,
          repeat: -1,
          yoyo: true,
          stagger: 0.05,
          ease: "sine.inOut",
        });
        gsap.to(".ifk-liq-dot", {
          x: 18,
          duration: 1.6,
          repeat: -1,
          yoyo: true,
          stagger: 0.18,
          ease: "sine.inOut",
        });
      } else if (activeStep === 4) {
        // Gas particles zoom apart freely across the stage
        gsap.to(".ifk-gas-l", {
          x: -44,
          y: -26,
          duration: 1.15,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".ifk-gas-r", {
          x: 44,
          y: 26,
          duration: 1.15,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(".ifk-gas-bond", {
          opacity: 0.12,
          duration: 0.6,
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

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling step cards */}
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

      {/* Right column: sticky GSAP SVG stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                GSAP অ্যানিমেশন · আকর্ষণ বল ও গতিশক্তি · {current.badge}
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
              aria-label="আন্তঃকণা আকর্ষণ বল, কণার গতিশক্তি ও মধ্যবর্তী ফাঁকা স্থানের ধাপে ধাপে স্ক্রল অ্যানিমেশন"
            >
              <defs>
                <radialGradient id="ifkBlue" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#bfdbfe" />
                  <stop offset="55%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1e3a8a" />
                </radialGradient>
                <radialGradient id="ifkCyan" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#a5f3fc" />
                  <stop offset="55%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#155e75" />
                </radialGradient>
                <radialGradient id="ifkRose" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fecdd3" />
                  <stop offset="55%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#881337" />
                </radialGradient>
              </defs>

              {/* Step 1: Attraction force pulling close */}
              {activeStep === 0 && (
                <g>
                  <text
                    x="235"
                    y="28"
                    textAnchor="middle"
                    fill="#bfdbfe"
                    fontSize="12"
                    fontWeight="700"
                  >
                    আন্তঃকণা আকর্ষণ বল (বৈদ্যুতিক চার্জের সূক্ষ্ম টান)
                  </text>

                  {/* Strong glowing spring */}
                  <polyline
                    className="ifk-spring"
                    points="182,110 198,98 214,122 230,98 246,122 262,98 278,122 288,110"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="4.2"
                    strokeLinejoin="round"
                  />

                  {/* Inward pull arrows */}
                  <line x1="112" y1="110" x2="144" y2="110" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="151,110 140,104 140,116" fill="#60a5fa" />
                  <line x1="358" y1="110" x2="326" y2="110" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="319,110 330,104 330,116" fill="#60a5fa" />

                  {/* Two particles */}
                  <g className="ifk-p1">
                    <circle cx="178" cy="110" r="24" fill="url(#ifkBlue)" stroke="#dbeafe" strokeWidth="1.6" />
                    <text x="178" y="106" textAnchor="middle" fill="#eff6ff" fontSize="9.5" fontWeight="700">কণা ১</text>
                    <text x="178" y="120" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="700">(+ / −)</text>
                  </g>
                  <g className="ifk-p2">
                    <circle cx="292" cy="110" r="24" fill="url(#ifkBlue)" stroke="#dbeafe" strokeWidth="1.6" />
                    <text x="292" y="106" textAnchor="middle" fill="#eff6ff" fontSize="9.5" fontWeight="700">কণা ২</text>
                    <text x="292" y="120" textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="700">(+ / −)</text>
                  </g>

                  <text x="235" y="170" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="700">
                    কাছে টেনে রাখার শক্তি = আন্তঃকণা আকর্ষণ বল
                  </text>
                  <text x="235" y="196" textAnchor="middle" fill="#94a3b8" fontSize="9.8">
                    পরমাণু ও অণুর ধনাত্মক (+) ও ঋণাত্মক (−) চার্জের সূক্ষ্ম বৈদ্যুতিক টান!
                  </text>
                </g>
              )}

              {/* Step 2: Distance weakens attraction */}
              {activeStep === 1 && (
                <g>
                  <text
                    x="235"
                    y="28"
                    textAnchor="middle"
                    fill="#ddd6fe"
                    fontSize="12"
                    fontWeight="700"
                  >
                    দূরত্ব বাড়লে আকর্ষণ বল দ্রুত দুর্বল হয়ে যায়
                  </text>

                  <line
                    className="ifk-far-bond"
                    x1="115"
                    y1="108"
                    x2="355"
                    y2="108"
                    stroke="#60a5fa"
                    strokeWidth="3.5"
                    strokeDasharray="7 6"
                  />

                  <g className="ifk-far-left">
                    <circle cx="115" cy="108" r="23" fill="url(#ifkBlue)" stroke="#dbeafe" strokeWidth="1.5" />
                    <text x="115" y="112" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">কণা ১</text>
                  </g>
                  <g className="ifk-far-right">
                    <circle cx="355" cy="108" r="23" fill="url(#ifkBlue)" stroke="#dbeafe" strokeWidth="1.5" />
                    <text x="355" y="112" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">কণা ২</text>
                  </g>

                  {/* Distance bracket */}
                  <line x1="115" y1="158" x2="355" y2="158" stroke="#a78bfa" strokeWidth="2" strokeDasharray="4 3" />
                  <line x1="115" y1="150" x2="115" y2="166" stroke="#a78bfa" strokeWidth="2" />
                  <line x1="355" y1="150" x2="355" y2="166" stroke="#a78bfa" strokeWidth="2" />
                  <text x="235" y="179" textAnchor="middle" fill="#ddd6fe" fontSize="10.8" fontWeight="700">
                    দূরত্ব যত বেশি → আকর্ষণ বল তত দুর্বল!
                  </text>
                  <text x="235" y="201" textAnchor="middle" fill="#7dd3fc" fontSize="9.8">
                    তাই দূরে সরে গেলে কণাগুলো আর সহজে আটকে থাকে না
                  </text>
                </g>
              )}

              {/* Step 3: Kinetic energy & intermolecular space */}
              {activeStep === 2 && (
                <g>
                  <text
                    x="235"
                    y="28"
                    textAnchor="middle"
                    fill="#fed7aa"
                    fontSize="12"
                    fontWeight="700"
                  >
                    গতিশক্তি (দূরে ছুটতে চায়) ও মধ্যবর্তী ফাঁকা স্থান
                  </text>

                  {/* Outward kinetic arrows */}
                  <g className="ifk-k-arrow-l">
                    <line x1="150" y1="108" x2="90" y2="108" stroke="#fb923c" strokeWidth="4.2" strokeLinecap="round" />
                    <polygon points="80,108 94,100 94,116" fill="#fb923c" />
                    <text x="112" y="92" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="700">গতিশক্তি</text>
                  </g>
                  <g className="ifk-k-arrow-r">
                    <line x1="320" y1="108" x2="380" y2="108" stroke="#fb923c" strokeWidth="4.2" strokeLinecap="round" />
                    <polygon points="390,108 376,100 376,116" fill="#fb923c" />
                    <text x="358" y="92" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="700">গতিশক্তি</text>
                  </g>

                  {/* Space highlight */}
                  <rect x="176" y="88" width="118" height="40" rx="8" fill="#7c3aed" fillOpacity="0.22" stroke="#a78bfa" strokeDasharray="4 3" />
                  <text x="235" y="112" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontWeight="700">ফাঁকা স্থান ↑</text>

                  <g className="ifk-k-left">
                    <circle cx="176" cy="108" r="22" fill="url(#ifkCyan)" stroke="#cffafe" strokeWidth="1.5" />
                    <text x="176" y="112" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">কণা ১</text>
                  </g>
                  <g className="ifk-k-right">
                    <circle cx="294" cy="108" r="22" fill="url(#ifkCyan)" stroke="#cffafe" strokeWidth="1.5" />
                    <text x="294" y="112" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">কণা ২</text>
                  </g>

                  <text x="235" y="176" textAnchor="middle" fill="#fdba74" fontSize="10.8" fontWeight="700">
                    গতিশক্তি বাড়লে কণাগুলো আরও জোরে ধাক্কা দিয়ে দূরে সরে যায়
                  </text>
                  <text x="235" y="198" textAnchor="middle" fill="#ddd6fe" fontSize="9.8">
                    ফলে দুটি কণার মাঝখানের ফাঁকা স্থানও বাড়তে থাকে!
                  </text>
                </g>
              )}

              {/* Step 4: Comparison — Solid vs Liquid */}
              {activeStep === 3 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.6"
                    fontWeight="700"
                  >
                    দুই শক্তির লড়াই: কঠিন বনাম তরল
                  </text>

                  {/* Left box: Solid */}
                  <rect x="24" y="42" width="198" height="148" rx="12" fill="#0f172a" stroke="#3b82f6" strokeWidth="2.2" />
                  <text x="123" y="64" textAnchor="middle" fill="#93c5fd" fontSize="11" fontWeight="700">
                    কঠিন: আকর্ষণ &gt; গতিশক্তি
                  </text>
                  {[0, 1, 2].map((r) =>
                    [0, 1, 2].map((c) => (
                      <circle
                        key={`s-${r}-${c}`}
                        className="ifk-solid-dot"
                        cx={91 + c * 32}
                        cy={94 + r * 28}
                        r="11.5"
                        fill="url(#ifkBlue)"
                        stroke="#dbeafe"
                        strokeWidth="1"
                      />
                    ))
                  )}
                  <text x="123" y="178" textAnchor="middle" fill="#bfdbfe" fontSize="9.6" fontWeight="600">
                    নিজ স্থানে আটকে কাঁপে
                  </text>

                  {/* Right box: Liquid */}
                  <rect x="248" y="42" width="198" height="148" rx="12" fill="#0f172a" stroke="#06b6d4" strokeWidth="2.2" />
                  <text x="347" y="64" textAnchor="middle" fill="#67e8f9" fontSize="11" fontWeight="700">
                    তরল: প্রায় সমান লড়াই
                  </text>
                  {[
                    [288, 102], [326, 94], [368, 106],
                    [298, 134], [342, 128], [380, 138],
                    [318, 156], [362, 154],
                  ].map(([cx, cy], i) => (
                    <circle
                      key={`l-${i}`}
                      className="ifk-liq-dot"
                      cx={cx}
                      cy={cy}
                      r="10.5"
                      fill="url(#ifkCyan)"
                      stroke="#cffafe"
                      strokeWidth="1"
                    />
                  ))}
                  <text x="347" y="178" textAnchor="middle" fill="#a5f3fc" fontSize="9.6" fontWeight="600">
                    পাশ দিয়ে গড়িয়ে চলে
                  </text>

                  <text x="235" y="210" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontWeight="600">
                    দুটি অবস্থাতেই কণাগুলো কাছাকাছি — শুধু বন্ধনের দৃঢ়তা আলাদা!
                  </text>
                </g>
              )}

              {/* Step 5: Kinetic wins -> Gas */}
              {activeStep === 4 && (
                <g>
                  <text
                    x="235"
                    y="26"
                    textAnchor="middle"
                    fill="#fecdd3"
                    fontSize="12"
                    fontWeight="700"
                  >
                    বায়বীয়: গতিশক্তি জিতে গেছে — বন্ধন ছিঁড়ে মুক্ত!
                  </text>

                  <rect x="34" y="42" width="402" height="140" rx="12" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" strokeDasharray="6 4" />

                  <line
                    className="ifk-gas-bond"
                    x1="158"
                    y1="112"
                    x2="312"
                    y2="112"
                    stroke="#60a5fa"
                    strokeWidth="2"
                    strokeDasharray="4 8"
                  />

                  <g className="ifk-gas-l">
                    <line x1="150" y1="112" x2="108" y2="88" stroke="#fb923c" strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="158" cy="112" r="19" fill="url(#ifkRose)" stroke="#ffe4e6" strokeWidth="1.5" />
                    <text x="158" y="116" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">কণা ১</text>
                  </g>

                  <g className="ifk-gas-r">
                    <line x1="320" y1="112" x2="362" y2="136" stroke="#fb923c" strokeWidth="3.5" strokeLinecap="round" />
                    <circle cx="312" cy="112" r="19" fill="url(#ifkRose)" stroke="#ffe4e6" strokeWidth="1.5" />
                    <text x="312" y="116" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700">কণা ২</text>
                  </g>

                  <text x="235" y="198" textAnchor="middle" fill="#fda4af" fontSize="10.4" fontWeight="700">
                    আকর্ষণ বল ≈ ০ · বিশাল ফাঁকা স্থান · স্বাধীন ও দ্রুত ছোটাছুটি!
                  </text>
                  <text x="235" y="214" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">
                    এভাবেই কঠিন → তরল → বায়বীয় অবস্থার জন্ম হয় ✓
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
