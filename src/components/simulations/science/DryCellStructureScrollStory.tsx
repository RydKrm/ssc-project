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
    tag: "ধাপ ১ · জিংক (Zn) কৌটা = অ্যানোড (−)",
    title: "পুরো ব্যাটারির নলাকার খোলটিই হলো জিংক ধাতুর কৌটা!",
    body: "একটি ড্রাই সেলের ভেতরে ঢুকে দেখলে সবার আগে চোখে পড়ে একটি নলাকার জিংক (Zn) ধাতুর কৌটা। এটি কেবল ভেতরের জিনিস ধরে রাখার পাত্র নয় — এটি নিজেই ব্যাটারির ঋণাত্মক (−) তড়িৎদ্বার বা অ্যানোড (Anode) হিসেবে কাজ করে!",
    stageCaption: "অংশ ১: জিংক (Zn) কৌটা = অ্যানোড (−) (বাইরের ধাতব তলাটি − প্রান্ত)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · বাইরের আবরণ (ইনসুলেশন কভার)",
    title: "নিরাপত্তার জন্য চারপাশে কাগজ বা প্লাস্টিকের আবরণ থাকে!",
    body: "জিংক কৌটাটি যেন বাইরে অন্য ধাতুর সংস্পর্শে এসে শর্ট-সার্কিট না হয় বা আর্দ্রতায় ক্ষয় না হয়, তাই এর গায়ে পুরু কাগজ/প্লাস্টিক বা শক্ত ইস্পাতের আবরণ দেওয়া হয়। শুধু নিচের তলাটুকু খোলা থাকে — ওটাই ব্যাটারির ঋণাত্মক (−) টার্মিনাল!",
    stageCaption: "অংশ ২: বাইরের আবরণ — শর্ট-সার্কিট রোধ ও সুরক্ষা (নিচের খোলা তলা = − প্রান্ত)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · কার্বন (গ্রাফাইট) দণ্ড = ক্যাথোড (+)",
    title: "ঠিক মাঝখানে কালো কার্বন দণ্ড ও মাথায় পিতলের টুপি!",
    body: "কৌটার একদম মাঝখানে (তলা থেকে একটু উপরে ফাঁকা রেখে!) বসানো হয় একটি কালো গ্রাফাইট বা কার্বন (C) দণ্ড — এটাই ক্যাথোড (+) হিসেবে কাজ করে। কার্বন দণ্ডের মাথায় একটি চকচকে পিতলের টুপি লাগানো থাকে, যেটি ব্যাটারির ধনাত্মক (+) প্রান্ত বা টার্মিনাল!",
    stageCaption: "অংশ ৩: কেন্দ্রীয় কার্বন/গ্রাফাইট দণ্ড + পিতলের টুপি = ক্যাথোড (+) প্রান্ত।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · MnO₂ + কার্বন গুঁড়োর কালো স্তর",
    title: "কার্বন দণ্ডকে ঘিরে থাকে MnO₂ ও কার্বন গুঁড়োর মিশ্রণ!",
    body: "কার্বন দণ্ডের চারপাশে ঠুসে ভরা হয় ম্যাঙ্গানিজ ডাই-অক্সাইড (MnO₂) ও সূক্ষ্ম কার্বন গুঁড়োর মিশ্রণ। এখানে কার্বন গুঁড়ো তড়িৎ পরিবাহিতা বাড়ায়, আর MnO₂ হলো অতি গুরুত্বপূর্ণ জারক / ডিপোলারাইজার — যা ভেতরে জমে ওঠা H₂ গ্যাসকে পানিতে রূপান্তরিত করে ব্যাটারি সচল রাখে!",
    stageCaption: "অংশ ৪: MnO₂ + কার্বন গুঁড়ো — পরিবাহিতা বাড়ায় ও H₂ বুদ্বুদ রোধ করে (ডিপোলারাইজার)!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · আর্দ্র পেস্ট (NH₄Cl + ZnCl₂ + পানি/স্টার্চ)",
    title: "তরল নয় — তড়িৎ বিশ্লেষ্য হিসেবে থাকে সাদা আর্দ্র পেস্ট!",
    body: "জিংক কৌটা এবং MnO₂ মিশ্রণের মাঝখানের ফাঁকা জায়গাটি ভরা হয় অ্যামোনিয়াম ক্লোরাইড (NH₄Cl), সামান্য জিংক ক্লোরাইড (ZnCl₂) এবং পানি ও স্টার্চের ঘন আর্দ্র পেস্ট (লেই) দিয়ে! তরল না হয়ে পেস্ট হওয়ায় ব্যাটারি উল্টালেও পড়ে যায় না — এ কারণেই এর নাম ড্রাই সেল!",
    stageCaption: "অংশ ৫: NH₄Cl + ZnCl₂-এর আর্দ্র পেস্ট = তড়িৎ বিশ্লেষ্য (এখানেই আয়ন চলাচল করে!)।",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · উপরের সিল (পিচ/রজন ও ধাতব ঢাকনা)",
    title: "উপরে পিচ বা রজন দিয়ে আটকে তৈরি হলো পূর্ণ 1.5 V ড্রাই সেল!",
    body: "সবশেষে উপরের খোলা মুখটি পিচ (আলকাতরা), রজন বা প্লাস্টিকের সিল দিয়ে বায়ুরোধী করে আটকে দেওয়া হয় — যাতে ভেতরের আর্দ্র পেস্ট শুকিয়ে না যায় ও বাতাসের অক্সিজেন ঢুকে ব্যাটারি নষ্ট করতে না পারে! তৈরি হয়ে গেল তোমার চেনা 1.5 V পেনসিল ব্যাটারি!",
    stageCaption: "পূর্ণ ড্রাই সেলের প্রস্থচ্ছেদ প্রস্তুত! প্রমাণ বিভব ≈ 1.5 V (প্রাইমারি কোষ) ✓",
  },
];

