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
    tag: "ধাপ ১ · গ্যাসের মোল সংখ্যা গোনো!",
    title: "প্রথমেই সমতাকৃত সমীকরণে দুই পাশের গ্যাসের মোল সংখ্যা গুনে নাও!",
    body: "আমাদের বিক্রিয়া হলো N₂(g) + 3H₂(g) ⇌ 2NH₃(g)। বাম পাশে আছে ১ মোল N₂ + ৩ মোল H₂ = মোট ৪ মোল গ্যাস! আর ডান পাশে আছে মাত্র ২ মোল NH₃ গ্যাস! (মনে রেখো: বেশি মোল গ্যাস মানে বেশি জায়গা বা বেশি চাপ লাগে।)",
    stageCaption: "বামে ৪ মোল গ্যাস (বেশি ভিড়) · ডানে ২ মোল গ্যাস (কম ভিড়)!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · পিস্টন নামিয়ে চাপ বাড়াও!",
    title: "চাপ বাড়ালে পাত্রের আয়তন কমে যায় — অণুগুলোর খুব ভিড় হয়!",
    body: "যখন পিস্টন চেপে চাপ বাড়ানো হয়, তখন গ্যাসীয় অণুগুলো ছোট্ট জায়গায় গাদাগাদি করে দেয়ালে জোরে ধাক্কা দিতে থাকে। এতে পাত্রের ভেতরের চাপ হঠাৎ অনেক বেড়ে যায়!",
    stageCaption: "পিস্টন নিচে নামায় আয়তন কমেছে — গ্যাস অণুগুলোর ভিড় অনেক বেড়ে গেছে!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · কম মোলের দিকে সরণ!",
    title: "লা-শাতেলিয়ার নীতি: বাড়তি চাপ কমাতে সাম্যাবস্থা ডানে (৪ → ২ মোল) সরে!",
    body: "যেদিকে গ্যাসের মোল সংখ্যা কম, সেদিকে গেলে একই জায়গায় অণু সংখ্যা কমে চাপ প্রশমিত হয়! তাই N₂ ও H₂ দ্রুত জুড়ে গিয়ে বেশি বেশি NH₃ তৈরি করতে থাকে — অর্থাৎ সাম্যাবস্থা ডান দিকে (→) সরে যায়!",
    stageCaption: "৪টি গ্যাসীয় অণু মিলে মাত্র ২টি NH₃ অণু বানিয়ে চাপ কমানোর চেষ্টা করছে!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · আর চাপ কমালে কী হবে?",
    title: "পিস্টন তুলে চাপ কমালে উল্টো দিকে (২ → ৪ মোল) সরে যাবে!",
    body: "যদি পিস্টন উপরে তুলে জায়গা বাড়িয়ে চাপ কমিয়ে দেওয়া হয়, তবে সিস্টেম আবার চাপ বাড়াতে চায়! তাই এবার NH₃ ভেঙে বেশি মোলের দিকে — অর্থাৎ বাম দিকে (N₂ + 3H₂, ৪ মোল) সরে যাবে!",
    stageCaption: "চাপ কমালে বেশি মোল গ্যাসের দিকে (← বামে) সরে চাপ পূরণ করে!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ব্যতিক্রম: সমান মোল!",
    title: "দুই পাশে গ্যাসের মোল সংখ্যা সমান হলে চাপের কোনো প্রভাব নেই!",
    body: "সাবধান! যদি কোনো বিক্রিয়ায় দুই পাশেই সমান মোল গ্যাস থাকে — যেমন H₂(g) + I₂(g) ⇌ 2HI(g) (বামে ২ মোল, ডানেও ২ মোল!) — তবে যেদিকেই যাও, ভিড় একদম সমান! তাই চাপ বাড়ালে বা কমালেও সাম্যাবস্থার কোনো পরিবর্তন হয় না।",
    stageCaption: "সমান মোল (2 মোল ≡ 2 মোল) ⇒ চাপের কোনো প্রভাব নেই! (হেবার পদ্ধতিতে ২০০–২৫০ atm চাপ দেওয়া হয়!)",
  },
];

