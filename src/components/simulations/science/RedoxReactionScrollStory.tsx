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
    tag: "ধাপ ১ · বিক্রিয়ার আগে",
    title: "শুরুতে Na আর Cl₂ — কেউই ইলেকট্রন দেয়নি বা নেয়নি!",
    body: "আমাদের সামনে আছে ২টি সোডিয়াম পরমাণু (Na) এবং ১টি ক্লোরিন অণু (Cl₂ — অর্থাৎ ২টি Cl একসাথে বাঁধা)। Na-এর শেষ কক্ষপথে ১টি বাড়তি ইলেকট্রন আছে, আর প্রতিটি Cl-এর ১টি করে ইলেকট্রন দরকার। কিন্তু এখনো লেনদেন শুরু হয়নি — তাই সবার জারণ সংখ্যা শূন্য (0)!",
    stageCaption: "বিক্রিয়ার আগে: Na = 0, Cl = 0 (কেউ এখনো ইলেকট্রন ছাড়েনি বা ধরেনি)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · Cl—Cl বন্ধন ভাঙন",
    title: "প্রথমে Cl₂ অণুটি ভেঙে ২টি আলাদা Cl পরমাণু হয়!",
    body: "Na এবং Cl₂ কাছাকাছি এলে Cl—Cl-এর মাঝখানের পুরোনো বন্ধনটি ভেঙে যায়। ফলে ২টি Cl পরমাণু আলাদা হয়ে যায় — এবং দুজনই ইলেকট্রন নেওয়ার জন্য প্রস্তুত হয়ে পড়ে!",
    stageCaption: "পুরোনো Cl—Cl বন্ধন ভেঙে ২টি প্রস্তুত Cl পরমাণু তৈরি হলো।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · জারণ (ছাড়ন → জারণ)",
    title: "প্রতিটি Na তার ১টি ইলেকট্রন (e⁻) ছেড়ে দেয় — এটাই জারণ!",
    body: "ইলেকট্রন মানে ঋণাত্মক (−) চার্জ। তাই প্রতিটি Na যখন ১টি করে e⁻ ছেড়ে দেয়, তখন তার ভেতরের ধনাত্মক চার্জ বেড়ে সে Na⁺ (+1) হয়ে যায়! মনে রাখার সবচেয়ে সহজ সূত্র: “ছাড়ন → জারণ”। (Na যেহেতু e⁻ দিয়ে অন্যকে বিজারিত করেছে, তাই Na হলো বিজারক!)",
    stageCaption: "জারণ অর্ধ-বিক্রিয়া: 2Na → 2Na⁺ + 2e⁻ (জারণ সংখ্যা 0 থেকে +1 বেড়েছে!)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · বিজারণ (গ্রহণ → বিজারণ)",
    title: "২টি Cl ঠিক ওই ২টি ইলেকট্রন লুফে নেয় — এটাই বিজারণ!",
    body: "Na যে ২টি ইলেকট্রন ছেড়ে দিল, ২টি Cl পরমাণু সাথে সাথে সেই ২টি e⁻ গ্রহণ করে! ঋণাত্মক ইলেকট্রন নেওয়ায় প্রতিটি Cl হয়ে যায় Cl⁻ (−1)। মনে রাখো: “গ্রহণ → বিজারণ”। (Cl₂ যেহেতু e⁻ টেনে অন্যকে জারিত করেছে, তাই Cl₂ হলো জারক!)",
    stageCaption: "বিজারণ অর্ধ-বিক্রিয়া: Cl₂ + 2e⁻ → 2Cl⁻ (জারণ সংখ্যা 0 থেকে −1 কমেছে!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · দুটো একসাথেই রেডক্স!",
    title: "Na⁺ ও Cl⁻ জুড়ে তৈরি হয় 2NaCl — জারণ ও বিজারণ একসাথে ঘটে!",
    body: "বিপরীত চার্জ Na⁺ (+1) ও Cl⁻ (−1) একে অপরকে টেনে ধরে আমাদের পরিচিত নিরাপদ খাদ্যলবণ (2NaCl) তৈরি করে! দেখো: Na-এর মান 0 → +1 (বেড়েছে = জারণ), আর Cl-এর মান 0 → −1 (কমেছে = বিজারণ)। জারণ (OX) ও বিজারণ (RED) একসাথে ঘটল — তাই এর নাম রেডক্স (Redox)!",
    stageCaption: "রেডক্স = জারণ (0 → +1) + বিজারণ (0 → −1) একসাথে! (2Na + Cl₂ → 2NaCl)",
  },
];

