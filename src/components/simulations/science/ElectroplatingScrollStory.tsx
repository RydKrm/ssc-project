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
    tag: "ধাপ ১ · আগে পরিষ্কারকরণ (অতি জরুরি!)",
    title: "লোহার চামচে মরিচা বা তেল-গ্রিজ থাকলে প্রলেপ খসে পড়ে!",
    body: "ধরো আমরা একটি সস্তা লোহার চামচে ঝকঝকে রুপার (Ag) প্রলেপ দিতে চাই। কিন্তু প্রলেপ দেওয়ার আগে চামচটিকে ভালোভাবে ঘষে ও এসিড/ক্ষার দিয়ে পরিষ্কার করতে হয়! গায়ে সামান্য তেল, ধুলো বা মরিচা থাকলে নতুন রুপার পরমাণু লোহার সাথে শক্তভাবে লেগে থাকতে পারবে না।",
    stageCaption: "প্রস্তুতি: লোহার চামচ → তেল/গ্রিজ ও মরিচা মুক্ত → একদম পরিষ্কার পৃষ্ঠ!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · কোষ সাজানোর সোনালি নিয়ম",
    title: "চামচ = ক্যাথোড (−), বিশুদ্ধ Ag = অ্যানোড (+), দ্রবণ = AgNO₃!",
    body: "ইলেকট্রোপ্লেটিংয়ের সবচেয়ে জরুরি নিয়ম: (১) যার ওপর প্রলেপ দেবে (লোহার চামচ) → ব্যাটারির ঋণাত্মক (−) ক্যাথোড! (২) যে ধাতুর প্রলেপ দেবে (বিশুদ্ধ রুপা Ag) → ব্যাটারির ধনাত্মক (+) অ্যানোড! (৩) তড়িৎ বিশ্লেষ্য → ওই প্রলেপদানকারী ধাতুরই দ্রবণীয় লবণ (যেমন AgNO₃ বা মসৃণ প্রলেপের জন্য K[Ag(CN)₂])!",
    stageCaption: "ক্যাথোড (−) = লোহার চামচ · অ্যানোড (+) = বিশুদ্ধ Ag দণ্ড · দ্রবণ = AgNO₃(aq)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · অ্যানোডে (+) জারণ বিক্রিয়া",
    title: "বিশুদ্ধ রুপার দণ্ড ইলেকট্রন ছেড়ে Ag⁺ হয়ে দ্রবণে নামে!",
    body: "কম ভোল্টেজের DC বিদ্যুৎ চালু করলে ধনাত্মক (+) অ্যানোডের রুপা পরমাণু ১টি করে ইলেকট্রন তারে ছেড়ে Ag⁺ আয়ন হয়ে দ্রবণে চলে আসে: Ag(s) → Ag⁺(aq) + e⁻! ফলে সময়ের সাথে অ্যানোডের বিশুদ্ধ Ag দণ্ডটি ধীরে ধীরে ক্ষয় হয়ে পাতলা হতে থাকে।",
    stageCaption: "অ্যানোড (+) জারণ: Ag(s) → Ag⁺(aq) + e⁻ (রুপার দণ্ড পাতলা হয়!)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · দ্রবণে Ag⁺ আয়নের চলাচল",
    title: "ধনাত্মক Ag⁺ আয়ন ঋণাত্মক চামচের (−) দিকে ছুটে যায়!",
    body: "ব্যাটারি চালু থাকায় লোহার চামচটি ঋণাত্মক (−) চার্জযুক্ত হয়ে আছে। তাই দ্রবণে থাকা ধনাত্মক Ag⁺ আয়নগুলো বিপরীত চার্জের টানে সোজা চামচের পৃষ্ঠের দিকে সাঁতরে ছুটে যায়! (আর দ্রবণে Ag⁺ আয়নের ঘনমাত্রা সবসময় সমান থাকে।)",
    stageCaption: "অ্যানোড থেকে আসা Ag⁺ → বিপরীত চার্জের আকর্ষণে ক্যাথোডের (চামচের) দিকে ছোটে!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ক্যাথোডে (−) সমান প্রলেপ জমা!",
    title: "Ag⁺ আয়ন e⁻ গ্রহণ করে চামচের গায়ে রুপার পাতলা স্তর বানায়!",
    body: "চামচের পৃষ্ঠে পৌঁছে প্রতিটি Ag⁺ আয়ন তার বেয়ে আসা ১টি ইলেকট্রন (e⁻) গ্রহণ করে নিরপেক্ষ রুপা (Ag) ধাতু হয়ে চামচের গায়ে লেগে যায়: Ag⁺(aq) + e⁻ → Ag(s)! এভাবে চারদিকে সমান, মসৃণ ও চকচকে রুপার প্রলেপ জমে ওঠে!",
    stageCaption: "ক্যাথোড (−) বিজারণ: Ag⁺(aq) + e⁻ → Ag(s) (চামচে চকচকে রুপার প্রলেপ!)।",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · কেন কম ভোল্টেজে ধীরে প্রলেপ দিতে হয়?",
    title: "মসৃণ প্রলেপের গোপন রহস্য: কম তড়িৎপ্রবাহ ও দীর্ঘ সময়!",
    body: "তাড়াহুড়ো করে বেশি কারেন্ট/ভোল্টেজ দিলে Ag⁺ আয়নগুলো এলোমেলো ও খসখসে হয়ে জমে — পরে প্রলেপ সহজেই উঠে যায়! তাই কম তড়িৎপ্রবাহে ধীরে ধীরে প্রলেপ দেওয়া হয়। এতে (১) মরিচা/ক্ষয় রোধ হয় এবং (২) কম খরচে চামচ/গহনা হয়ে ওঠে রুপা-সোনার মতো চকচকে!",
    stageCaption: "মোট ফল: লোহার চামচ + মসৃণ Ag প্রলেপ = মরিচারোধী ও উজ্জ্বল! (AgNO₃ ঘনমাত্রা স্থির ✓)",
  },
];

