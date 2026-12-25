"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DopeStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: DopeStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "বিশুদ্ধ সিলিকন (Intrinsic)",
    title: "বিশুদ্ধ সিলিকনের পরিবাহিতা খুবই কম — তাই দরকার ডোপিং!",
    body: (
      <>
        ঘরের তাপমাত্রায় বিশুদ্ধ (Intrinsic) সিলিকনে মুক্ত ইলেকট্রন ও হোলের
        সংখ্যা খুব সামান্য — তাই দিয়ে আধুনিক চিপ বা ডায়োড চালানো যায় না। এর
        পরিবাহিতা ঠিকমতো নিয়ন্ত্রণ করতে বিজ্ঞানীরা এতে খুব সূক্ষ্ম ও পরিমিত
        পরিমাণ অন্য মৌলের পরমাণু মিশিয়ে দেন — এই প্রক্রিয়াটিই হলো{" "}
        <strong>ডোপিং (Doping)</strong>!
      </>
    ),
    caption: "ডোপিং = বিশুদ্ধ Si-তে অতি সামান্য ও নিয়ন্ত্রিত অপদ্রব্য মিশিয়ে পরিবাহিতা বহুগুণ বাড়ানো।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ডোপিং কীভাবে হয়?",
    title: "১ কোটি সিলিকন পরমাণুতে মাত্র ১টি ভেজাল!",
    body: (
      <>
        ডোপিং মানে কিন্তু ইচ্ছেমতো ময়লা মেশানো নয় — এটি অবিশ্বাস্য রকমের নিখুঁত
        একটি প্রক্রিয়া! সাধারণত প্রতি <strong>১০⁶ থেকে ১০⁸টি</strong> সিলিকন
        পরমাণুতে মাত্র <strong>১টি</strong> অপদ্রব্য (Impurity) পরমাণু মেশানো হয়।
        কোন মৌল মেশাচ্ছ তার ওপর নির্ভর করে দুই ধরনের বহির্জাত (Extrinsic)
        সেমিকন্ডাক্টর তৈরি হয়: <strong>পঞ্চযোজী (৫ ইলেকট্রন)</strong> মেশালে{" "}
        <strong>n-টাইপ</strong>, আর <strong>ত্রিযোজী (৩ ইলেকট্রন)</strong>{" "}
        মেশালে <strong>p-টাইপ</strong>!
      </>
    ),
    caption: "৫ যোজ্যতা (P, As, Sb) ⇒ n-টাইপ · ৩ যোজ্যতা (B, Al, Ga) ⇒ p-টাইপ ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "n-টাইপ সেমিকন্ডাক্টর",
    title: "n-টাইপ: ফসফরাস (P) মেশালে ১টি মুক্ত ইলেকট্রন অতিরিক্ত থাকে!",
    body: (
      <>
        একটি সিলিকন পরমাণুর জায়গায় একটি <strong>ফসফরাস (P)</strong> পরমাণু
        (যার সর্বশেষ কক্ষপথে <strong>৫টি</strong> ইলেকট্রন আছে) বসালে ৪টি
        ইলেকট্রন পাশের ৪টি সিলিকনের সাথে বন্ধন গড়ে ফেলে — আর{" "}
        <strong>৫ম ইলেকট্রনটি মুক্ত অবস্থায়</strong> ঘুরে বেড়াতে থাকে! তাই
        ফসফরাসকে বলে <strong>দাতা (Donor)</strong> পরমাণু। এতে সংখ্যাগরিষ্ঠ
        বাহক হয় <strong>মুক্ত ইলেকট্রন (n-type = Negative carrier)</strong>!
      </>
    ),
    caption: "n-টাইপ (দাতা P/As/Sb): সংখ্যাগরিষ্ঠ = মুক্ত ইলেকট্রন · সংখ্যালঘিষ্ঠ = হোল ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "p-টাইপ সেমিকন্ডাক্টর",
    title: "p-টাইপ: বোরন (B) মেশালে ১টি ফাঁকা হোল তৈরি হয়!",
    body: (
      <>
        একটি সিলিকন পরমাণুর জায়গায় একটি <strong>বোরন (B)</strong> পরমাণু (যার
        সর্বশেষ কক্ষপথে মাত্র <strong>৩টি</strong> ইলেকট্রন আছে) বসালে পাশের
        ৩টি সিলিকনের সাথে বন্ধন হয় ঠিকই, কিন্তু ৪র্থ বন্ধনে{" "}
        <strong>১টি ইলেকট্রনের ঘাটতি বা ফাঁকা স্থান (হোল)</strong> থেকে যায়!
        বোরন অন্যের ইলেকট্রন গ্রহণ করতে চায় বলে একে{" "}
        <strong>গ্রহীতা (Acceptor)</strong> পরমাণু বলে। এতে সংখ্যাগরিষ্ঠ
        বাহক হয় <strong>হোল (p-type = Positive carrier)</strong>!
      </>
    ),
    caption: "p-টাইপ (গ্রহীতা B/Al/Ga): সংখ্যাগরিষ্ঠ = হোল · সংখ্যালঘিষ্ঠ = ইলেকট্রন ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "বড় ভুল ধারণা ভাঙা!",
    title: "n-টাইপ বা p-টাইপ কোনোটিই চার্জযুক্ত নয় — দুটোই নিরপেক্ষ!",
    body: (
      <>
        নাম শুনে অনেকেই ভুল করে ভাবে — <strong>n-টাইপ</strong> বুঝি ঋণাত্মক
        চার্জযুক্ত আর <strong>p-টাইপ</strong> বুঝি ধনাত্মক চার্জযুক্ত! এটি{" "}
        <strong>সম্পূর্ণ ভুল!</strong> কারণ ডোপিংয়ের সময় প্রতিটি সিলিকন,
        ফসফরাস বা বোরন পরমাণু নিজেই ছিল বৈদ্যুতিকভাবে <strong>নিরপেক্ষ</strong>{" "}
        (প্রোটন = ইলেকট্রন)! তাই n-টাইপ ও p-টাইপ <strong>উভয়ই সামগ্রিকভাবে
        নিরপেক্ষ</strong> — নাম দুটি কেবল <em>সংখ্যাগরিষ্ঠ চার্জ বাহকের</em>{" "}
        ধরন (ইলেকট্রন না হোল) বোঝানোর জন্য দেওয়া হয়েছে!
      </>
    ),
    caption: "n-টাইপ ও p-টাইপ উভয়েরই নিট চার্জ শূন্য (০) — দুটোই বৈদ্যুতিকভাবে নিরপেক্ষ ✓",
  },
];

