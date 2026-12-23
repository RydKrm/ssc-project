"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ResStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ResStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মূল ধারণা",
    title: "রোধ (Resistance, R) কী?",
    body: (
      <>
        ভিড় রাস্তায় বা স্পিডব্রেকারে গাড়ির গতি যেমন কমে যায়, ঠিক তেমনি একটি
        পরিবাহী তারের ভেতর দিয়ে বিদ্যুৎ প্রবাহ চলার সময় যে{" "}
        <strong>বাধার</strong> সম্মুখীন হয়, তাকেই বলে{" "}
        <strong>রোধ (Resistance, R)</strong>। রোধের এসআই একক{" "}
        <strong>ওহম (Ω)</strong>। সহজ কথায়: কোনো তারের দুই প্রান্তে{" "}
        <span className="font-mono text-[0.92em]">1 V</span> বিভব পার্থক্য
        প্রয়োগ করলে যদি তার ভেতর দিয়ে{" "}
        <span className="font-mono text-[0.92em]">1 A</span> বিদ্যুৎ প্রবাহিত
        হয়, তবে ওই তারের রোধ হলো{" "}
        <span className="font-mono text-[0.92em]">1 Ω</span> (
        <span className="font-mono text-[0.92em]">R = V / I</span>)।
      </>
    ),
    caption: "R = V / I (একক: ওহম, Ω) — পরিবাহীর ভেতরে বিদ্যুৎ প্রবাহে যে বাধা আসে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "আণবিক গঠন",
    title: "ধাতব তারের ভেতর আসলে কী থাকে?",
    body: (
      <>
        রোধ কীভাবে তৈরি হয় তা বুঝতে হলে একটি তামার তারকে লক্ষ লক্ষ গুণ বড় করে
        এর ভেতরের <strong>আণবিক গঠন</strong> দেখতে হবে! ধাতব পরমাণুগুলো তাদের
        সবচেয়ে বাইরের কক্ষপথের কিছু ইলেকট্রনকে আলগাভাবে ছেড়ে দেয় — এগুলোই হলো{" "}
        <strong>মুক্ত ইলেকট্রন</strong>, যারা বিদ্যুৎ বয়ে নিয়ে যায়। আর ইলেকট্রন
        ছেড়ে দেওয়া বাকি পরমাণুগুলো সারি সারি সাজানো স্থির{" "}
        <strong>ধনাত্মক আয়ন (lattice)</strong> হিসেবে নিজের জায়গায় বসে মৃদু
        কাঁপতে থাকে।
      </>
    ),
    caption: "ধাতুর ভেতর স্থির ধনাত্মক আয়নের মাঝে মুক্ত ইলেকট্রনগুলো ঘোরাফেরা করে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সংঘর্ষ ও বাধা",
    title: "আয়নের সাথে বারবার সংঘর্ষ থেকেই তৈরি হয় রোধ!",
    body: (
      <>
        তারের দুই প্রান্তে ব্যাটারি লাগালে মুক্ত ইলেকট্রনগুলো নিম্ন বিভব (−)
        থেকে উচ্চ বিভবের (+) দিকে ছুটতে শুরু করে। কিন্তু সামনে কোনো ফাঁকা রাস্তা
        নেই — রয়েছে সারি সারি <strong>ধনাত্মক আয়ন</strong>! ফলে চলার পথে প্রতিটি
        ইলেকট্রন বারবার এই আয়নগুলোর সাথে <strong>ধাক্কা (সংঘর্ষ)</strong> খায়,
        দিক বদলায় এবং একটু থেমে আবার সামনের দিকে এগোয়। ইলেকট্রন চলার পথে এই{" "}
        <strong>অবিরাম সংঘর্ষ ও বাধা থেকেই আসলে রোধ তৈরি হয়!</strong>
      </>
    ),
    caption: "মুক্ত ইলেকট্রন বনাম ধনাত্মক আয়নের অবিরাম সংঘর্ষ = রোধ (Resistance) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "তাপ ও তাপমাত্রা",
    title: "সংঘর্ষে তাপ তৈরি হয় — তাপমাত্রা বাড়লে রোধও বাড়ে!",
    body: (
      <>
        প্রতিটি সংঘর্ষে ইলেকট্রন তার কিছু গতিশক্তি ধনাত্মক আয়নকে দিয়ে দেয়।
        ফলে আয়নগুলো আগের চেয়ে আরও জোরে কাঁপতে থাকে এবং তারটি{" "}
        <strong>গরম</strong> হয়ে ওঠে! (ইলেকট্রিক ইস্ত্রি, রুম হিটার ও পুরোনো
        বাল্বের ফিলামেন্ট ঠিক এই নিয়মেই কাজ করে।) আবার বাইরে থেকে{" "}
        <strong>তাপমাত্রা বাড়ালেও</strong> আয়নগুলো বেশি জোরে কাঁপে — ফলে
        ইলেকট্রন আরও বেশি ধাক্কা খায় এবং সাধারণ ধাতব পরিবাহীর{" "}
        <strong>রোধ আরও বেড়ে যায়!</strong>
      </>
    ),
    caption: "তাপমাত্রা ↑ ⇒ আয়নের কম্পন ↑ ⇒ সংঘর্ষ ↑ ⇒ ধাতুর রোধ (R) ↑",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "উপাদানভেদে রোধ",
    title: "কোনো পদার্থে বাধা কম, কোনো পদার্থে প্রচণ্ড বেশি!",
    body: (
      <>
        ভিন্ন ভিন্ন পদার্থের আণবিক গঠন ও মুক্ত ইলেকট্রনের সংখ্যা ভিন্ন হয়।
        রূপা বা তামার ভেতরে প্রচুর মুক্ত ইলেকট্রন থাকে এবং ধাক্কার পরিমাণ কম —
        তাই এদের রোধ <strong>খুব কম</strong> (ভালো পরিবাহী)। অন্যদিকে{" "}
        <strong>নাইক্রোম বা টাংস্টেনে</strong> সংঘর্ষ অনেক বেশি, তাই এদের রোধ{" "}
        <strong>বেশি</strong> (হিটার বা বাল্বে ব্যবহৃত)। আর রাবার, কাচ বা
        প্লাস্টিকে মুক্ত ইলেকট্রন প্রায় নেই বললেই চলে — তাই এদের রোধ অকল্পনীয়
        বেশি (অন্তরক)!
      </>
    ),
    caption: "তামা (কম সংঘর্ষ, কম রোধ) < নাইক্রোম (বেশি রোধ) ≪ রাবার/কাচ (অন্তরক) ✓",
  },
];

