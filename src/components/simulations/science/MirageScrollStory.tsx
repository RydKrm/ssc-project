"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface MirageStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: MirageStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "তাপমাত্রার স্তর",
    title: "গরম বালু বা রাস্তার ওপর বায়ুর ভিন্ন ঘনত্বের স্তর তৈরি হয়",
    body: (
      <>
        প্রচণ্ড রোদে মরুভূমির বালু বা পাকা পিচঢালা রাস্তা খুব গরম হয়ে যায়। ফলে
        রাস্তার <strong>ঠিক ওপরের বাতাস</strong> বেশি গরম ও{" "}
        <strong>হালকা</strong> (প্রতিসরাঙ্ক <span className="font-mono text-[0.92em]">n</span> কম)
        থাকে, আর যত <strong>ওপরে</strong> যাওয়া যায় বাতাস তত ঠান্ডা ও{" "}
        <strong>ঘন</strong> (<span className="font-mono text-[0.92em]">n</span> বেশি) থাকে।
      </>
    ),
    caption: "ওপরে ঠান্ডা ও ঘন বায়ু (n বেশি), নিচে গরম ও হালকা বায়ু (n কম)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ক্রমাগত প্রতিসরণ",
    title: "আকাশ বা গাছের আলো নিচে নামতে নামতে প্রতিসরিত হয়ে বাঁকে",
    body: (
      <>
        দূরের একটি গাছ বা আকাশ থেকে আলোকরশ্মি যখন <strong>ঘন (ঠান্ডা)</strong>{" "}
        স্তর থেকে নিচের <strong>হালকা (গরম)</strong> স্তরের দিকে নামে, তখন
        প্রতিটি স্তরে সেটি <strong>অভিলম্ব থেকে দূরে</strong> সরে যেতে থাকে। প্রতেক স্তরে আলোর প্রতিসরন ঘটে তাতে আলোকরশ্মি প্রতেক স্তরে অভিলম্ব থেকে
        দূরে সরে জেতে থাকে। ফলে রশ্মির পথ সোজা না থেকে ধনুকের মতো বেঁকে যেতে শুরু করে!
      </>
    ),
    caption: "ঘন → হালকা স্তরে ক্রমাগত প্রতিসরণ: প্রতিটি ধাপে রশ্মি অভিলম্ব থেকে দূরে সরে যায়।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ওপরের দিকে বাঁক",
    title: "সর্বনিম্ন গরম স্তরে পৌঁছে রশ্মি ঘুরে দর্শকের চোখে ওঠে!",
    body: (
      <>
        রাস্তার ঠিক কাছাকাছি সবচেয়ে গরম ও হালকা স্তরে পৌঁছাতে পৌঁছাতে আলোকরশ্মির
        আপতন কোণ খুব বড় হয়ে যায়। পাঠ্যবইয়ের স্তরভিত্তিক মডেলে বলা হয়, রশ্মিটি
        প্রথমে <strong>সংকট কোণে</strong> পৌঁছায় এবং পরে আপতন কোণ আরও বড় হলে{" "}
        <strong>পূর্ণ অভ্যন্তরীণ প্রতিফলনের</strong> মতো ঘুরে নিচে না নেমে{" "}
        <strong>ওপরের দিকে</strong> উঠতে শুরু করে। (বাস্তবে বাতাসের ঘনত্ব হঠাৎ
        নয়, ধীরে ধীরে বদলায় বলে আলো কোনো ধারালো কোণে প্রতিফলিত না হয়ে{" "}
        <strong>ক্রমাগত প্রতিসরণের</strong> মাধ্যমেই আনুভূমিক হয়ে মসৃণভাবে
        ওপরের দিকে বাঁক নেয়।) এরপর নিচ থেকে ওপরে ওঠার সময় আলো আবার{" "}
        <strong>হালকা (গরম) থেকে ঘন (ঠান্ডা)</strong> মাধ্যমে প্রবেশ করে — তাই
        প্রতিটি স্তরে <strong>অভিলম্বের দিকে</strong> বেঁকে তোমার চোখে পৌঁছে যায়!
      </>
    ),
    caption: "নিচে ঘুরে ওপরে ওঠার সময় হালকা → ঘন বায়ুতে অভিলম্বের দিকে বেঁকে চোখে পৌঁছায় ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "পানির ভ্রম",
    title: "মস্তিষ্ক আলোকে সোজা ভেবে রাস্তায় পানির ভ্রম তৈরি করে!",
    body: (
      <>
        আমাদের চোখ ও মস্তিষ্ক ধরে নেয় যে আলো সবসময়{" "}
        <strong>সোজা পথে</strong> আসে। তাই নিচের দিক থেকে আসা এই বাঁকা রশ্মিকে
        পেছন দিকে <strong>সোজা টেনে</strong> দেখলে মনে হয় যেন দূরের গাছ বা নীল
        আকাশের <strong>উল্টো ছায়া</strong> রাস্তার ওপর ভেসে আছে — ঠিক যেন
        সেখানে <strong>পানি জমে আছে!</strong> একেই বলে{" "}
        <strong>মরীচিকা (Mirage)</strong>।
      </>
    ),
    caption: "বাঁকা রশ্মির পেছনে সোজা রেখা টানলেই মনে হয় রাস্তায় গাছ/আকাশের প্রতিবিম্ব — পানির ভ্রম ✓",
  },
];