export function DopingNPTypeScrollStory() {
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
      data-doping-np-type-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
                চিত্র · ডোপিং, n-টাইপ ও p-টাইপ · {current.badge}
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
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="বিশুদ্ধ সিলিকন, ডোপিং প্রক্রিয়া, n-টাইপ (ফসফরাস ও মুক্ত ইলেকট্রন) এবং p-টাইপ (বোরন ও হোল) সেমিকন্ডাক্টর"
            >
              {activeStep <= 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    {activeStep === 0
                      ? "বিশুদ্ধ সিলিকন: পরিবাহিতা কম (সমান সংখ্যক e⁻ ও হোল)"
                      : "ডোপিং: ১০⁶–১০⁸ টি Si পরমাণুতে মাত্র ১টি অপদ্রব্য!"}
                  </text>
                  <rect x="26" y="54" width="198" height="134" rx="12" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="125" y="84" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800">পঞ্চযোজী (৫ e⁻)</text>
                  <text x="125" y="114" textAnchor="middle" fill="#e0f2fe" fontSize="11">P, As, Sb</text>
                  <text x="125" y="148" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">⇒ n-টাইপ (দাতা)</text>

                  <rect x="246" y="54" width="198" height="134" rx="12" fill="#4c0519" stroke="#fb7185" strokeWidth="2.2" />
                  <text x="345" y="84" textAnchor="middle" fill="#fda4af" fontSize="12" fontWeight="800">ত্রিযোজী (৩ e⁻)</text>
                  <text x="345" y="114" textAnchor="middle" fill="#ffe4e6" fontSize="11">B, Al, Ga, In</text>
                  <text x="345" y="148" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">⇒ p-টাইপ (গ্রহীতা)</text>
                </g>
              )}

              {(activeStep === 2 || activeStep === 3) && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill={activeStep === 2 ? "#7dd3fc" : "#fda4af"}
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    {activeStep === 2
                      ? "n-টাইপ: ফসফরাস (P) → ৪টি বন্ধন + ১টি মুক্ত ইলেকট্রন!"
                      : "p-টাইপ: বোরন (B) → ৩টি বন্ধন + ১টি ফাঁকা হোল!"}
                  </text>
                  {/* 4 surrounding Si atoms */}
                  {[[140, 114], [330, 114], [235, 58], [235, 170]].map(([cx, cy], i) => (
                    <g key={i}>
                      <circle cx={cx} cy={cy} r="20" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                      <text x={cx} y={cy + 5} textAnchor="middle" fill="#cbd5e1" fontSize="12" fontWeight="800">Si</text>
                    </g>
                  ))}
                  {/* Bonds */}
                  <line x1="160" y1="114" x2="213" y2="114" stroke="#64748b" strokeWidth="4" />
                  <line x1="257" y1="114" x2="310" y2="114" stroke={activeStep === 3 ? "#fb7185" : "#64748b"} strokeWidth="4" strokeDasharray={activeStep === 3 ? "5 4" : undefined} />
                  <line x1="235" y1="78" x2="235" y2="92" stroke="#64748b" strokeWidth="4" />
                  <line x1="235" y1="136" x2="235" y2="150" stroke="#64748b" strokeWidth="4" />
                  {/* Center impurity atom */}
                  <circle
                    cx="235"
                    cy="114"
                    r="22"
                    fill={activeStep === 2 ? "#0284c7" : "#e11d48"}
                    stroke="#fde047"
                    strokeWidth="2.4"
                  />
                  <text x="235" y="119" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
                    {activeStep === 2 ? "P (5)" : "B (3)"}
                  </text>
                  {/* Extra free electron OR hole */}
                  {activeStep === 2 ? (
                    <g>
                      <circle cx="294" cy="76" r="10" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.6" />
                      <text x="294" y="80" textAnchor="middle" fill="#082f49" fontSize="10" fontWeight="800">e⁻</text>
                      <text x="358" y="80" fill="#7dd3fc" fontSize="9.6" fontWeight="700">অতিরিক্ত মুক্ত e⁻</text>
                    </g>
                  ) : (
                    <g>
                      <circle cx="284" cy="114" r="10" fill="#0f172a" stroke="#fb7185" strokeWidth="2.5" strokeDasharray="3 2" />
                      <text x="284" y="118" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800">+</text>
                      <text x="284" y="140" textAnchor="middle" fill="#fda4af" fontSize="9.4" fontWeight="700">ফাঁকা হোল</text>
                    </g>
                  )}
                  <text x="235" y="206" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                    {activeStep === 2
                      ? "সংখ্যাগরিষ্ঠ বাহক: মুক্ত ইলেকট্রন (−) ✓"
                      : "সংখ্যাগরিষ্ঠ বাহক: হোল (+) ✓"}
                  </text>
                </g>
              )}

              {activeStep === 4 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    গুরুত্বপূর্ণ সত্য: n-টাইপ ও p-টাইপ উভয়েরই নিট চার্জ শূন্য (০)!
                  </text>
                  <rect x="28" y="58" width="192" height="128" rx="12" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="124" y="90" textAnchor="middle" fill="#7dd3fc" fontSize="12.5" fontWeight="800">n-টাইপ</text>
                  <text x="124" y="120" textAnchor="middle" fill="#e0f2fe" fontSize="10.4">বেশি বাহক: ইলেকট্রন</text>
                  <text x="124" y="150" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">মোট চার্জ = ০ (নিরপেক্ষ ✓)</text>

                  <rect x="250" y="58" width="192" height="128" rx="12" fill="#4c0519" stroke="#fb7185" strokeWidth="2.2" />
                  <text x="346" y="90" textAnchor="middle" fill="#fda4af" fontSize="12.5" fontWeight="800">p-টাইপ</text>
                  <text x="346" y="120" textAnchor="middle" fill="#ffe4e6" fontSize="10.4">বেশি বাহক: হোল</text>
                  <text x="346" y="150" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="800">মোট চার্জ = ০ (নিরপেক্ষ ✓)</text>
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
