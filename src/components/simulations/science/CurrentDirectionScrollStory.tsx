"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface DirStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: DirStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ঐতিহাসিক ধারণা",
    title: "প্রথমে ভাবা হয়েছিল: ধনাত্মক (+) চার্জ প্রবাহিত হয়!",
    body: (
      <>
        আজ থেকে প্রায় আড়াইশ বছর আগে — ইলেকট্রন আবিষ্কার হওয়ার অনেক আগেই — বিজ্ঞানী{" "}
        <strong>বেঞ্জামিন ফ্রাঙ্কলিন</strong> ও তাঁর সমসাময়িক বিজ্ঞানীরা ধারণা
        করেছিলেন যে বিদ্যুতের প্রবাহ মানে হলো <strong>ধনাত্মক (+) চার্জ</strong>{" "}
        ব্যাটারির ধনাত্মক প্রান্ত (উচ্চ বিভব) থেকে ঋণাত্মক প্রান্তের (নিম্ন বিভব)
        দিকে ছুটে চলে। তখন এই দিকটি ধরে নিয়েই বিদ্যুৎবিজ্ঞানের প্রথম দিকের সব
        বই, সার্কিট চিহ্ন ও সূত্র তৈরি হয়ে যায়!
      </>
    ),
    caption: "পুরোনো প্রচলিত ধারণা: উচ্চ বিভব (+) → নিম্ন বিভব (−)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ইলেকট্রন আবিষ্কার",
    title: "১৮৯৭ সালে জানা গেল: ধাতব তারে আসলে ইলেকট্রন চলে!",
    body: (
      <>
        প্রায় দেড়শ বছর পর ১৮৯৭ সালে বিজ্ঞানী <strong>জে. জে. থমসন</strong>{" "}
        ইলেকট্রন আবিষ্কার করেন। তখন বিজ্ঞানীরা চমকে গিয়ে জানতে পারেন যে ধাতব
        তারের ভেতরে থাকা ধনাত্মক প্রোটনগুলো আসলে পরমাণুর কেন্দ্রে শক্তভাবে আটকে
        থাকে — তারা নড়তে পারে না! বরং তারের ভেতর দিয়ে সত্যিকার অর্থে প্রবাহিত হয়{" "}
        <strong>ঋণাত্মক (−) চার্জযুক্ত মুক্ত ইলেকট্রন</strong>, যা ব্যাটারির{" "}
        <strong>নিম্ন বিভব (−) থেকে উচ্চ বিভবের (+)</strong> দিকে ছুটে চলে!
      </>
    ),
    caption: "বাস্তবে ধাতব তারে চলে মুক্ত ইলেকট্রন: নিম্ন বিভব (−) → উচ্চ বিভব (+)।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "দুটি বিপরীত দিক",
    title: "প্রথাগত তড়িৎ প্রবাহ ও ইলেকট্রন প্রবাহ পরস্পর বিপরীত!",
    body: (
      <>
        ঠিক এই ঐতিহাসিক কারণেই আজকের পদার্থবিজ্ঞানে আমরা দুটি বিপরীতমুখী দিক
        একসাথে দেখি। <strong>প্রথাগত তড়িৎ প্রবাহ (Conventional Current)</strong>{" "}
        ধরা হয় উচ্চ বিভব (<strong>+</strong>) থেকে নিম্ন বিভব (<strong>−</strong>)
        -এর দিকে, আর বাস্তব <strong>ইলেকট্রন প্রবাহ (Electron Flow)</strong>{" "}
        ঘটে নিম্ন বিভব (<strong>−</strong>) থেকে উচ্চ বিভব (<strong>+</strong>)
        -এর দিকে। তাই পরীক্ষার প্রশ্নে সবসময় খেয়াল করে উত্তর লিখবে কোন দিকটির
        কথা জানতে চাওয়া হয়েছে!
      </>
    ),
    caption: "প্রথাগত প্রবাহ (+ → −) ও ইলেকট্রন প্রবাহ (− → +) সবসময় পরস্পরের বিপরীত ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "তাহলে কোনটা ব্যবহার করি?",
    title: "সব সূত্র ও সার্কিটে এখনো (+ → −) দিকই ধরা হয় কেন?",
    body: (
      <>
        মনে প্রশ্ন আসতে পারে — আসল সত্য জানার পরও বিজ্ঞানীরা এখনো কেন পুরোনো
        দিকটিই ব্যবহার করেন? কারণ পদার্থবিজ্ঞানের হিসাবে বাম থেকে ডানে একটি{" "}
        <strong>ঋণাত্মক (−) চার্জ</strong> যাওয়া আর ডান থেকে বামে একটি{" "}
        <strong>ধনাত্মক (+) চার্জ</strong> যাওয়ার বৈদ্যুতিক ফলাফল (আলো জ্বলা,
        তাপ তৈরি, চুম্বক ক্ষেত্র বা ডায়োডের তীর) হুবহু একই হয়! তাই বিশ্বজুড়ে
        শত বছরের তৈরি সূত্র ও সার্কিট ডায়াগ্রামে বিভ্রান্তি এড়াতে আমরা আজও{" "}
        <strong>তড়িৎ প্রবাহের দিক উচ্চ বিভব (+) থেকে নিম্ন বিভব (−)</strong>{" "}
        হিসেবেই নির্ধারণ করি।
      </>
    ),
    caption: "ডানদিকে (−) প্রবাহ ≡ বামদিকে (+) প্রবাহ ⇒ বৈদ্যুতিক ফলাফল সম্পূর্ণ এক ✓",
  },
];

