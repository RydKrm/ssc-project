"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface BasicStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: BasicStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মূল উপাদান",
    title: "একটি সম্পূর্ণ বৈদ্যুতিক বর্তনীর (Circuit) মূল অংশগুলো",
    body: (
      <>
        বিদ্যুৎ প্রবাহ চলার জন্য যে সম্পূর্ণ বদ্ধ পথ তৈরি করা হয়, তাকেই{" "}
        <strong>বৈদ্যুতিক বর্তনী বা সার্কিট (Electric Circuit)</strong> বলে।
        একটি সাধারণ বর্তনীতে চারটি মূল অংশ থাকে: একটি{" "}
        <strong>উৎস (ব্যাটারি)</strong> যা বিভব পার্থক্য তৈরি করে,{" "}
        <strong>পরিবাহী তার</strong> যা চার্জ বয়ে নিয়ে যায়, একটি{" "}
        <strong>সুইচ</strong> যা পথটি খোলা বা বন্ধ করে, এবং একটি{" "}
        <strong>লোড বা রোধক (যেমন বাল্ব)</strong> যা বিদ্যুৎ শক্তিকে আলো বা
        কাজে রূপান্তর করে!
      </>
    ),
    caption: "ব্যাটারি + পরিবাহী তার + সুইচ + লোড (বাল্ব/রোধক) = একটি সাধারণ বর্তনী।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "খোলা বনাম বন্ধ",
    title: "সুইচ অফ থাকলে খোলা বর্তনী, অন করলে বন্ধ বর্তনী!",
    body: (
      <>
        বর্তনীটির কোথাও যদি পথ কাটা থাকে বা সুইচ <strong>অফ (খোলা)</strong>{" "}
        করা হয়, তবে তাকে <strong>খোলা বর্তনী (Open Circuit)</strong> বলে — বাতাস
        অন্তরক হওয়ায় কোনো বিদ্যুৎ প্রবাহিত হয় না এবং বাল্ব নেভানো থাকে। কিন্তু
        সুইচ <strong>অন (বন্ধ)</strong> করলে তারের পুরো বৃত্তাকার পথটি সম্পূর্ণ
        হয় — একে বলে <strong>বন্ধ বর্তনী (Closed Circuit)</strong>, আর সাথে
        সাথেই বিদ্যুৎ প্রবাহ শুরু হয়ে বাল্ব জ্বলে ওঠে!
      </>
    ),
    caption: "খোলা বর্তনী (সুইচ অফ) ⇒ I = 0 · বন্ধ বর্তনী (সুইচ অন) ⇒ বাল্ব জ্বলে ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "অ্যামিটার ও ভোল্টমিটার",
    title: "প্রবাহ মাপতে অ্যামিটার (শ্রেণিতে), ভোল্টেজ মাপতে ভোল্টমিটার (সমান্তরালে)!",
    body: (
      <>
        বর্তনী বিশ্লেষণের সময় দুটি যন্ত্র খুব কাজে লাগে।{" "}
        <strong>অ্যামিটার (A)</strong> দিয়ে বিদ্যুৎ প্রবাহ মাপা হয় — তাই একে
        সবসময় তারের ভেতর <strong>শ্রেণিতে (Series)</strong> লাগাতে হয় যেন পুরো
        প্রবাহটাই তার ভেতর দিয়ে যায় (এর রোধ খুব কম)। অন্যদিকে{" "}
        <strong>ভোল্টমিটার (V)</strong> দিয়ে দুটি বিন্দুর বিভব পার্থক্য মাপা
        হয় — তাই একে সবসময় বাল্ব বা রোধকের দুই প্রান্তে{" "}
        <strong>সমান্তরালে (Parallel)</strong> লাগাতে হয় (এর রোধ খুব বেশি)।
      </>
    ),
    caption: "অ্যামিটার (A) → শ্রেণি সংযোগ · ভোল্টমিটার (V) → সমান্তরাল সংযোগ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "শর্ট সার্কিট!",
    title: "শর্ট সার্কিট হলে কেন হঠাৎ প্রচুর বিদ্যুৎ ও আগুন ধরে?",
    body: (
      <>
        কোনো কারণে ব্যাটারির ধনাত্মক (+) ও ঋণাত্মক (−) প্রান্ত যদি বাল্ব বা
        রোধককে এড়িয়ে প্রায় <strong>শূন্য রোধের</strong> একটি সরাসরি তার দিয়ে
        জুড়ে যায়, তবে তাকে <strong>শর্ট সার্কিট (Short Circuit)</strong> বলে!
        ওহমের সূত্র (<span className="font-mono text-[0.92em]">I = V/R</span>)
        অনুযায়ী রোধ প্রায় শূন্য হলে বিদ্যুৎ প্রবাহ মুহূর্তেই{" "}
        <strong>অত্যন্ত ভয়ংকর</strong> হয়ে ওঠে — ফলে তার প্রচণ্ড গরম হয়ে
        পুড়ে যেতে ও আগুন লাগতে পারে! (এজন্যই বাসায় <strong>ফিউজ বা সার্কিট
        ব্রেকার</strong> ব্যবহার করা হয়।)
      </>
    ),
    caption: "R ≈ 0 ⇒ প্রবাহ (I) মারাত্মক বেড়ে যায় → তার গরম হয়ে আগুন লাগার ঝুঁকি!",
  },
];

