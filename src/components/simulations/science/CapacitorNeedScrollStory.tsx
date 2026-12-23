"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface NeedStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: NeedStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "সহজ উপমা",
    title: "ব্যাটারি হলো ধীর পানির কল, আর ধারক হলো বালতি!",
    body: (
      <>
        আমাদের তো ব্যাটারি আছেই, তাহলে আবার ধারক লাগবে কেন? বাসার পানির কল
        থেকে পানি ধীরে ধীরে পড়ে, কিন্তু হঠাৎ এক সেকেন্ডে অনেকটা পানি ঢালতে হলে
        সরাসরি কল দিয়ে তা পারা যাবে না! তখন আগে থেকে কল চালিয়ে{" "}
        <strong>বালতিতে পানি জমিয়ে</strong> রাখা হয় এবং দরকার হলেই এক ঝটকায়
        পুরো বালতি ঢেলে দেওয়া হয়। বিদ্যুতের জগতে <strong>ধারক</strong> হলো ঠিক
        সেই <strong>পানির বালতি</strong>, আর ব্যাটারি হলো ধীর পানির কল!
      </>
    ),
    caption: "ধীর কল (ব্যাটারি) দিয়ে বালতি (ধারক) ভরে রাখা → দরকারেই এক ঝটকায় ব্যবহার!",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "সমস্যা ১",
    title: "হঠাৎ এক পলকে বিশাল শক্তি দেওয়ার সমস্যা",
    body: (
      <>
        ব্যাটারির ভেতরের রাসায়নিক বিক্রিয়া ধীরে চলে বলে সেটি অনেকক্ষণ বিদ্যুৎ
        দিতে পারে, কিন্তু এক পলকে বিশাল ঝটকায় অনেক শক্তি দিতে পারে না। যেমন{" "}
        <strong>ক্যামেরার ফ্ল্যাশ</strong> জ্বালাতে কিংবা হাসপাতালে{" "}
        <strong>ডিফিব্রিলেটর</strong> যন্ত্রে মুহূর্তের মধ্যে তীব্র বিদ্যুৎ
        দরকার হয়। ধারক ব্যাটারি থেকে ধীরে ধীরে চার্জ জমিয়ে রাখে, আর ঠিক দরকারের
        সময় <strong>এক সেকেন্ডের ভগ্নাংশে</strong> সব শক্তি একসাথে ছেড়ে দেয়!
      </>
    ),
    caption: "ক্যামেরা ফ্ল্যাশ: ধীরে শক্তি জমা হয় → এক পলকে তীব্র আলো জ্বলে ওঠে ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সমস্যা ২",
    title: "বিদ্যুৎ ওঠানামা করার সমস্যা (ভোল্টেজ স্থির রাখা)",
    body: (
      <>
        বাসার চার্জার বা পাওয়ার সাপ্লাইয়ে বিদ্যুৎ অনেক সময় স্থির থাকে না —
        একটু বাড়ে, আবার একটু কমে (ভোল্টেজ কাঁপে)। এই ওঠানামা মোবাইল বা
        কম্পিউটারের সূক্ষ্ম চিপ নষ্ট করে দিতে পারে। ধারক এখানে{" "}
        <strong>বাফার</strong> হিসেবে কাজ করে: বিদ্যুৎ একটু বেশি হলে বাড়তি
        চার্জ জমিয়ে নেয়, আর একটু কমে গেলেই নিজের জমানো চার্জ ছেড়ে ঘাটতি পূরণ
        করে — ফলে যন্ত্রটি পায় <strong>একদম মসৃণ ও স্থির বিদ্যুৎ</strong>!
      </>
    ),
    caption: "কাঁপাকাঁপা ভোল্টেজ → ধারকের বাফারিংয়ের পর একদম মসৃণ DC বিদ্যুৎ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সমস্যা ৩",
    title: "সিলিং ফ্যান বা মোটর শুরুতে ঘোরানোর ধাক্কা দেওয়া",
    body: (
      <>
        সিলিং ফ্যান বা পানির পাম্পের মতো মোটরগুলো সাধারণ বাসার বিদ্যুৎ লাইনে
        লাগালে একা একা ঘুরতে শুরু করতে পারে না। ধারক শুরুতে মোটরের কয়েলে সামান্য
        সময়ের পার্থক্য (<strong>দশা পার্থক্য / ধাক্কা</strong>) তৈরি করে
        ফ্যানটিকে ঘুরতে শুরু করায় — এজন্যই ফ্যানের ক্যাপাসিটর নষ্ট হলে ফ্যান
        শুধু গুনগুন করে, হাত দিয়ে না ঘোরালে ঘোরে না!
      </>
    ),
    caption: "সিলিং ফ্যান: ধারকের বাড়তি ধাক্কায় মোটর সহজেই ঘুরতে শুরু করে ✓",
  },
];

