"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface BalanceStep {
  id: number;
  tag: string;
  title: string;
  body: string;
  stageCaption: string;
  cH4: number;
  o2: number;
  co2: number;
  h2o: number;
  highlight: "none" | "c" | "h" | "o" | "all";
}

const STEPS: BalanceStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · সঠিক সংকেত লেখো",
    title: "প্রথমে সঠিক সংকেত লিখে দুপাশের পরমাণু গুনে নাও",
    body: "উদাহরণ: মিথেন পোড়ালে CO₂ ও H₂O হয় → CH₄ + O₂ → CO₂ + H₂O। মনে রেখো, এরপর সংকেতের নিচের ছোট সংখ্যা (পাদসংখ্যা) আর কখনো বদলাবে না — শুধু বাম সামনে সহগ বসাবে!",
    stageCaption: "শুরুতে: C (১ = ১), কিন্তু H (৪ ≠ ২) এবং O (২ ≠ ৩) অসমান!",
    cH4: 1,
    o2: 1,
    co2: 1,
    h2o: 1,
    highlight: "none",
  },
  {
    id: 1,
    tag: "ধাপ ২ · জটিল যৌগ দিয়ে শুরু",
    title: "সবচেয়ে জটিল যৌগ (CH₄) দেখে আগে ধাতু/অধাতু (C) মেলাও",
    body: "যে যৌগে পরমাণুর সংখ্যা সবচেয়ে বেশি (এখানে CH₄ — ৫টি পরমাণু!), সেটি দিয়ে শুরু করো। মিলানোর সহজ ক্রম: ধাতু → অধাতু → H → O। দেখো, C বামে ১টি ও ডানেও CO₂-তে ১টি — সমান!",
    stageCaption: "CH₄ ও CO₂-এর কার্বন (C) আগে থেকেই সমান (১ = ১)!",
    cH4: 1,
    o2: 1,
    co2: 1,
    h2o: 1,
    highlight: "c",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · হাইড্রোজেন (H) মেলাও",
    title: "বামে ৪টি H — তাই H₂O-এর সামনে সহগ ‘2’ বসাও!",
    body: "CH₄-এ হাইড্রোজেন আছে ৪টি, কিন্তু ডান পাশে H₂O-তে মাত্র ২টি! তাই H₂O-এর সামনে বড় করে 2 বসালে ডানে হবে 2 × 2 = ৪টি হাইড্রোজেন (ভুল করেও H₄O লিখো না!)।",
    stageCaption: "CH₄ + O₂ → CO₂ + 2H₂O (H এখন ৪ = ৪ সমান ✓)!",
    cH4: 1,
    o2: 1,
    co2: 1,
    h2o: 2,
    highlight: "h",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · শেষে মুক্ত মৌল (O₂) মেলাও",
    title: "ডানে মোট ৪টি O — তাই O₂-এর সামনে ‘2’ বসাও!",
    body: "মুক্ত মৌল (যেমন O₂, H₂, Fe) একদম শেষে মেলালে অন্য কোনো সংখ্যা নষ্ট হয় না! ডান পাশে CO₂-এ ২টি ও 2H₂O-তে ২টি = মোট ৪টি অক্সিজেন। তাই বামে O₂-এর সামনে 2 বসালেই O হবে 2 × 2 = ৪টি!",
    stageCaption: "CH₄ + 2O₂ → CO₂ + 2H₂O (O এখন ৪ = ৪ সমান ✓)!",
    cH4: 1,
    o2: 2,
    co2: 1,
    h2o: 2,
    highlight: "o",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · যাচাই ও ভগ্নাংশ ট্রিক",
    title: "সবগুলো গুনে যাচাই করো (ভগ্নাংশ এলে পূর্ণসংখ্যায় গুণ!)",
    body: "চূড়ান্ত যাচাই: C (১ = ১ ✓), H (৪ = ৪ ✓), O (৪ = ৪ ✓) — সমীকরণ সম্পূর্ণ সমতাকৃত! আর যদি কখনো গুনতে গিয়ে ভগ্নাংশ আসে (যেমন 2Fe + (3/2)O₂ → Fe₂O₃), তবে পুরো সমীকরণকে 2 দিয়ে গুণ করে 4Fe + 3O₂ → 2Fe₂O₃ বানিয়ে নেবে!",
    stageCaption: "সমতাকৃত: CH₄ + 2O₂ → CO₂ + 2H₂O (ভরের সংরক্ষণ সূত্র ✓)!",
    cH4: 1,
    o2: 2,
    co2: 1,
    h2o: 2,
    highlight: "all",
  },
];