export function RedoxReactionScrollStory() {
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
      const clBond = ".rx-s-cl-bond";
      const clTop = ".rx-s-cl-top";
      const clBot = ".rx-s-cl-bot";
      const naPair = ".rx-s-na-pair";
      const e1 = ".rx-s-e1";
      const e2 = ".rx-s-e2";
      const bonds = ".rx-s-new-bonds";

      if (activeStep === 0) {
        gsap.set(clBond, { opacity: 1 });
        gsap.set([clTop, clBot, naPair], { x: 0, y: 0 });
        gsap.set([e1, e2], { opacity: 0, x: 0, y: 0 });
        gsap.set(bonds, { opacity: 0 });
      } else if (activeStep === 1) {
        gsap.to(clBond, { opacity: 0, duration: 0.4 });
        gsap.to(clTop, { x: -24, y: -26, duration: 0.6, ease: "power2.out" });
        gsap.to(clBot, { x: -72, y: 28, duration: 0.6, ease: "power2.out" });
        gsap.to(naPair, { x: 24, duration: 0.6, ease: "power2.out" });
        gsap.set([e1, e2, bonds], { opacity: 0 });
      } else if (activeStep === 2) {
        gsap.set(clBond, { opacity: 0 });
        gsap.set(clTop, { x: -24, y: -26 });
        gsap.set(clBot, { x: -72, y: 28 });
        gsap.set(naPair, { x: 28 });
        gsap.set(bonds, { opacity: 0 });
        gsap.fromTo(
          [e1, e2],
          { x: -115, opacity: 1 },
          { x: -10, opacity: 1, duration: 0.85, ease: "power2.out" }
        );
      } else if (activeStep === 3) {
        gsap.set(clBond, { opacity: 0 });
        gsap.set(clTop, { x: -24, y: -26 });
        gsap.set(clBot, { x: -72, y: 28 });
        gsap.set(naPair, { x: 28 });
        gsap.set(bonds, { opacity: 0 });
        gsap.fromTo(
          [e1, e2],
          { x: -10, opacity: 1 },
          { x: 74, opacity: 0.9, duration: 0.75, ease: "power2.in" }
        );
      } else {
        gsap.set(clBond, { opacity: 0 });
        gsap.set([e1, e2], { opacity: 0 });
        gsap.to(naPair, { x: 76, duration: 0.65, ease: "power2.out" });
        gsap.to(clTop, { x: -84, y: -26, duration: 0.65, ease: "power2.out" });
        gsap.to(clBot, { x: -132, y: 28, duration: 0.65, ease: "power2.out" });
        gsap.fromTo(bonds, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.3 });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const naIsIon = activeStep >= 2;
  const clIsIon = activeStep >= 3;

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
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · রেডক্স বিক্রিয়া · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`রেডক্স বিক্রিয়ার স্ক্রল অ্যানিমেশন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep === 2 ? "#fda4af" : activeStep === 3 ? "#6ee7b7" : activeStep === 4 ? "#fde047" : "#e2e8f0"}>
                {activeStep === 0
                  ? "বিক্রিয়ার আগে: 2Na (0)  +  Cl₂ (0)"
                  : activeStep === 1
                    ? "Cl—Cl বন্ধন ভেঙে ২টি আলাদা Cl পরমাণু হলো"
                    : activeStep === 2
                      ? "জারণ: Na প্রতিটি ১টি e⁻ ছেড়ে Na⁺ (+1) হলো!"
                      : activeStep === 3
                        ? "বিজারণ: প্রতিটি Cl ওই ১টি e⁻ নিয়ে Cl⁻ (−1) হলো!"
                        : "রেডক্স সম্পন্ন: Na⁺ ও Cl⁻ জুড়ে 2NaCl (খাদ্যলবণ)!"}
              </text>

              {/* Soft zone panels */}
              <rect x={22} y={36} width={174} height={116} rx={12} fill="rgba(244,63,94,0.07)" stroke={activeStep === 2 ? "#fb7185" : "rgba(251,113,133,0.28)"} strokeWidth={activeStep === 2 ? 1.8 : 1.2} strokeDasharray="4 3" />
              <text x={109} y={51} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fda4af">
                জারণ (ছাড়ন → Na⁺)
              </text>

              <rect x={274} y={36} width={174} height={116} rx={12} fill="rgba(16,185,129,0.07)" stroke={activeStep === 3 ? "#34d399" : "rgba(52,211,153,0.28)"} strokeWidth={activeStep === 3 ? 1.8 : 1.2} strokeDasharray="4 3" />
              <text x={361} y={51} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#6ee7b7">
                বিজারণ (গ্রহণ → Cl⁻)
              </text>

              {/* Old Cl-Cl bond */}
              <line className="rx-s-cl-bond" x1={336} y1={98} x2={384} y2={98} stroke="#34d399" strokeWidth={4} strokeLinecap="round" />

              {/* New ionic bonds in Step 5 */}
              <g className="rx-s-new-bonds" style={{ opacity: 0 }}>
                <line x1={180} y1={72} x2={228} y2={72} stroke="#fde047" strokeWidth={3.5} />
                <line x1={180} y1={126} x2={228} y2={126} stroke="#fde047" strokeWidth={3.5} />
                <text x={294} y={76} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">
                  NaCl
                </text>
                <text x={294} y={130} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">
                  NaCl
                </text>
              </g>

              {/* Na pair */}
              <g className="rx-s-na-pair">
                <circle cx={88} cy={72} r={19} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.6} />
                <text x={88} y={77} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4c0519">
                  {naIsIon ? "Na⁺" : "Na"}
                </text>
                <circle cx={88} cy={126} r={19} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.6} />
                <text x={88} y={131} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4c0519">
                  {naIsIon ? "Na⁺" : "Na"}
                </text>
              </g>

              {/* Cl pair */}
              <g className="rx-s-cl-top">
                <circle cx={336} cy={98} r={20} fill="#34d399" stroke="#ecfdf5" strokeWidth={1.6} />
                <text x={336} y={103} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#064e3b">
                  {clIsIon ? "Cl⁻" : "Cl"}
                </text>
              </g>
              <g className="rx-s-cl-bot">
                <circle cx={384} cy={98} r={20} fill="#34d399" stroke="#ecfdf5" strokeWidth={1.6} />
                <text x={384} y={103} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#064e3b">
                  {clIsIon ? "Cl⁻" : "Cl"}
                </text>
              </g>

              {/* Moving Electrons */}
              <g className="rx-s-e1" style={{ opacity: 0 }}>
                <circle cx={235} cy={72} r={7.5} fill="#fde047" stroke="#422006" strokeWidth={1.4} />
                <text x={235} y={75} textAnchor="middle" fontSize="8" fontWeight="900" fill="#422006">
                  e⁻
                </text>
              </g>
              <g className="rx-s-e2" style={{ opacity: 0 }}>
                <circle cx={235} cy={126} r={7.5} fill="#fde047" stroke="#422006" strokeWidth={1.4} />
                <text x={235} y={129} textAnchor="middle" fontSize="8" fontWeight="900" fill="#422006">
                  e⁻
                </text>
              </g>

              {/* Center label for transfer */}
              {(activeStep === 2 || activeStep === 3) && (
                <text x={235} y={103} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fde047">
                  e⁻ যাচ্ছে →
                </text>
              )}

              {/* Bottom summary pills */}
              <rect x={22} y={164} width={206} height={44} rx={10} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.2} />
              <text x={125} y={182} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fecdd3">
                Na (বিজারক) · জারণ সংখ্যা
              </text>
              <text x={125} y={198} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#fda4af">
                {naIsIon ? "0 → +1 (বেড়েছে = জারণ!)" : "0 (এখনো নিরপেক্ষ)"}
              </text>

              <rect x={242} y={164} width={206} height={44} rx={10} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.2} />
              <text x={345} y={182} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#a7f3d0">
                Cl₂ (জারক) · জারণ সংখ্যা
              </text>
              <text x={345} y={198} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#6ee7b7">
                {clIsIon ? "0 → −1 (কমেছে = বিজারণ!)" : "0 (এখনো নিরপেক্ষ)"}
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
