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
    tag: "ধাপ ১ · পদ্ধতি ১ (E₂ − E₁)",
    title: "অভ্যন্তরীণ শক্তির হিসাব: শেষ (E₂) − শুরু (E₁)!",
    body: "বিক্রিয়ার শুরুতে বিক্রিয়কের মোট শক্তি E₁ এবং শেষে উৎপাদের মোট শক্তি E₂। ঠিক যেমন পকেটে শুরুর টাকা ও শেষের টাকার বিয়োগফল, তেমনই বিক্রিয়ায় তাপের পরিবর্তন হলো ΔH = E₂ − E₁!",
    stageCaption: "পদ্ধতি ১: ΔH = উৎপাদের শক্তি (E₂) − বিক্রিয়কের শক্তি (E₁)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · তাপোৎপাদী ও তাপহারী",
    title: "E₂ কম হলে ΔH ঋণাত্মক (তাপোৎপাদী), বেশি হলে ধনাত্মক (তাপহারী)!",
    body: "যেমন H₂ + Cl₂ → 2HCl বিক্রিয়ায় উৎপাদের শক্তি (E₂) বিক্রিয়কের শক্তি (E₁)-এর চেয়ে নিচে থাকে। তাই E₂ − E₁ হয় ঋণাত্মক (−) — অর্থাৎ বাড়তি শক্তি তাপ হিসেবে বাইরে বেরিয়ে এসেছে!",
    stageCaption: "E₂ < E₁ ⇒ ΔH < 0 (তাপোৎপাদী) · E₂ > E₁ ⇒ ΔH > 0 (তাপহারী)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · পদ্ধতি ২ (+B₁ ভাঙন)",
    title: "ল্যাবে E₁, E₂ মাপা কঠিন — তাই বন্ধন ভেঙে +B₁ মাপি!",
    body: "পদ্ধতি ২-এ আমরা প্রথমে পুরোনো বন্ধন ভেঙে মুক্ত পরমাণু (0 রেফারেন্স স্তর) বানাই! ১ মোল H–H (436) ও ১ মোল Cl–Cl (242) ভাঙতে মোট +B₁ = +678 kJ শক্তি শোষিত হয়।",
    stageCaption: "বিক্রিয়ক থেকে মুক্ত পরমাণুর চূড়ায় (0 স্তর) উঠতে শক্তি লাগে B₁ = +678 kJ!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · পদ্ধতি ২ (−B₂ গঠন)",
    title: "মুক্ত পরমাণু থেকে নতুন বন্ধন গড়লে −B₂ শক্তি বেরোয়!",
    body: "এবার মুক্ত ২টি H ও ২টি Cl পরমাণু জুড়ে ২ মোল H–Cl বন্ধন তৈরি করে! এতে মোট B₂ = 2 × 432 = 864 kJ শক্তি মুক্ত হয়ে (−) নিচের স্থিতিশীল স্তর E₂-তে নেমে আসে!",
    stageCaption: "মুক্ত পরমাণু থেকে উৎপাদে নামতে শক্তি মুক্ত হয় B₂ = −864 kJ!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · কেন উল্টো সূত্র?",
    title: "0 রেফারেন্স ধরলে E₁ = −B₁ (−678) এবং E₂ = −B₂ (−864)!",
    body: "এখানেই আসল রহস্য! শক্ত বন্ধন মানে ভাঙতে বেশি শক্তি (+B), কিন্তু অণুর ভেতরে থাকা স্থিতিশক্তি ততই কম (−B)! তাই E₁ = −678 kJ এবং E₂ = −864 kJ!",
    stageCaption: "অভ্যন্তরীণ শক্তি E₁ = −678 kJ · E₂ = −864 kJ ⇒ E₂ − E₁ = (−864) − (−678) = −186 kJ!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · দুই পদ্ধতির মিল!",
    title: "E₂ − E₁ ≡ B₁ − B₂ = −186 kJ — একই উত্তর!",
    body: "এবার পাশাপাশি মেলাও! পদ্ধতি ১: E₂ − E₁ = −864 − (−678) = −186 kJ। পদ্ধতি ২: B₁ − B₂ = 678 − 864 = −186 kJ! অর্থাৎ সূত্র দুটি আলাদা নয় — একই শক্তি-পার্থক্যের দুই দিকের মাপ মাত্র!",
    stageCaption: "প্রমাণিত: ΔH = E₂ − E₁ = (−B₂) − (−B₁) = B₁ − B₂ = −186 kJ ✓",
  },
];