export function PressureEquilibriumScrollStory() {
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
      const piston = ".pe-piston";
      const targetY = activeStep === 0 ? 0 : activeStep === 1 || activeStep === 2 ? 32 : activeStep === 3 ? -6 : 8;
      gsap.to(piston, {
        y: targetY,
        duration: 0.72,
        ease: "power2.inOut",
      });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const showEqualMole = activeStep === 4;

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
                GSAP অ্যানিমেশন · চাপের প্রভাব · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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
            <svg viewBox="0 0 470 220" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`সাম্যাবস্থার ওপর চাপের প্রভাব ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={showEqualMole ? "#fde68a" : "#7dd3fc"}>
                {showEqualMole
                  ? "ব্যতিক্রম: H₂ + I₂ ⇌ 2HI  (বামে ২ মোল ≡ ডানে ২ মোল)"
                  : "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)  (বামে ৪ মোল · ডানে ২ মোল)"}
              </text>

              {/* Left Half: Cylinder + Moving Piston */}
              <path d="M56 54 L56 168 L194 168 L194 54" fill="rgba(15,23,42,0.88)" stroke="#94a3b8" strokeWidth={2.5} />

              {/* Piston */}
              <g className="pe-piston">
                <rect x={118} y={32} width={14} height={32} fill="#64748b" />
                <rect x={60} y={62} width={130} height={14} rx={4} fill={activeStep === 1 || activeStep === 2 ? "#38bdf8" : "#64748b"} stroke="#e2e8f0" strokeWidth={1.3} />
                <text x={125} y={72} textAnchor="middle" fontSize="8" fontWeight="900" fill="#0f172a">
                  {activeStep === 1 || activeStep === 2 ? "চাপ ↑↑" : activeStep === 3 ? "চাপ ↓" : "পিস্টন"}
                </text>
              </g>

              {/* Gas particles inside cylinder */}
              {showEqualMole ? (
                <>
                  {[
                    { x: 86, y: 122, t: "H₂", c: "#38bdf8" },
                    { x: 120, y: 148, t: "I₂", c: "#a78bfa" },
                    { x: 158, y: 124, t: "HI", c: "#fde047" },
                    { x: 156, y: 150, t: "HI", c: "#fde047" },
                  ].map((m, i) => (
                    <g key={i}>
                      <circle cx={m.x} cy={m.y} r={12} fill={m.c} stroke="#0f172a" strokeWidth={1.3} />
                      <text x={m.x} y={m.y + 3.8} textAnchor="middle" fontSize="8" fontWeight="900" fill="#0f172a">
                        {m.t}
                      </text>
                    </g>
                  ))}
                </>
              ) : activeStep === 2 ? (
                <>
                  {[
                    { x: 96, y: 136, t: "NH₃", c: "#34d399" },
                    { x: 150, y: 142, t: "NH₃", c: "#34d399" },
                  ].map((m, i) => (
                    <g key={i}>
                      <circle cx={m.x} cy={m.y} r={16} fill={m.c} stroke="#ecfdf5" strokeWidth={1.5} />
                      <text x={m.x} y={m.y + 4} textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#064e3b">
                        {m.t}
                      </text>
                    </g>
                  ))}
                </>
              ) : (
                <>
                  {[
                    { x: 86, y: activeStep === 1 ? 130 : 114, t: "N₂", c: "#38bdf8" },
                    { x: 124, y: activeStep === 1 ? 150 : 138, t: "H₂", c: "#e2e8f0" },
                    { x: 162, y: activeStep === 1 ? 130 : 116, t: "H₂", c: "#e2e8f0" },
                    { x: 112, y: activeStep === 1 ? 126 : 102, t: "H₂", c: "#e2e8f0" },
                  ].map((m, i) => (
                    <g key={i}>
                      <circle cx={m.x} cy={m.y} r={11.5} fill={m.c} stroke="#0f172a" strokeWidth={1.2} />
                      <text x={m.x} y={m.y + 3.5} textAnchor="middle" fontSize="7.6" fontWeight="900" fill="#0f172a">
                        {m.t}
                      </text>
                    </g>
                  ))}
                </>
              )}

              {/* Right Half: Clear Visual Summary Card */}
              <rect x={218} y={42} width={228} height={126} rx={12} fill="rgba(15,23,42,0.85)" stroke="#334155" strokeWidth={1.5} />
              <rect x={232} y={56} width={92} height={44} rx={9} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={1.3} />
              <text x={278} y={74} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#bae6fd">
                বাম পাশ
              </text>
              <text x={278} y={91} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#7dd3fc">
                {showEqualMole ? "২ মোল" : "৪ মোল"}
              </text>

              <rect x={340} y={56} width={92} height={44} rx={9} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.3} />
              <text x={386} y={74} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#a7f3d0">
                ডান পাশ
              </text>
              <text x={386} y={91} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#6ee7b7">
                {showEqualMole ? "২ মোল" : "২ মোল"}
              </text>

              {/* Shift arrow inside card */}
              <text x={332} y={134} textAnchor="middle" fontSize="13.5" fontWeight="900" fill={showEqualMole ? "#fde047" : activeStep === 3 ? "#fb923c" : "#6ee7b7"}>
                {showEqualMole
                  ? "কোনো সরণ নেই! (সমান মোল)"
                  : activeStep === 2
                    ? "ডানে (→) সরছে · বেশি NH₃!"
                    : activeStep === 3
                      ? "বামে (←) সরছে · বেশি N₂, H₂!"
                      : "চাপ ↑ → কম মোলের দিকে (→)"}
              </text>
              <text x={332} y={154} textAnchor="middle" fontSize="8.8" fill="#cbd5e1">
                {showEqualMole ? "H₂ + I₂ ⇌ 2HI ও N₂ + O₂ ⇌ 2NO" : "শিল্পে NH₃ বানাতে ২০০–২৫০ atm চাপ লাগে!"}
              </text>

              {/* Bottom bar */}
              <rect x={28} y={178} width={414} height={28} rx={9} fill={showEqualMole ? "rgba(251,191,36,0.14)" : "rgba(56,189,248,0.14)"} stroke={showEqualMole ? "#fbbf24" : "#38bdf8"} strokeWidth={1.2} />
              <text x={235} y={196} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={showEqualMole ? "#fde68a" : "#bae6fd"}>
                {showEqualMole
                  ? "নিয়ম: Δn = 0 হলে চাপ বাড়া-কমার কোনো প্রভাব নেই!"
                  : "মনে রাখো: চাপ ↑ → কম মোল গ্যাস (→)  ·  চাপ ↓ → বেশি মোল গ্যাস (←)"}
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