export function DryCellStructureScrollStory() {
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
      gsap.to(".dcs-cover", { opacity: activeStep >= 1 ? 1 : 0, duration: 0.45 });
      gsap.to(".dcs-carbon", {
        opacity: activeStep >= 2 ? 1 : 0,
        y: activeStep >= 2 ? 0 : -18,
        duration: 0.55,
        ease: "power2.out",
      });
      gsap.to(".dcs-mno2", { opacity: activeStep >= 3 ? 1 : 0, duration: 0.5 });
      gsap.to(".dcs-paste", { opacity: activeStep >= 4 ? 1 : 0, duration: 0.5 });
      gsap.to(".dcs-seal", { opacity: activeStep >= 5 ? 1 : 0, duration: 0.45 });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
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
                stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 p-4 text-left transition-all duration-200 sm:p-5",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-accent/30"
              )}
            >
              <div className="mb-1.5 flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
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
                    "text-xs font-semibold tracking-wide",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>
              <div className="text-sm font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>
              <div
                className={cn(
                  "mt-1.5 text-xs leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold tracking-wider text-accent uppercase sm:text-[11px]">
                GSAP অ্যানিমেশন · ড্রাই সেলের গঠন · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
              </div>
              <div className="truncate text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {STEPS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep ? "w-5 bg-accent" : "w-2 bg-border hover:bg-accent/50"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="ড্রাই সেলের ভেতরের প্রস্থচ্ছেদ গঠন">
              {/* Outer insulation jacket (Step 2) */}
              <g className="dcs-cover" opacity={0}>
                <rect x="172" y="42" width="10" height="148" rx="3" fill="#0284c7" />
                <rect x="288" y="42" width="10" height="148" rx="3" fill="#0284c7" />
              </g>

              {/* Zinc container / anode (-) (Step 1) */}
              <path
                d="M182 46 L182 186 Q182 192 188 192 L282 192 Q288 192 288 186 L288 46"
                fill="#0f172a"
                stroke={activeStep === 0 ? "#38bdf8" : "#94a3b8"}
                strokeWidth="5"
              />
              {/* Bottom (-) terminal label */}
              <rect x="206" y="191" width="58" height="11" rx="3" fill="#94a3b8" />
              <text x="235" y="214" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
                ঋণাত্মক (−) টার্মিনাল · জিংক কৌটার তলা
              </text>

              {/* Moist electrolyte paste NH4Cl + ZnCl2 (Step 5) */}
              <g className="dcs-paste" opacity={0}>
                <rect x="186" y="58" width="98" height="128" rx="3" fill="#fef3c7" fillOpacity="0.22" stroke="#fde68a" strokeOpacity="0.55" strokeWidth="1" />
                {/* Paste speckles */}
                <circle cx="195" cy="96" r="1.5" fill="#fde68a" />
                <circle cx="198" cy="142" r="1.5" fill="#fde68a" />
                <circle cx="274" cy="108" r="1.5" fill="#fde68a" />
                <circle cx="272" cy="154" r="1.5" fill="#fde68a" />
              </g>

              {/* MnO2 + Carbon powder layer (Step 4) */}
              <g className="dcs-mno2" opacity={0}>
                <rect x="205" y="60" width="60" height="106" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3 2" />
              </g>

              {/* Carbon / Graphite rod + brass cap (Step 3) */}
              <g className="dcs-carbon" opacity={0}>
                <rect x="226" y="34" width="18" height="122" rx="3" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.6" />
                {/* Brass cap (+) */}
                <rect x="220" y="22" width="30" height="14" rx="4" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.2" />
                <text x="235" y="14" textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="700">পিতলের টুপি (+)</text>
              </g>

              {/* Pitch / resin seal on top (Step 6) */}
              <g className="dcs-seal" opacity={0}>
                <rect x="184" y="42" width="42" height="16" rx="2" fill="#451a03" stroke="#d97706" strokeWidth="1" />
                <rect x="244" y="42" width="42" height="16" rx="2" fill="#451a03" stroke="#d97706" strokeWidth="1" />
              </g>

              {/* Left side callout labels */}
              <line x1="120" y1="88" x2="180" y2="88" stroke="#94a3b8" strokeWidth="1" opacity={activeStep >= 0 ? 1 : 0.2} />
              <text x="115" y="85" textAnchor="end" fill="#7dd3fc" fontSize="8.8" fontWeight="700">জিংক (Zn) কৌটা</text>
              <text x="115" y="96" textAnchor="end" fill="#cbd5e1" fontSize="7.6">অ্যানোড (−)</text>

              {activeStep >= 1 && (
                <g>
                  <line x1="120" y1="126" x2="171" y2="126" stroke="#38bdf8" strokeWidth="1" />
                  <text x="115" y="123" textAnchor="end" fill="#38bdf8" fontSize="8.6" fontWeight="700">বাইরের আবরণ</text>
                  <text x="115" y="134" textAnchor="end" fill="#94a3b8" fontSize="7.5">কাগজ / প্লাস্টিক</text>
                </g>
              )}

              {activeStep >= 4 && (
                <g>
                  <line x1="120" y1="164" x2="194" y2="164" stroke="#fde68a" strokeWidth="1" />
                  <text x="115" y="161" textAnchor="end" fill="#fde68a" fontSize="8.5" fontWeight="700">আর্দ্র পেস্ট</text>
                  <text x="115" y="172" textAnchor="end" fill="#fef3c7" fontSize="7.4">NH₄Cl + ZnCl₂</text>
                </g>
              )}

              {/* Right side callout labels */}
              {activeStep >= 2 && (
                <g>
                  <line x1="244" y1="74" x2="348" y2="74" stroke="#e2e8f0" strokeWidth="1" />
                  <text x="354" y="71" textAnchor="start" fill="#f8fafc" fontSize="8.8" fontWeight="700">কার্বন (C) দণ্ড</text>
                  <text x="354" y="82" textAnchor="start" fill="#fca5a5" fontSize="7.6">ক্যাথোড (+)</text>
                </g>
              )}

              {activeStep >= 3 && (
                <g>
                  <line x1="265" y1="118" x2="348" y2="118" stroke="#94a3b8" strokeWidth="1" />
                  <text x="354" y="115" textAnchor="start" fill="#cbd5e1" fontSize="8.5" fontWeight="700">MnO₂ + কার্বন</text>
                  <text x="354" y="126" textAnchor="start" fill="#94a3b8" fontSize="7.4">ডিপোলারাইজার!</text>
                </g>
              )}

              {activeStep >= 5 && (
                <g>
                  <line x1="286" y1="50" x2="348" y2="42" stroke="#f59e0b" strokeWidth="1" />
                  <text x="354" y="40" textAnchor="start" fill="#fdba74" fontSize="8.5" fontWeight="700">পিচ / রজন সিল</text>
                  <text x="354" y="51" textAnchor="start" fill="#fde68a" fontSize="7.4">পেস্ট শুকাতে দেয় না</text>

                  <rect x="352" y="150" width="98" height="28" rx="7" fill="#064e3b" stroke="#34d399" strokeWidth="1.2" />
                  <text x="401" y="167.5" textAnchor="middle" fill="#a7f3d0" fontSize="9.6" fontWeight="800">বিভব ≈ 1.5 V ✓</text>
                </g>
              )}
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-xl bg-surface-muted px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}
