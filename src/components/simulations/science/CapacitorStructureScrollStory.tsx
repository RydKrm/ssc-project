"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface StructureStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: StructureStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ধাতব পাত",
    title: "দুটি পরিবাহী ধাতব পাত (Conductive Plates)",
    body: (
      <>
        ধারকের মূল কাঠামো তৈরি হয় দুটি সমান্তরাল <strong>ধাতব পাত</strong>{" "}
        (সাধারণত অ্যালুমিনিয়াম বা তামার পাতলা পাত) দিয়ে। এই পাত দুটির একটিতে
        ধনাত্মক (<strong>+Q</strong>) এবং অন্যটিতে সমান ঋণাত্মক (
        <strong>−Q</strong>) চার্জ জমা হয়। বাস্তব নলাকার ক্যাপাসিটরে জায়গা
        বাঁচানোর জন্য এই লম্বা পাত দুটিকে মাঝখানের অন্তরকসহ রোল বা পাকিয়ে ছোট
        সিলিন্ডারের ভেতর ভরে রাখা হয়!
      </>
    ),
    caption: "দুটি সমান্তরাল ধাতব পাত — একটিতে +Q, অন্যটিতে −Q চার্জ জমা হয়।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ডাই-ইলেকট্রিক",
    title: "মাঝখানের অন্তরক বা ডাই-ইলেকট্রিক (Dielectric)",
    body: (
      <>
        পাত দুটি কখনোই একে অপরকে স্পর্শ করে না; তাদের মাঝখানে থাকে একটি{" "}
        <strong>অন্তরক বা পরাবৈদ্যুতিক পদার্থ</strong> — যেমন বায়ু, শুষ্ক কাগজ,
        প্লাস্টিক ফিল্ম, কাচ বা অভ্র (Mica)। এটি দুটি কাজ করে: প্রথমত, ইলেকট্রনকে
        সরাসরি এক পাত থেকে অন্য পাতে যেতে বাধা দেয়; দ্বিতীয়ত, এর অণুগুলো তড়িৎ
        ক্ষেত্রে <strong>পোলারাইজড</strong> হয়ে ভেতরের কার্যকর বিভব কমিয়ে দেয়,
        ফলে একই বিভবে ধারকটি আগের চেয়ে <strong>εᵣ গুণ বেশি চার্জ</strong> জমা
        রাখতে পারে!
      </>
    ),
    caption: "অন্তরক: চার্জ আটকে রাখে এবং পোলারাইজেশনের মাধ্যমে ধারকত্ব εᵣ গুণ বাড়ায় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "টার্মিনাল ও আবরণ",
    title: "সংযোগ তার (টার্মিনাল) ও সুরক্ষাকারী আবরণ",
    body: (
      <>
        দুটি ধাতব পাতের সাথে দুটি পরিবাহী পা বা <strong>টার্মিনাল (Leads)</strong>{" "}
        যুক্ত থাকে, যাতে সহজেই সার্কিট বা ব্যাটারির সাথে সংযোগ দেওয়া যায়। আর
        সবার বাইরে থাকে প্লাস্টিক বা ধাতুর একটি{" "}
        <strong>সুরক্ষাকারী আবরণ (Casing)</strong>, যা ভেতরের সূক্ষ্ম পাত ও
        অন্তরককে আর্দ্রতা, ধুলা ও আঘাত থেকে রক্ষা করে।
      </>
    ),
    caption: "টার্মিনাল → সার্কিটে সংযোগ; বাইরের আবরণ → ধুলা, আর্দ্রতা ও আঘাত থেকে রক্ষা।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "ধারকত্বের সূত্র",
    title: "ক্ষেত্রফল (A) ও দূরত্ব (d) বদলে দেখো ধারকত্ব কেমন বদলায়!",
    body: (
      <>
        সমান্তরাল পাত ধারকের ধারকত্ব হলো{" "}
        <span className="font-mono text-[0.92em]">C = ε₀ εᵣ A / d</span>। অর্থাৎ
        পাতের <strong>ক্ষেত্রফল (A)</strong> বাড়ালে ধারকত্ব বাড়ে, পাতের{" "}
        <strong>দূরত্ব (d)</strong> কমালে ধারকত্ব বাড়ে, এবং মাঝখানে বেশি{" "}
        <span className="font-mono text-[0.92em]">εᵣ</span>-এর ডাই-ইলেকট্রিক
        দিলে ধারকত্ব <strong>εᵣ গুণ</strong> বেড়ে যায়! ওপরের স্লাইডার দিয়ে
        নিজেই পরীক্ষা করো।
      </>
    ),
    caption: "C = ε₀εᵣA / d — A বাড়ালে ও d কমালে ধারকত্ব C বাড়ে ✓",
  },
];