export function EquationBalancingScrollStory() {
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
      gsap.fromTo(
        ".eqb-card",
        { opacity: 0.45 },
        { opacity: 1, duration: 0.4, ease: "power2.out" }
      );
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const leftC = step.cH4;
  const rightC = step.co2;
  const leftH = step.cH4 * 4;
  const rightH = step.h2o * 2;
  const leftO = step.o2 * 2;
  const rightO = step.co2 * 2 + step.h2o;

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling method cards */}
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
                GSAP অ্যানিমেশন · সমতাকরণ পদ্ধতি · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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
              aria-label={`সমতাকরণ ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <g className="eqb-card">
                {/* Equation Display */}
                <rect
                  x={26}
                  y={24}
                  width={418}
                  height={64}
                  rx={14}
                  fill="rgba(30,41,59,0.75)"
                  stroke={step.highlight === "all" ? "#34d399" : "#475569"}
                  strokeWidth={step.highlight === "all" ? 2.4 : 1.5}
                />

                <text x={235} y={64} textAnchor="middle" fontSize="22" fontWeight="800" fill="#fff">
                  <tspan fill={step.highlight === "c" ? "#a78bfa" : "#fff"}>CH₄</tspan>
                  <tspan fill="#94a3b8"> + </tspan>
                  <tspan fill={step.highlight === "o" ? "#fde047" : "#fb7185"}>
                    {step.o2 > 1 ? step.o2 : ""}
                  </tspan>
                  <tspan fill="#fb7185">O₂</tspan>
                  <tspan fill="#fbbf24"> → </tspan>
                  <tspan fill={step.highlight === "c" ? "#a78bfa" : "#fff"}>CO₂</tspan>
                  <tspan fill="#94a3b8"> + </tspan>
                  <tspan fill={step.highlight === "h" ? "#fde047" : "#38bdf8"}>
                    {step.h2o > 1 ? step.h2o : ""}
                  </tspan>
                  <tspan fill="#38bdf8">H₂O</tspan>
                </text>

                {/* Live Atom Balance Counters (3 tiles: C, H, O) */}
                {[
                  { symbol: "C", left: leftC, right: rightC, x: 30, color: "#a78bfa", focus: step.highlight === "c" },
                  { symbol: "H", left: leftH, right: rightH, x: 174, color: "#38bdf8", focus: step.highlight === "h" },
                  { symbol: "O", left: leftO, right: rightO, x: 318, color: "#fb7185", focus: step.highlight === "o" },
                ].map((row) => {
                  const ok = row.left === row.right;
                  return (
                    <g key={row.symbol}>
                      <rect
                        x={row.x}
                        y={108}
                        width={122}
                        height={66}
                        rx={12}
                        fill={ok ? "rgba(16,185,129,0.16)" : "rgba(245,158,11,0.14)"}
                        stroke={row.focus ? "#fde047" : ok ? "#34d399" : "#f59e0b"}
                        strokeWidth={row.focus ? 2.6 : 1.5}
                      />
                      <text x={row.x + 61} y={130} textAnchor="middle" fontSize="15" fontWeight="800" fill={row.color}>
                        {row.symbol}
                      </text>
                      <text x={row.x + 61} y={150} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                        বামে {toBanglaDigits(row.left)} {ok ? "=" : "≠"} ডানে {toBanglaDigits(row.right)}
                      </text>
                      <text x={row.x + 61} y={166} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={ok ? "#6ee7b7" : "#fcd34d"}>
                        {ok ? "✓ সমান!" : "✕ অসমান"}
                      </text>
                    </g>
                  );
                })}

                {/* Fraction trick note on Step 5 */}
                <text x={235} y={202} textAnchor="middle" fontSize="10" fill={step.highlight === "all" ? "#6ee7b7" : "#94a3b8"}>
                  {step.highlight === "all"
                    ? "ভগ্নাংশ ট্রিক: 2Fe + (3/2)O₂ → Fe₂O₃  (×2)  ⇒  4Fe + 3O₂ → 2Fe₂O₃!"
                    : "সোনালি ক্রম: ধাতু → অধাতু → H → O (সংকেতের নিচের সংখ্যা কখনো বদলাবে না!)"}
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
