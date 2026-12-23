"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface AnalysisStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: AnalysisStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "নোড ও সংযোগ চেনো",
    title: "প্রথমে চিহ্নিত করো: কোনগুলো শ্রেণি, কোনগুলো সমান্তরাল!",
    body: (
      <>
        যেকোনো মিশ্র সার্কিট হাতে পেলে তাড়াহুড়ো না করে আগে{" "}
        <strong>সংযোগ বিন্দু বা নোড (A ও B)</strong> চিহ্নিত করো। আমাদের
        উদাহরণে ব্যাটারি থেকে বেরিয়ে পুরো প্রবাহটাই{" "}
        <strong>R₁ = 2 Ω</strong>-এর ভেতর দিয়ে যায়, তারপর{" "}
        <strong>নোড A</strong>-তে পৌঁছে দুটি শাখায় (<strong>R₂ = 6 Ω</strong> ও{" "}
        <strong>R₃ = 3 Ω</strong>) ভাগ হয় এবং <strong>নোড B</strong>-তে আবার
        মিলিত হয়। তার মানে <strong>R₂ ও R₃ সমান্তরালে</strong> আছে — আর তাদের
        মিলিত অংশটি <strong>R₁-এর সাথে শ্রেণিতে</strong> আছে!
      </>
    ),
    caption: "নোড A ও B-এর মাঝে R₂ ও R₃ সমান্তরাল; আর এই অংশটি R₁-এর সাথে শ্রেণিতে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ভেতরের সমান্তরাল ভাঙো",
    title: "সমান্তরাল শাখা R₂ ও R₃ জুড়ে একটি Rₚ বানাও!",
    body: (
      <>
        সার্কিট বিশ্লেষণের সোনালি নিয়ম হলো: <strong>ভেতর থেকে বাইরে ভাঙো</strong>!
        তাই প্রথমে সমান্তরাল শাখা দুটিকে (<strong>6 Ω</strong> ও{" "}
        <strong>3 Ω</strong>) দুটি রোধের শর্টকাট সূত্র দিয়ে জুড়ে একটি রোধে
        নামিয়ে আনো:{" "}
        <span className="font-mono text-[0.92em]">
          Rₚ = (R₂ × R₃) / (R₂ + R₃) = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω
        </span>
        । লক্ষ্য করো — <strong>Rₚ (2 Ω)</strong> সবচেয়ে ছোট রোধ{" "}
        <strong>3 Ω</strong>-এর চেয়েও ছোট!
      </>
    ),
    caption: "R₂ (6 Ω) || R₃ (3 Ω) ⇒ Rₚ = 2 Ω — সার্কিটটি এখন অনেক সহজ হয়ে গেল!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "মোট তুল্য রোধ",
    title: "শ্রেণিতে R₁ ও Rₚ যোগ করে মোট R_eq বের করো!",
    body: (
      <>
        এখন পুরো সার্কিটে মাত্র দুটি রোধ পরপর এক লাইনে (শ্রেণিতে) আছে:{" "}
        <strong>R₁ = 2 Ω</strong> এবং নতুন <strong>Rₚ = 2 Ω</strong>। তাই
        সাধারণ যোগ করলেই পুরো সার্কিটের মোট তুল্য রোধ পাওয়া যায়:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            R_eq = R₁ + Rₚ = 2 + 2 = 4 Ω
          </span>
        </strong>
        । অর্থাৎ পুরো জটিল সার্কিটটিকে আমরা মাত্র{" "}
        <strong>একটি 4 Ω রোধের</strong> সমতুল্য বানিয়ে ফেললাম!
      </>
    ),
    caption: "R_eq = R₁ + Rₚ = 2 + 2 = 4 Ω ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "মোট কারেন্ট (I_মোট)",
    title: "ওহমের সূত্র দিয়ে মোট কারেন্ট I = V / R_eq বের করো!",
    body: (
      <>
        যেহেতু ব্যাটারির ভোল্টেজ{" "}
        <span className="font-mono text-[0.92em]">12 V</span> এবং মোট তুল্য রোধ{" "}
        <span className="font-mono text-[0.92em]">4 Ω</span>, তাই ওহমের সূত্র
        বসালেই ব্যাটারি থেকে বের হওয়া মোট প্রবাহ পাওয়া যায়:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            I_মোট = V / R_eq = 12 / 4 = 3 A
          </span>
        </strong>
        ! আর যেহেতু <strong>R₁</strong> মূল লাইনেই আছে, তাই{" "}
        <strong>R₁-এর ভেতর দিয়ে পুরো 3 A প্রবাহই</strong> যাবে।
      </>
    ),
    caption: "I_মোট = 12 V / 4 Ω = 3 A (মূল লাইনের R₁-এও প্রবাহ I₁ = 3 A) ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "ভোল্টেজ ড্রপ",
    title: "উল্টো পথে ফিরে গিয়ে প্রতিটি অংশের ভোল্টেজ বের করো!",
    body: (
      <>
        এবার আমরা উল্টো পথে সার্কিটটি ধাপে ধাপে খুলে ফেলব! প্রথমে{" "}
        <strong>R₁ = 2 Ω</strong>-এর দুই প্রান্তে ভোল্টেজ পতন বের করো:{" "}
        <span className="font-mono text-[0.92em]">
          V₁ = I_মোট × R₁ = 3 × 2 = 6 V
        </span>
        । ব্যাটারির মোট <span className="font-mono text-[0.92em]">12 V</span>{" "}
        থেকে <span className="font-mono text-[0.92em]">6 V</span> চলে গেল{" "}
        <strong>R₁</strong>-এ — তাই বাকি{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            Vₚ = 12 − 6 = 6 V
          </span>
        </strong>{" "}
        পড়বে সমান্তরাল শাখা <strong>R₂ ও R₃ উভয়ের</strong> দুই প্রান্তে!
      </>
    ),
    caption: "V₁ = 6 V এবং সমান্তরাল অংশে V₂ = V₃ = 12 − 6 = 6 V ✓",
  },
  {
    id: 5,
    badge: "ধাপ ৬",
    tag: "শাখা কারেন্ট ও যাচাই ✓",
    title: "প্রতিটি শাখার কারেন্ট বের করো ও উত্তর যাচাই করো!",
    body: (
      <>
        যেহেতু <strong>R₂</strong> ও <strong>R₃</strong> উভয়ের দুই প্রান্তেই{" "}
        <span className="font-mono text-[0.92em]">6 V</span> আছে, তাই:{" "}
        <span className="font-mono text-[0.92em]">
          I₂ = Vₚ / R₂ = 6 / 6 = 1 A
        </span>{" "}
        এবং{" "}
        <span className="font-mono text-[0.92em]">
          I₃ = Vₚ / R₃ = 6 / 3 = 2 A
        </span>
        ! সবশেষে নিজেই উত্তরটি যাচাই করে নাও:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            I₂ + I₃ = 1 + 2 = 3 A = I_মোট
          </span>
        </strong>{" "}
        এবং{" "}
        <strong>
          <span className="font-mono text-[0.92em]">
            V₁ + Vₚ = 6 + 6 = 12 V = V
          </span>
        </strong>{" "}
        — দুটোই মিলেছে, মানে হিসাব ১০০% নির্ভুল!
      </>
    ),
    caption: "যাচাই: I₂ + I₃ = 3 A = I_মোট · V₁ + Vₚ = 12 V = V ✓",
  },
];

