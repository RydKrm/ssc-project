"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface LawStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: LawStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "চৌম্বক ফ্লাক্স (Φ)",
    title: "প্রথমে বোঝো চৌম্বক ফ্লাক্স (Φ) কী!",
    body: (
      <>
        একটি কুণ্ডলীর ভেতরের ক্ষেত্রফলের মধ্য দিয়ে মোট কতগুলো{" "}
        <strong>চৌম্বক বলরেখা</strong> লম্বভাবে পার হচ্ছে, তার পরিমাপকেই বলে{" "}
        <strong>চৌম্বক ফ্লাক্স (Magnetic Flux, Φ)</strong> — এর একক{" "}
        <strong>ওয়েবার (Wb)</strong>। চুম্বকটিকে কাছে আনলে কুণ্ডলীর ভেতর দিয়ে
        বেশি বলরেখা যায় (ফ্লাক্স বাড়ে), দূরে সরালে কম বলরেখা যায় (ফ্লাক্স কমে)!
      </>
    ),
    caption: "Φ = কুণ্ডলীর ভেতর দিয়ে অতিক্রান্ত মোট চৌম্বক বলরেখার পরিমাপ (একক: Wb)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ফ্যারাডের সূত্র",
    title: "আবিষ্ট ভোল্টেজ = −N × (ΔΦ / Δt)",
    body: (
      <>
        ফ্যারাডের সূত্র বলে: কুণ্ডলীতে তৈরি হওয়া আবিষ্ট তড়িৎচালক শক্তি (
        <strong>EMF, ℰ</strong>) কুণ্ডলীর সাথে জড়িত{" "}
        <strong>ফ্লাক্স পরিবর্তনের হারের সমানুপাতিক</strong>:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">ℰ = −N · (ΔΦ / Δt)</span>
        </strong>
        । এখানে <strong>N</strong> হলো পাকসংখ্যা, <strong>ΔΦ</strong> হলো
        ফ্লাক্সের পরিবর্তন এবং <strong>Δt</strong> হলো কতটুকু সময়ে পরিবর্তনটা
        ঘটল!{" "}
        <em>(সময় Δt যত কম অর্থাৎ গতি যত বেশি, ভোল্টেজ তত বড়!)</em>
      </>
    ),
    caption: "পাকসংখ্যা (N) ↑, শক্তিশালী চুম্বক (ΔΦ ↑), বা দ্রুত গতি (Δt ↓) ⇒ বেশি ভোল্টেজ ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "লেন্‌জের সূত্র (বাধা!)",
    title: "ঋণাত্মক (−) চিহ্নের অর্থ: পরিবর্তনকে বাধা দেওয়া!",
    body: (
      <>
        সূত্রের সামনে ওই ছোট্ট <strong>মাইনাস (−)</strong> চিহ্নটির পেছনে
        রয়েছে গভীর এক প্রকৃতির নিয়ম, যাকে <strong>লেন্‌জের সূত্র (Lenz&apos;s Law)</strong>{" "}
        বলে! তুমি যখন চুম্বকের <strong>N</strong> মেরুকে কুণ্ডলীর দিকে{" "}
        <strong>ঠেলো</strong>, তখন কুণ্ডলীতে এমনভাবে বিদ্যুৎ প্রবাহ তৈরি হয় যে
        তার সামনের মুখটি নিজেও একটি <strong>N মেরু</strong> হয়ে ওঠে — ফলে
        সেটি তোমার ঠেলাকে <strong>বিকর্ষণ করে বাধা দেয়!</strong>
      </>
    ),
    caption: "N ঢোকালে কুণ্ডলী সামনে N বানিয়ে বাধা দেয় · N বের করলে সামনে S বানিয়ে আটকায়!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "শক্তির নিত্যতা ✓",
    title: "কেন এই বাধা? কারণ বিনামূল্যে বিদ্যুৎ তৈরি হয় না!",
    body: (
      <>
        একটু ভাবো — কুণ্ডলী যদি বাধা না দিয়ে উল্টো চুম্বকটিকে নিজেই টেনে নিত,
        তবে কোনো পরিশ্রম ছাড়াই অনন্তকাল বিদ্যুৎ তৈরি হতে থাকত, যা{" "}
        <strong>শক্তির নিত্যতা সূত্রের</strong> সরাসরি বিরোধী! তাই{" "}
        <strong>লেন্‌জের সূত্র</strong> নিশ্চিত করে যে বিদ্যুৎ তৈরি করতে হলে
        তোমাকে ওই বিকর্ষণ বা আকর্ষণের বিরুদ্ধে <strong>যান্ত্রিক কাজ</strong>{" "}
        করতেই হবে — আর তোমার করা সেই যান্ত্রিক কাজই রূপান্তরিত হয়{" "}
        <strong>বৈদ্যুতিক শক্তিতে!</strong>
      </>
    ),
    caption: "যান্ত্রিক কাজ (চুম্বক নাড়ানো) ⇒ বৈদ্যুতিক শক্তি (শক্তির নিত্যতা রক্ষিত ✓)",
  },
];

