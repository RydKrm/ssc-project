"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface LensCaseStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetU: number;
  isInfinity?: boolean;
}

const F_LEN = 58; // F1=177, 2F1=119, O=235, F2=293, 2F2=351
const LX = 235;
const LY = 114;

const STEPS: LensCaseStep[] = [
  {
    id: 0,
    badge: "অবস্থান ১",
    tag: "u = ∞",
    title: "বস্তু অসীম দূরত্বে (At Infinity)",
    body: (
      <>
        বস্তু যখন লেন্স থেকে অনেক দূরে (অসীম দূরত্বে, যেমন সূর্য বা দূরের
        পাহাড়) থাকে, তখন সেখান থেকে আসা আলোকরশ্মিগুলো প্রায় একে অপরের এবং
        প্রধান অক্ষের <strong>সমান্তরাল</strong> হয়ে উত্তল লেন্সের ওপর পড়ে।
        প্রতিসরণের পর প্রতিটি রশ্মিই প্রধান অক্ষের দিকে বেঁকে গিয়ে লেন্সের অপর
        পাশে ঠিক <strong>প্রধান ফোকাসে (F₂)</strong> প্রকৃতপক্ষে মিলিত হয়।
        সবগুলো রশ্মি প্রধান অক্ষের ওপর একটিমাত্র ছোট্ট বিন্দুতে জড়ো হয় বলে
        প্রতিবিম্বটি হয় <strong>অত্যন্ত খর্বিত বা বিন্দুবৎ</strong> (অনেক ছোট,
        প্রায় একটি আলোর ফোঁটার মতো), এবং প্রকৃতপক্ষে রশ্মি মিলিত হওয়ায় এটি{" "}
        <strong>বাস্তব (সদ) ও উল্টো</strong>। (আতশি কাচ দিয়ে সূর্যের আলো একটি
        কাগজের ওপর ফেললে কাগজে যে ছোট্ট উজ্জ্বল গোল বিন্দু তৈরি হয়ে আগুন ধরে,
        সেটিই মূলত সূর্যের প্রতিবিম্ব!)
      </>
    ),
    caption: "অসীম দূরত্ব → সব সমান্তরাল রশ্মি F₂-এ মিলিত → বিন্দুবৎ, বাস্তব ও উল্টো ✓",
    presetU: 200,
    isInfinity: true,
  },
  {
    id: 1,
    badge: "অবস্থান ২",
    tag: "u > 2f",
    title: "বস্তু 2F₁-এর বাইরে (Beyond 2F₁)",
    body: (
      <>
        বস্তুটিকে যখন <strong>2F₁ বিন্দুর বাইরে</strong> রাখা হয়, তখন বস্তুর
        শীর্ষ থেকে দুটি প্রধান রশ্মি আঁকো। প্রথম রশ্মিটি প্রধান অক্ষের{" "}
        <strong>সমান্তরাল</strong> হয়ে লেন্সে পড়ে প্রতিসরণের পর অপর পাশের{" "}
        <strong>ফোকাস (F₂)</strong> দিয়ে নিচে নেমে যায়। দ্বিতীয় রশ্মিটি সরাসরি{" "}
        <strong>আলোককেন্দ্র (O)</strong> দিয়ে কোনো দিক পরিবর্তন না করেই সোজা
        এগিয়ে যায়। লেন্সের অপর পাশে এগোতে এগোতে এই দুটি রশ্মি{" "}
        <strong>F₂ ও 2F₂-এর ঠিক মাঝখানে</strong> প্রধান অক্ষের নিচে সত্যি
        সত্যিই একে অপরকে ছেদ করে। এখানে ছেদবিন্দু তৈরি হয়েছে প্রধান অক্ষের{" "}
        <strong>নিচে</strong> এবং বস্তু যতটা দূরে আছে প্রতিবিম্ব তার চেয়ে
        লেন্সের কাছে গঠিত হয়েছে বলে এর আকার হয়{" "}
        <strong>মূল বস্তুর চেয়ে ছোট (খর্বিত)</strong> — প্রকৃতি হয়{" "}
        <strong>বাস্তব ও উল্টো</strong>। আমাদের চোখ ও ক্যামেরার লেন্স ঠিক
        এভাবেই দূরের বিশাল বস্তুর ছোট ও স্পষ্ট ছবি রেটিনা বা সেন্সরে তৈরি করে।
      </>
    ),
    caption: "2F₁-এর বাইরে → রশ্মি দুটি F₂ ও 2F₂-এর মাঝে মিলিত → ছোট, বাস্তব ও উল্টো ✓",
    presetU: 160,
  },
  {
    id: 2,
    badge: "অবস্থান ৩",
    tag: "u = 2f",
    title: "বস্তু ঠিক 2F₁-এ (At 2F₁)",
    body: (
      <>
        বস্তুটিকে যখন ঠিক <strong>2F₁ বিন্দুতে</strong> (অর্থাৎ ফোকাস দূরত্বের
        দ্বিগুণ দূরত্বে) রাখা হয়, তখন শীর্ষ থেকে বের হওয়া সমান্তরাল রশ্মিটি{" "}
        <strong>F₂ দিয়ে</strong> এবং আলোককেন্দ্রগামী রশ্মিটি{" "}
        <strong>O দিয়ে সোজা</strong> এগিয়ে গিয়ে লেন্সের অপর পাশে ঠিক{" "}
        <strong>2F₂ বিন্দুর নিচে</strong> প্রকৃতপক্ষে একে অপরকে ছেদ করে। এই
        অবস্থানে বস্তু ও প্রতিবিম্ব উভয়ই লেন্স থেকে ঠিক সমান দূরত্বে থাকে (
        <span className="font-mono text-[0.92em]">u = v = 2f</span>), ফলে
        ত্রিভুজীয় প্রতিসাম্যের কারণে প্রতিবিম্বের উচ্চতা হয়{" "}
        <strong>মূল বস্তুর ঠিক সমান</strong> (বিবর্ধন{" "}
        <span className="font-mono text-[0.92em]">m = 1</span>)। আর রশ্মি দুটি
        প্রধান অক্ষের নিচে সত্যিই মিলিত হয়েছে বলে প্রতিবিম্বের প্রকৃতি হয়{" "}
        <strong>বাস্তব ও উল্টো</strong>।
      </>
    ),
    caption: "ঠিক 2F₁-এ → রশ্মি দুটি ঠিক 2F₂-এর নিচে মিলিত → সমান আকার, বাস্তব ও উল্টো ✓",
    presetU: 116,
  },
  {
    id: 3,
    badge: "অবস্থান ৪",
    tag: "f < u < 2f",
    title: "বস্তু F₁ ও 2F₁-এর মাঝখানে (Between F₁ & 2F₁)",
    body: (
      <>
        বস্তুকে আরও কাছে এনে যখন <strong>F₁ ও 2F₁-এর মাঝখানে</strong> রাখা হয়,
        তখন বস্তুর শীর্ষ থেকে যাওয়া সমান্তরাল রশ্মিটি লেন্সে বেঁকে{" "}
        <strong>F₂ দিয়ে</strong> নিচে নামে, আর আলোককেন্দ্র (<strong>O</strong>)
        দিয়ে যাওয়া রশ্মিটি আগের চেয়ে বেশি খাড়া কোণে সোজা এগোতে থাকে। যেহেতু
        রশ্মি দুটি পরস্পরের কাছ থেকে ধীরে ধীরে কাছে আসে, তাই তারা{" "}
        <strong>2F₂-এর বাইরে</strong> অনেক দূরে গিয়ে প্রধান অক্ষের নিচে
        প্রকৃতপক্ষে মিলিত হয়। প্রতিবিম্বটি লেন্স থেকে বস্তুর চেয়ে বেশি দূরে (
        <span className="font-mono text-[0.92em]">v &gt; u</span>) তৈরি হয় বলে
        এর আকার হয় <strong>মূল বস্তুর চেয়ে বড় (বিবর্ধিত)</strong> — এবং প্রকৃতি
        হয় <strong>বাস্তব ও উল্টো</strong>। সিনেমা হলের প্রজেক্টর ও অণুবীক্ষণ
        যন্ত্রের প্রথম লেন্স ঠিক এই নিয়মেই ছোট বস্তুর বড় বাস্তব ছবি পর্দায় ফেলে।
      </>
    ),
    caption: "F₁ ও 2F₁-এর মাঝে → রশ্মি দুটি 2F₂-এর বাইরে মিলিত → বড়, বাস্তব ও উল্টো ✓",
    presetU: 86,
  },
  {
    id: 4,
    badge: "অবস্থান ৫",
    tag: "u = f",
    title: "বস্তু ঠিক প্রধান ফোকাসে (At F₁)",
    body: (
      <>
        বস্তুটিকে ঠিক <strong>প্রধান ফোকাসে (F₁)</strong> রাখলে শীর্ষ থেকে আসা
        সমান্তরাল রশ্মিটি প্রতিসরণের পর <strong>F₂ দিয়ে</strong> যে কোণে নিচে
        নামে, আলোককেন্দ্র (<strong>O</strong>) দিয়ে যাওয়া সোজা রশ্মিটিও ঠিক সেই{" "}
        <strong>একই ঢালে (একই কোণে)</strong> নিচে নামতে থাকে! ফলে লেন্সের অপর
        পাশে বের হওয়ার পর রশ্মি দুটি একে অপরের <strong>সমান্তরাল</strong> হয়ে
        যায় — তারা কাছাকাছি কোনো বিন্দুতে আর ছেদ করে না। ধরা হয় সমান্তরাল রশ্মি
        দুটি বহুদূরে গিয়ে <strong>অসীমে</strong> মিলিত হবে, তাই প্রতিবিম্বের
        অবস্থান হয় <strong>অসীমে</strong>, আকার হয়{" "}
        <strong>অত্যন্ত বিবর্ধিত (অনেক বড়)</strong> এবং প্রকৃতি হয়{" "}
        <strong>বাস্তব ও উল্টো</strong>। (স্পটলাইট বা টর্চে আলোকে বহুদূর
        পর্যন্ত সমান্তরাল রশ্মিগুচ্ছ হিসেবে পাঠাতে এই নীতিই ব্যবহার করা হয়।)
      </>
    ),
    caption: "ঠিক F₁-এ → প্রতিসৃত রশ্মি দুটি সমান্তরাল → প্রতিবিম্ব অসীমে, অত্যন্ত বিবর্ধিত ✓",
    presetU: 58,
  },
  {
    id: 5,
    badge: "অবস্থান ৬",
    tag: "u < f",
    title: "বস্তু আলোককেন্দ্র (O) ও ফোকাস (F₁)-এর মাঝে (আতশি কাচ!)",
    body: (
      <>
        এটি উত্তল লেন্সের সবচেয়ে মজার ও ব্যতিক্রমী অবস্থান! বস্তুটি যখন{" "}
        <strong>F₁ পার হয়ে আলোককেন্দ্রের (O) আরও কাছে</strong> চলে আসে, তখন
        সমান্তরাল রশ্মিটি প্রতিসরণের পর <strong>F₂ দিয়ে</strong> যতটা বাঁকে,
        আলোককেন্দ্রগামী রশ্মিটি তার চেয়ে <strong>বেশি খাড়াভাবে</strong> নিচে
        নামে। ফলে লেন্সের অপর পাশে রশ্মি দুটি মিলিত না হয়ে উল্টো{" "}
        <strong>একে অপরের থেকে দূরে ছড়িয়ে (অপসারী হয়ে)</strong> পড়তে থাকে! তাই
        অপর পাশে কোনো বাস্তব প্রতিবিম্ব তৈরি হতে পারে না। কিন্তু এই ছড়িয়ে যাওয়া
        রশ্মি দুটিকে পেছনের দিকে (ডটেড রেখায়) সোজা বাড়িয়ে দিলে তারা{" "}
        <strong>বস্তুর একই পাশে, প্রধান অক্ষের ওপরে</strong> একটি বিন্দু থেকে
        বেরিয়ে আসছে বলে মনে হয়। যেহেতু রশ্মিগুলো প্রকৃতপক্ষে মিলিত হয়নি, তাই
        প্রতিবিম্বটি <strong>অবাস্তব (অসদ)</strong>; প্রধান অক্ষের ওপরে তৈরি
        হওয়ায় এটি <strong>সোজা</strong>; এবং বস্তুর চেয়ে পেছনে অনেক উঁচুতে
        ছেদবিন্দু পড়ে বলে এর আকার হয়{" "}
        <strong>মূল বস্তুর চেয়ে অনেক বড় (বিবর্ধিত)</strong>। ঠিক এই অবস্থানেই
        উত্তল লেন্স <strong>আতশি কাচ (Magnifying Glass)</strong> হিসেবে কাজ করে!
      </>
    ),
    caption: "O ও F₁-এর মাঝে → রশ্মি ছড়িয়ে পড়ে → পেছনে বস্তুর পাশে অবাস্তব, সোজা ও বড় প্রতিবিম্ব ✓",
    presetU: 34,
  },
];

