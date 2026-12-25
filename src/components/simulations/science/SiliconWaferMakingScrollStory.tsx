"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface WaferStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: WaferStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "কাঁচামাল: বালি!",
    title: "শুরু হয় সাধারণ কোয়ার্টজ বালি (SiO₂) থেকে!",
    body: (
      <>
        অবাক লাগলেও সত্যি — তোমার স্মার্টফোনের মূল চিপটি তৈরি হয় পৃথিবীর
        সবচেয়ে সুলভ জিনিসগুলোর একটি, অর্থাৎ{" "}
        <strong>কোয়ার্টজ বালি (সিলিকন ডাইঅক্সাইড, SiO₂)</strong> থেকে! প্রথমে
        প্রচণ্ড তাপে কার্বনের সাথে বিক্রিয়া করিয়ে বালি থেকে অক্সিজেন সরিয়ে
        ধাতব সিলিকন (প্রায় ৯৮% বিশুদ্ধ) বের করা হয়।
      </>
    ),
    caption: "SiO₂ + 2C → Si + 2CO (সাধারণ বালি থেকে ধাতব সিলিকন নিষ্কাশন)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "অতি বিশুদ্ধীকরণ!",
    title: "৯৯.৯৯৯৯৯৯৯% (9N) ইলেকট্রনিক-গ্রেড বিশুদ্ধ সিলিকন!",
    body: (
      <>
        চিপ তৈরির জন্য ৯৮% বিশুদ্ধ সিলিকন মোটেও যথেষ্ট নয় — সামান্য অপ্রয়োজনীয়
        ভেজাল থাকলে পুরো চিপটিই নষ্ট হয়ে যাবে! তাই রাসায়নিক শোধনের মাধ্যমে
        সিলিকনকে <strong>৯৯.৯৯৯৯৯৯৯%</strong> পর্যন্ত বিশুদ্ধ করা হয় (মানে
        একশো কোটি সিলিকন পরমাণুর মধ্যে মাত্র ১টি ভেজাল থাকতে পারে!)। একে বলে{" "}
        <strong>ইলেকট্রনিক-গ্রেড সিলিকন</strong>!
      </>
    ),
    caption: "ইলেকট্রনিক-গ্রেড সিলিকন: ১০০ কোটি পরমাণুতে মাত্র ১টি অশুদ্ধি অনুমোদিত!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "চক্রালস্কি পদ্ধতি",
    title: "গলিত সিলিকন থেকে নিখুঁত একক স্ফটিক দণ্ড (Ingot)!",
    body: (
      <>
        অতি বিশুদ্ধ সিলিকনকে প্রায়{" "}
        <span className="font-mono text-[0.92em]">1425°C</span> তাপমাত্রায়
        গলিয়ে তার মধ্যে একটি ছোট্ট <strong>বীজ-স্ফটিক (Seed Crystal)</strong>{" "}
        ডুবিয়ে খুব ধীরে ঘোরানো হয় ও ওপরে টেনে তোলা হয়। এভাবেই{" "}
        <strong>চক্রালস্কি (Czochralski)</strong> পদ্ধতিতে তৈরি হয় চকচকে একটি
        অখণ্ড একক-স্ফটিক সিলিকন দণ্ড বা <strong>ইঙ্গট (Ingot)</strong>!
      </>
    ),
    caption: "গলিত Si + বীজ-স্ফটিক ⇒ নিখুঁত একক-স্ফটিক সিলিকন দণ্ড (Ingot) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সিলিকন ওয়েফার!",
    title: "পাতলা চাকতি কেটে পলিশ করলেই তৈরি সিলিকন ওয়েফার!",
    body: (
      <>
        সবশেষে হীরার আবরণযুক্ত অতি সূক্ষ্ম করাত দিয়ে সিলিকন দণ্ডটিকে কাগজের
        চেয়েও পাতলা গোল চাকতি আকারে কেটে আয়নার মতো মসৃণ করে পলিশ করা হয় —
        এগুলোই হলো বিখ্যাত <strong>সিলিকন ওয়েফার (Silicon Wafer)</strong>!
        এরপরেই প্রয়োজনমতো <strong>ডোপিং</strong> ও ফোটোলিথোগ্রাফি করে একটি
        ওয়েফারে শত শত মাইক্রোচিপ তৈরি করা হয়!
      </>
    ),
    caption: "বালি → ৯N বিশুদ্ধ Si → ইঙ্গট → আয়নার মতো মসৃণ সিলিকন ওয়েফার ✓",
  },
];

export function SiliconWaferMakingScrollStory() {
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
      data-silicon-wafer-making-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                চিত্র · সিলিকন ওয়েফার তৈরি · {current.badge}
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 214"
              className="h-auto w-full"
              role="img"
              aria-label="কোয়ার্টজ বালি থেকে অতি বিশুদ্ধ সিলিকন, একক স্ফটিক ইঙ্গট এবং পাতলা সিলিকন ওয়েফার তৈরির ধাপগুলো"
            >
              <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                বালি থেকে চকচকে সিলিকন ওয়েফার তৈরির ৪টি ধাপ
              </text>
              {[
                { x: 20, title: "১. বালি", sub: "SiO₂ → Si", note: "৯৮% বিশুদ্ধ", clr: "#f59e0b" },
                { x: 132, title: "২. বিশুদ্ধীকরণ", sub: "9N Si", note: "৯৯.৯৯৯৯৯৯৯%", clr: "#38bdf8" },
                { x: 244, title: "৩. ইঙ্গট দণ্ড", sub: "১৪২৫ °C", note: "একক স্ফটিক", clr: "#c084fc" },
                { x: 356, title: "৪. ওয়েফার", sub: "পাতলা স্লাইস", note: "চিপের ভিত্তি ✓", clr: "#34d399" },
              ].map((s, i) => {
                const isHl = i === activeStep;
                return (
                  <g key={s.title} opacity={i <= activeStep ? 1 : 0.35}>
                    <rect
                      x={s.x}
                      y="58"
                      width="94"
                      height="112"
                      rx="12"
                      fill={isHl ? "#1e293b" : "#0f172a"}
                      stroke={s.clr}
                      strokeWidth={isHl ? 3 : 1.6}
                    />
                    <text x={s.x + 47} y="92" textAnchor="middle" fill={s.clr} fontSize="10.4" fontWeight="800">
                      {s.title}
                    </text>
                    <text x={s.x + 47} y="120" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">
                      {s.sub}
                    </text>
                    <text x={s.x + 47} y="146" textAnchor="middle" fill="#94a3b8" fontSize="8.8">
                      {s.note}
                    </text>
                    {i < 3 && (
                      <text x={s.x + 103} y="118" textAnchor="middle" fill="#94a3b8" fontSize="14" fontWeight="800">
                        →
                      </text>
                    )}
                  </g>
                );
              })}
              <text x="235" y="196" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                এরপর এই ওয়েফারেই নিয়ন্ত্রিত ডোপিং করে তৈরি হয় n-টাইপ ও p-টাইপ অঞ্চল!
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
