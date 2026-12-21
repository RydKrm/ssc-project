"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface LateralStep {
  id: number;
  badge: string;
  stageLabel: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const LATERAL_STEPS: LateralStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    stageLabel: "পার্শ্ব পরিবর্তন",
    title: "মাথা ওপরেই থাকে, শুধু ডান-বাম উল্টায় কেন?",
    body: (
      <>
        আয়নার সামনে দাঁড়িয়ে তুমি <strong>ডান হাত</strong> তুললে ভেতরের মানুষটি{" "}
        <strong>বাম হাত</strong> তোলে, আর কাগজে <strong>&ldquo;R&rdquo;</strong>{" "}
        লিখে ধরলে আয়নায় উল্টো দেখায়! মাথা ওপরে ও পা নিচেই থাকে — শুধু ডান-বাম
        উল্টে যাওয়ার এই ঘটনাকে বলে{" "}
        <strong>পার্শ্ব পরিবর্তন (Lateral Inversion)</strong>।
      </>
    ),
    caption: "ওপর-নিচ নয়, সমতল আয়নায় কেবল ডান ও বাম পাশ উল্টো মনে হয়।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    stageLabel: "সমান দূরত্বের নিয়ম",
    title: "কাছের অংশ কাছেই, দূরের অংশ দূরেই!",
    body: (
      <>
        বস্তুর কোনো বিন্দু আয়না থেকে <strong>যত সামনে</strong> থাকে, প্রতিবিম্বও
        আয়নার ঠিক <strong>ততটাই পেছনে</strong> তৈরি হয়!{" "}
        <strong>&ldquo;R&rdquo;</strong> অক্ষরের গোল পেটটি আয়নার{" "}
        <strong>কাছে</strong> ও সোজা দাগটি আয়না থেকে <strong>দূরে</strong> — তাই
        প্রতিবিম্বেও গোল পেটটি কাছেই ও সোজা দাগটি দূরেই তৈরি হয়ে অক্ষরটি উল্টে
        যায়!
      </>
    ),
    caption: "প্রতিটি বিন্দু সমান দূরত্বে থাকে বলেই 'R' অক্ষরটি আয়নায় উল্টো দেখায়।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    stageLabel: "সামনে-পেছনে উল্টানো",
    title: "আসল রহস্য: আয়না ডান-বাম নয়, সামনে-পেছনে উল্টায়!",
    body: (
      <>
        তুমি উত্তর দিকে (আয়নার দিকে) মুখ করে দাঁড়ালে তোমার{" "}
        <strong>পূব দিকের হাত</strong> পূব দিকেই ও{" "}
        <strong>পশ্চিম দিকের হাত</strong> পশ্চিম দিকেই থাকে — প্রতিবিম্বেরও
        হাতগুলো <strong>ঠিক একই পাশে</strong> থাকে! আয়না উল্টেছে শুধু{" "}
        <strong>সামনে-পেছনে (Front-to-Back)</strong>।
      </>
    ),
    caption: "দুই জনেরই ওপরের (লাল) ও নিচের (নীল) হাত একই পাশে — শুধু মুখ দুটি বিপরীত দিকে!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    stageLabel: "মুখোমুখি অবস্থান",
    title: "তাহলে ডান হাতকে বাম হাত মনে হয় কেন?",
    body: (
      <>
        প্রতিবিম্বটি ঘুরে তোমার <strong>মুখোমুখি</strong> দাঁড়িয়ে থাকার কারণেই
        দিকের অনুভূতি পাল্টে যায়! একই পাশে থাকা তোমার{" "}
        <strong>বাম হাত (লাল)</strong> প্রতিবিম্বের সাপেক্ষে হয়ে যায় ওর{" "}
        <strong>ডান হাত</strong>, আর তোমার <strong>ডান হাত (নীল)</strong> হয়ে
        যায় ওর <strong>বাম হাত</strong>!
      </>
    ),
    caption: "মুখোমুখি দাঁড়ানোর ফলেই একই পাশের হাত বিপরীত হাত হিসেবে দেখা যায় ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    stageLabel: "বাস্তব ব্যবহার",
    title: "অ্যাম্বুলেন্সের সামনে উল্টো লেখা থাকে কেন?",
    body: (
      <>
        হাসপাতালের অ্যাম্বুলেন্সের একদম সামনে{" "}
        <strong>ECNALUBMA</strong> উল্টো করে লেখা থাকে! সামনের গাড়ির চালক
        যখন তাঁর আয়নায় (রিয়ার-ভিউ মিরর) তাকান, তখন উল্টানো লেখাটি আবার একবার
        উল্টে গিয়ে একদম সোজা <strong>AMBULANCE</strong> দেখায় — ফলে চালক দ্রুত
        রাস্তা ছেড়ে দেন!
      </>
    ),
    caption: "উল্টো লেখা (ECNALUBMA) → আয়নায় প্রতিফলন → সোজা পড়া যায় (AMBULANCE) ✓",
  },
];