// Smooth curved light path from distant tree top -> bends up near hot ground -> eye
const MIRAGE_CURVE =
  "M 374 62 C 330 124, 276 172, 224 176 C 176 178, 128 148, 86 112";

export function MirageScrollStory() {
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
      const rayPath = root.querySelector<SVGPathElement>(".mg-curve-path");
      const dot = root.querySelector<SVGCircleElement>(".mg-ray-dot");
      if (!rayPath || !dot || activeStep === 0) return;

      const totalLen = rayPath.getTotalLength();
      const maxFrac = activeStep === 1 ? 0.52 : 1.0;
      const sim = { p: 0 };

      const render = () => {
        const pt = rayPath.getPointAtLength(totalLen * sim.p * maxFrac);
        dot.setAttribute("cx", pt.x.toFixed(1));
        dot.setAttribute("cy", pt.y.toFixed(1));
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        p: 1,
        duration: activeStep === 1 ? 2.2 : 3.0,
        ease: "none",
        onUpdate: render,
      });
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
      data-mirage-story="true"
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
                অ্যানিমেশন · মরীচিকা (Mirage)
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
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="গরম রাস্তার ওপর বায়ুর স্তরভেদে আলোর ক্রমাগত প্রতিসরণ ও মরীচিকা তৈরি"
            >
              <defs>
                <linearGradient id="mgAirGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0c4a6e" stopOpacity="0.65" />
                  <stop offset="55%" stopColor="#0f172a" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#9a3412" stopOpacity="0.65" />
                </linearGradient>
                <filter id="mgGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Stratified air background */}
              <rect x="0" y="0" width="470" height="186" fill="url(#mgAirGrad)" />

              {/* Subtle layer divider lines */}
              {[58, 96, 134, 166].map((y, idx) => (
                <line
                  key={idx}
                  x1="0"
                  y1={y}
                  x2="470"
                  y2={y}
                  stroke="#94a3b8"
                  strokeOpacity="0.22"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
              ))}

              {/* Layer temperature labels */}
              <text x="12" y="24" fill="#bae6fd" fontSize="9.8" fontWeight="700">
                ঠান্ডা ও ঘন বায়ু (n বেশি)
              </text>
              <text x="12" y="178" fill="#fdba74" fontSize="9.8" fontWeight="700">
                খুব গরম ও হালকা বায়ু (n কম)
              </text>

              {/* Hot ground / road */}
              <rect x="0" y="186" width="470" height="46" fill="#78350f" />
              <line x1="0" y1="186" x2="470" y2="186" stroke="#fb923c" strokeWidth="2.5" />
              <text x="235" y="214" textAnchor="middle" fill="#fed7aa" fontSize="10.5" fontWeight="700">
                তপ্ত বালু বা পাকা রাস্তা (সূর্যের তাপে উত্তপ্ত)
              </text>

              {/* Distant palm/tree on right */}
              <line x1="382" y1="186" x2="382" y2="74" stroke="#92400e" strokeWidth="7" strokeLinecap="round" />
              <circle cx="382" cy="64" r="20" fill="#16a34a" stroke="#4ade80" strokeWidth="1.2" />
              <text x="382" y="34" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                দূরের গাছ
              </text>

              {/* Virtual inverted tree image in Step 3 */}
              {activeStep === 3 && (
                <g opacity="0.65">
                  <line
                    x1="86"
                    y1="112"
                    x2="262"
                    y2="206"
                    stroke="#38bdf8"
                    strokeDasharray="5 4"
                    strokeWidth="1.9"
                  />
                  <ellipse cx="268" cy="191" rx="44" ry="7" fill="#38bdf8" fillOpacity="0.45" />
                  <text x="268" y="200" textAnchor="middle" fill="#e0f2fe" fontSize="9.2" fontWeight="700">
                    পানির ভ্রম!
                  </text>
                </g>
              )}

              {/* Curved light ray (hidden in step 0) */}
              {activeStep >= 1 && (
                <>
                  <path
                    className="mg-curve-path"
                    d={MIRAGE_CURVE}
                    fill="none"
                    stroke="#fde047"
                    strokeWidth="2.6"
                    strokeOpacity={activeStep === 1 ? "0.35" : "0.95"}
                    strokeLinecap="round"
                  />
                  {activeStep === 1 && (
                    <path
                      d="M 374 62 C 330 124, 276 172, 224 176"
                      fill="none"
                      stroke="#fde047"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  )}
                  <circle
                    className="mg-ray-dot"
                    r="4.5"
                    fill="#fde047"
                    filter="url(#mgGlow)"
                  />
                </>
              )}

              {/* Observer eye on left */}
              <g>
                <ellipse cx="76" cy="112" rx="14" ry="9" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.8" />
                <circle cx="80" cy="112" r="4" fill="#38bdf8" />
                <text x="76" y="134" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="600">
                  দর্শকের চোখ
                </text>
              </g>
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