export function CircuitAnalysisStepsScrollStory() {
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

      if (activeStep >= 3) {
        const dots = root.querySelectorAll<SVGGElement>(".cas-dot");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 2.3,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = 62 + p * 346;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, 174)`);
            });
          },
        });
      }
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
      data-circuit-analysis-steps-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-500 sm:text-[11px]">
                অ্যানিমেশন · ধাপে ধাপে সার্কিট বিশ্লেষণ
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
              aria-label="ধাপে ধাপে একটি মিশ্র সার্কিটের তুল্য রোধ, মোট প্রবাহ, ভোল্টেজ ড্রপ ও শাখা প্রবাহ নির্ণয়"
            >
              {/* Top headline */}
              <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11" fontWeight="700">
                {activeStep === 0 && "ধাপ ১: নোড A ও B-এর মাঝে R₂ || R₃ চিহ্নিত করো"}
                {activeStep === 1 && "ধাপ ২: R₂ || R₃ = (6×3)/(6+3) = 2 Ω"}
                {activeStep === 2 && "ধাপ ৩: R_eq = R₁ + Rₚ = 2 + 2 = 4 Ω"}
                {activeStep === 3 && "ধাপ ৪: I_মোট = 12 V / 4 Ω = 3 A"}
                {activeStep === 4 && "ধাপ ৫: V₁ = 3×2 = 6 V · Vₚ = 12 − 6 = 6 V"}
                {activeStep === 5 && "ধাপ ৬: I₂ = 1 A, I₃ = 2 A (১ + ২ = ৩ A ✓)"}
              </text>

              {/* Outer wires */}
              <rect x="62" y="92" width="346" height="82" rx="8" fill="none" stroke="#64748b" strokeWidth="3.5" />

              {/* Bottom Battery */}
              <rect x="180" y="158" width="110" height="32" rx="8" fill="#1e293b" stroke="#fb7185" strokeWidth="2.2" />
              <text x="235" y="178" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="800">
                V = ১২ V
              </text>
              {activeStep >= 3 &&
                [0, 1, 2, 3].map((i) => (
                  <g key={i} className="cas-dot">
                    <circle r="4.8" fill="#38bdf8" />
                  </g>
                ))}

              {/* Step 2 & 3: Single equivalent resistor R_eq */}
              {(activeStep === 2 || activeStep === 3) && (
                <g>
                  <rect x="165" y="70" width="140" height="44" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="2.8" />
                  <text x="235" y="90" textAnchor="middle" fill="#a7f3d0" fontSize="12" fontWeight="800">
                    R_eq = ৪ Ω
                  </text>
                  <text x="235" y="106" textAnchor="middle" fill="#6ee7b7" fontSize="9.4" fontWeight="700">
                    {activeStep === 3 ? "I_মোট = ৩ A →" : "(R₁ + Rₚ)"}
                  </text>
                </g>
              )}

              {/* Step 1: Reduced R1 + Rp in series */}
              {activeStep === 1 && (
                <g>
                  <rect x="108" y="74" width="90" height="36" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                  <text x="153" y="96" textAnchor="middle" fill="#fde047" fontSize="11.2" fontWeight="800">
                    R₁ = ২ Ω
                  </text>
                  <rect x="272" y="74" width="90" height="36" rx="8" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.5" />
                  <text x="317" y="96" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="800">
                    Rₚ = ২ Ω
                  </text>
                  <text x="235" y="64" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontWeight="700">
                    এখন দুটি রোধ শ্রেণিতে!
                  </text>
                </g>
              )}

              {/* Steps 0, 4, 5: Full expanded mixed circuit */}
              {(activeStep === 0 || activeStep === 4 || activeStep === 5) && (
                <g>
                  {/* R1 on left of top rail */}
                  <rect x="92" y="74" width="84" height="36" rx="8" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.4" />
                  <text x="134" y="96" textAnchor="middle" fill="#fde047" fontSize="10.8" fontWeight="800">
                    R₁ = ২ Ω
                  </text>
                  {(activeStep === 4 || activeStep === 5) && (
                    <text x="134" y="64" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
                      V₁ = ৬ V · ৩ A
                    </text>
                  )}

                  {/* Parallel box clear-over */}
                  <rect x="220" y="52" width="150" height="80" fill="#0f172a" />
                  {/* Top & bottom parallel branches */}
                  <path d="M 220 92 L 220 68 L 370 68 L 370 92" fill="none" stroke="#64748b" strokeWidth="3" />
                  <path d="M 220 92 L 220 118 L 370 118 L 370 92" fill="none" stroke="#64748b" strokeWidth="3" />

                  {/* Node dots A and B */}
                  <circle cx="220" cy="92" r="5" fill="#fde047" />
                  <circle cx="370" cy="92" r="5" fill="#fde047" />
                  <text x="208" y="84" textAnchor="middle" fill="#fde047" fontSize="9.6" fontWeight="800">A</text>
                  <text x="382" y="84" textAnchor="middle" fill="#fde047" fontSize="9.6" fontWeight="800">B</text>

                  {/* R2 */}
                  <rect x="256" y="53" width="78" height="28" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="295" y="71" textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="800">
                    R₂ = ৬ Ω
                  </text>
                  {activeStep === 5 && (
                    <text x="295" y="46" textAnchor="middle" fill="#7dd3fc" fontSize="9.4" fontWeight="800">
                      I₂ = ১ A (৬ V)
                    </text>
                  )}

                  {/* R3 */}
                  <rect x="256" y="104" width="78" height="28" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="2.2" />
                  <text x="295" y="122" textAnchor="middle" fill="#a7f3d0" fontSize="10.2" fontWeight="800">
                    R₃ = ৩ Ω
                  </text>
                  {activeStep === 5 && (
                    <text x="295" y="146" textAnchor="middle" fill="#6ee7b7" fontSize="9.4" fontWeight="800">
                      I₃ = ২ A (৬ V)
                    </text>
                  )}
                  {activeStep === 4 && (
                    <text x="295" y="146" textAnchor="middle" fill="#fde68a" fontSize="9.4" fontWeight="700">
                      উভয় শাখায় Vₚ = ৬ V
                    </text>
                  )}
                </g>
              )}

              {/* Bottom verification note */}
              <text x="235" y="212" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontWeight="700">
                {activeStep === 5
                  ? "যাচাই: ১ A + ২ A = ৩ A = I_মোট · ৬ V + ৬ V = ১২ V ✓"
                  : "ভেতর থেকে বাইরে R_eq → I_মোট → উল্টো পথে প্রতিটি V ও I"}
              </text>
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
