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
    tag: "ধাপ ১ · ঘন সন্নিবেশ",
    title: "ধাতব খণ্ডের ভেতর পরমাণুগুলো খুব কাছাকাছি সাজানো থাকে",
    body: "এক টুকরো সোডিয়াম (Na), তামা (Cu) বা লোহার (Fe) ভেতরে অসংখ্য ধাতব পরমাণু গাদাগাদি করে থাকে। প্রত্যেকের শেষ শক্তিস্তরে মাত্র ১, ২ বা ৩টি আলগা ইলেকট্রন থাকে!",
    stageCaption: "পাশাপাশি সাজানো নিরপেক্ষ ধাতব পরমাণু (সবার শেষ স্তরে আলগা e⁻)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · ইলেকট্রন আলগা হওয়া",
    title: "কম আয়নিকরণ শক্তির কারণে শেষ স্তরের ইলেকট্রনগুলো ছাড়া পায়",
    body: "ধাতুদের পরমাণুর আকার বড় ও আয়নিকরণ শক্তি কম হওয়ায় সর্বশেষ স্তরের ইলেকট্রনগুলোর ওপর নিউক্লিয়াসের টান দুর্বল থাকে। তাই সেগুলো নিজস্ব কক্ষপথ ছেড়ে বাইরে বেরিয়ে আসে!",
    stageCaption: "ইলেকট্রনগুলো আর একটি পরমাণুর মধ্যে আটকে থাকে না!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · পারমাণবিক শাঁস ও ইলেকট্রন সাগর",
    title: "তৈরি হয় ধনাত্মক পারমাণবিক শাঁস (M⁺) ও মুক্ত ইলেকট্রন সাগর!",
    body: "ইলেকট্রন হারানো অবশিষ্ট ধনাত্মক অংশকে বলে পারমাণবিক শাঁস (Atomic Core, M⁺)। আর ছেড়ে আসা ইলেকট্রনগুলো পুরো ধাতুর মধ্যে সাগরের জলের মতো মুক্তভাবে ঘুরে বেড়ায়!",
    stageCaption: "স্থির M⁺ আয়নগুলো ডুবে থাকে চলমান মুক্ত ইলেকট্রনের সাগরে।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ধাতব বন্ধন গঠন!",
    title: "M⁺ আয়ন ও মুক্ত ইলেকট্রন সাগরের আকর্ষণই হলো ধাতব বন্ধন!",
    body: "প্রতিটি ধনাত্মক পারমাণবিক শাঁস (+) চারপাশের ঋণাত্মক মুক্ত ইলেকট্রনগুলোকে (−) শক্তভাবে টেনে ধরে — এই অদৃশ্য ও শক্তিশালী আকর্ষণ বলের মাধ্যমেই পুরো ধাতব খণ্ডটি দৃঢ়ভাবে আটকে থাকে!",
    stageCaption: "এখানে কোনো একক জোড়া নেই — সব M⁺ আয়ন একসাথে পুরো ইলেকট্রন সাগর ভাগ করে!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · বিদ্যুৎ পরিবাহিতা",
    title: "দুই প্রান্তে ব্যাটারি লাগালেই ইলেকট্রনগুলো একদিকে ছোটে!",
    body: "ধাতব তারে বিদ্যুৎ সংযোগ দিলে মুক্ত ইলেকট্রন সাগরটি একসাথে ঋণাত্মক (−) প্রান্ত থেকে ধনাত্মক (+) প্রান্তের দিকে প্রবাহিত হয় — এজন্যই তামা (Cu) ও অ্যালুমিনিয়াম (Al) সেরা বিদ্যুৎ পরিবাহী!",
    stageCaption: "মুক্ত ইলেকট্রনের স্রোতই ধাতুকে চমৎকার বিদ্যুৎ ও তাপ পরিবাহী বানায়।",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · নমনীয়তা ও ঘাতসহনীয়তা",
    title: "আঘাত করলেও স্তর পিছলে যায়, কিন্তু বন্ধন ভাঙে না!",
    body: "লবণে (NaCl) আঘাত করলে সমচার্জ মুখোমুখি হয়ে ভেঙে গুঁড়ো হতো — কিন্তু ধাতুতে আঘাত করলে M⁺ স্তর সরে গেলেও মুক্ত ইলেকট্রন সাগর সাথে সাথে মাঝখানে কুশনের মতো থেকে আকর্ষণ ধরে রাখে! তাই ধাতু বাঁকে, ভাঙে না!",
    stageCaption: "এই কারণেই ধাতু দিয়ে সরু তার, পাতলা পাত ও মজবুত গয়না বানানো যায়।",
  },
];