export function CapacitorNeedScrollStory() {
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

      if (activeStep === 0) {
        const level = root.querySelector<SVGRectElement>(".cn-bucket-fill");
        const drop = root.querySelector<SVGCircleElement>(".cn-tap-drop");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 3.6,
          duration: 3.6,
          ease: "none",
          onUpdate: () => {
            const p = sim.t / 3.6;
            const fillH = p < 0.78 ? (p / 0.78) * 58 : ((1 - p) / 0.22) * 58;
            if (level) {
              level.setAttribute("height", fillH.toFixed(1));
              level.setAttribute("y", (174 - fillH).toFixed(1));
            }
            if (drop) {
              const dp = (sim.t * 1.4) % 1;
              drop.setAttribute("cy", (74 + dp * 44).toFixed(1));
              drop.setAttribute("opacity", p < 0.78 ? "1" : "0");
            }
          },
        });
      } else if (activeStep === 1) {
        const bar = root.querySelector<SVGRectElement>(".cn-flash-bar");
        const burst = root.querySelector<SVGCircleElement>(".cn-flash-burst");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 3.4,
          duration: 3.4,
          ease: "none",
          onUpdate: () => {
            const p = sim.t / 3.4;
            const w = p < 0.76 ? (p / 0.76) * 112 : ((1 - p) / 0.24) * 112;
            bar?.setAttribute("width", Math.max(0, w).toFixed(1));
            const flashing = p >= 0.76 && p <= 0.94;
            burst?.setAttribute(
              "opacity",
              flashing ? String(Math.sin(((p - 0.76) / 0.18) * Math.PI)) : "0"
            );
          },
        });
      } else if (activeStep === 3) {
        const blades = root.querySelector<SVGGElement>(".cn-fan-blades");
        if (!blades) return;
        const sim = { angle: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          angle: 360,
          duration: 2.2,
          ease: "none",
          onUpdate: () => {
            blades.setAttribute("transform", `rotate(${sim.angle.toFixed(1)} 235 110)`);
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
      data-capacitor-need-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · ধারক আমাদের কেন লাগে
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
              aria-label="ব্যাটারি বনাম ধারকের কাজের উপমা ও তিনটি ব্যবহারিক সমস্যার সমাধান"
            >
              {/* Step 0: Tap (Battery) filling Bucket (Capacitor) */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    ধীর কল (ব্যাটারি) → বালতি (ধারক) → এক ঝটকায় ঢেলে দেওয়া!
                  </text>
                  {/* Pipe / Tap */}
                  <path d="M 80 56 L 235 56 L 235 72" fill="none" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  <rect x="34" y="42" width="60" height="30" rx="6" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.6" />
                  <text x="64" y="61" textAnchor="middle" fill="#fde047" fontSize="9.5" fontWeight="700">ব্যাটারি</text>

                  {/* Animated falling water drop */}
                  <circle className="cn-tap-drop" cx="235" cy="80" r="5" fill="#38bdf8" />

                  {/* Bucket (Capacitor) */}
                  <rect x="190" y="112" width="90" height="64" rx="6" fill="#0f172a" stroke="#7dd3fc" strokeWidth="2.4" />
                  <rect className="cn-bucket-fill" x="192" y="174" width="86" height="0" rx="3" fill="#0ea5e9" fillOpacity="0.72" />
                  <text x="235" y="196" textAnchor="middle" fill="#7dd3fc" fontSize="10.2" fontWeight="700">
                    ধারক (পানির বালতি)
                  </text>

                  <text x="348" y="138" textAnchor="middle" fill="#bbf7d0" fontSize="9.6" fontWeight="700">
                    দরকার হলেই
                  </text>
                  <text x="348" y="152" textAnchor="middle" fill="#bbf7d0" fontSize="9.6" fontWeight="700">
                    এক ঝটকায় ছাড়ে! →
                  </text>
                </g>
              )}

              {/* Step 1: Camera Flash instant burst */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    ধীরে চার্জ জমা হয় → মুহূর্তের মধ্যে ফ্ল্যাশ জ্বলে ওঠে!
                  </text>
                  {/* Battery */}
                  <rect x="34" y="92" width="66" height="44" rx="8" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
                  <text x="67" y="118" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">ব্যাটারি</text>
                  <text x="128" y="104" textAnchor="middle" fill="#cbd5e1" fontSize="9">ধীরে →</text>

                  {/* Capacitor charge bar */}
                  <rect x="156" y="88" width="120" height="52" rx="10" fill="#0c2238" stroke="#38bdf8" strokeWidth="2" />
                  <rect className="cn-flash-bar" x="160" y="92" width="0" height="44" rx="7" fill="#38bdf8" fillOpacity="0.65" />
                  <text x="216" y="118" textAnchor="middle" fill="#ffffff" fontSize="10.2" fontWeight="700">ধারক</text>

                  <text x="304" y="104" textAnchor="middle" fill="#4ade80" fontSize="9">এক পলকে →</text>

                  {/* Camera flash burst */}
                  <circle className="cn-flash-burst" cx="384" cy="114" r="52" fill="#fef08a" opacity="0" />
                  <rect x="346" y="86" width="76" height="56" rx="10" fill="#1e293b" stroke="#e2e8f0" strokeWidth="1.8" />
                  <circle cx="384" cy="114" r="14" fill="#fde047" stroke="#ffffff" strokeWidth="2" />
                  <text x="384" y="164" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700">ক্যামেরা ফ্ল্যাশ</text>
                </g>
              )}

              {/* Step 2: Ripple smoothing */}
              {activeStep === 2 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    ভোল্টেজের ওঠানামা থামিয়ে মসৃণ বিদ্যুৎ তৈরি!
                  </text>

                  {/* Left: bumpy input */}
                  <rect x="20" y="54" width="160" height="114" rx="12" fill="#450a0a" fillOpacity="0.4" stroke="#fb7185" strokeWidth="1.5" />
                  <text x="100" y="76" textAnchor="middle" fill="#fecdd3" fontSize="10" fontWeight="700">কাঁপাকাঁপা বিদ্যুৎ</text>
                  <path d="M 34 136 Q 52 84, 70 128 T 106 128 T 142 128 T 166 112" fill="none" stroke="#fb7185" strokeWidth="2.8" strokeLinecap="round" />

                  {/* Middle: Capacitor buffer */}
                  <rect x="196" y="78" width="78" height="66" rx="10" fill="#0c2238" stroke="#38bdf8" strokeWidth="2" />
                  <line x1="228" y1="92" x2="228" y2="130" stroke="#7dd3fc" strokeWidth="4" />
                  <line x1="242" y1="92" x2="242" y2="130" stroke="#7dd3fc" strokeWidth="4" />
                  <text x="235" y="164" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">ধারক (বাফার)</text>

                  {/* Right: smooth DC output */}
                  <rect x="290" y="54" width="160" height="114" rx="12" fill="#052e16" fillOpacity="0.45" stroke="#4ade80" strokeWidth="1.5" />
                  <text x="370" y="76" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="700">মসৃণ ও স্থির DC ✓</text>
                  <path d="M 304 114 Q 332 108, 360 114 T 436 114" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />

                  <text x="235" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    বেশি হলে চার্জ জমায়, কমে গেলে ঘাটতি পূরণ করে ✓
                  </text>
                </g>
              )}

              {/* Step 3: Ceiling fan startup kick */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    সিলিং ফ্যান: শুরুতে ধাক্কা দিয়ে মোটর ঘোরানো!
                  </text>
                  {/* Spinning fan blades */}
                  <g className="cn-fan-blades">
                    <rect x="225" y="42" width="20" height="58" rx="9" fill="#38bdf8" fillOpacity="0.85" />
                    <rect x="225" y="120" width="20" height="58" rx="9" fill="#38bdf8" fillOpacity="0.85" />
                    <rect x="167" y="100" width="58" height="20" rx="9" fill="#38bdf8" fillOpacity="0.85" />
                    <rect x="245" y="100" width="58" height="20" rx="9" fill="#38bdf8" fillOpacity="0.85" />
                  </g>
                  <circle cx="235" cy="110" r="18" fill="#1e293b" stroke="#e2e8f0" strokeWidth="2.4" />
                  <circle cx="235" cy="110" r="5" fill="#fde047" />

                  <rect x="92" y="186" width="286" height="26" rx="8" fill="#0f172a" stroke="#4ade80" strokeWidth="1.1" />
                  <text x="235" y="203" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                    ধারক নষ্ট হলে ফ্যান একা ঘুরতে পারে না, শুধু গুনগুন করে ✓
                  </text>
                </g>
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
