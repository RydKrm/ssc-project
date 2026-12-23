"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface ShedStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ShedStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "চাহিদা ও জোগান",
    title: "বিদ্যুৎ গ্রিডে প্রতি মুহূর্তে উৎপাদন ও চাহিদা সমান রাখতে হয়!",
    body: (
      <>
        চাল বা ডালের মতো বিদ্যুৎকে খুব বড় পরিমাণে গোডাউনে জমিয়ে রাখা অত্যন্ত
        ব্যয়বহুল ও কঠিন। তাই একটি দেশের জাতীয় গ্রিডে যে মুহূর্তে যতটুকু{" "}
        <strong>বিদ্যুৎ উৎপাদন (Supply)</strong> হচ্ছে, ঠিক সেই মুহূর্তে
        গ্রাহকদের মোট <strong>চাহিদা (Demand/Load)</strong> তার সমান থাকা
        জরুরি — এতে গ্রিডের ফ্রিকোয়েন্সি (যেমন বাংলাদেশে{" "}
        <span className="font-mono text-[0.92em]">50 Hz</span>) স্থির থাকে!
      </>
    ),
    caption: "উৎপাদন (Supply) ≥ চাহিদা (Demand) ⇒ গ্রিড স্থিতিশীল ও নিরবচ্ছিন্ন বিদ্যুৎ ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "পিক আওয়ার ও চাপ",
    title: "যখন চাহিদা উৎপাদনের চেয়ে বেশি হয়ে যায়!",
    body: (
      <>
        প্রচণ্ড গরমের দিনে বা সন্ধ্যার <strong>পিক আওয়ারে (Peak Hour)</strong>{" "}
        যখন লক্ষ লক্ষ পরিবার একসাথে লাইট, ফ্যান, এসি ও পানির পাম্প চালু করে, তখন
        হঠাৎ মোট চাহিদা (ধরো{" "}
        <span className="font-mono text-[0.92em]">15,000 MW</span>) বিদ্যুৎকেন্দ্রগুলোর
        মোট উৎপাদনের (ধরো{" "}
        <span className="font-mono text-[0.92em]">13,000 MW</span>) চেয়ে{" "}
        <strong>বেশি</strong> হয়ে যায়! কোনো ব্যবস্থা না নিলে জেনারেটরগুলোর গতি
        কমে গিয়ে পুরো দেশের গ্রিড ধসে পড়ে <strong>ব্ল্যাকআউট</strong> ঘটতে পারে!
      </>
    ),
    caption: "চাহিদা > উৎপাদন ⇒ ঘাটতি তৈরি হয় → পুরো গ্রিড ধসে পড়ার (Blackout) ঝুঁকি!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "লোডশেডিং কী?",
    title: "পুরো গ্রিড বাঁচাতে পরিকল্পিতভাবে কিছু এলাকা বন্ধ রাখা!",
    body: (
      <>
        পুরো দেশ একসাথে অন্ধকার (ব্ল্যাকআউট) হওয়ার হাত থেকে বাঁচাতে বিদ্যুৎ
        নিয়ন্ত্রণ কক্ষ থেকে ইচ্ছে করে ও পরিকল্পিতভাবে কিছু এলাকার বিদ্যুৎ সংযোগ
        সাময়িকভাবে (যেমন ৩০ মিনিট বা ১ ঘণ্টা) বন্ধ রাখা হয় — একেই বলে{" "}
        <strong>লোডশেডিং (Load Shedding)</strong>! এভাবে অতিরিক্ত চাহিদাটুকু
        (আমাদের উদাহরণে{" "}
        <span className="font-mono text-[0.92em]">2,000 MW</span>) সাময়িকভাবে
        কমিয়ে দিয়ে গ্রিডের ভারসাম্য রক্ষা করা হয়।
      </>
    ),
    caption: "লোডশেডিং = চাহিদা − উৎপাদন (ঘাটতি কমিয়ে পুরো গ্রিডকে নিরাপদ রাখা ✓)",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ গ্রিড ল্যাব",
    title: "উৎপাদন ও চাহিদা বদলে নিজেই লোডশেডিং হিসাব করো!",
    body: (
      <>
        ওপরের দুটি স্লাইডার দিয়ে <strong>উৎপাদন (Supply)</strong> ও{" "}
        <strong>চাহিদা (Demand)</strong> কম-বেশি করে দেখো! চাহিদা যদি
        উৎপাদনের নিচে থাকে তবে গ্রিড একদম <strong>সবুজ ও নিরাপদ</strong>; কিন্তু
        চাহিদা বাড়লেই কত মেগাওয়াট <strong>ঘাটতি / লোডশেডিং</strong> করতে হবে তা
        সাথে সাথেই ডানের গ্রাফে লাল হয়ে ভেসে উঠবে!
      </>
    ),
    caption: "উৎপাদন বনাম চাহিদার ভারসাম্য নিজেই পরীক্ষা করো ✓",
  },
];

