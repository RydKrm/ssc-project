"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface VtStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: VtStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ভ্যাকুয়াম ও ক্যাথোড",
    title: "বায়ুশূন্য কাচের নলে গরম ফিলামেন্ট থেকে ইলেকট্রন বের হয়!",
    body: (
      <>
        ইলেকট্রনিকসের একদম শুরুর নায়ক ছিল{" "}
        <strong>ভ্যাকুয়াম টিউব (Vacuum Tube)</strong>। এর ভেতরের বাতাস পুরোপুরি
        বের করে <strong>বায়ুশূন্য (Vacuum)</strong> করা থাকে যেন ইলেকট্রনগুলো
        বাতাসের অণুর সাথে ধাক্কা না খেয়ে অনায়াসে ছুটতে পারে। নিচের ধাতব
        ফিলামেন্ট বা <strong>ক্যাথোড</strong> বিদ্যুৎ দিয়ে গরম করলে তা থেকে
        মুক্ত ইলেকট্রন বাইরে ছিটকে বেরিয়ে আসে — একেই বলে{" "}
        <strong>থার্মিওনিক নিঃসরণ (Thermionic Emission)</strong>!
      </>
    ),
    caption: "বায়ুশূন্য কাচের নল + উত্তপ্ত ক্যাথোড ⇒ মুক্ত ইলেকট্রনের মেঘ তৈরি।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ডায়োড টিউব",
    title: "অ্যানোড (+) দিলে ইলেকট্রন কেবল একদিকেই চলে!",
    body: (
      <>
        ১৯০৪ সালে বিজ্ঞানী <strong>জন অ্যামব্রোস ফ্লেমিং</strong> ওপরে একটি
        ধাতব পাত (<strong>অ্যানোড</strong>) বসান। অ্যানোডে ধনাত্মক (+) ভোল্টেজ
        দিলে ঋণাত্মক ইলেকট্রনগুলো সোজা ওপরে ছুটে যায় (প্রবাহ চালু); কিন্তু
        অ্যানোড ঋণাত্মক (−) হলে ইলেকট্রন বিকর্ষিত হয়ে থেমে যায় (প্রবাহ বন্ধ)!
        এভাবেই প্রথম <strong>ডায়োড</strong> তৈরি হলো — যা বিদ্যুৎকে একমুখী
        করে (AC থেকে DC)।
      </>
    ),
    caption: "ডায়োড ভ্যাকুয়াম টিউব: ক্যাথোড (−) থেকে অ্যানোডে (+) একমুখী প্রবাহ ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ট্রায়োড (গ্রিড নিয়ন্ত্রণ)",
    title: "মাঝখানের কন্ট্রোল গ্রিড দিয়ে প্রবাহ বাড়ানো-কমানো সম্ভব হলো!",
    body: (
      <>
        ১৯০৬ সালে <strong>লি ডি ফরেস্ট</strong> ক্যাথোড ও অ্যানোডের মাঝখানে
        জালির মতো একটি তৃতীয় অংশ বসান, যার নাম{" "}
        <strong>কন্ট্রোল গ্রিড (Grid)</strong>! এই গ্রিডে সামান্য ভোল্টেজ
        বদলেই বিশাল ইলেকট্রন স্রোতকে পুরোপুরি বন্ধ, চালু বা কম-বেশি করা যেত!
        অর্থাৎ এটি একাধারে <strong>বৈদ্যুতিক সুইচ</strong> ও{" "}
        <strong>অ্যামপ্লিফায়ার</strong> হিসেবে কাজ করে রেডিও ও প্রথম
        কম্পিউটারের জন্ম দিল!
      </>
    ),
    caption: "কন্ট্রোল গ্রিডে সামান্য ভোল্টেজ ⇒ বড় ইলেকট্রন প্রবাহ নিয়ন্ত্রণ (ট্রায়োড) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বড় সীমাবদ্ধতা",
    title: "কেন ভ্যাকুয়াম টিউব ছেড়ে নতুন কিছুর দরকার হলো?",
    body: (
      <>
        প্রথমদিকের কম্পিউটার (যেমন ১৯৪৫ সালের <strong>ENIAC</strong>)-এ প্রায়{" "}
        <strong>১৮,০০০ ভ্যাকুয়াম টিউব</strong> ছিল! ফলে পুরো কম্পিউটারটি ছিল
        একটি <strong>বিশাল ঘরের সমান</strong>, প্রচণ্ড গরম হতো, হাজার হাজার
        ওয়াট বিদ্যুৎ খেত এবং ফিলামেন্ট পুড়ে গিয়ে প্রায়ই বিকল হয়ে পড়ত! তাই
        বিজ্ঞানীরা এমন কিছু খুঁজছিলেন যা হবে <strong>অনেক ছোট, ঠান্ডা ও
        টেকসই</strong>!
      </>
    ),
    caption: "ENIAC (~১৮,০০০ টিউব): ঘর-সমান আকার, প্রচণ্ড তাপ ও ঘন ঘন নষ্ট!",
  },
];

