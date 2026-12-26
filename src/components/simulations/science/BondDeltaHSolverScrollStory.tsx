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
    tag: "ধাপ ১ · বন্ধন গোনা",
    title: "প্রথমে সমতাকৃত সমীকরণ থেকে প্রতিটি বন্ধনের সংখ্যা নিখুঁতভাবে গোনো!",
    body: "আমাদের অংক: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)। বামে আছে CH₄-এ ৪টি C–H ও ২টি O₂-এ ২টি O=O। ডানে আছে CO₂-এ ২টি C=O ও ২টি H₂O-এ ৪টি O–H!",
    stageCaption: "সঠিক বন্ধন সংখ্যা গোনা হলো অংকের অর্ধেক সাফল্য!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · B₁ হিসাব",
    title: "বিক্রিয়কের সব পুরোনো বন্ধন ভাঙতে মোট শক্তি (B₁) = 2648 kJ!",
    body: "মান বসিয়ে গুণ করো: 4 × (C–H: 413) = 1652 kJ এবং 2 × (O=O: 498) = 996 kJ। মোট B₁ = 1652 + 996 = 2648 kJ শক্তি শোষিত হয় (+)",
    stageCaption: "মোট শোষিত শক্তি (B₁) = 1652 + 996 = 2648 kJ।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · B₂ হিসাব",
    title: "উৎপাদের সব নতুন বন্ধন গড়তে মোট শক্তি (B₂) = 3450 kJ!",
    body: "ডান পাশে: 2 × (C=O: 799) = 1598 kJ এবং 4 × (O–H: 463) = 1852 kJ। মোট B₂ = 1598 + 1852 = 3450 kJ শক্তি মুক্ত হয় (−)!",
    stageCaption: "মোট মুক্ত শক্তি (B₂) = 1598 + 1852 = 3450 kJ।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ΔH সূত্র প্রয়োগ",
    title: "সূত্রে বসাও: ΔH = B₁ − B₂ = 2648 − 3450 = −802 kJ/mol!",
    body: "বিয়োগফলটি ঋণাত্মক (−802 kJ/mol) এলো — কারণ নতুন বন্ধন গড়তে যা শক্তি বেরোল (3450), তা পুরোনো ভাঙতে লাগা শক্তির (2648) চেয়ে 802 kJ বেশি!",
    stageCaption: "ΔH = 2648 − 3450 = −802 kJ/mol!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · সিদ্ধান্ত ও নোট",
    title: "ΔH ঋণাত্মক (−) ⇒ মিথেন দহন একটি তীব্র তাপোৎপাদী বিক্রিয়া!",
    body: "১ মোল মিথেন (CH₄) গ্যাস বাতাসে পুড়িয়ে জলীয় বাষ্প তৈরি করলে প্রায় 802 kJ তাপ মুক্ত হয়! (আর সেই বাষ্প ঠান্ডা হয়ে তরল পানি H₂O(l) হলে আরও ~88 kJ তাপ বেরিয়ে মোট ≈ −890 kJ/mol হয়!)",
    stageCaption: "চূড়ান্ত উত্তর: ΔH ≈ −802 kJ/mol (তরল H₂O হলে −890 kJ/mol) · তাপোৎপাদী ✓",
  },
];

export function BondDeltaHSolverScrollStory() {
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
      gsap.to(".bds-b1", { opacity: activeStep >= 1 ? 1 : 0.22, duration: 0.4 });
      gsap.to(".bds-b2", { opacity: activeStep >= 2 ? 1 : 0.22, duration: 0.4 });
      gsap.to(".bds-res", { opacity: activeStep >= 3 ? 1 : 0.15, duration: 0.45 });
      gsap.to(".bds-bar1", {
        attr: { width: activeStep >= 1 ? 236 : 24 },
        duration: 0.65,
        ease: "power2.out",
      });
      gsap.to(".bds-bar2", {
        attr: { width: activeStep >= 2 ? 308 : 24 },
        duration: 0.65,
        ease: "power2.out",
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
                GSAP অ্যানিমেশন · CH₄ + 2O₂ সমাধান · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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
            <svg viewBox="0 0 470 220" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`মিথেন দহনে ΔH হিসাবের ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              <text x={235} y={20} textAnchor="middle" fontSize="11.2" fontWeight="800" fill="#fde68a">
                CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)
              </text>

              {/* Row 1: Bond Counting Pills */}
              <rect x={22} y={34} width={202} height={42} rx={10} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={1.3} />
              <text x={123} y={51} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#7dd3fc">
                বিক্রিয়কের বন্ধন (B₁)
              </text>
              <text x={123} y={67} textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#f8fafc">
                4(C–H) + 2(O=O)
              </text>

              <rect x={246} y={34} width={202} height={42} rx={10} fill="rgba(249,115,22,0.12)" stroke="#fb923c" strokeWidth={1.3} />
              <text x={347} y={51} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fdba74">
                উৎপাদের বন্ধন (B₂)
              </text>
              <text x={347} y={67} textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#f8fafc">
                2(C=O) + 4(O–H)
              </text>

              {/* Row 2: B₁ Bar */}
              <g className="bds-b1">
                <text x={26} y={97} fontSize="9.4" fontWeight="800" fill="#7dd3fc">
                  B₁ = 4(413) + 2(498) = 1652 + 996 = 2648 kJ (+)
                </text>
                <rect x={26} y={103} width={320} height={14} rx={7} fill="#1e293b" />
                <rect className="bds-bar1" x={26} y={103} width={24} height={14} rx={7} fill="#38bdf8" />
                <text x={358} y={114} fontSize="9.6" fontWeight="900" fill="#bae6fd">
                  2648
                </text>
              </g>

              {/* Row 3: B₂ Bar */}
              <g className="bds-b2">
                <text x={26} y={139} fontSize="9.4" fontWeight="800" fill="#fdba74">
                  B₂ = 2(799) + 4(463) = 1598 + 1852 = 3450 kJ (−)
                </text>
                <rect x={26} y={145} width={320} height={14} rx={7} fill="#1e293b" />
                <rect className="bds-bar2" x={26} y={145} width={24} height={14} rx={7} fill="#fb923c" />
                <text x={358} y={156} fontSize="9.6" fontWeight="900" fill="#fed7aa">
                  3450
                </text>
              </g>

              {/* Row 4: Result Banner */}
              <g className="bds-res">
                <rect x={26} y={172} width={418} height={36} rx={10} fill="rgba(16,185,129,0.18)" stroke="#34d399" strokeWidth={1.5} />
                <text x={235} y={194} textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#6ee7b7">
                  {activeStep === 4
                    ? "ΔH = −802 kJ/mol ⇒ তাপোৎপাদী! (তরল H₂O হলে −890 kJ/mol) ✓"
                    : "ΔH = B₁ − B₂ = 2648 − 3450 = −802 kJ/mol"}
                </text>
              </g>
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