export function FaradayLenzLawScrollStory() {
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
      data-faraday-lenz-law-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-500 sm:text-[11px]">
                চিত্র · ফ্যারাডে ও লেন্‌জের সূত্র · {current.badge}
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
              aria-label="চৌম্বক ফ্লাক্স, ফ্যারাডের সূত্র EMF = -N ΔΦ/Δt এবং লেন্‌জের সূত্র অনুযায়ী শক্তির নিত্যতা"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#bae6fd" fontSize="11.4" fontWeight="700">
                    চৌম্বক ফ্লাক্স (Φ): কুণ্ডলীর ভেতর দিয়ে যাওয়া মোট বলরেখা
                  </text>
                  {[82, 102, 122, 142].map((ly) => (
                    <line key={ly} x1="78" y1={ly} x2="392" y2={ly} stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="8 5" />
                  ))}
                  <ellipse cx="235" cy="112" rx="28" ry="52" fill="none" stroke="#f59e0b" strokeWidth="5.5" />
                  <text x="235" y="190" textAnchor="middle" fill="#fde68a" fontSize="10.2" fontWeight="700">
                    ফ্লাক্স (Φ) পরিবর্তন হলেই তবে বিদ্যুৎ তৈরি হয়!
                  </text>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="30" textAnchor="middle" fill="#fde68a" fontSize="11.6" fontWeight="700">
                    ফ্যারাডের তড়িৎ চুম্বকীয় আবেশ সূত্র
                  </text>
                  <rect x="78" y="56" width="314" height="62" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.6" />
                  <text x="235" y="96" textAnchor="middle" fill="#fde047" fontSize="22" fontWeight="800">
                    ℰ = −N · (ΔΦ / Δt)
                  </text>
                  <text x="235" y="150" textAnchor="middle" fill="#a7f3d0" fontSize="10.4" fontWeight="700">
                    N = পাকসংখ্যা · ΔΦ = ফ্লাক্সের পরিবর্তন · Δt = সময়
                  </text>
                  <text x="235" y="178" textAnchor="middle" fill="#cbd5e1" fontSize="9.8">
                    একক: ভোল্ট (V) · (−) চিহ্নটি হলো লেন্‌জের সূত্র (বাধা)
                  </text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fca5a5" fontSize="11.2" fontWeight="700">
                    লেন্‌জের সূত্র: N ঢোকালে কুণ্ডলী সামনে N মেরু বানিয়ে ঠেলে!
                  </text>
                  {/* Magnet moving right */}
                  <rect x="58" y="90" width="52" height="40" rx="4" fill="#2563eb" />
                  <rect x="110" y="90" width="52" height="40" rx="4" fill="#e11d48" />
                  <text x="84" y="116" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">S</text>
                  <text x="136" y="116" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">N</text>
                  <text x="196" y="114" textAnchor="middle" fill="#4ade80" fontSize="18" fontWeight="800">→</text>
                  {/* Coil reacting with N pole on left */}
                  <rect x="236" y="80" width="144" height="60" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                  <text x="262" y="117" textAnchor="middle" fill="#fda4af" fontSize="17" fontWeight="800">N</text>
                  <text x="354" y="117" textAnchor="middle" fill="#93c5fd" fontSize="17" fontWeight="800">S</text>
                  <text x="235" y="176" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
                    N–N বিকর্ষণ! আবিষ্ট প্রবাহ সবসময় নিজের কারণকে বাধা দেয়
                  </text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#86efac" fontSize="11.4" fontWeight="700">
                    শক্তির নিত্যতা সূত্রের অসাধারণ প্রমাণ!
                  </text>
                  <rect x="34" y="74" width="150" height="72" rx="12" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.2" />
                  <text x="109" y="106" textAnchor="middle" fill="#fde047" fontSize="11.6" fontWeight="800">যান্ত্রিক কাজ</text>
                  <text x="109" y="128" textAnchor="middle" fill="#cbd5e1" fontSize="9.4">বাধার বিরুদ্ধে ঠেলা</text>

                  <text x="235" y="118" textAnchor="middle" fill="#4ade80" fontSize="24" fontWeight="800">⇒</text>

                  <rect x="286" y="74" width="150" height="72" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2.2" />
                  <text x="361" y="106" textAnchor="middle" fill="#6ee7b7" fontSize="11.6" fontWeight="800">বৈদ্যুতিক শক্তি</text>
                  <text x="361" y="128" textAnchor="middle" fill="#a7f3d0" fontSize="9.4">আবিষ্ট প্রবাহ (I)</text>

                  <text x="235" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                    বিনামূল্যে কখনো বিদ্যুৎ তৈরি হয় না — কাজ থেকেই শক্তি আসে ✓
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
