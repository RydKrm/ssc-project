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
    tag: "ধাপ ১ · দুই দিকের তাপ পরিচয়!",
    title: "একই উভমুখী বিক্রিয়ার একদিক তাপোৎপাদী হলে উল্টোদিক অবশ্যই তাপহারী!",
    body: "হেবার বিক্রিয়াটি দেখো: N₂(g) + 3H₂(g) ⇌ 2NH₃(g); ΔH = −92 kJ। এর অর্থ সম্মুখ দিক (→) তাপ উৎপন্ন করে (তাপোৎপাদী); তাই ঠিক উল্টো অর্থাৎ পশ্চাৎ দিক (←) তাপ শোষণ করে (তাপহারী)!",
    stageCaption: "সম্মুখ দিক (→) তাপ ছাড়ে (−92 kJ) · পশ্চাৎ দিক (←) তাপ টেনে নেয় (+92 kJ)!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · তাপমাত্রা বাড়ালে!",
    title: "বাইরে থেকে বাড়তি তাপ দিলে সিস্টেম সেই তাপ খেয়ে ফেলতে চায়!",
    body: "তাপমাত্রা বাড়ালে পাত্রে বাড়তি তাপ জমে যায়। লা-শাতেলিয়ার নীতি অনুযায়ী সিস্টেম ওই বাড়তি তাপ কমাতে তাপহারী দিকে (অর্থাৎ NH₃ ভেঙে N₂ ও H₂ তৈরির বাম দিকে ←) সরে যাবে!",
    stageCaption: "তাপ ↑ ⇒ বাড়তি তাপ শোষণ করতে তাপহারী দিকে (← বামে) সরে, NH₃ কমে যায়!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · তাপমাত্রা কমালে!",
    title: "তাপমাত্রা কমিয়ে ঠান্ডা করলে সিস্টেম নিজেই তাপ বানাতে চায়!",
    body: "এবার বাইরে থেকে তাপ সরিয়ে নিলে সিস্টেম সেই ঘাটতি মেটাতে তাপোৎপাদী দিকে (অর্থাৎ N₂ + 3H₂ মিলে NH₃ তৈরির ডান দিকে →) সরে যাবে — ফলে বেশি NH₃ ও তাপ উৎপন্ন হবে!",
    stageCaption: "তাপ ↓ ⇒ তাপ তৈরি করতে তাপোৎপাদী দিকে (→ ডানে) সরে, NH₃ বাড়ে!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · তাপহারী বিক্রিয়ায় উল্টো!",
    title: "আর N₂ + O₂ ⇌ 2NO (ΔH = +180 kJ) বিক্রিয়ায় কী হবে?",
    body: "এটি সম্মুখ দিকেই তাপহারী (+180 kJ)! তাই তাপমাত্রা বাড়ালে সিস্টেম তাপ শোষণ করতে ডান দিকে (→ বেশি NO তৈরি!) সরে যাবে! মানে সহজ সূত্রটি সবসময় সত্য: তাপ বাড়ালে তাপহারী দিকে, কমালে তাপোৎপাদী দিকে!",
    stageCaption: "মনে রাখার জাদু সূত্র: তাপ ↑ → তাপহারী দিক · তাপ ↓ → তাপোৎপাদী দিক!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · শিল্প-কারখানার চতুর কৌশল!",
    title: "খুব ঠান্ডায় NH₃ বেশি হলেও গতি কমে যায় — তাই মাঝামাঝি 450–550°C!",
    body: "একটা দারুণ বাস্তব সত্য! লা-শাতেলিয়ার নীতি বলে কম তাপে বেশি NH₃ হবে। কিন্তু খুব কম তাপে বিক্রিয়ার গতিবেগ ভীষণ ধীর হয়ে যায় — কারখানায় অচল অবস্থা তৈরি হবে! তাই মাঝামাঝি 450–550°C (সর্বোত্তম তাপমাত্রা) ও Fe প্রভাবক ব্যবহার করে দ্রুত ও পর্যাপ্ত NH₃ বানানো হয়!",
    stageCaption: "বাস্তব হেবার পদ্ধতি: 450–550°C · 200–250 atm · Fe গুঁড়ো প্রভাবক!",
  },
];