export function DeltaHTwoMethodsScrollStory() {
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
      const ball = ".dtm-ball";
      const b1 = ".dtm-b1";
      const b2 = ".dtm-b2";
      const dh = ".dtm-dh";
      const proof = ".dtm-proof";

      const dotPt =
        activeStep <= 1
          ? { cx: 112, cy: 96 }
          : activeStep === 2
            ? { cx: 235, cy: 42 }
            : { cx: 358, cy: 148 };

      gsap.to(ball, { attr: dotPt, duration: 0.65, ease: "power2.inOut" });
      gsap.to(b1, { opacity: activeStep >= 2 ? 1 : 0.15, duration: 0.4 });
      gsap.to(b2, { opacity: activeStep >= 3 ? 1 : 0.15, duration: 0.4 });
      gsap.to(dh, { opacity: activeStep >= 1 ? 1 : 0.25, duration: 0.4 });
      gsap.to(proof, { opacity: activeStep >= 4 ? 1 : 0, duration: 0.45 });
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
                GSAP অ্যানিমেশন · E₂ − E₁ ≡ B₁ − B₂ · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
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
            <svg viewBox="0 0 470 220" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`ΔH হিসাবের দুটি পদ্ধতির তুলনা ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep === 5 ? "#6ee7b7" : "#fde68a"}>
                {activeStep === 0
                  ? "পদ্ধতি ১: অভ্যন্তরীণ শক্তি থেকে ΔH = E₂ − E₁"
                  : activeStep === 1
                    ? "H₂ + Cl₂ → 2HCl: E₂ নিচে থাকায় ΔH ঋণাত্মক (−)"
                    : activeStep === 2
                      ? "পদ্ধতি ২: +B₁ (+678 kJ) দিয়ে পুরোনো বন্ধন ভাঙন"
                      : activeStep === 3
                        ? "পদ্ধতি ২: −B₂ (−864 kJ) ছেড়ে নতুন 2HCl গঠন"
                        : activeStep === 4
                          ? "মুক্ত পরমাণু = 0 ⇒ E₁ = −678 kJ, E₂ = −864 kJ"
                          : "দুই পদ্ধতিই এক উত্তর দেয়: −186 kJ ✓"}
              </text>

              {/* Free atoms 0 reference line */}
              <line x1={38} y1={42} x2={432} y2={42} stroke="#64748b" strokeWidth={1.3} strokeDasharray="4 3" />
              <text x={235} y={36} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">
                মুক্ত পরমাণু (2H + 2Cl) · 0 রেফারেন্স স্তর
              </text>

              {/* E₁ Reactant Plateau */}
              <line x1={52} y1={96} x2={176} y2={96} stroke="#38bdf8" strokeWidth={4} strokeLinecap="round" />
              <text x={114} y={114} textAnchor="middle" fontSize="10" fontWeight="900" fill="#7dd3fc">
                H₂ + Cl₂ (E₁ = −678)
              </text>

              {/* E₂ Product Plateau */}
              <line x1={296} y1={148} x2={420} y2={148} stroke="#34d399" strokeWidth={4} strokeLinecap="round" />
              <text x={358} y={166} textAnchor="middle" fontSize="10" fontWeight="900" fill="#6ee7b7">
                2HCl (E₂ = −864)
              </text>

              {/* +B₁ arrow UP */}
              <g className="dtm-b1">
                <line x1={174} y1={94} x2={174} y2={48} stroke="#38bdf8" strokeWidth={2.8} />
                <polygon points="174,43 168,53 180,53" fill="#38bdf8" />
                <text x={130} y={73} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#bae6fd">
                  +B₁ (+678 kJ)
                </text>
              </g>

              {/* −B₂ arrow DOWN */}
              <g className="dtm-b2">
                <line x1={298} y1={44} x2={298} y2={142} stroke="#fb923c" strokeWidth={2.8} />
                <polygon points="298,147 292,137 304,137" fill="#fb923c" />
                <text x={346} y={96} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fed7aa">
                  −B₂ (−864 kJ)
                </text>
              </g>

              {/* ΔH direct vertical arrow */}
              <g className="dtm-dh">
                <line x1={235} y1={98} x2={235} y2={143} stroke="#fde047" strokeWidth={3} />
                <polygon points="235,148 229,138 241,138" fill="#fde047" />
                <rect x={198} y={110} width={74} height={20} rx={5} fill="#422006" stroke="#fde047" strokeWidth={1.3} />
                <text x={235} y={123} textAnchor="middle" fontSize="9" fontWeight="900" fill="#fef08a">
                  ΔH = −186 kJ
                </text>
              </g>

              {/* Traveling ball */}
              <circle className="dtm-ball" cx={112} cy={96} r={6.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.6} />

              {/* Side-by-side Proof Bar at bottom */}
              <g className="dtm-proof" style={{ opacity: 0 }}>
                <rect x={22} y={178} width={206} height={32} rx={8} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={1.2} />
                <text x={125} y={198} textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#bae6fd">
                  E₂ − E₁ = −864 − (−678) = −186
                </text>
                <rect x={242} y={178} width={206} height={32} rx={8} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.2} />
                <text x={345} y={198} textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#6ee7b7">
                  B₁ − B₂ = 678 − 864 = −186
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
