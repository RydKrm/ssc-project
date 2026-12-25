"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface StoryStep {
  id: number;
  tag: string;
  title: string;
  body: string;
  stageCaption: string;
}

const STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · শুরুর অবস্থা",
    title: "১টি অক্সিজেন (O) ও ২টি হাইড্রোজেন (H) কাছাকাছি আসে",
    body: "অক্সিজেনের (O: 2, 6) শেষ স্তরে ৬টি ইলেকট্রন — অষ্টক পূর্ণ হতে ২টি কম। আর প্রতিটি হাইড্রোজেনের (H: 1) ১টি ইলেকট্রন — দ্বিত্ব পূর্ণ হতে ১টি করে কম!",
    stageCaption: "তিনটিই অধাতু — তাই সবারই ইলেকট্রনের ওপর শক্ত আকর্ষণ আছে।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · কেউই ছাড়তে চায় না",
    title: "এখানে কেউই নিজের ইলেকট্রন পুরোপুরি দান করে না!",
    body: "আয়নিক বন্ধনের মতো ধাতু-অধাতু না হয়ে তিনটিই অধাতু হওয়ায় কারো পক্ষেই ইলেকট্রন পুরোপুরি ছেড়ে দেওয়া সম্ভব নয় — তাই তারা সমাধান হিসেবে ‘ভাগাভাগি’ করার সিদ্ধান্ত নেয়!",
    stageCaption: "ইলেকট্রন আদান-প্রদান নয়, বরং সমানভাবে শেয়ার করাই একমাত্র উপায়।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · কক্ষপথের মিশ্রণ",
    title: "পরমাণুগুলোর শেষ শক্তিস্তর পরস্পরের সাথে মিশে (ওভারল্যাপ) যায়",
    body: "দুটি H পরমাণু এগিয়ে এসে O পরমাণুর শেষ শক্তিস্তরের ভেতরে আংশিক ঢুকে পড়ে। ফলে দুই পাশে দুটি সাধারণ (ওভারল্যাপ) জায়গা তৈরি হয়!",
    stageCaption: "কক্ষপথ ওভারল্যাপ করে দুটি সাধারণ শেয়ারিং অঞ্চল তৈরি হলো।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ইলেকট্রন ভাগাভাগি",
    title: "প্রতিটি ওভারল্যাপ ঘরে ১ জোড়া (২টি) করে ইলেকট্রন শেয়ার হয়",
    body: "বাম পাশের H তার ১টি ও O তার ১টি ইলেকট্রন মাঝখানে রাখে; ডান পাশেও একইভাবে ১ জোড়া ইলেকট্রন রাখে। এই শেয়ারকৃত ইলেকট্রন জোড়াগুলো উভয় পরমাণুরই অংশ!",
    stageCaption: "২ জোড়া ইলেকট্রন শেয়ার ⇒ ২টি একক সমযোজী বন্ধন (H—O—H)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · স্থিতিশীলতা অর্জন",
    title: "অক্সিজেনের অষ্টক (৮) ও হাইড্রোজেনের দ্বিত্ব (২) পূর্ণ!",
    body: "এবার গুনে দেখো! অক্সিজেনের নিজের ৪টি + শেয়ারের ৪টি = মোট ৮টি ইলেকট্রন (অষ্টক পূর্ণ!)। আর প্রতিটি হাইড্রোজেনের মোট ২টি ইলেকট্রন (দ্বিত্ব পূর্ণ!) — তৈরি হলো স্থিতিশীল H₂O অণু!",
    stageCaption: "কোনো চার্জিত আয়ন তৈরি হয়নি — সম্পূর্ণ স্থিতিশীল H₂O অণু!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পোলার বৈশিষ্ট্য",
    title: "শেয়ারকৃত ইলেকট্রন জোড়া O-এর দিকে একটু সরে থাকে!",
    body: "অক্সিজেনের তড়িৎ ঋণাত্মকতা (3.44) হাইড্রোজেনের (2.20) চেয়ে বেশি। তাই শেয়ার করা ইলেকট্রন জোড়া O-এর একটু কাছে থাকে — ফলে O আংশিক ঋণাত্মক (δ⁻) ও H আংশিক ধনাত্মক (δ⁺) হয়ে পানি দারুণ দ্রাবক হয়!",
    stageCaption: "পোলার প্রকৃতির কারণেই লবণ, চিনি ইত্যাদি পানিতে সহজে দ্রবীভূত হয়!",
  },
];