export function LateralInversionScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pulse1Ref = useRef<SVGCircleElement>(null);
  const pulse2Ref = useRef<SVGCircleElement>(null);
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

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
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

  const mirrorX = 240;

  useGSAP(
    () => {
      if (!stageRef.current) return;

      if (activeStep === 1) {
        // Animate equal-distance mapping pulses for near & far points of letter R
        const sim = { t: 0 };
        const render = () => {
          const p = (sim.t * 0.5) % 1;
          if (pulse1Ref.current) {
            pulse1Ref.current.setAttribute(
              "cx",
              (158 + (322 - 158) * p).toFixed(1)
            );
            pulse1Ref.current.setAttribute("cy", "86");
          }
          if (pulse2Ref.current) {
            pulse2Ref.current.setAttribute(
              "cx",
              (114 + (366 - 114) * p).toFixed(1)
            );
            pulse2Ref.current.setAttribute("cy", "126");
          }
        };
        render();
        gsap.to(sim, {
          t: 4,
          duration: 4,
          repeat: -1,
          ease: "none",
          onUpdate: render,
        });
      }

      if (activeStep === 2) {
        gsap.fromTo(
          ".facing-arrow",
          { opacity: 0.35 },
          {
            opacity: 1,
            duration: 0.75,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      if (activeStep === 3) {
        // Highlight hand-swap comparison softly via opacity only (keeps exact SVG alignment)
        gsap.fromTo(
          ".hand-swap-glow",
          { opacity: 0.25 },
          {
            opacity: 0.95,
            duration: 0.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      if (activeStep === 4) {
        gsap.fromTo(
          ".amb-pulse",
          { x: 0, opacity: 1 },
          {
            x: 112,
            opacity: 0.2,
            duration: 1.4,
            repeat: -1,
            ease: "power1.inOut",
          }
        );
        gsap.fromTo(
          ".amb-result-box",
          { opacity: 0.65 },
          {
            opacity: 1,
            duration: 0.9,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = LATERAL_STEPS[activeStep] ?? LATERAL_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-lateral-scroll-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 5 scrolling steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {LATERAL_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-4 transition-all duration-300",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge} / {toBanglaDigits(LATERAL_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.stageLabel}
                </span>
              </div>

              <div
                className={cn(
                  "text-base font-bold leading-snug transition-colors duration-300",
                  "text-foreground"
                )}
              >
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP animation stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 sm:px-4 sm:py-3 dark:border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                GSAP অ্যানিমেশন · পার্শ্ব পরিবর্তন · {current.badge}
              </div>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অ্যানিমেশন ধাপ">
              {LATERAL_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`${s.badge}: ${s.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/50"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Dark SVG stage */}
          <div className="bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 218"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1 & STEP 2: Letter R and mirrored R */}
              {(activeStep === 0 || activeStep === 1) && (
                <g>
                  <rect
                    x={mirrorX - 3}
                    y="26"
                    width="6"
                    height="146"
                    fill="#bae6fd"
                    stroke="#0284c7"
                    strokeWidth="1.5"
                  />
                  <text x={mirrorX} y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    সমতল আয়না
                  </text>

                  {/* Real Letter R */}
                  <text x="135" y="136" textAnchor="middle" fontSize="76" fontWeight="800" fill="#fde047">
                    R
                  </text>
                  <text x="135" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    আসল অক্ষর (R)
                  </text>

                  {/* Mirrored Letter R */}
                  <g transform={`translate(${mirrorX * 2}, 0) scale(-1, 1)`}>
                    <text x="135" y="136" textAnchor="middle" fontSize="76" fontWeight="800" fill="#7dd3fc" opacity="0.86">
                      R
                    </text>
                  </g>
                  <text x="345" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    আয়নায় উল্টো প্রতিবিম্ব
                  </text>

                  {activeStep === 0 ? (
                    <g>
                      <text x="64" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6ee7b7">
                        মাথা ↑
                      </text>
                      <text x="64" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6ee7b7">
                        পা ↓
                      </text>
                      <text x="412" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6ee7b7">
                        মাথা ↑
                      </text>
                      <text x="412" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6ee7b7">
                        পা ↓
                      </text>
                      <text x="235" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                        মাথা-পা ঠিকই থাকে, কিন্তু ডান-বাম উল্টে যায় — এটাই পার্শ্ব পরিবর্তন!
                      </text>
                    </g>
                  ) : (
                    <g>
                      {/* Near point mapping (belly of R) */}
                      <line x1="158" y1="86" x2="322" y2="86" stroke="#facc15" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />
                      <circle cx="158" cy="86" r="4.5" fill="#facc15" />
                      <circle cx="322" cy="86" r="4.5" fill="#38bdf8" />
                      <text x="158" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">
                        কাছের অংশ
                      </text>
                      <text x="322" y="66" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                        কাছেই!
                      </text>

                      {/* Far point mapping (stem of R) */}
                      <line x1="114" y1="126" x2="366" y2="126" stroke="#fb923c" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />
                      <circle cx="114" cy="126" r="4.5" fill="#fb923c" />
                      <circle cx="366" cy="126" r="4.5" fill="#34d399" />
                      <text x="114" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fb923c">
                        দূরের অংশ
                      </text>
                      <text x="366" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6ee7b7">
                        দূরেই!
                      </text>

                      <circle ref={pulse1Ref} cx="158" cy="86" r="4" fill="#facc15" stroke="#ffffff" strokeWidth="1" />
                      <circle ref={pulse2Ref} cx="114" cy="126" r="4" fill="#fb923c" stroke="#ffffff" strokeWidth="1" />

                      <text x="235" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                        আয়না থেকে দূরত্ব সমান থাকে বলেই অক্ষরটি সামনে-পেছনে উল্টে যায়!
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* STEP 3 & STEP 4: Top-down person facing mirror */}
              {(activeStep === 2 || activeStep === 3) && (
                <g>
                  <rect
                    x={mirrorX - 3}
                    y="26"
                    width="6"
                    height="146"
                    fill="#bae6fd"
                    stroke="#0284c7"
                    strokeWidth="1.5"
                  />
                  <text x={mirrorX} y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    সমতল আয়না (উপর থেকে দৃশ্য)
                  </text>

                  {/* Parallel guide lines showing SAME side */}
                  <line x1="148" y1="74" x2="332" y2="74" stroke="#fca5a5" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.5" />
                  <line x1="148" y1="134" x2="332" y2="134" stroke="#93c5fd" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.5" />

                  {/* Real person facing RIGHT (toward mirror) */}
                  <circle cx="140" cy="104" r="22" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
                  <polygon className="facing-arrow" points="161,98 174,104 161,110" fill="#f59e0b" />
                  <circle cx="148" cy="74" r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="1.4" />
                  <circle cx="148" cy="134" r="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.4" />

                  <text x="140" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    তুমি (মুখ আয়নার দিকে →)
                  </text>

                  {/* Virtual image facing LEFT (toward person) */}
                  <circle cx="340" cy="104" r="22" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" opacity="0.88" />
                  <polygon className="facing-arrow" points="319,98 306,104 319,110" fill="#38bdf8" />
                  <circle cx="332" cy="74" r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="1.4" />
                  <circle cx="332" cy="134" r="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.4" />

                  <text x="340" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    প্রতিবিম্ব (← মুখ তোমার দিকে)
                  </text>

                  {activeStep === 2 ? (
                    <g>
                      <text x="118" y="78" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#fca5a5">
                        পূব দিকের হাত (লাল)
                      </text>
                      <text x="118" y="138" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#93c5fd">
                        পশ্চিম দিকের হাত (নীল)
                      </text>
                      <text x="362" y="78" textAnchor="start" fontSize="9.5" fontWeight="700" fill="#fca5a5">
                        পূব দিকেই আছে!
                      </text>
                      <text x="362" y="138" textAnchor="start" fontSize="9.5" fontWeight="700" fill="#93c5fd">
                        পশ্চিম দিকেই আছে!
                      </text>
                      <text x="235" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                        আয়না হাতের দিক বদলায়নি — উল্টেছে কেবল সামনে-পেছনে (মুখের দিক)!
                      </text>
                    </g>
                  ) : (
                    <g>
                      <circle className="hand-swap-glow" cx="148" cy="74" r="14" fill="none" stroke="#fca5a5" strokeWidth="2" />
                      <circle className="hand-swap-glow" cx="332" cy="74" r="14" fill="none" stroke="#fca5a5" strokeWidth="2" />
                      <text x="118" y="78" textAnchor="end" fontSize="9.8" fontWeight="800" fill="#fca5a5">
                        তোমার বাম হাত
                      </text>
                      <text x="118" y="138" textAnchor="end" fontSize="9.8" fontWeight="800" fill="#93c5fd">
                        তোমার ডান হাত
                      </text>
                      <text x="362" y="78" textAnchor="start" fontSize="9.8" fontWeight="800" fill="#fca5a5">
                        ওর ডান হাত!
                      </text>
                      <text x="362" y="138" textAnchor="start" fontSize="9.8" fontWeight="800" fill="#93c5fd">
                        ওর বাম হাত!
                      </text>
                      <text x="235" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4ade80">
                        মুখোমুখি দাঁড়ানোর ফলেই তোমার বাম হাত ওর ডান হাত বলে মনে হয় ✓
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* STEP 5: AMBULANCE reverse text -> mirror -> readable AMBULANCE */}
              {activeStep === 4 && (
                <g>
                  {/* Ambulance front plate (reversed) */}
                  <rect x="20" y="68" width="160" height="72" rx="12" fill="#1e293b" stroke="#f87171" strokeWidth="2" />
                  <text x="100" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fca5a5">
                    অ্যাম্বুলেন্সের সামনে লেখা
                  </text>
                  <g transform="translate(200, 0) scale(-1, 1)">
                    <text x="100" y="118" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fde047" letterSpacing="1.2">
                      AMBULANCE
                    </text>
                  </g>

                  {/* Animated reflection beam across mirror */}
                  <line x1="184" y1="104" x2="286" y2="104" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" opacity="0.6" />
                  <circle className="amb-pulse" cx="182" cy="104" r="5" fill="#fde047" />

                  {/* Mirror divider */}
                  <rect x="232" y="42" width="6" height="124" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
                  <text x="235" y="30" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#7dd3fc">
                    গাড়ির রিয়ার-ভিউ মিরর
                  </text>

                  {/* Driver's mirror readable view */}
                  <g className="amb-result-box">
                    <rect x="290" y="68" width="160" height="72" rx="12" fill="#064e3b" stroke="#10b981" strokeWidth="2" />
                    <text x="370" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#a7f3d0">
                      চালক আয়নায় সোজা দেখেন
                    </text>
                    <text x="370" y="118" textAnchor="middle" fontSize="18" fontWeight="800" fill="#ffffff" letterSpacing="1.2">
                      AMBULANCE
                    </text>
                  </g>

                  <text x="235" y="200" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#4ade80">
                    উল্টো লেখা আয়নায় আরেকবার উল্টে গিয়ে একদম সোজা পড়ার উপযোগী হয় ✓
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Caption */}
          <div className="hidden border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:block font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