export function ElectroplatingScrollStory() {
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
      gsap.to(".ep-ag-rod", {
        attr: { width: activeStep >= 4 ? 14 : activeStep >= 2 ? 18 : 22 },
        duration: 0.7,
      });

      if (activeStep >= 2 && activeStep <= 5) {
        gsap.fromTo(
          ".ep-ag-ion",
          { x: 0, opacity: 1 },
          { x: 118, opacity: 0.95, duration: activeStep === 3 || activeStep === 4 ? 1.25 : 1.7, repeat: -1, ease: "sine.inOut" }
        );
      } else {
        gsap.set(".ep-ag-ion", { opacity: 0 });
      }

      gsap.to(".ep-coat", {
        opacity: activeStep >= 4 ? 1 : 0,
        duration: 0.65,
      });

      gsap.to(".ep-shine", {
        opacity: activeStep >= 5 ? 1 : 0,
        duration: 0.5,
      });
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
                GSAP অ্যানিমেশন · ইলেকট্রোপ্লেটিং · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="লোহার চামচে রুপার ইলেকট্রোপ্লেটিং">
              {/* Tank & clear AgNO3 solution */}
              <rect x="98" y="88" width="274" height="94" rx="8" fill="#64748b" fillOpacity="0.24" stroke="#94a3b8" strokeOpacity="0.55" strokeWidth="1.4" />
              <path d="M98 82 L98 176 Q98 184 106 184 L364 184 Q372 184 372 176 L372 82" fill="none" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Wires + DC Battery */}
              <path d="M150 64 L150 32 L208 32" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <path d="M316 64 L316 32 L262 32" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <rect x="208" y="18" width="54" height="28" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" />
              <line x1="226" y1="23" x2="226" y2="41" stroke="#ef4444" strokeWidth="2.5" />
              <line x1="244" y1="27" x2="244" y2="37" stroke="#38bdf8" strokeWidth="3.2" />
              <text x="217" y="36" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">+</text>
              <text x="253" y="36" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">−</text>
              <text x="235" y="13" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">কম ভোল্টেজ DC</text>

              {/* Anode: Pure Ag rod */}
              <rect className="ep-ag-rod" x="140" y="64" width="22" height="92" rx="3" fill="#e2e8f0" stroke="#f87171" strokeWidth="1.8" />
              <text x="52" y="102" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">অ্যানোড (+)</text>
              <text x="52" y="116" textAnchor="middle" fill="#e2e8f0" fontSize="8.2">বিশুদ্ধ Ag দণ্ড</text>
              <text x="52" y="128" textAnchor="middle" fill="#94a3b8" fontSize="7.6">(ক্ষয় হয়)</text>

              {/* Cathode: Iron Spoon */}
              <g>
                {/* Spoon handle & bowl */}
                <rect x="313" y="64" width="6" height="58" rx="2" fill="#475569" stroke="#38bdf8" strokeWidth="1.2" />
                <ellipse cx="316" cy="138" rx="14" ry="20" fill="#475569" stroke="#38bdf8" strokeWidth="1.5" />
                {/* Shiny Ag coating overlay */}
                <g className="ep-coat" opacity={0}>
                  <rect x="312" y="92" width="8" height="30" rx="2" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="0.9" />
                  <ellipse cx="316" cy="138" rx="15.5" ry="21.5" fill="none" stroke="#f8fafc" strokeWidth="3.5" />
                </g>
                {/* Shine sparkles */}
                <g className="ep-shine" opacity={0}>
                  <path d="M332 122 L334 117 L336 122 L341 124 L336 126 L334 131 L332 126 L327 124 Z" fill="#fef08a" />
                  <path d="M294 146 L295.5 142 L297 146 L301 147.5 L297 149 L295.5 153 L294 149 L290 147.5 Z" fill="#e0f2fe" />
                </g>
              </g>
              <text x="418" y="102" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">ক্যাথোড (−)</text>
              <text x="418" y="116" textAnchor="middle" fill="#f1f5f9" fontSize="8.2">লোহার চামচ</text>
              <text x="418" y="128" textAnchor="middle" fill="#86efac" fontSize="7.6">{activeStep >= 4 ? "(রুপার প্রলেপ!)" : "(পরিষ্কার পৃষ্ঠ)"}</text>

              {/* Traveling Ag+ ion */}
              <g className="ep-ag-ion" opacity={0}>
                <circle cx="176" cy="126" r="11" fill="#334155" stroke="#f8fafc" strokeWidth="1.6" />
                <text x="176" y="129.5" textAnchor="middle" fill="#f8fafc" fontSize="8.5" fontWeight="700">Ag⁺</text>
              </g>

              {/* Bottom solution label */}
              <text x="235" y="205" textAnchor="middle" fill="#e2e8f0" fontSize="9.6" fontWeight="600">
                {activeStep === 0
                  ? "আগে তেল/মরিচা পরিষ্কার না করলে প্রলেপ টিকবে না!"
                  : "AgNO₃(aq) দ্রবণ · Ag⁺-এর ঘনমাত্রা স্থির থাকে!"}
              </text>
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