export function CovalentBondScrollStory() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      const isDesktop = window.innerWidth >= 768;
      const focalY = window.innerHeight * (isDesktop ? 0.46 : 0.68);
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveStep(closestIdx);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useGSAP(
    () => {
      const hLeft = ".cov-h-left";
      const hRight = ".cov-h-right";
      const pairLeft = ".cov-pair-left";
      const pairRight = ".cov-pair-right";
      const polarTags = ".cov-polar-tags";
      const stableHalo = ".cov-stable-halo";

      if (activeStep <= 1) {
        gsap.set([hLeft, hRight], { x: 0, y: 0 });
        gsap.set(pairLeft, { x: 0, y: 0 });
        gsap.set(pairRight, { x: 0, y: 0 });
        gsap.set(polarTags, { opacity: 0 });
        gsap.set(stableHalo, { opacity: 0 });
      } else if (activeStep === 2) {
        gsap.fromTo(hLeft, { x: 0, y: 0 }, { x: 54, y: -14, duration: 0.8, ease: "power2.out" });
        gsap.fromTo(hRight, { x: 0, y: 0 }, { x: -54, y: -14, duration: 0.8, ease: "power2.out" });
        gsap.set(polarTags, { opacity: 0 });
        gsap.set(stableHalo, { opacity: 0 });
      } else if (activeStep === 3) {
        gsap.set(hLeft, { x: 54, y: -14 });
        gsap.set(hRight, { x: -54, y: -14 });
        gsap.fromTo(pairLeft, { x: 0 }, { x: 14, duration: 0.6, ease: "power2.out" });
        gsap.fromTo(pairRight, { x: 0 }, { x: -14, duration: 0.6, ease: "power2.out" });
        gsap.set(polarTags, { opacity: 0 });
        gsap.set(stableHalo, { opacity: 0 });
      } else if (activeStep === 4) {
        gsap.set(hLeft, { x: 54, y: -14 });
        gsap.set(hRight, { x: -54, y: -14 });
        gsap.set(pairLeft, { x: 14 });
        gsap.set(pairRight, { x: -14 });
        gsap.set(polarTags, { opacity: 0 });
        gsap.fromTo(stableHalo, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" });
      } else {
        gsap.set(hLeft, { x: 54, y: -14 });
        gsap.set(hRight, { x: -54, y: -14 });
        gsap.set(stableHalo, { opacity: 1 });
        gsap.fromTo(pairLeft, { x: 14 }, { x: 24, duration: 0.7, ease: "power2.out" });
        gsap.fromTo(pairRight, { x: -14 }, { x: -24, duration: 0.7, ease: "power2.out" });
        gsap.fromTo(polarTags, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.out" });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const isOverlapped = activeStep >= 2;

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling step cards */}
      <div className="order-2 space-y-4 md:order-1 md:space-y-12 md:py-6">
        {STEPS.map((item, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={item.id}
              type="button"
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              onClick={() => {
                setActiveStep(idx);
                stepRefs.current[idx]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
              }}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 p-4 text-left transition-all duration-200 sm:p-5",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-2 flex items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {toBanglaDigits(idx + 1)}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-bold transition-colors",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>

              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP stage */}
      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          {/* Header */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · সমযোজী বন্ধন (H₂O) · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Dark SVG stage */}
          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`পানির অণু H₂O গঠন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <text x={235} y={24} textAnchor="middle" fontSize="12" fontWeight="800" fill="#e2e8f0">
                {activeStep === 5
                  ? "পোলার H₂O অণু (δ⁺ — δ⁻ — δ⁺)"
                  : activeStep === 4
                    ? "অষ্টক (O: ৮) ও দ্বিত্ব (H: ২) পূর্ণ!"
                    : activeStep === 3
                      ? "২ জোড়া ইলেকট্রন শেয়ার: H—O—H"
                      : "H (1)  +  O (2, 6)  +  H (1)"}
              </text>

              {/* Center Oxygen */}
              <circle
                cx={235}
                cy={106}
                r={54}
                fill={isOverlapped ? "rgba(52,211,153,0.08)" : "none"}
                stroke={activeStep >= 4 ? "#34d399" : "#ef4444"}
                strokeWidth={2.4}
              />
              {/* Oxygen lone pairs (top) */}
              <circle cx={220} cy={54} r={4.5} fill="#38bdf8" />
              <circle cx={231} cy={52} r={4.5} fill="#38bdf8" />
              <circle cx={245} cy={53} r={4.5} fill="#38bdf8" />
              <circle cx={255} cy={57} r={4.5} fill="#38bdf8" />

              <circle cx={235} cy={106} r={21} fill="#ef4444" />
              <text x={235} y={111} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">
                O
              </text>

              {/* Left Hydrogen */}
              <g className="cov-h-left">
                <circle
                  cx={96}
                  cy={132}
                  r={38}
                  fill={isOverlapped ? "rgba(56,189,248,0.1)" : "none"}
                  stroke={activeStep >= 4 ? "#34d399" : "#38bdf8"}
                  strokeWidth={2}
                />
                <circle cx={96} cy={132} r={16} fill="#0ea5e9" />
                <text x={96} y={137} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                  H
                </text>
              </g>

              {/* Right Hydrogen */}
              <g className="cov-h-right">
                <circle
                  cx={374}
                  cy={132}
                  r={38}
                  fill={isOverlapped ? "rgba(56,189,248,0.1)" : "none"}
                  stroke={activeStep >= 4 ? "#34d399" : "#38bdf8"}
                  strokeWidth={2}
                />
                <circle cx={374} cy={132} r={16} fill="#0ea5e9" />
                <text x={374} y={137} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                  H
                </text>
              </g>

              {/* Shared pair left */}
              <g className="cov-pair-left">
                <circle cx={166} cy={112} r={6} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
                <circle cx={175} cy={123} r={6} fill="#22d3ee" stroke="#0f172a" strokeWidth={1.3} />
              </g>

              {/* Shared pair right */}
              <g className="cov-pair-right">
                <circle cx={304} cy={112} r={6} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
                <circle cx={295} cy={123} r={6} fill="#22d3ee" stroke="#0f172a" strokeWidth={1.3} />
              </g>

              {/* Step 5 Stability Badges */}
              <g className="cov-stable-halo" style={{ opacity: 0 }}>
                <text x={150} y={176} textAnchor="middle" fontSize="10" fontWeight="700" fill="#6ee7b7">
                  H: ২টি (দ্বিত্ব ✓)
                </text>
                <text x={235} y={188} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6ee7b7">
                  O: ৮টি (অষ্টক ✓)
                </text>
                <text x={320} y={176} textAnchor="middle" fontSize="10" fontWeight="700" fill="#6ee7b7">
                  H: ২টি (দ্বিত্ব ✓)
                </text>
              </g>

              {/* Step 6 Polarity δ+/δ- tags */}
              <g className="cov-polar-tags" style={{ opacity: 0 }}>
                <text x={235} y={40} textAnchor="middle" fontSize="12" fontWeight="800" fill="#67e8f9">
                  δ⁻ (আংশিক ঋণাত্মক)
                </text>
                <text x={120} y={96} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fda4af">
                  δ⁺
                </text>
                <text x={350} y={96} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fda4af">
                  δ⁺
                </text>
              </g>

              {/* Subtle status footer */}
              <text x={235} y={210} textAnchor="middle" fontSize="9.5" fill="#94a3b8">
                {activeStep === 1
                  ? "কেউই e⁻ ছাড়ে না — বরং ভাগাভাগি করে!"
                  : activeStep === 0
                    ? "অধাতু + অধাতু → সমযোজী বন্ধন"
                    : "দুই পাশে ১ জোড়া করে মোট ২টি একক বন্ধন (H—O—H)"}
              </text>
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}
