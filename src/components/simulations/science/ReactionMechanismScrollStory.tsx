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
    tag: "ধাপ ১ · ভুল ধারণা ভাঙো",
    title: "বিক্রিয়ায় কোনো পরমাণু হারিয়ে যায় না বা নতুন পরমাণু জন্মায় না!",
    body: "অনেকে ভাবে রাসায়নিক বিক্রিয়ায় পুরোনো পরমাণু ভ্যানিশ হয়ে নতুন পরমাণু তৈরি হয় — মোটেও না! দেখো, বিক্রিয়ার আগে আমাদের হাতে আছে ২টি Na পরমাণু ও ১টি Cl₂ অণু (২টি Cl পরমাণু)।",
    stageCaption: "Na (২টি) + Cl₂ (২টি Cl একসাথে বাঁধা) — মোট পরমাণু = ৪টি।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · পুরোনো বন্ধন ভাঙে",
    title: "বিক্রিয়ক অণুর ভেতরের পুরোনো বন্ধনগুলো ভেঙে যায়",
    body: "Na এবং Cl₂ কাছাকাছি এলে শক্তি পরিবর্তনের ফলে Cl—Cl-এর মাঝখানের পুরোনো সমযোজী বন্ধনটি আলগা হয়ে ভেঙে যায়! ফলে দুটি Cl পরমাণু আলাদা হয়ে যায়।",
    stageCaption: "পুরোনো Cl—Cl বন্ধন ভাঙছে (একইভাবে H₂ + O₂ বিক্রিয়ায় H—H ও O=O ভাঙে)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · পুনর্বিন্যাস",
    title: "একই পরমাণুগুলো ইলেকট্রন দিয়ে-নিয়ে নতুনভাবে সাজে!",
    body: "প্রতিটি Na পরমাণু তার বাইরের ১টি ইলেকট্রন (e⁻) একটি Cl পরমাণুকে দিয়ে দেয়। ফলে পুরোনো পরমাণুগুলোই তৈরি করে ২টি Na⁺ এবং ২টি Cl⁻ — শুধু সাজানোর ধরন বদলে যায়!",
    stageCaption: "কোনো নতুন মৌল আসেনি — একই Na ও Cl পরমাণুগুলো পুনর্বিন্যস্ত হচ্ছে।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · নতুন বন্ধন ও নতুন ধর্ম",
    title: "নতুন বন্ধন গড়ে সম্পূর্ণ ভিন্ন ধর্মের পদার্থ (2NaCl) তৈরি হয়!",
    body: "বিপরীত চার্জযুক্ত Na⁺ ও Cl⁻ একে অপরকে টেনে ধরে ২টি NaCl একক তৈরি করে। নতুন গঠন হওয়ায় আগের বিপজ্জনক Na ও বিষাক্ত Cl₂-এর ধর্ম হারিয়ে তৈরি হয় নিরাপদ সাদা খাদ্যলবণ!",
    stageCaption: "নতুন বন্ধন = সম্পূর্ণ নতুন পদার্থ (রং, গন্ধ, অবস্থা ও ধর্ম সবই বদলে যায়!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ভরের সংরক্ষণ সূত্র",
    title: "বিক্রিয়ার আগে ও পরে পরমাণুর সংখ্যা ও মোট ভর একদম সমান!",
    body: "হিসাব করে দেখো: বামে Na = ২টি (46 g) ও Cl = ২টি (71 g), মোট = 117 g। ডানে ২টি NaCl = 2 × 58.5 = 117 g! পরমাণু সৃষ্টি বা ধ্বংস হয় না বলেই ভরের সংরক্ষণ সূত্র (Law of Conservation of Mass) সবসময় সত্যি!",
    stageCaption: "মোট ভর সবসময় সংরক্ষিত: 46 g + 71 g = 117 g (২NaCl)।",
  },
];