export function ConvexLensCasesScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [objU, setObjU] = useState<number>(160);
  const [isInfMode, setIsInfMode] = useState<boolean>(true);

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

      setActiveStep((prev) => {
        if (prev !== closestIdx) {
          const next = STEPS[closestIdx];
          if (next) {
            setObjU(next.presetU);
            setIsInfMode(Boolean(next.isInfinity));
          }
          return closestIdx;
        }
        return prev;
      });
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

  // Thin-lens math for finite object distance
  const atFocus = !isInfMode && Math.abs(objU - F_LEN) <= 1;
  const objH = objU < 46 ? 26 : 32;
  const objX = LX - objU;
  const objTipY = LY - objH;
  const vSigned = atFocus ? 9999 : (objU * F_LEN) / (objU - F_LEN);
  const isVirtual = !isInfMode && vSigned < 0;
  const mag = atFocus ? 0 : -vSigned / objU;
  const imgX = LX + vSigned;
  const imgTipY = LY - objH * mag;

  // Dynamic badge summary
  const statusLabel = isInfMode
    ? "F₂-এ · বিন্দুবৎ · বাস্তব ও উল্টো"
    : atFocus
      ? "অসীমে · অত্যন্ত বিবর্ধিত · বাস্তব ও উল্টো"
      : isVirtual
        ? `বস্তুর পাশে · ${Math.abs(mag).toFixed(1)}× বড় · অবাস্তব ও সোজা`
        : objU > 2 * F_LEN + 2
          ? `F₂–2F₂ মাঝে · ${Math.abs(mag).toFixed(2)}× ছোট · বাস্তব ও উল্টো`
          : Math.abs(objU - 2 * F_LEN) <= 2
            ? "ঠিক 2F₂-এ · সমান (1.0×) · বাস্তব ও উল্টো"
            : `2F₂-এর বাইরে · ${Math.abs(mag).toFixed(2)}× বড় · বাস্তব ও উল্টো`;

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;
      const dots = root.querySelectorAll<SVGCircleElement>(".clc-inf-dot");
      if (!dots.length || !isInfMode) return;

      const sim = { t: 0 };
      const ys = [68, 90, 138, 160];
      const render = () => {
        dots.forEach((dot, i) => {
          const p = (sim.t * 0.45 + i * 0.1) % 1;
          const y0 = ys[i % ys.length];
          if (p <= 0.56) {
            const q = p / 0.56;
            dot.setAttribute("cx", (26 + (LX - 26) * q).toFixed(1));
            dot.setAttribute("cy", y0.toFixed(1));
          } else {
            const q = (p - 0.56) / 0.44;
            dot.setAttribute("cx", (LX + F_LEN * q).toFixed(1));
            dot.setAttribute("cy", (y0 + (LY - y0) * q).toFixed(1));
          }
        });
      };
      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 3.4,
        duration: 3.4,
        ease: "none",
        onUpdate: render,
      });
    },
    { scope: stageRef, dependencies: [isInfMode, activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = STEPS[idx];
    if (next) {
      setObjU(next.presetU);
      setIsInfMode(Boolean(next.isInfinity));
    }
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-convex-lens-cases-story="true"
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
                    "font-mono text-[10px] font-semibold transition-colors duration-300",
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
                লাইভ ল্যাব · উত্তল লেন্সের ৬টি অবস্থান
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

          {/* Interactive object distance slider */}
          <div className="mb-2 flex items-center gap-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-1.5 sm:mb-3 sm:px-3">
            <label
              htmlFor="clc-u-slider"
              className="shrink-0 text-[10.5px] font-semibold text-foreground sm:text-[11.5px]"
            >
              দূরত্ব (u):{" "}
              <span className="font-mono text-accent">
                {isInfMode ? "∞" : toBanglaDigits(objU)}
              </span>{" "}
              <span className="text-muted">(f={toBanglaDigits(F_LEN)})</span>
            </label>
            <input
              id="clc-u-slider"
              type="range"
              min={30}
              max={184}
              step={2}
              value={objU}
              onChange={(e) => {
                setIsInfMode(false);
                setObjU(Number(e.target.value));
              }}
              className="h-1.5 w-full cursor-pointer accent-accent"
            />
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="উত্তল লেন্সে বস্তুর ৬টি ভিন্ন অবস্থানে প্রতিবিম্ব গঠন"
            >
              <defs>
                <filter id="clcGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Principal axis */}
              <line x1="12" y1={LY} x2="458" y2={LY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />

              {/* Thin convex lens */}
              <path
                d={`M ${LX} 34 Q ${LX + 26} ${LY} ${LX} 194 Q ${LX - 26} ${LY} ${LX} 34 Z`}
                fill="#38bdf8"
                fillOpacity="0.24"
                stroke="#7dd3fc"
                strokeWidth="2.1"
              />

              {/* Markers */}
              {[
                { x: LX - 2 * F_LEN, label: "2F₁", color: "#fb923c" },
                { x: LX - F_LEN, label: "F₁", color: "#fde047" },
                { x: LX, label: "O", color: "#ffffff" },
                { x: LX + F_LEN, label: "F₂", color: "#4ade80" },
                { x: LX + 2 * F_LEN, label: "2F₂", color: "#fb923c" },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy={LY} r="3" fill={pt.color} />
                  <text
                    x={pt.x}
                    y={pt.label === "O" ? LY + 14 : LY - 8}
                    textAnchor="middle"
                    fill={pt.color}
                    fontSize="8.8"
                    fontWeight="700"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}

              {isInfMode ? (
                <g>
                  {[68, 90, 138, 160].map((y0, i) => (
                    <g key={i}>
                      <line x1="26" y1={y0} x2={LX} y2={y0} stroke="#fde047" strokeWidth="2.1" />
                      <line x1={LX} y1={y0} x2={LX + F_LEN} y2={LY} stroke="#4ade80" strokeWidth="2.1" />
                      <circle className="clc-inf-dot" r="3.6" fill="#fde047" filter="url(#clcGlow)" />
                    </g>
                  ))}
                  <circle cx={LX + F_LEN} cy={LY} r="6.5" fill="none" stroke="#fb923c" strokeWidth="2" />
                  <text x={LX + F_LEN} y={LY + 22} textAnchor="middle" fill="#fed7aa" fontSize="9.4" fontWeight="700">
                    বিন্দুবৎ প্রতিবিম্ব (F₂-এ)
                  </text>
                </g>
              ) : (
                <g>
                  {/* Object arrow */}
                  <line x1={objX} y1={LY} x2={objX} y2={objTipY} stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
                  <polygon points={`${objX},${objTipY - 4} ${objX - 5},${objTipY + 5} ${objX + 5},${objTipY + 5}`} fill="#fde047" />
                  <text x={objX} y={LY + 16} textAnchor="middle" fill="#fef08a" fontSize="9" fontWeight="700">বস্তু</text>

                  {/* Ray 1: parallel -> right focus F2 */}
                  <line x1={objX} y1={objTipY} x2={LX} y2={objTipY} stroke="#fde047" strokeWidth="1.9" />
                  <line
                    x1={LX}
                    y1={objTipY}
                    x2={atFocus ? 430 : isVirtual ? 430 : Math.min(460, imgX)}
                    y2={
                      atFocus
                        ? objTipY + ((LY - objTipY) / F_LEN) * (430 - LX)
                        : isVirtual
                          ? objTipY + ((LY - objTipY) / F_LEN) * (430 - LX)
                          : imgX <= 460
                            ? imgTipY
                            : objTipY + ((LY - objTipY) / F_LEN) * (460 - LX)
                    }
                    stroke="#4ade80"
                    strokeWidth="1.9"
                  />

                  {/* Ray 2: straight through optical center O */}
                  <line
                    x1={objX}
                    y1={objTipY}
                    x2={atFocus ? 430 : isVirtual ? 430 : Math.min(460, imgX)}
                    y2={
                      atFocus
                        ? LY + ((LY - objTipY) / objU) * (430 - LX)
                        : isVirtual
                          ? LY + ((LY - objTipY) / objU) * (430 - LX)
                          : imgX <= 460
                            ? imgTipY
                            : LY + ((LY - objTipY) / objU) * (460 - LX)
                    }
                    stroke="#38bdf8"
                    strokeWidth="1.9"
                  />

                  {/* Virtual dashed extensions back to left side */}
                  {isVirtual && imgX > 12 && (
                    <>
                      <line x1={LX} y1={objTipY} x2={imgX} y2={imgTipY} stroke="#4ade80" strokeDasharray="4 3" strokeWidth="1.5" />
                      <line x1={objX} y1={objTipY} x2={imgX} y2={imgTipY} stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.5" />
                    </>
                  )}

                  {/* Image arrow */}
                  {!atFocus && imgX > 10 && imgX < 460 && imgTipY > 12 && imgTipY < 214 && (
                    <g>
                      <line
                        x1={imgX}
                        y1={LY}
                        x2={imgX}
                        y2={imgTipY}
                        stroke={isVirtual ? "#c4b5fd" : "#fb923c"}
                        strokeWidth="3.2"
                        strokeDasharray={isVirtual ? "4 3" : undefined}
                        strokeLinecap="round"
                      />
                      <polygon
                        points={
                          isVirtual
                            ? `${imgX},${imgTipY - 4} ${imgX - 5},${imgTipY + 5} ${imgX + 5},${imgTipY + 5}`
                            : `${imgX},${imgTipY + 4} ${imgX - 5},${imgTipY - 5} ${imgX + 5},${imgTipY - 5}`
                        }
                        fill={isVirtual ? "#c4b5fd" : "#fb923c"}
                      />
                      <text
                        x={imgX}
                        y={isVirtual ? imgTipY - 8 : Math.min(202, imgTipY + 14)}
                        textAnchor="middle"
                        fill={isVirtual ? "#ddd6fe" : "#fed7aa"}
                        fontSize="9"
                        fontWeight="700"
                      >
                        প্রতিবিম্ব
                      </text>
                    </g>
                  )}

                  {atFocus && (
                    <text x="366" y="74" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="700">
                      সমান্তরাল → অসীমে!
                    </text>
                  )}
                </g>
              )}

              {/* Bottom live readout bar */}
              <rect x="64" y="203" width="342" height="22" rx="7" fill="#0f172a" stroke="#334155" />
              <text x="235" y="217.5" textAnchor="middle" fill={isVirtual ? "#ddd6fe" : "#bbf7d0"} fontSize="9.8" fontWeight="700">
                {statusLabel}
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
