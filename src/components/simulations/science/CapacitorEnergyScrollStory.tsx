"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface EnergyStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: EnergyStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "শক্তির অবস্থান",
    title: "ধারকে বৈদ্যুতিক শক্তি কোথায় জমা থাকে?",
    body: (
      <>
        ব্যাটারি যখন প্রথম ইলেকট্রনকে পাত A থেকে পাত B-তে পাঠায়, তখন কোনো বাধা
        থাকে না। কিন্তু একবার চার্জ জমা হলে পরের ইলেকট্রনগুলোকে পাত B-এর{" "}
        <strong>বিকর্ষণ বলের বিরুদ্ধে</strong> ঠেলে পাঠাতে কাজ (<strong>W</strong>)
        করতে হয়। এই পুরো কৃতকাজই দুই পাতের মাঝের{" "}
        <strong>সুষম তড়িৎ ক্ষেত্রে (E)</strong> স্থিতিশক্তি হিসেবে জমা থাকে।
      </>
    ),
    caption:
      "চার্জ জমানোর সময় কৃতকাজ W দুই পাতের মধ্যবর্তী তড়িৎ ক্ষেত্রে শক্তি (U) হিসেবে সঞ্চিত থাকে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "½ কোথা থেকে এলো?",
    title: "Q বনাম V গ্রাফের ক্ষেত্রফল: U = ½QV = ½CV²",
    body: (
      <>
        ধারক চার্জ করার শুরুতে বিভব থাকে <strong>0</strong>, আর শেষে হয়{" "}
        <strong>V</strong>। তাই গড় বিভব{" "}
        <span className="font-mono text-[0.92em]">V_avg = (0 + V) / 2 = ½V</span>!
        গাণিতিকভাবে <strong>Q বনাম V সরলরেখার নিচের ত্রিভুজের ক্ষেত্রফলই</strong>{" "}
        মোট সঞ্চিত শক্তি: <span className="font-mono text-[0.92em]">U = ½ × ভূমি × উচ্চতা = ½ QV</span>।
        এখানে <span className="font-mono text-[0.92em]">Q = CV</span> বসালে পাই{" "}
        <strong>U = ½CV² = Q² / 2C</strong>।
      </>
    ),
    caption:
      "বাকি ½QV শক্তি চার্জিং-এর সময় তার ও অভ্যন্তরীণ রোধে তাপ হিসেবে খরচ হয় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ডিসচার্জিং",
    title: "ক্যামেরা ফ্ল্যাশ: মুহূর্তের মধ্যে পুরো শক্তি ছেড়ে দেওয়া!",
    body: (
      <>
        ব্যাটারি খুলে ধারকের দুই পাতের মাঝে একটি{" "}
        <strong>বাল্ব, LED বা ক্যামেরার ফ্ল্যাশ টিউব</strong> যুক্ত করলে পাত B-এ
        জমে থাকা অতিরিক্ত ইলেকট্রন ঝড়ের বেগে পাত A-তে ফিরে আসে। ব্যাটারি ধীরে
        ধীরে শক্তি দেয়, কিন্তু ধারক <strong>এক পলকে</strong> সঞ্চিত শক্তি ছেড়ে
        তীব্র আলো জ্বালাতে পারে — এই কারণেই ক্যামেরা ফ্ল্যাশ ও ডিফিব্রিলেটরে
        ধারক অপরিহার্য!
      </>
    ),
    caption:
      "ডিসচার্জিং: ইলেকট্রন B পাত → বাল্ব/ফ্ল্যাশ → A পাত; মুহূর্তেই তীব্র শক্তি নির্গমন ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ স্লাইডার",
    title: "ভোল্টেজ দ্বিগুণ করলে শক্তি ৪ গুণ হয়! (U ∝ V²)",
    body: (
      <>
        ওপরের স্লাইডার দিয়ে ধারকত্ব (<strong>C</strong>) ও ভোল্টেজ (
        <strong>V</strong>) বদলে দেখো! ধারকত্ব <strong>C</strong> দ্বিগুণ করলে
        শক্তি <strong>২ গুণ</strong> হয়, কিন্তু ভোল্টেজ <strong>V</strong>{" "}
        দ্বিগুণ করলে শক্তি সরাসরি <strong>৪ গুণ (2² = 4)</strong> হয়ে যায়! তাই
        উচ্চ ভোল্টেজের বড় ক্যাপাসিটর কখনোই অসাবধানতায় স্পর্শ করা উচিত নয়।
      </>
    ),
    caption:
      "U = ½CV² · C দ্বিগুণ ⇒ U দ্বিগুণ; V দ্বিগুণ ⇒ U চার গুণ (বর্গীয় বৃদ্ধি!) ✓",
  },
];