export function TemperatureEquilibriumScrollStory() {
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
      const merc = ".te-mercury";
      const shift = ".te-shift";
      const mercTarget =
        activeStep === 0
          ? { y: 92, h: 46 }
          : activeStep === 1 || activeStep === 3
            ? { y: 50, h: 88 }
            : activeStep === 2
              ? { y: 118, h: 20 }
              : { y: 78, h: 60 };

      gsap.to(merc, {
        attr: { y: mercTarget.y, height: mercTarget.h },
        duration: 0.65,
        ease: "power2.out",
      });
      gsap.fromTo(shift, { opacity: 0.3 }, { opacity: 1, duration: 0.45 });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const isHot = activeStep === 1 || activeStep === 3;
  const isCold = activeStep === 2;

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
                <span className={cn("text-[11px] font-bold transition-colors", isActive || isPassed ? "text-accent" : "text-subtle")}>
                  {item.tag}
                </span>
              </div>
              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">{item.title}</div>
              <div className={cn("mt-1.5 text-[13.5px] leading-relaxed sm:text-sm", isActive ? "text-foreground" : "text-foreground/85")}>
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · তাপের প্রভাব · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">{step.title}</div>
            </div>
            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep ? "w-5 bg-accent" : idx < activeStep ? "w-2 bg-accent/45" : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg viewBox="0 0 470 220" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`সাম্যাবস্থার ওপর তাপমাত্রার প্রভাব ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={isHot ? "#fdba74" : isCold ? "#7dd3fc" : "#6ee7b7"}>
                {activeStep === 3
                  ? "তাপহারী উদাহরণ: N₂ + O₂ ⇌ 2NO  (ΔH = +180 kJ)"
                  : "হেবার বিক্রিয়া: N₂ + 3H₂ ⇌ 2NH₃  (ΔH = −92 kJ)"}
              </text>

              {/* Thermometer on left */}
              <rect x={46} y={40} width={16} height={100} rx={8} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.8} />
              <circle cx={54} cy={146} r={14} fill={isCold ? "#0284c7" : "#ef4444"} stroke="#f8fafc" strokeWidth={1.6} />
              <rect className="te-mercury" x={50} y={92} width={8} height={46} rx={4} fill={isCold ? "#38bdf8" : "#f97316"} />
              <text x={54} y={173} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={isHot ? "#fdba74" : isCold ? "#7dd3fc" : "#fde047"}>
                {isHot ? "তাপ ↑" : isCold ? "তাপ ↓" : activeStep === 4 ? "450–550°C" : "স্থির"}
              </text>

              {/* Reaction Equilibrium Box on right */}
              <rect x={92} y={42} width={352} height={124} rx={14} fill="rgba(15,23,42,0.86)" stroke={isHot ? "#fb923c" : isCold ? "#38bdf8" : "#34d399"} strokeWidth={1.8} />

              {/* Left side pill */}
              <rect x={108} y={64} width={128} height={46} rx={10} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={1.4} />
              <text x={172} y={84} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#bae6fd">
                {activeStep === 3 ? "N₂ + O₂" : "N₂ + 3H₂"}
              </text>
              <text x={172} y={100} textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#7dd3fc">
                {activeStep === 3 ? "(তাপোৎপাদী দিক ←)" : "(তাপহারী দিক ←)"}
              </text>

              {/* Right side pill */}
              <rect x={298} y={64} width={128} height={46} rx={10} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.4} />
              <text x={362} y={84} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#a7f3d0">
                {activeStep === 3 ? "2NO" : "2NH₃ + তাপ"}
              </text>
              <text x={362} y={100} textAnchor="middle" fontSize="8.3" fontWeight="700" fill="#6ee7b7">
                {activeStep === 3 ? "(তাপহারী দিক →)" : "(তাপোৎপাদী দিক →)"}
              </text>

              {/* Center bidirectional arrow */}
              <text x={267} y={93} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fde047">
                ⇌
              </text>

              {/* Active Shift Callout inside box */}
              <g className="te-shift">
                <rect x={116} y={124} width={302} height={28} rx={8} fill={isHot ? "rgba(249,115,22,0.2)" : isCold ? "rgba(56,189,248,0.2)" : "rgba(16,185,129,0.16)"} stroke={isHot ? "#fb923c" : isCold ? "#38bdf8" : "#34d399"} strokeWidth={1.2} />
                <text x={267} y={142} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#f8fafc">
                  {activeStep === 0
                    ? "→ তাপ ছাড়ে (−92 kJ)   ·   ← তাপ শোষণ করে (+92 kJ)"
                    : activeStep === 1
                      ? "← বামে সরে! বাড়তি তাপ শোষণ করে NH₃ কমে যায়"
                      : activeStep === 2
                        ? "→ ডানে সরে! তাপ তৈরি করে বেশি NH₃ উৎপন্ন হয়"
                        : activeStep === 3
                          ? "→ ডানে সরে! তাপহারী বিক্রিয়ায় তাপ ↑ দিলে NO বাড়ে!"
                          : "সর্বোত্তম শর্ত: 450–550°C · 200–250 atm · Fe প্রভাবক ✓"}
                </text>
              </g>

              {/* Bottom rule banner */}
              <rect x={28} y={178} width={414} height={28} rx={9} fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth={1.2} />
              <text x={235} y={196} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde68a">
                চিরন্তন সূত্র: তাপ ↑ ⇒ তাপহারী দিকে সরে  ·  তাপ ↓ ⇒ তাপোৎপাদী দিকে সরে!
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