export function CapacitorStructureScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [area, setArea] = useState<number>(2); // 1..4 relative
  const [gap, setGap] = useState<number>(2); // 1..3 relative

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
      if (!root || activeStep !== 1) return;
      const dipoles = root.querySelectorAll<SVGGElement>(".cs-dipole");
      if (!dipoles.length) return;
      tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
        dipoles,
        { opacity: 0.55 },
        { opacity: 1, duration: 1.0, ease: "sine.inOut" }
      );
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const plateH = 56 + area * 20;
  const plateY = 110 - plateH / 2;
  const plateGap = 28 + gap * 22;
  const leftX = 235 - plateGap / 2 - 14;
  const rightX = 235 + plateGap / 2;
  const relC = (area / gap).toFixed(2);

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-capacitor-structure-story="true"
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
                অ্যানিমেশন · ধারকের গঠন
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

          {activeStep === 3 && (
            <div className="mb-2 grid grid-cols-2 gap-3 rounded-xl border border-border bg-surface-muted/50 px-3 py-1.5 text-[10.5px] sm:mb-3">
              <label className="flex flex-col gap-0.5">
                <span className="font-semibold text-foreground">
                  পাতের ক্ষেত্রফল (A): <span className="font-mono text-accent">{toBanglaDigits(area)}×</span>
                </span>
                <input type="range" min={1} max={4} step={1} value={area} onChange={(e) => setArea(Number(e.target.value))} className="h-1.5 w-full cursor-pointer accent-accent" />
              </label>
              <label className="flex flex-col gap-0.5">
                <span className="font-semibold text-foreground">
                  মধ্যবর্তী দূরত্ব (d): <span className="font-mono text-accent">{toBanglaDigits(gap)}×</span>
                </span>
                <input type="range" min={1} max={3} step={1} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="h-1.5 w-full cursor-pointer accent-accent" />
              </label>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="ধারকের গঠন: দুটি ধাতব পাত, ডাই-ইলেকট্রিক অন্তরক, টার্মিনাল ও সুরক্ষাকারী আবরণ"
            >
              {/* Protective casing shown on Step 2 */}
              {activeStep === 2 && (
                <rect x="112" y="34" width="246" height="156" rx="18" fill="#1e293b" fillOpacity="0.45" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6 4" />
              )}

              {/* Dielectric layer */}
              {activeStep >= 1 && (
                <rect
                  x={activeStep === 3 ? leftX + 14 : 204}
                  y={activeStep === 3 ? plateY : 48}
                  width={activeStep === 3 ? plateGap : 62}
                  height={activeStep === 3 ? plateH : 128}
                  fill="#4c1d95"
                  fillOpacity={activeStep === 1 ? "0.55" : "0.35"}
                  stroke="#a78bfa"
                  strokeWidth={activeStep === 1 ? "2" : "1.2"}
                />
              )}

              {/* Polarized dipoles inside dielectric (Step 1) */}
              {activeStep === 1 &&
                [76, 112, 148].map((y) => (
                  <g key={y} className="cs-dipole">
                    <rect x="216" y={y - 9} width="38" height="18" rx="9" fill="#0f172a" stroke="#c4b5fd" strokeWidth="1.2" />
                    <text x="226" y={y + 4} textAnchor="middle" fill="#7dd3fc" fontSize="11" fontWeight="800">−</text>
                    <text x="244" y={y + 4} textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800">+</text>
                  </g>
                ))}

              {/* Conducting plates */}
              <rect
                x={activeStep === 3 ? leftX : 186}
                y={activeStep === 3 ? plateY : 48}
                width="16"
                height={activeStep === 3 ? plateH : 128}
                rx="3"
                fill="#e11d48"
                stroke="#fda4af"
                strokeWidth={activeStep === 0 ? "2.4" : "1.5"}
              />
              <rect
                x={activeStep === 3 ? rightX : 268}
                y={activeStep === 3 ? plateY : 48}
                width="16"
                height={activeStep === 3 ? plateH : 128}
                rx="3"
                fill="#0284c7"
                stroke="#7dd3fc"
                strokeWidth={activeStep === 0 ? "2.4" : "1.5"}
              />

              {/* Terminals */}
              <line x1="64" y1="112" x2={activeStep === 3 ? leftX : 186} y2="112" stroke="#cbd5e1" strokeWidth={activeStep === 2 ? "4.5" : "3"} />
              <line x1={activeStep === 3 ? rightX + 16 : 284} y1="112" x2="406" y2="112" stroke="#cbd5e1" strokeWidth={activeStep === 2 ? "4.5" : "3"} />

              {/* Labels */}
              {activeStep === 0 && (
                <g fontSize="10.2" fontWeight="700">
                  <text x="174" y="96" textAnchor="end" fill="#fda4af">ধাতব পাত A (+Q) →</text>
                  <text x="296" y="96" fill="#7dd3fc">← ধাতব পাত B (−Q)</text>
                  <text x="235" y="206" textAnchor="middle" fill="#e2e8f0">বাস্তবে পাত দুটিকে রোল করে ছোট সিলিন্ডারে ভরা হয়</text>
                </g>
              )}
              {activeStep === 1 && (
                <g fontSize="10.2" fontWeight="700">
                  <text x="235" y="34" textAnchor="middle" fill="#ddd6fe">ডাই-ইলেকট্রিক (বায়ু / কাগজ / কাচ / অভ্র)</text>
                  <text x="235" y="206" textAnchor="middle" fill="#bbf7d0">অণুগুলোর পোলারাইজেশনে ধারকত্ব εᵣ গুণ বেড়ে যায় ✓</text>
                </g>
              )}
              {activeStep === 2 && (
                <g fontSize="10" fontWeight="700">
                  <text x="235" y="24" textAnchor="middle" fill="#cbd5e1">সুরক্ষাকারী আবরণ (Casing)</text>
                  <text x="86" y="98" textAnchor="middle" fill="#fde047">টার্মিনাল</text>
                  <text x="384" y="98" textAnchor="middle" fill="#fde047">টার্মিনাল</text>
                  <text x="235" y="210" textAnchor="middle" fill="#86efac">আর্দ্রতা, ধুলা ও আঘাত থেকে সুরক্ষা ✓</text>
                </g>
              )}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    C = ε₀ εᵣ A / d
                  </text>
                  <rect x="116" y="188" width="238" height="26" rx="8" fill="#0f172a" stroke="#4ade80" strokeWidth="1.2" />
                  <text x="235" y="205" textAnchor="middle" fill="#bbf7d0" fontSize="10.2" fontWeight="700">
                    {`আপেক্ষিক ধারকত্ব (A/d) = ${relC}× ✓`}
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