export function VacuumTubeScrollStory() {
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

      if (activeStep === 1 || activeStep === 2) {
        const dots = root.querySelectorAll<SVGGElement>(".vt-e");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 1.8,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const y = 152 - p * 74;
              const x = 220 + (i % 3) * 15 - 15;
              g.setAttribute("transform", `translate(${x}, ${y.toFixed(1)})`);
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
      data-vacuum-tube-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                GSAP অ্যানিমেশন · ভ্যাকুয়াম টিউব · {current.badge}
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="ভ্যাকুয়াম টিউবের ভেতরে উত্তপ্ত ক্যাথোড, অ্যানোড, কন্ট্রোল গ্রিড এবং ENIAC কম্পিউটারের সীমাবদ্ধতা"
            >
              {activeStep < 3 ? (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    {activeStep === 0 && "উত্তপ্ত ক্যাথোড থেকে মুক্ত ইলেকট্রন বের হয়"}
                    {activeStep === 1 && "ডায়োড টিউব: ক্যাথোড (−) → অ্যানোড (+) একমুখী প্রবাহ"}
                    {activeStep === 2 && "ট্রায়োড টিউব: কন্ট্রোল গ্রিড প্রবাহ নিয়ন্ত্রণ করে ✓"}
                  </text>

                  {/* Glass vacuum envelope */}
                  <rect x="160" y="44" width="120" height="142" rx="52" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.8" />
                  <text x="352" y="80" textAnchor="middle" fill="#cbd5e1" fontSize="9.6" fontWeight="700">বায়ুশূন্য কাচের নল</text>

                  {/* Anode (+) plate on Steps 1 & 2 */}
                  {activeStep >= 1 && (
                    <g>
                      <rect x="190" y="70" width="60" height="10" rx="3" fill="#e11d48" />
                      <text x="352" y="106" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700">অ্যানোড (+)</text>
                    </g>
                  )}

                  {/* Control Grid on Step 2 */}
                  {activeStep === 2 && (
                    <g>
                      <line x1="184" y1="116" x2="256" y2="116" stroke="#fde047" strokeWidth="3.5" strokeDasharray="8 6" />
                      <text x="90" y="120" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="700">কন্ট্রোল গ্রিড</text>
                    </g>
                  )}

                  {/* Glowing hot filament / cathode */}
                  <path d="M 192 158 Q 204 146 216 158 T 248 158" fill="none" stroke="#f97316" strokeWidth="4.5" strokeLinecap="round" />
                  <text x="352" y="162" textAnchor="middle" fill="#fdba74" fontSize="9.8" fontWeight="700">গরম ক্যাথোড (−)</text>

                  {/* Electron flow */}
                  {(activeStep === 1 || activeStep === 2) &&
                    [0, 1, 2, 3, 4].map((i) => (
                      <g key={i} className="vt-e">
                        <circle r="5" fill="#38bdf8" />
                      </g>
                    ))}

                  <text x="235" y="206" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontWeight="700">
                    {activeStep === 0 && "থার্মিওনিক নিঃসরণ: তাপে ধাতু থেকে ইলেকট্রন মুক্ত হয়"}
                    {activeStep === 1 && "১৯০৪ (ফ্লেমিং): প্রথম ইলেকট্রনিক ডায়োড!"}
                    {activeStep === 2 && "১৯০৬ (ডি ফরেস্ট): রেডিও ও প্রথম কম্পিউটারের ভিত্তি!"}
                  </text>
                </g>
              ) : (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fca5a5" fontSize="11.4" fontWeight="700">
                    ভ্যাকুয়াম টিউবের ৪টি বড় সমস্যা (ENIAC, ১৯৪৫)
                  </text>
                  {[
                    { x: 34, y: 54, t: "বিশাল আকার", s: "১৮,০০০+ টিউব = ১টি ঘর!" },
                    { x: 244, y: 54, t: "প্রচণ্ড তাপ", s: "ফিলামেন্ট সবসময় গরম" },
                    { x: 34, y: 128, t: "বিদ্যুৎ অপচয়", s: "হাজার হাজার ওয়াট খরচ" },
                    { x: 244, y: 128, t: "দ্রুত নষ্ট হয়", s: "বারবার টিউব বদলাতে হতো" },
                  ].map((b) => (
                    <g key={b.t}>
                      <rect x={b.x} y={b.y} width="192" height="58" rx="10" fill="#450a0a" stroke="#fb7185" strokeWidth="2" />
                      <text x={b.x + 96} y={b.y + 26} textAnchor="middle" fill="#fecdd3" fontSize="11.2" fontWeight="800">
                        {b.t}
                      </text>
                      <text x={b.x + 96} y={b.y + 44} textAnchor="middle" fill="#fda4af" fontSize="9.6">
                        {b.s}
                      </text>
                    </g>
                  ))}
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