const MAX_MW = 18000;

export function LoadSheddingScrollStory() {
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [supply, setSupply] = useState<number>(13000);
  const [demand, setDemand] = useState<number>(15000);

  const deficit = Math.max(0, demand - supply);
  const surplus = Math.max(0, supply - demand);
  const supplyW = (supply / MAX_MW) * 280;
  const demandW = (demand / MAX_MW) * 280;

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
      data-load-shedding-story="true"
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
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-rose-500 sm:text-[11px]">
                লাইভ ল্যাব · গ্রিড ভারসাম্য ও লোডশেডিং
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

          <div className="mb-2.5 grid grid-cols-2 gap-2.5 rounded-xl border border-border bg-surface-muted/60 px-3 py-2 text-[11px]">
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-foreground">
                উৎপাদন:{" "}
                <span className="font-mono text-emerald-600 dark:text-emerald-400">
                  {toBanglaDigits(String(supply))} MW
                </span>
              </span>
              <input
                type="range"
                min={6000}
                max={18000}
                step={500}
                value={supply}
                onChange={(e) => setSupply(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-emerald-500"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-foreground">
                চাহিদা:{" "}
                <span className="font-mono text-rose-600 dark:text-rose-400">
                  {toBanglaDigits(String(demand))} MW
                </span>
              </span>
              <input
                type="range"
                min={6000}
                max={18000}
                step={500}
                value={demand}
                onChange={(e) => setDemand(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-rose-500"
              />
            </label>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 218"
              className="h-auto w-full"
              role="img"
              aria-label="জাতীয় গ্রিডে বিদ্যুৎ উৎপাদন ও চাহিদার তুলনা এবং ঘাটতি থেকে লোডশেডিংয়ের হিসাব"
            >
              <text
                x="235"
                y="26"
                textAnchor="middle"
                fill={deficit > 0 ? "#fca5a5" : "#86efac"}
                fontSize="11.4"
                fontWeight="700"
              >
                {deficit > 0
                  ? `ঘাটতি ${toBanglaDigits(String(deficit))} MW ⇒ লোডশেডিং প্রয়োজন!`
                  : `নিরাপদ গ্রিড! অতিরিক্ত সক্ষমতা ${toBanglaDigits(String(surplus))} MW ✓`}
              </text>

              {/* Supply Bar */}
              <text x="28" y="68" fill="#6ee7b7" fontSize="11" fontWeight="700">
                উৎপাদন (Supply)
              </text>
              <rect x="138" y="54" width="280" height="22" rx="7" fill="#1e293b" />
              <rect x="138" y="54" width={supplyW} height="22" rx="7" fill="#10b981" />
              <text x={138 + supplyW + 6} y="69" fill="#a7f3d0" fontSize="9.6" fontWeight="800">
                {toBanglaDigits(String(supply))}
              </text>

              {/* Demand Bar */}
              <text x="28" y="114" fill="#fda4af" fontSize="11" fontWeight="700">
                চাহিদা (Demand)
              </text>
              <rect x="138" y="100" width="280" height="22" rx="7" fill="#1e293b" />
              <rect
                x="138"
                y="100"
                width={demandW}
                height="22"
                rx="7"
                fill={deficit > 0 ? "#ef4444" : "#38bdf8"}
              />
              <text x={138 + demandW + 6} y="115" fill={deficit > 0 ? "#fecdd3" : "#bae6fd"} fontSize="9.6" fontWeight="800">
                {toBanglaDigits(String(demand))}
              </text>

              {/* Result status box */}
              <rect
                x="44"
                y="146"
                width="382"
                height="52"
                rx="12"
                fill={deficit > 0 ? "#450a0a" : "#064e3b"}
                stroke={deficit > 0 ? "#fb7185" : "#34d399"}
                strokeWidth="2"
              />
              <text
                x="235"
                y="170"
                textAnchor="middle"
                fill={deficit > 0 ? "#fecdd3" : "#a7f3d0"}
                fontSize="12"
                fontWeight="800"
              >
                {deficit > 0
                  ? `প্রয়োজনীয় লোডশেডিং: ${toBanglaDigits(String(deficit))} MW`
                  : "কোনো লোডশেডিং নেই — গ্রিড স্থিতিশীল (৫০ Hz) ✓"}
              </text>
              <text
                x="235"
                y="188"
                textAnchor="middle"
                fill={deficit > 0 ? "#fda4af" : "#6ee7b7"}
                fontSize="9.6"
                fontWeight="600"
              >
                {deficit > 0
                  ? "ব্ল্যাকআউট ঠেকাতে সাময়িকভাবে কিছু এলাকার সংযোগ বন্ধ রাখতে হবে"
                  : "উৎপাদন চাহিদা পূরণ করতে সক্ষম"}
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