export function ReactionMechanismScrollStory() {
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
      const na1 = ".rm-na-1";
      const na2 = ".rm-na-2";
      const cl1 = ".rm-cl-1";
      const cl2 = ".rm-cl-2";
      const oldBond = ".rm-old-bond";
      const newBonds = ".rm-new-bonds";
      const massBar = ".rm-mass-bar";
      const eTransfer = ".rm-e-transfer";

      if (activeStep === 0) {
        gsap.set(na1, { x: 0, y: 0 });
        gsap.set(na2, { x: 0, y: 0 });
        gsap.set(cl1, { x: 0, y: 0 });
        gsap.set(cl2, { x: 0, y: 0 });
        gsap.set(oldBond, { opacity: 1 });
        gsap.set(newBonds, { opacity: 0 });
        gsap.set(massBar, { opacity: 0 });
        gsap.set(eTransfer, { opacity: 0 });
      } else if (activeStep === 1) {
        gsap.to(na1, { x: 34, y: 0, duration: 0.65, ease: "power2.out" });
        gsap.to(na2, { x: 34, y: 0, duration: 0.65, ease: "power2.out" });
        gsap.to(cl1, { x: -24, y: -26, duration: 0.7, ease: "power2.out" });
        gsap.to(cl2, { x: -76, y: 30, duration: 0.7, ease: "power2.out" });
        gsap.to(oldBond, { opacity: 0, duration: 0.4 });
        gsap.set(newBonds, { opacity: 0 });
        gsap.set(massBar, { opacity: 0 });
        gsap.set(eTransfer, { opacity: 0 });
      } else if (activeStep === 2) {
        gsap.set(na1, { x: 56, y: 0 });
        gsap.set(na2, { x: 56, y: 0 });
        gsap.set(cl1, { x: -46, y: -26 });
        gsap.set(cl2, { x: -98, y: 30 });
        gsap.set(oldBond, { opacity: 0 });
        gsap.set(newBonds, { opacity: 0 });
        gsap.set(massBar, { opacity: 0 });
        gsap.fromTo(
          eTransfer,
          { x: -16, opacity: 1 },
          { x: 26, opacity: 1, duration: 0.75, ease: "power2.inOut" }
        );
      } else if (activeStep === 3) {
        gsap.set(oldBond, { opacity: 0 });
        gsap.set(eTransfer, { opacity: 0 });
        gsap.set(massBar, { opacity: 0 });
        gsap.to(na1, { x: 84, y: 4, duration: 0.65, ease: "power2.out" });
        gsap.to(na2, { x: 84, y: 0, duration: 0.65, ease: "power2.out" });
        gsap.to(cl1, { x: -66, y: -22, duration: 0.65, ease: "power2.out" });
        gsap.to(cl2, { x: -118, y: 30, duration: 0.65, ease: "power2.out" });
        gsap.fromTo(newBonds, { opacity: 0 }, { opacity: 1, duration: 0.55, delay: 0.25 });
      } else {
        gsap.set(oldBond, { opacity: 0 });
        gsap.set(eTransfer, { opacity: 0 });
        gsap.set(na1, { x: 84, y: 4 });
        gsap.set(na2, { x: 84, y: 0 });
        gsap.set(cl1, { x: -66, y: -22 });
        gsap.set(cl2, { x: -118, y: 30 });
        gsap.set(newBonds, { opacity: 1 });
        gsap.fromTo(massBar, { opacity: 0 }, { opacity: 1, duration: 0.55 });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const isIon = activeStep >= 2;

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
                GSAP অ্যানিমেশন · বিক্রিয়ার কৌশল · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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
              aria-label={`রাসায়নিক বিক্রিয়ার কৌশল ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#e2e8f0">
                {activeStep === 0
                  ? "বিক্রিয়ার আগে: 2Na (নরম ধাতু)  +  Cl₂ (বিষাক্ত গ্যাস)"
                  : activeStep === 1
                    ? "পুরোনো Cl—Cl বন্ধন ভাঙছে!"
                    : activeStep === 2
                      ? "ইলেকট্রন (e⁻) স্থানান্তর: Na → Cl"
                      : activeStep === 3
                        ? "নতুন বন্ধন ও নতুন পদার্থ: 2NaCl (নিরাপদ খাদ্যলবণ!)"
                        : "ভরের সংরক্ষণ সূত্র: আগে ও পরে মোট ভর = ১১৭ গ্রাম!"}
              </text>

              {/* Old Cl-Cl covalent bond */}
              <line
                className="rm-old-bond"
                x1={322}
                y1={100}
                x2={374}
                y2={100}
                stroke="#34d399"
                strokeWidth={4.5}
              />

              {/* New ionic bonds in steps 4 & 5 */}
              <g className="rm-new-bonds" style={{ opacity: 0 }}>
                <line x1={211} y1={78} x2={232} y2={78} stroke="#fde047" strokeWidth={4} />
                <line x1={211} y1={130} x2={232} y2={130} stroke="#fde047" strokeWidth={4} />
                <text x={338} y={82} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fde047">
                  NaCl একক ১
                </text>
                <text x={338} y={134} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fde047">
                  NaCl একক ২
                </text>
              </g>

              {/* Na 1 */}
              <g className="rm-na-1">
                <circle cx={106} cy={74} r={21} fill="#fb7185" stroke="#0f172a" strokeWidth={2} />
                <text x={106} y={79} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                  {isIon ? "Na⁺" : "Na"}
                </text>
              </g>

              {/* Na 2 */}
              <g className="rm-na-2">
                <circle cx={106} cy={130} r={21} fill="#fb7185" stroke="#0f172a" strokeWidth={2} />
                <text x={106} y={135} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                  {isIon ? "Na⁺" : "Na"}
                </text>
              </g>

              {/* Electron transfer dots */}
              <g className="rm-e-transfer" style={{ opacity: 0 }}>
                <circle cx={216} cy={74} r={6.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
                <circle cx={216} cy={130} r={6.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.3} />
                <text x={216} y={56} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">
                  e⁻ ⟶
                </text>
              </g>

              {/* Cl 1 */}
              <g className="rm-cl-1">
                <circle cx={322} cy={100} r={24} fill="#34d399" stroke="#0f172a" strokeWidth={2} />
                <text x={322} y={105} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">
                  {isIon ? "Cl⁻" : "Cl"}
                </text>
              </g>

              {/* Cl 2 */}
              <g className="rm-cl-2">
                <circle cx={374} cy={100} r={24} fill="#34d399" stroke="#0f172a" strokeWidth={2} />
                <text x={374} y={105} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">
                  {isIon ? "Cl⁻" : "Cl"}
                </text>
              </g>

              {/* Mass Conservation Comparison Bar (Step 5) */}
              <g className="rm-mass-bar" style={{ opacity: 0 }}>
                <rect x={44} y={168} width={382} height={36} rx={10} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.5} />
                <text x={235} y={190} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6ee7b7">
                  বামে: 46 g (2Na) + 71 g (Cl₂) = 117 g   ≡   ডানে: 2 × 58.5 g (2NaCl) = 117 g ✓
                </text>
              </g>

              {activeStep < 4 && (
                <text x={235} y={194} textAnchor="middle" fontSize="10" fill="#94a3b8">
                  মোট পরমাণু সংখ্যা অপরিবর্তিত: Na = ২টি  ·  Cl = ২টি
                </text>
              )}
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