export function CurrentDirectionScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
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

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;

      const convDots = root.querySelectorAll<SVGGElement>(".cd-conv");
      const elecDots = root.querySelectorAll<SVGGElement>(".cd-elec");
      const sim = { t: 0 };

      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 1,
        duration: 2.6,
        ease: "none",
        onUpdate: () => {
          convDots.forEach((g, i) => {
            const p = (sim.t + i / convDots.length) % 1;
            const x = 94 + p * 282; // + (left) -> - (right)
            const y = activeStep === 2 ? 96 : 114;
            g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y})`);
          });
          elecDots.forEach((g, i) => {
            const p = (sim.t + i / elecDots.length) % 1;
            const x = 376 - p * 282; // - (right) -> + (left)
            const y = activeStep === 2 ? 132 : 114;
            g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y})`);
          });
        },
      });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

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
      data-current-direction-story="true"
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
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
                অ্যানিমেশন · বিদ্যুৎ প্রবাহের দিক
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="প্রথাগত তড়িৎ প্রবাহের দিক (+) থেকে (−) এবং বাস্তব ইলেকট্রন প্রবাহের দিক (−) থেকে (+)-এর তুলনা"
            >
              <text x="235" y="26" textAnchor="middle" fill="#bbf7d0" fontSize="11.2" fontWeight="700">
                {activeStep === 0 && "প্রাচীন ধারণা: প্রথাগত তড়িৎ প্রবাহ (+ → −)"}
                {activeStep === 1 && "বাস্তবতা (১৮৯৭): তারে মুক্ত ইলেকট্রন চলে (− → +)"}
                {activeStep === 2 && "দুটি দিক সবসময় ঠিক পরস্পরের বিপরীত!"}
                {activeStep === 3 && "গাণিতিক ফলাফল এক → তাই প্রথাগত দিক (+ → −) প্রচলিত ✓"}
              </text>

              {/* Left (+) terminal */}
              <rect x="34" y="72" width="54" height="84" rx="10" fill="#4c0519" stroke="#fb7185" strokeWidth="2.5" />
              <text x="61" y="114" textAnchor="middle" fill="#fda4af" fontSize="22" fontWeight="800">+</text>
              <text x="61" y="140" textAnchor="middle" fill="#fecdd3" fontSize="8.8" fontWeight="700">উচ্চ বিভব</text>

              {/* Right (−) terminal */}
              <rect x="382" y="72" width="54" height="84" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="409" y="116" textAnchor="middle" fill="#7dd3fc" fontSize="24" fontWeight="800">−</text>
              <text x="409" y="140" textAnchor="middle" fill="#bae6fd" fontSize="8.8" fontWeight="700">নিম্ন বিভব</text>

              {/* Wire body */}
              <rect x="88" y="80" width="294" height="68" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="2" />

              {/* Direction labels inside/above/below */}
              {(activeStep === 0 || activeStep === 2 || activeStep === 3) && (
                <g>
                  <text x="235" y="68" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">
                    প্রথাগত তড়িৎ প্রবাহ (I): (+) → (−)
                  </text>
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i} className="cd-conv">
                      <circle r="7" fill="#fb7185" />
                      <text y="3.5" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">
                        +
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {(activeStep === 1 || activeStep === 2) && (
                <g>
                  <text x="235" y="168" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
                    বাস্তব ইলেকট্রন প্রবাহ (e⁻): (−) → (+)
                  </text>
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i} className="cd-elec">
                      <circle r="7" fill="#38bdf8" />
                      <text y="3.5" textAnchor="middle" fill="#082f49" fontSize="10" fontWeight="800">
                        −
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <rect x="108" y="168" width="254" height="32" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.6" />
                  <text x="235" y="188" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontWeight="700">
                    ডানে (−) যাওয়া ≡ বামে (+) যাওয়া (ফলাফল একই!)
                  </text>
                </g>
              )}

              {activeStep === 2 && (
                <line
                  x1="98"
                  y1="114"
                  x2="372"
                  y2="114"
                  stroke="#475569"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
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