export function CapacitorEnergyScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [capUf, setCapUf] = useState<number>(100);
  const [volt, setVolt] = useState<number>(12);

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
        const pulse = root.querySelector<SVGRectElement>(".ce-field-glow");
        if (!pulse) return;
        tlRef.current = gsap
          .timeline({ repeat: -1, yoyo: true })
          .fromTo(
            pulse,
            { opacity: 0.2 },
            { opacity: 0.55, duration: 1.4, ease: "sine.inOut" }
          );
      } else if (activeStep === 2) {
        // Electrons rushing from right plate B (274) -> top wire -> flash bulb (235, 48) -> left plate A (196)
        const eDots = root.querySelectorAll<SVGCircleElement>(".ce-dis-e");
        const glow = root.querySelector<SVGCircleElement>(".ce-flash-glow");
        const pts: Array<[number, number]> = [
          [274, 146],
          [356, 146],
          [356, 56],
          [114, 56],
          [114, 146],
          [196, 146],
        ];
        const segLens: number[] = [];
        let totalLen = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const len = Math.hypot(
            pts[i + 1][0] - pts[i][0],
            pts[i + 1][1] - pts[i][1]
          );
          segLens.push(len);
          totalLen += len;
        }
        function posAt(u: number): [number, number] {
          let d = u * totalLen;
          for (let i = 0; i < segLens.length; i++) {
            if (d <= segLens[i] || i === segLens.length - 1) {
              const f = segLens[i] > 0 ? d / segLens[i] : 0;
              return [
                pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
                pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
              ];
            }
            d -= segLens[i];
          }
          return pts[pts.length - 1];
        }

        const sim = { t: 0 };
        const tl = gsap.timeline({ repeat: -1 });
        tl.to(sim, {
          t: 1,
          duration: 2.0,
          ease: "none",
          onUpdate: () => {
            eDots.forEach((dot, i) => {
              const u = (sim.t + i / eDots.length) % 1;
              const [cx, cy] = posAt(u);
              dot.setAttribute("cx", cx.toFixed(1));
              dot.setAttribute("cy", cy.toFixed(1));
            });
          },
        });
        if (glow) {
          gsap.fromTo(
            glow,
            { opacity: 0.25 },
            {
              opacity: 0.9,
              duration: 0.55,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }
          );
        }
        tlRef.current = tl;
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  // Energy U = 0.5 * C * V^2 (in millijoules: C in µF -> 1e-6 * 1e3 = 1e-3)
  const energyMj = 0.5 * capUf * volt * volt * 1e-3;
  const chargeMc = capUf * volt * 1e-3; // mC
  const maxRefMj = 0.5 * 200 * 24 * 24 * 1e-3; // 57.6 mJ
  const barRatio = Math.min(1, energyMj / maxRefMj);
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
      data-capacitor-energy-story="true"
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
                    "font-mono text-[10px] font-semibold transition-colors duration-300",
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
                অ্যানিমেশন · ধারকে সঞ্চিত শক্তি (U)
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

          {activeStep === 3 && (
            <div className="mb-2 grid grid-cols-1 gap-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2 sm:mb-3 sm:grid-cols-2 sm:px-3">
              <label className="flex flex-col gap-1 text-[10.5px] font-semibold text-foreground sm:text-[11px]">
                <span className="flex justify-between">
                  <span>ধারকত্ব (C)</span>
                  <span className="font-mono text-accent">
                    {toBanglaDigits(capUf)} µF
                  </span>
                </span>
                <input
                  type="range"
                  min={10}
                  max={200}
                  step={10}
                  value={capUf}
                  onChange={(e) => setCapUf(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-accent"
                />
              </label>
              <label className="flex flex-col gap-1 text-[10.5px] font-semibold text-foreground sm:text-[11px]">
                <span className="flex justify-between">
                  <span>ভোল্টেজ (V)</span>
                  <span className="font-mono text-accent">
                    {toBanglaDigits(volt)} V
                  </span>
                </span>
                <input
                  type="range"
                  min={2}
                  max={24}
                  step={2}
                  value={volt}
                  onChange={(e) => setVolt(Number(e.target.value))}
                  className="h-1.5 w-full cursor-pointer accent-accent"
                />
              </label>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="ধারকে সঞ্চিত শক্তি, Q-V গ্রাফের ক্ষেত্রফল এবং ডিসচার্জিং সিমুলেশন"
            >
              <defs>
                <filter
                  id="ceGlow"
                  x="-60%"
                  y="-60%"
                  width="220%"
                  height="220%"
                >
                  <feGaussianBlur stdDeviation="2.5" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="ceFieldGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#fde047" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Step 0: Energy stored in the electric field */}
              {activeStep === 0 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    দুই পাতের মধ্যবর্তী তড়িৎ ক্ষেত্রেই শক্তি (U) জমা থাকে!
                  </text>

                  {/* Glowing energy field region */}
                  <rect
                    className="ce-field-glow"
                    x="148"
                    y="54"
                    width="174"
                    height="112"
                    rx="6"
                    fill="url(#ceFieldGrad)"
                  />

                  {/* Field lines */}
                  {[70, 90, 110, 130, 150].map((y) => (
                    <line
                      key={y}
                      x1="154"
                      y1={y}
                      x2="314"
                      y2={y}
                      stroke="#fde047"
                      strokeWidth="1.4"
                      strokeDasharray="5 3"
                    />
                  ))}

                  {/* Center label */}
                  <rect
                    x="176"
                    y="92"
                    width="118"
                    height="36"
                    rx="10"
                    fill="#0f172a"
                    fillOpacity="0.88"
                    stroke="#fde047"
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y="108"
                    textAnchor="middle"
                    fill="#fef08a"
                    fontSize="10.2"
                    fontWeight="800"
                  >
                    তড়িৎ ক্ষেত্র E
                  </text>
                  <text
                    x="235"
                    y="121"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="8.8"
                  >
                    সঞ্চিত শক্তি = U
                  </text>

                  {/* Plates */}
                  <rect
                    x="128"
                    y="50"
                    width="20"
                    height="120"
                    rx="3"
                    fill="#e11d48"
                    stroke="#ffe4e6"
                    strokeWidth="1.4"
                  />
                  <text
                    x="138"
                    y="115"
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="13"
                    fontWeight="800"
                  >
                    +Q
                  </text>
                  <rect
                    x="322"
                    y="50"
                    width="20"
                    height="120"
                    rx="3"
                    fill="#0284c7"
                    stroke="#bae6fd"
                    strokeWidth="1.4"
                  />
                  <text
                    x="332"
                    y="115"
                    textAnchor="middle"
                    fill="#fff"
                    fontSize="13"
                    fontWeight="800"
                  >
                    −Q
                  </text>

                  <rect
                    x="80"
                    y="184"
                    width="310"
                    height="26"
                    rx="8"
                    fill="#0f172a"
                    stroke="#4ade80"
                    strokeWidth="1.1"
                  />
                  <text
                    x="235"
                    y="201"
                    textAnchor="middle"
                    fill="#bbf7d0"
                    fontSize="10"
                    fontWeight="700"
                  >
                    চার্জ জমাতে কৃতকাজ W ⇒ স্থিতিশক্তি U = W (একক: জুল, J)
                  </text>
                </g>
              )}

              {/* Step 1: Q vs V triangle area graph */}
              {activeStep === 1 && (
                <g>
                  <text
                    x="235"
                    y="22"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    Q–V গ্রাফের নিচের ত্রিভুজের ক্ষেত্রফলই সঞ্চিত শক্তি U!
                  </text>

                  {/* Axes */}
                  <line
                    x1="82"
                    y1="176"
                    x2="296"
                    y2="176"
                    stroke="#cbd5e1"
                    strokeWidth="1.8"
                  />
                  <line
                    x1="82"
                    y1="176"
                    x2="82"
                    y2="46"
                    stroke="#cbd5e1"
                    strokeWidth="1.8"
                  />

                  {/* Filled triangle area */}
                  <polygon
                    points="82,176 262,176 262,64"
                    fill="#38bdf8"
                    fillOpacity="0.32"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                  />
                  {/* Line Q = CV */}
                  <line
                    x1="82"
                    y1="176"
                    x2="262"
                    y2="64"
                    stroke="#fde047"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="262" cy="64" r="4.5" fill="#fde047" />

                  {/* Dashed projection */}
                  <line
                    x1="82"
                    y1="64"
                    x2="262"
                    y2="64"
                    stroke="#94a3b8"
                    strokeDasharray="4 3"
                    strokeWidth="1"
                  />

                  {/* Labels */}
                  <text
                    x="74"
                    y="68"
                    textAnchor="end"
                    fill="#e2e8f0"
                    fontSize="10"
                    fontWeight="700"
                  >
                    V
                  </text>
                  <text
                    x="74"
                    y="179"
                    textAnchor="end"
                    fill="#94a3b8"
                    fontSize="10"
                  >
                    0
                  </text>
                  <text
                    x="62"
                    y="48"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="9.8"
                    fontWeight="700"
                  >
                    বিভব (V)
                  </text>
                  <text
                    x="262"
                    y="194"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                    fontWeight="700"
                  >
                    Q
                  </text>
                  <text
                    x="172"
                    y="208"
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="9.8"
                    fontWeight="700"
                  >
                    চার্জ (Q)
                  </text>
                  <text
                    x="206"
                    y="148"
                    textAnchor="middle"
                    fill="#e0f2fe"
                    fontSize="11"
                    fontWeight="800"
                  >
                    ক্ষেত্রফল = ½QV
                  </text>
                  <text
                    x="166"
                    y="108"
                    textAnchor="middle"
                    fill="#fef08a"
                    fontSize="9.2"
                    fontWeight="700"
                    transform="rotate(-31, 166, 108)"
                  >
                    V = Q / C
                  </text>

                  {/* Three equivalent formulas card */}
                  <rect
                    x="306"
                    y="56"
                    width="144"
                    height="120"
                    rx="12"
                    fill="#0f172a"
                    stroke="#4ade80"
                    strokeWidth="1.2"
                  />
                  <text
                    x="378"
                    y="78"
                    textAnchor="middle"
                    fill="#86efac"
                    fontSize="10.2"
                    fontWeight="700"
                  >
                    ৩টি সমতুল্য সূত্র
                  </text>
                  <text
                    x="378"
                    y="104"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="12"
                    fontWeight="800"
                  >
                    U = ½ QV
                  </text>
                  <text
                    x="378"
                    y="130"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="12"
                    fontWeight="800"
                  >
                    U = ½ CV²
                  </text>
                  <text
                    x="378"
                    y="156"
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="12"
                    fontWeight="800"
                  >
                    U = Q² / 2C
                  </text>
                </g>
              )}

              {/* Step 2: Discharging into camera flash / bulb */}
              {activeStep === 2 && (
                <g>
                  <text
                    x="235"
                    y="22"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    ডিসচার্জিং: জমে থাকা চার্জ এক পলকে ফ্ল্যাশ জ্বালায়!
                  </text>

                  {/* Wire loop */}
                  <polyline
                    points="196,146 114,146 114,56 356,56 356,146 274,146"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="4.5"
                    strokeLinejoin="round"
                  />

                  {/* Flash bulb glow at top center */}
                  <circle
                    className="ce-flash-glow"
                    cx="235"
                    cy="56"
                    r="32"
                    fill="#fde047"
                    fillOpacity="0.45"
                  />
                  <circle
                    cx="235"
                    cy="56"
                    r="16"
                    fill="#fef08a"
                    stroke="#f59e0b"
                    strokeWidth="2.2"
                  />
                  <text
                    x="235"
                    y="60"
                    textAnchor="middle"
                    fill="#78350f"
                    fontSize="8.5"
                    fontWeight="800"
                  >
                    FLASH
                  </text>

                  {/* Capacitor plates */}
                  <rect
                    x="188"
                    y="114"
                    width="16"
                    height="64"
                    rx="3"
                    fill="#e11d48"
                    stroke="#ffe4e6"
                    strokeWidth="1.3"
                  />
                  <text
                    x="174"
                    y="150"
                    textAnchor="end"
                    fill="#fda4af"
                    fontSize="10"
                    fontWeight="700"
                  >
                    +Q
                  </text>

                  <rect
                    x="266"
                    y="114"
                    width="16"
                    height="64"
                    rx="3"
                    fill="#0284c7"
                    stroke="#bae6fd"
                    strokeWidth="1.3"
                  />
                  <text
                    x="296"
                    y="150"
                    fill="#7dd3fc"
                    fontSize="10"
                    fontWeight="700"
                  >
                    −Q
                  </text>

                  {/* Fast electrons returning from B to A through bulb */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <circle
                      key={i}
                      className="ce-dis-e"
                      r="5"
                      fill="#38bdf8"
                      stroke="#e0f2fe"
                      strokeWidth="1"
                      filter="url(#ceGlow)"
                    />
                  ))}

                  <rect
                    x="62"
                    y="190"
                    width="346"
                    height="26"
                    rx="8"
                    fill="#0f172a"
                    stroke="#fde047"
                    strokeWidth="1.1"
                  />
                  <text
                    x="235"
                    y="207"
                    textAnchor="middle"
                    fill="#fef08a"
                    fontSize="10"
                    fontWeight="700"
                  >
                    ইলেকট্রন প্রবাহ: − পাত → ফ্ল্যাশ টিউব → + পাত (ক্ষণিকের উজ্জ্বল আলো!)
                  </text>
                </g>
              )}

              {/* Step 3: Live energy slider visualizer */}
              {activeStep === 3 && (
                <g>
                  <text
                    x="235"
                    y="24"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    লাইভ হিসাব: U = ½CV² (V দ্বিগুণ ⇒ U চার গুণ!)
                  </text>

                  {/* Numeric summary boxes */}
                  <rect
                    x="24"
                    y="46"
                    width="132"
                    height="56"
                    rx="10"
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                  />
                  <text
                    x="90"
                    y="66"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    মোট চার্জ (Q = CV)
                  </text>
                  <text
                    x="90"
                    y="88"
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="14"
                    fontWeight="800"
                  >
                    {toBanglaDigits(chargeMc.toFixed(2))} mC
                  </text>

                  <rect
                    x="169"
                    y="46"
                    width="132"
                    height="56"
                    rx="10"
                    fill="#0f172a"
                    stroke="#fde047"
                    strokeWidth="1.2"
                  />
                  <text
                    x="235"
                    y="66"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    ভোল্টেজের বর্গ (V²)
                  </text>
                  <text
                    x="235"
                    y="88"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="14"
                    fontWeight="800"
                  >
                    {toBanglaDigits(volt * volt)} V²
                  </text>

                  <rect
                    x="314"
                    y="46"
                    width="132"
                    height="56"
                    rx="10"
                    fill="#14532d"
                    stroke="#4ade80"
                    strokeWidth="1.4"
                  />
                  <text
                    x="380"
                    y="66"
                    textAnchor="middle"
                    fill="#bbf7d0"
                    fontSize="9.5"
                    fontWeight="700"
                  >
                    সঞ্চিত শক্তি (U)
                  </text>
                  <text
                    x="380"
                    y="88"
                    textAnchor="middle"
                    fill="#4ade80"
                    fontSize="14"
                    fontWeight="800"
                  >
                    {toBanglaDigits(energyMj.toFixed(2))} mJ
                  </text>

                  {/* Energy bar */}
                  <text
                    x="26"
                    y="134"
                    fill="#cbd5e1"
                    fontSize="10"
                    fontWeight="700"
                  >
                    শক্তির স্তর (সর্বোচ্চ ৫৭.৬ mJ-এর সাপেক্ষে):
                  </text>
                  <rect
                    x="26"
                    y="144"
                    width="418"
                    height="24"
                    rx="8"
                    fill="#1e293b"
                    stroke="#475569"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="28"
                    y="146"
                    width={Math.max(8, barRatio * 414)}
                    height="20"
                    rx="6"
                    fill="#22c55e"
                  />
                  <text
                    x="235"
                    y="160"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="10"
                    fontWeight="800"
                  >
                    {toBanglaDigits((barRatio * 100).toFixed(1))}% পূর্ণ
                  </text>

                  <text
                    x="235"
                    y="198"
                    textAnchor="middle"
                    fill="#bae6fd"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {`U = ½ × (${toBanglaDigits(capUf)}×10⁻⁶ F) × (${toBanglaDigits(volt)} V)² = ${toBanglaDigits(energyMj.toFixed(2))} mJ`}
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