// Grid of fixed positive ions inside the wire cutaway
const IONS: Array<{ x: number; y: number }> = [
  { x: 108, y: 86 },
  { x: 172, y: 86 },
  { x: 236, y: 86 },
  { x: 300, y: 86 },
  { x: 364, y: 86 },
  { x: 140, y: 140 },
  { x: 204, y: 140 },
  { x: 268, y: 140 },
  { x: 332, y: 140 },
];

export function ResistanceAtomicScrollStory() {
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

      const electrons = root.querySelectorAll<SVGGElement>(".ra-electron");
      const ions = root.querySelectorAll<SVGGElement>(".ra-ion");

      // Vibrate positive ions (stronger vibration when hot in Step 3!)
      const vibAmp = activeStep === 3 ? 6 : activeStep === 1 ? 1.5 : 2.5;
      const vibDur = activeStep === 3 ? 0.14 : 0.35;

      const tl = gsap.timeline({ repeat: -1 });
      if (ions.length > 0 && activeStep >= 1 && activeStep <= 3) {
        const vibSim = { t: 0 };
        tl.to(
          vibSim,
          {
            t: Math.PI * 2,
            duration: vibDur * 4,
            ease: "none",
            onUpdate: () => {
              ions.forEach((g, i) => {
                const base = IONS[i];
                if (!base) return;
                const dx = Math.sin(vibSim.t * 2 + i * 1.7) * vibAmp;
                const dy = Math.cos(vibSim.t * 3 + i * 1.1) * (vibAmp * 0.7);
                g.setAttribute(
                  "transform",
                  `translate(${(base.x + dx).toFixed(1)}, ${(base.y + dy).toFixed(1)})`
                );
              });
            },
          },
          0
        );
      }

      // Zig-zag electron collisions in Steps 2 & 3
      if (electrons.length > 0 && (activeStep === 2 || activeStep === 3)) {
        const eSim = { t: 0 };
        const duration = activeStep === 3 ? 3.2 : 2.6;
        tl.to(
          eSim,
          {
            t: 1,
            duration,
            ease: "none",
            onUpdate: () => {
              electrons.forEach((g, i) => {
                const p = (eSim.t + i / electrons.length) % 1;
                const x = 58 + p * 354;
                const rowBase = i % 2 === 0 ? 104 : 124;
                const jitterY =
                  Math.sin(p * Math.PI * 7 + i * 2.1) *
                  (activeStep === 3 ? 16 : 12);
                const y = Math.max(70, Math.min(156, rowBase + jitterY));
                g.setAttribute(
                  "transform",
                  `translate(${x.toFixed(1)}, ${y.toFixed(1)})`
                );
              });
            },
          },
          0
        );
      }

      // Gentle drift for Step 1 (no battery yet)
      if (electrons.length > 0 && activeStep === 1) {
        const eSim = { t: 0 };
        tl.to(
          eSim,
          {
            t: Math.PI * 2,
            duration: 3.2,
            ease: "none",
            onUpdate: () => {
              electrons.forEach((g, i) => {
                const bx = 128 + i * 68;
                const by = 113;
                const dx = Math.sin(eSim.t + i * 1.3) * 14;
                const dy = Math.cos(eSim.t * 2 + i * 0.9) * 10;
                g.setAttribute(
                  "transform",
                  `translate(${(bx + dx).toFixed(1)}, ${(by + dy).toFixed(1)})`
                );
              });
            },
          },
          0
        );
      }

      tlRef.current = tl;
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
      data-resistance-atomic-story="true"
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
                অ্যানিমেশন · আণবিক গঠন থেকে রোধ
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
              aria-label="ধাতব তারের ভেতরে ধনাত্মক আয়নের সাথে মুক্ত ইলেকট্রনের সংঘর্ষ থেকে কীভাবে রোধ ও তাপ সৃষ্টি হয়"
            >
              {/* Top headline */}
              <text
                x="235"
                y="26"
                textAnchor="middle"
                fill={activeStep === 3 ? "#fca5a5" : "#fde68a"}
                fontSize="11.2"
                fontWeight="700"
              >
                {activeStep === 0 && "রোধ (R = V / I): বিদ্যুৎ প্রবাহের পথে বাধা"}
                {activeStep === 1 && "ধাতুর ভেতর: স্থির ধনাত্মক আয়ন (+) ও মুক্ত ইলেকট্রন (−)"}
                {activeStep === 2 && "ইলেকট্রন চলার পথে আয়নের সাথে বারবার সংঘর্ষ → রোধ!"}
                {activeStep === 3 && "বেশি তাপ ⇒ আয়ন জোরে কাঁপে ⇒ বেশি সংঘর্ষ ⇒ বেশি রোধ!"}
                {activeStep === 4 && "উপাদানভেদে রোধের তুলনা (একই আকারের তার)"}
              </text>

              {/* Step 0: Simple resistor symbol + Ohm's law */}
              {activeStep === 0 && (
                <g>
                  <line x1="46" y1="114" x2="146" y2="114" stroke="#64748b" strokeWidth="4" />
                  <path
                    d="M 146 114 L 162 90 L 184 138 L 206 90 L 228 138 L 250 90 L 272 138 L 294 90 L 312 114"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                  <line x1="312" y1="114" x2="424" y2="114" stroke="#64748b" strokeWidth="4" />
                  <text x="235" y="70" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800">
                    রোধ (R) · একক: ওহম (Ω)
                  </text>
                  <rect x="125" y="156" width="220" height="40" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8" />
                  <text x="235" y="180" textAnchor="middle" fill="#fef08a" fontSize="12.5" fontWeight="700">
                    1 Ω = 1 V / 1 A
                  </text>
                  <text x="72" y="102" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="700">
                    I প্রবেশ →
                  </text>
                  <text x="398" y="102" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">
                    বাধাগ্রস্ত I →
                  </text>
                </g>
              )}

              {/* Steps 1, 2, 3: Atomic lattice cutaway */}
              {activeStep >= 1 && activeStep <= 3 && (
                <g>
                  {/* Wire cutaway cylinder */}
                  <rect
                    x="44"
                    y="56"
                    width="382"
                    height="114"
                    rx="16"
                    fill={activeStep === 3 ? "#450a0a" : "#1e293b"}
                    stroke={activeStep === 3 ? "#fb7185" : "#94a3b8"}
                    strokeWidth="2.6"
                  />
                  {/* End polarity labels on steps 2 & 3 */}
                  {(activeStep === 2 || activeStep === 3) && (
                    <>
                      <text x="28" y="118" textAnchor="middle" fill="#38bdf8" fontSize="18" fontWeight="800">−</text>
                      <text x="442" y="118" textAnchor="middle" fill="#fb7185" fontSize="18" fontWeight="800">+</text>
                    </>
                  )}

                  {/* Positive ions (lattice) */}
                  {IONS.map((ion, i) => (
                    <g
                      key={i}
                      className="ra-ion"
                      transform={`translate(${ion.x}, ${ion.y})`}
                    >
                      <circle
                        r="14"
                        fill={activeStep === 3 ? "#9f1239" : "#334155"}
                        stroke={activeStep === 3 ? "#fb7185" : "#f59e0b"}
                        strokeWidth="2"
                      />
                      <text
                        y="4.5"
                        textAnchor="middle"
                        fill={activeStep === 3 ? "#fecdd3" : "#fde047"}
                        fontSize="14"
                        fontWeight="800"
                      >
                        +
                      </text>
                    </g>
                  ))}

                  {/* Free electrons */}
                  {[0, 1, 2, 3].map((i) => (
                    <g
                      key={i}
                      className="ra-electron"
                      transform={`translate(${128 + i * 68}, 113)`}
                    >
                      <circle r="6.5" fill="#38bdf8" />
                      <text
                        y="3.5"
                        textAnchor="middle"
                        fill="#082f49"
                        fontSize="9.5"
                        fontWeight="800"
                      >
                        −
                      </text>
                    </g>
                  ))}

                  {/* Legend */}
                  <text x="235" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="600">
                    {activeStep === 1 && "বড় গোলক (+) = স্থির ধনাত্মক আয়ন · ছোট গোলক (−) = মুক্ত ইলেকট্রন"}
                    {activeStep === 2 && "ইলেকট্রনগুলো আয়নের সাথে ধাক্কা খেয়ে আঁকাবাঁকা পথে এগোয়"}
                    {activeStep === 3 && "সংঘর্ষে শক্তি তাপে পরিণত হয় → তার গরম হয় ও রোধ বাড়ে!"}
                  </text>
                </g>
              )}

              {/* Step 4: Material comparison bars */}
              {activeStep === 4 && (
                <g>
                  {/* Copper */}
                  <rect x="44" y="64" width="382" height="36" rx="10" fill="#1e293b" stroke="#34d399" strokeWidth="1.8" />
                  <text x="64" y="87" fill="#a7f3d0" fontSize="11" fontWeight="700">তামা / রূপা (পরিবাহী)</text>
                  <rect x="230" y="74" width="34" height="16" rx="6" fill="#10b981" />
                  <text x="274" y="86" fill="#6ee7b7" fontSize="9.8" fontWeight="700">খুব কম রোধ</text>

                  {/* Nichrome */}
                  <rect x="44" y="112" width="382" height="36" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8" />
                  <text x="64" y="135" fill="#fde68a" fontSize="11" fontWeight="700">নাইক্রোম / টাংস্টেন</text>
                  <rect x="230" y="122" width="110" height="16" rx="6" fill="#f59e0b" />
                  <text x="350" y="134" fill="#fde047" fontSize="9.8" fontWeight="700">বেশি রোধ</text>

                  {/* Rubber/Glass */}
                  <rect x="44" y="160" width="382" height="36" rx="10" fill="#1e293b" stroke="#fb7185" strokeWidth="1.8" />
                  <text x="64" y="183" fill="#fecdd3" fontSize="11" fontWeight="700">রাবার / কাচ (অন্তরক)</text>
                  <rect x="230" y="170" width="178" height="16" rx="6" fill="#ef4444" />
                  <text x="319" y="182" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="800">অত্যন্ত বেশি রোধ</text>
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