export function MetallicBondScrollStory() {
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
      const sea = ".met-sea-bg";
      const electrons = ".met-free-e";
      const topRow = ".met-top-row";
      const attraction = ".met-bond-glow";

      if (activeStep === 0) {
        gsap.set(sea, { opacity: 0.1 });
        gsap.set(electrons, { x: 0, y: 0 });
        gsap.set(topRow, { x: 0 });
        gsap.set(attraction, { opacity: 0 });
      } else if (activeStep === 1) {
        gsap.set(sea, { opacity: 0.25 });
        gsap.set(topRow, { x: 0 });
        gsap.set(attraction, { opacity: 0 });
        gsap.fromTo(
          electrons,
          { x: 0, y: 0 },
          { x: 10, y: -12, duration: 0.7, ease: "power2.out" }
        );
      } else if (activeStep === 2) {
        gsap.fromTo(sea, { opacity: 0.25 }, { opacity: 1, duration: 0.65 });
        gsap.set(topRow, { x: 0 });
        gsap.set(attraction, { opacity: 0 });
        gsap.fromTo(
          electrons,
          { x: 10, y: -12 },
          { x: 24, y: 8, duration: 0.75, ease: "power1.inOut" }
        );
      } else if (activeStep === 3) {
        gsap.set(sea, { opacity: 1 });
        gsap.set(topRow, { x: 0 });
        gsap.fromTo(attraction, { opacity: 0 }, { opacity: 1, duration: 0.65 });
      } else if (activeStep === 4) {
        gsap.set(sea, { opacity: 1 });
        gsap.set(topRow, { x: 0 });
        gsap.set(attraction, { opacity: 0.5 });
        gsap.fromTo(
          electrons,
          { x: -16, y: 6 },
          { x: 46, y: 6, duration: 0.9, ease: "power1.inOut" }
        );
      } else {
        gsap.set(sea, { opacity: 1 });
        gsap.set(attraction, { opacity: 1 });
        gsap.set(electrons, { x: 18, y: 6 });
        gsap.fromTo(topRow, { x: 0 }, { x: 34, duration: 0.75, ease: "power2.out" });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const isIonCore = activeStep >= 2;

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling step cards */}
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
                stepRefs.current[idx]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
              }}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 p-4 text-left transition-all duration-200 sm:p-5",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-2 flex items-center gap-2.5">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold transition-colors",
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
                    "text-[11px] font-bold transition-colors",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>

              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP stage */}
      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          {/* Header */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · ধাতব বন্ধন · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Dark SVG stage */}
          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`ধাতব বন্ধন গঠন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <text x={235} y={26} textAnchor="middle" fontSize="12" fontWeight="800" fill="#e2e8f0">
                {activeStep === 5
                  ? "আঘাত করলে স্তর পিছলে যায় — ভাঙে না!"
                  : activeStep === 4
                    ? "মুক্ত e⁻ সাগর (−) → (+) প্রান্তে ছুটছে!"
                    : activeStep === 3
                      ? "ধনাত্মক M⁺ ও মুক্ত e⁻ সাগরের আকর্ষণ!"
                      : activeStep === 2
                        ? "পারমাণবিক শাঁস (M⁺) + মুক্ত ইলেকট্রন সাগর"
                        : "ধাতব পরমাণুর ঘন সন্নিবেশ"}
              </text>

              {/* Electron Sea backdrop */}
              <rect
                className="met-sea-bg"
                x={62}
                y={50}
                width={346}
                height={124}
                rx={18}
                fill="rgba(56,189,248,0.18)"
                stroke="#38bdf8"
                strokeWidth={1.8}
                style={{ opacity: 0.1 }}
              />

              {/* Attraction lines glow */}
              <g className="met-bond-glow" style={{ opacity: 0 }}>
                <line x1={118} y1={86} x2={352} y2={86} stroke="#fde047" strokeWidth={2} strokeDasharray="5 4" strokeOpacity={0.55} />
                <line x1={118} y1={138} x2={352} y2={138} stroke="#fde047" strokeWidth={2} strokeDasharray="5 4" strokeOpacity={0.55} />
              </g>

              {/* Top row of atoms/cores */}
              <g className="met-top-row">
                {[0, 1, 2, 3].map((col) => {
                  const x = 122 + col * 72;
                  return (
                    <g key={`t-${col}`}>
                      <circle
                        cx={x}
                        cy={86}
                        r={19}
                        fill={isIonCore ? "#f59e0b" : "#64748b"}
                        stroke="#0f172a"
                        strokeWidth={2}
                      />
                      <text x={x} y={91} textAnchor="middle" fontSize="12" fontWeight="800" fill={isIonCore ? "#0f172a" : "#fff"}>
                        {isIonCore ? "M⁺" : "M"}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Bottom row of atoms/cores */}
              {[0, 1, 2, 3].map((col) => {
                const x = 122 + col * 72;
                return (
                  <g key={`b-${col}`}>
                    <circle
                      cx={x}
                      cy={138}
                      r={19}
                      fill={isIonCore ? "#f59e0b" : "#64748b"}
                      stroke="#0f172a"
                      strokeWidth={2}
                    />
                    <text x={x} y={143} textAnchor="middle" fontSize="12" fontWeight="800" fill={isIonCore ? "#0f172a" : "#fff"}>
                      {isIonCore ? "M⁺" : "M"}
                    </text>
                  </g>
                );
              })}

              {/* Free electron dots */}
              {[
                { x: 102, y: 66 },
                { x: 172, y: 112 },
                { x: 244, y: 66 },
                { x: 316, y: 112 },
                { x: 136, y: 160 },
                { x: 208, y: 160 },
                { x: 280, y: 160 },
                { x: 348, y: 68 },
              ].map((dot, i) => (
                <circle
                  key={i}
                  className="met-free-e"
                  cx={dot.x}
                  cy={dot.y}
                  r={6}
                  fill="#38bdf8"
                  stroke="#0f172a"
                  strokeWidth={1.3}
                />
              ))}

              {/* Polarity signs for step 5 */}
              {activeStep === 4 && (
                <>
                  <text x={36} y={118} textAnchor="middle" fontSize="20" fontWeight="800" fill="#38bdf8">−</text>
                  <text x={434} y={118} textAnchor="middle" fontSize="20" fontWeight="800" fill="#fb7185">+</text>
                </>
              )}

              {/* Hammer arrow for step 6 */}
              {activeStep === 5 && (
                <text x={36} y={92} textAnchor="middle" fontSize="19" fontWeight="800" fill="#fbbf24">➔</text>
              )}

              <text x={235} y={204} textAnchor="middle" fontSize="10" fill="#cbd5e1">
                {activeStep === 5
                  ? "ইলেকট্রন সাগর কুশনের মতো কাজ করে → ধাতু নমনীয় ও ঘাতসহনীয়!"
                  : "M⁺ = ধনাত্মক পারমাণবিক শাঁস  ·  নীল বিন্দু = মুক্ত ইলেকট্রন (e⁻)"}
              </text>
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}