export function CircuitBasicsScrollStory() {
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

      if (activeStep === 1 || activeStep === 2 || activeStep === 3) {
        const dots = root.querySelectorAll<SVGGElement>(".cb-dot");
        const sim = { t: 0 };
        const dur = activeStep === 3 ? 0.9 : 2.6;
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: dur,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              let x = 96;
              let y = 66;
              if (activeStep === 3) {
                // Short circuit loop: bypass bulb through inner shortcut at x=235
                if (p < 0.25) {
                  x = 96 + (p / 0.25) * 139;
                  y = 66;
                } else if (p < 0.5) {
                  x = 235;
                  y = 66 + ((p - 0.25) / 0.25) * 98;
                } else if (p < 0.75) {
                  x = 235 - ((p - 0.5) / 0.25) * 139;
                  y = 164;
                } else {
                  x = 96;
                  y = 164 - ((p - 0.75) / 0.25) * 98;
                }
              } else {
                // Normal outer loop: (96,66)->(374,66)->(374,164)->(96,164)
                if (p < 0.34) {
                  x = 96 + (p / 0.34) * 278;
                  y = 66;
                } else if (p < 0.5) {
                  x = 374;
                  y = 66 + ((p - 0.34) / 0.16) * 98;
                } else if (p < 0.84) {
                  x = 374 - ((p - 0.5) / 0.34) * 278;
                  y = 164;
                } else {
                  x = 96;
                  y = 164 - ((p - 0.84) / 0.16) * 98;
                }
              }
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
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
      data-circuit-basics-story="true"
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
                অ্যানিমেশন · বৈদ্যুতিক বর্তনীর মূল ধারণা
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
              aria-label="বৈদ্যুতিক বর্তনীর মূল উপাদান, খোলা ও বন্ধ বর্তনী, অ্যামিটার ও ভোল্টমিটার সংযোগ এবং শর্ট সার্কিট"
            >
              <text
                x="235"
                y="24"
                textAnchor="middle"
                fill={activeStep === 3 ? "#fca5a5" : "#bae6fd"}
                fontSize="11.2"
                fontWeight="700"
              >
                {activeStep === 0 && "ব্যাটারি + তার + সুইচ + বাল্ব = বৈদ্যুতিক বর্তনী"}
                {activeStep === 1 && "সুইচ অন (বন্ধ বর্তনী) ⇒ বিদ্যুৎ প্রবাহ চালু ✓"}
                {activeStep === 2 && "অ্যামিটার (A) শ্রেণিতে · ভোল্টমিটার (V) সমান্তরালে"}
                {activeStep === 3 && "শর্ট সার্কিট! রোধ ≈ ০ → প্রচণ্ড প্রবাহ ও তাপ!"}
              </text>

              {/* Main wire rectangle */}
              <rect
                x="96"
                y="66"
                width="278"
                height="98"
                rx="8"
                fill="none"
                stroke="#64748b"
                strokeWidth="3.8"
              />

              {/* Battery on left */}
              <rect x="64" y="96" width="64" height="38" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.2" />
              <text x="96" y="114" textAnchor="middle" fill="#fde047" fontSize="10.2" fontWeight="800">ব্যাটারি</text>
              <text x="96" y="126" textAnchor="middle" fill="#fdba74" fontSize="8.8" fontWeight="700">12 V</text>
              <text x="80" y="88" textAnchor="middle" fill="#fb7185" fontSize="12" fontWeight="800">+</text>
              <text x="80" y="149" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="800">−</text>

              {/* Switch on bottom */}
              <rect x="200" y="152" width="70" height="24" fill="#0f172a" />
              <circle cx="212" cy="164" r="4" fill="#cbd5e1" />
              <circle cx="258" cy="164" r="4" fill="#cbd5e1" />
              {activeStep === 0 ? (
                <line x1="212" y1="164" x2="250" y2="146" stroke="#fb7185" strokeWidth="3.2" strokeLinecap="round" />
              ) : (
                <line x1="212" y1="164" x2="258" y2="164" stroke="#4ade80" strokeWidth="3.2" strokeLinecap="round" />
              )}
              <text x="235" y="196" textAnchor="middle" fill={activeStep === 0 ? "#fca5a5" : "#86efac"} fontSize="9.8" fontWeight="700">
                {activeStep === 0 ? "সুইচ অফ (খোলা বর্তনী)" : "সুইচ অন (বন্ধ বর্তনী)"}
              </text>

              {/* Bulb on right */}
              <circle
                cx="374"
                cy="115"
                r="24"
                fill={activeStep === 1 || activeStep === 2 ? "#fef08a" : "#334155"}
                fillOpacity={activeStep === 1 || activeStep === 2 ? "0.32" : "1"}
                stroke={activeStep === 1 || activeStep === 2 ? "#fde047" : "#94a3b8"}
                strokeWidth="2.4"
              />
              <text x="374" y="119" textAnchor="middle" fill={activeStep === 1 || activeStep === 2 ? "#fef08a" : "#cbd5e1"} fontSize="10.2" fontWeight="800">
                বাল্ব
              </text>

              {/* Step 2: Ammeter (series) & Voltmeter (parallel) */}
              {activeStep === 2 && (
                <g>
                  <circle cx="235" cy="66" r="16" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.4" />
                  <text x="235" y="70" textAnchor="middle" fill="#e0f2fe" fontSize="12" fontWeight="800">A</text>
                  <text x="235" y="45" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">অ্যামিটার (শ্রেণিতে)</text>

                  <path d="M 374 86 L 424 86 L 424 144 L 374 144" fill="none" stroke="#a78bfa" strokeWidth="2" />
                  <circle cx="424" cy="115" r="15" fill="#2e1065" stroke="#c4b5fd" strokeWidth="2.4" />
                  <text x="424" y="119" textAnchor="middle" fill="#ede9fe" fontSize="11.5" fontWeight="800">V</text>
                  <text x="424" y="168" textAnchor="middle" fill="#c4b5fd" fontSize="8.6" fontWeight="700">ভোল্টমিটার</text>
                </g>
              )}

              {/* Step 3: Short circuit bypass wire */}
              {activeStep === 3 && (
                <g>
                  <line x1="235" y1="66" x2="235" y2="164" stroke="#ef4444" strokeWidth="4.2" />
                  <text x="284" y="118" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontWeight="800">
                    শর্ট তার (R≈0)
                  </text>
                  <text x="284" y="132" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">
                    বাল্ব বন্ধ! আগুন ঝুঁকি!
                  </text>
                </g>
              )}

              {/* Moving current dots */}
              {activeStep >= 1 &&
                [0, 1, 2, 3, 4].map((i) => (
                  <g key={i} className="cb-dot">
                    <circle r="5.5" fill={activeStep === 3 ? "#ef4444" : "#38bdf8"} />
                    <text y="3" textAnchor="middle" fill={activeStep === 3 ? "#ffffff" : "#082f49"} fontSize="8.5" fontWeight="800">
                      +
                    </text>
                  </g>
                ))}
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
