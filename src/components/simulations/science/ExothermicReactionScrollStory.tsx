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
    title: "বিক্রিয়ক অণুগুলো সাধারণ অবস্থায় থাকে — কিন্তু এদের ভেতরে বেশি শক্তি জমা!",
    body: "ধরো পাত্রে পোড়াচুন (CaO) ও পানি (25°C) নেওয়া হয়েছে (অথবা বদ্ধ প্রকোষ্ঠে N₂ ও 3H₂ গ্যাস)। শুরুতে এদের স্থিতিশক্তি E₁ অনেক উপরে থাকে — অর্থাৎ এরা উৎপাদের চেয়ে বেশি শক্তিশালী স্তরে অবস্থান করে।",
    stageCaption: "শুরুতে পাত্র সাধারণ তাপমাত্রায় (25°C) এবং শক্তি-রেখায় বলটি উপরের E₁ স্তরে আছে।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · ভুল ধারণা ভাঙো",
    title: "পুরোনো বন্ধন ভাঙতে শুরুতে সামান্য তাপ শোষিত হয়!",
    body: "অনেকে ভাবে তাপোৎপাদী বিক্রিয়ায় শুধুই তাপ বেরোয় — মোটেও না! নতুন কিছু বানানোর আগে পুরোনো বন্ধন ভাঙতে হবে, আর বন্ধন ভাঙতে সবসময়ই অল্প শক্তি/তাপ বাইরে থেকে শোষিত হয় (+)। তাই বলটি সামান্য উঠে শক্তি-পাহাড়ের চূড়ায় (Eₐ) পৌঁছায়।",
    stageCaption: "নীল ড্যাশড তীর: পুরোনো বন্ধন ভাঙতে সামান্য শক্তি ভেতরে নেওয়া হচ্ছে।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · নতুন বন্ধন ও তাপ মুক্ত!",
    title: "নতুন শক্তিশালী বন্ধন গড়তেই প্রচুর তাপ বাইরে ছড়িয়ে পড়ে!",
    body: "ভাঙনের পর পরমাণুগুলো নতুন ও অনেক স্থিতিশীল বন্ধন (যেমন Ca(OH)₂ বা ৬টি N–H বন্ধন) গড়ে জোড়া লাগে। এতে ভাঙতে যা লেগেছিল, তার চেয়ে অনেক বেশি শক্তি তাপ হিসেবে পরিবেশে মুক্ত হয়! ফলে বলটি E₁-এর অনেক নিচে E₂ স্তরে নেমে আসে।",
    stageCaption: "লাল-কমলা তীর: নতুন বন্ধন গঠনের ফলে বাড়তি শক্তি চারপাশে ছড়িয়ে পড়ছে!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · থার্মোমিটারে প্রভাব",
    title: "মুক্ত তাপ পাত্র ও চারপাশকে গরম করে দেয় (25°C → 58°C)!",
    body: "বিক্রিয়া থেকে বেরিয়ে আসা এই বাড়তি তাপ দ্রবণ ও পাত্রের দেয়ালে ছড়িয়ে পড়ে। তাই চুনে পানি ঢাললে পাত্র ভীষণ গরম হয়ে যায় এবং থার্মোমিটারের পারদ দ্রুত 25°C থেকে 58°C-এ উঠে যায়!",
    stageCaption: "পরিবেশে তাপ ছাড়ার কারণে পাত্র ও থার্মোমিটার উভয়েই উষ্ণ হয়ে ওঠে।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ΔH-এর চিহ্ন ও পাঠ্যবই",
    title: "E₂ < E₁ হওয়ায় ΔH হয় ঋণাত্মক (−) — যেমন N₂ + 3H₂ ⇌ 2NH₃; ΔH = −92 kJ!",
    body: "হিসাব করে দেখো: N≡N ও ৩টি H–H ভাঙতে লাগে প্রায় 2253 kJ, আর ৬টি N–H গড়তে মুক্ত হয় প্রায় 2346 kJ! তাই ΔH = 2253 − 2346 ≈ −93 kJ (পাঠ্যবইয়ে −92 kJ)। মনে রেখো, “−” চিহ্ন মানে সিস্টেম থেকে তাপ বাইরে পরিবেশে বেরিয়েছে — তাই সমীকরণের ডান পাশে লিখলে হয় “+ 92 kJ”!",
    stageCaption: "বিক্রিয়ক (E₁) > উৎপাদ (E₂) ⇒ ΔH ঋণাত্মক (−) = তাপোৎপাদী বিক্রিয়া!",
  },
];

export function ExothermicReactionScrollStory() {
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
      const ball = ".exo-s-ball";
      const dhGroup = ".exo-s-dh";
      const inArrows = ".exo-s-in-arrows";
      const outArrows = ".exo-s-out-arrows";
      const glow = ".exo-s-glow";
      const mercury = ".exo-s-mercury";
      const mols = ".exo-s-mol";

      const targetBall =
        activeStep === 0
          ? { cx: 278, cy: 80 }
          : activeStep === 1
            ? { cx: 340, cy: 46 }
            : { cx: 402, cy: 144 };

      const targetMercury =
        activeStep === 0
          ? { y: 102, h: 36 }
          : activeStep === 1
            ? { y: 106, h: 32 }
            : activeStep === 2
              ? { y: 74, h: 64 }
              : { y: 54, h: 84 };

      gsap.to(ball, {
        attr: targetBall,
        duration: 0.65,
        ease: "power2.inOut",
      });

      gsap.to(mercury, {
        attr: { y: targetMercury.y, height: targetMercury.h },
        duration: 0.65,
        ease: "power2.out",
      });

      gsap.to(inArrows, {
        opacity: activeStep === 1 ? 1 : 0,
        duration: 0.4,
      });

      gsap.to(outArrows, {
        opacity: activeStep >= 2 ? 1 : 0,
        duration: 0.45,
      });

      gsap.to(glow, {
        opacity: activeStep >= 2 ? 0.95 : activeStep === 1 ? 0.25 : 0,
        duration: 0.55,
      });

      gsap.to(dhGroup, {
        opacity: activeStep >= 2 ? 1 : 0.22,
        duration: 0.45,
      });

      if (activeStep >= 2) {
        gsap.to(mols, {
          y: -6,
          duration: 0.34,
          stagger: 0.05,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const tempVal =
    activeStep === 0 ? 25 : activeStep === 1 ? 23 : activeStep === 2 ? 44 : 58;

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
                GSAP অ্যানিমেশন · তাপোৎপাদী বিক্রিয়া · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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
              viewBox="0 0 470 222"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`তাপোৎপাদী বিক্রিয়ার স্ক্রল অ্যানিমেশন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <defs>
                <radialGradient id="exoStoryGlow" cx="50%" cy="55%" r="50%">
                  <stop offset="0%" stopColor="rgba(249,115,22,0.42)" />
                  <stop offset="70%" stopColor="rgba(239,68,68,0.12)" />
                  <stop offset="100%" stopColor="rgba(239,68,68,0)" />
                </radialGradient>
              </defs>

              {/* Top Banner */}
              <text x={235} y={19} textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep >= 2 ? "#fdba74" : "#e2e8f0"}>
                {activeStep === 0
                  ? "বিক্রিয়ক অবস্থা: CaO + H₂O (25°C) · E₁ স্তরে বেশি শক্তি"
                  : activeStep === 1
                    ? "পুরোনো বন্ধন ভাঙতে সামান্য তাপ শোষিত (+)"
                    : activeStep === 2
                      ? "নতুন বন্ধন গড়তেই প্রচুর তাপ বাইরে বেরোচ্ছে!"
                      : activeStep === 3
                        ? "মুক্ত তাপে বিকার ও থার্মোমিটার গরম (25°C → 58°C!)"
                        : "E₂ < E₁ ⇒ ΔH ঋণাত্মক (−92 kJ for N₂ + 3H₂ ⇌ 2NH₃)"}
              </text>

              {/* Subtle divider between beaker & energy chart */}
              <line x1={224} y1={32} x2={224} y2={178} stroke="#1e293b" strokeWidth={1.5} strokeDasharray="4 4" />

              {/* Left Half: Glow + Beaker + Heat Arrows + Thermometer */}
              <circle className="exo-s-glow" cx={96} cy={112} r={70} fill="url(#exoStoryGlow)" style={{ opacity: 0 }} />

              {/* Inward small blue arrows (Step 2: bond breaking!) */}
              <g className="exo-s-in-arrows" style={{ opacity: 0 }}>
                <path d="M18 110 L46 110" stroke="#38bdf8" strokeWidth={2.4} strokeDasharray="3 2" />
                <polygon points="51,110 43,105 43,115" fill="#38bdf8" />
                <path d="M96 30 L96 58" stroke="#38bdf8" strokeWidth={2.4} strokeDasharray="3 2" />
                <polygon points="96,63 91,55 101,55" fill="#38bdf8" />
                <path d="M170 110 L146 110" stroke="#38bdf8" strokeWidth={2.4} strokeDasharray="3 2" />
                <polygon points="141,110 149,105 149,115" fill="#38bdf8" />
                <text x={96} y={173} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
                  + অল্প শক্তি শোষিত
                </text>
              </g>

              {/* Outward orange-red arrows (Steps 3–5: heat released!) */}
              <g className="exo-s-out-arrows" style={{ opacity: 0 }}>
                <path d="M46 110 L16 110" stroke="#fb923c" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="11,110 20,105 20,115" fill="#fb923c" />
                <path d="M58 64 L36 42" stroke="#f97316" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="32,38 43,41 35,49" fill="#f97316" />
                <path d="M96 60 L96 34" stroke="#ef4444" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="96,29 91,38 101,38" fill="#ef4444" />
                <path d="M134 64 L156 42" stroke="#f97316" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="160,38 157,49 149,41" fill="#f97316" />
                <path d="M146 110 L168 110" stroke="#fb923c" strokeWidth={2.6} strokeLinecap="round" />
                <polygon points="173,110 165,105 165,115" fill="#fb923c" />
                <text x={96} y={173} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fdba74">
                  তাপ বাইরে মুক্ত!
                </text>
              </g>

              {/* Beaker */}
              <path
                d="M52 68 L52 146 Q52 154 60 154 L132 154 Q140 154 140 146 L140 68"
                fill="rgba(15,23,42,0.88)"
                stroke={activeStep >= 2 ? "#fb923c" : "#94a3b8"}
                strokeWidth={2.6}
              />
              <line x1={46} y1={68} x2={58} y2={68} stroke="#cbd5e1" strokeWidth={2.4} />
              <line x1={134} y1={68} x2={146} y2={68} stroke="#cbd5e1" strokeWidth={2.4} />

              {/* Liquid inside beaker */}
              <rect
                x={55}
                y={96}
                width={82}
                height={55}
                rx={6}
                fill={activeStep >= 2 ? "rgba(249,115,22,0.34)" : "rgba(56,189,248,0.22)"}
                style={{ transition: "fill 450ms ease" }}
              />

              {/* Molecules */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle
                  key={i}
                  className="exo-s-mol"
                  cx={69 + (i % 3) * 27}
                  cy={116 + Math.floor(i / 3) * 21}
                  r={6.2}
                  fill={activeStep >= 2 ? (i % 2 === 0 ? "#fb923c" : "#fde047") : i % 2 === 0 ? "#38bdf8" : "#e2e8f0"}
                />
              ))}

              {/* Thermometer */}
              <rect x={184} y={42} width={12} height={96} rx={6} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.6} />
              <circle cx={190} cy={142} r={11} fill="#ef4444" stroke="#fecaca" strokeWidth={1.5} />
              <rect className="exo-s-mercury" x={187} y={102} width={6} height={36} rx={3} fill={activeStep >= 2 ? "#f97316" : "#ef4444"} />
              <text x={190} y={168} textAnchor="middle" fontSize="10" fontWeight="800" fill={activeStep >= 2 ? "#fdba74" : "#e2e8f0"}>
                {toBanglaDigits(tempVal)}°C
              </text>

              {/* Right Half: Energy Level Diagram */}
              <line x1={254} y1={36} x2={254} y2={164} stroke="#64748b" strokeWidth={1.6} />
              <line x1={254} y1={164} x2={450} y2={164} stroke="#64748b" strokeWidth={1.6} />
              <text x={242} y={102} textAnchor="middle" fontSize="8.2" fill="#94a3b8" transform="rotate(-90 242 102)">
                স্থিতিশক্তি (H)
              </text>
              <text x={352} y={177} textAnchor="middle" fontSize="8.3" fill="#94a3b8">
                বিক্রিয়ার অগ্রগতি →
              </text>

              {/* Dashed E₁ line */}
              <line x1={298} y1={80} x2={446} y2={80} stroke="#475569" strokeWidth={1.2} strokeDasharray="3 3" />

              {/* Curve: E₁ (80) -> Peak (46) -> E₂ (144) */}
              <path
                d="M258 80 L298 80 C316 80, 322 46, 340 46 C358 46, 362 144, 382 144 L446 144"
                fill="none"
                stroke="#fb923c"
                strokeWidth={3}
                strokeLinecap="round"
              />

              <text x={278} y={70} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cbd5e1">
                E₁ (বেশি)
              </text>
              <text x={340} y={37} textAnchor="middle" fontSize="8" fontWeight="700" fill="#7dd3fc">
                Eₐ
              </text>
              <text x={402} y={158} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#6ee7b7">
                E₂ (কম)
              </text>

              {/* ΔH Arrow + Pill */}
              <g className="exo-s-dh">
                <line x1={438} y1={83} x2={438} y2={138} stroke="#ef4444" strokeWidth={2.4} />
                <polygon points="438,143 433,134 443,134" fill="#ef4444" />
                <rect x={374} y={100} width={58} height={20} rx={5} fill="#431407" stroke="#fb923c" strokeWidth={1.2} />
                <text x={403} y={113} textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#fed7aa">
                  ΔH &lt; 0
                </text>
              </g>

              {/* Traveling Energy Ball */}
              <circle className="exo-s-ball" cx={278} cy={80} r={6.5} fill="#fde047" stroke="#fffbeb" strokeWidth={1.8} />

              {/* Bottom Bond-Energy Summary Bar */}
              <rect x={20} y={187} width={430} height={27} rx={8} fill={activeStep === 4 ? "rgba(249,115,22,0.16)" : "rgba(30,41,59,0.75)"} stroke={activeStep === 4 ? "#fb923c" : "#334155"} strokeWidth={1.2} />
              <text x={235} y={204} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={activeStep >= 2 ? "#fed7aa" : "#cbd5e1"}>
                {activeStep === 0
                  ? "শুরুতে পুরোনো বন্ধন অক্ষত — বিক্রিয়া ঘটতে হলে আগে ভাঙনের ধাপ পেরোতে হবে।"
                  : activeStep === 1
                    ? "ভাঙতে শোষিত (+) · কিন্তু গড়নের তুলনায় এই শক্তি অনেক কম!"
                    : activeStep === 2
                      ? "নতুন বন্ধন গড়তে মুক্ত (−) > পুরোনো ভাঙতে শোষিত (+) ⇒ বাড়তি তাপ বেরোয়!"
                      : activeStep === 3
                        ? "CaO + H₂O → Ca(OH)₂ (ΔH ≈ −65 kJ/mol): হাত দিলে পাত্র গরম লাগে!"
                        : "N₂+3H₂ ⇌ 2NH₃: ভাঙতে ≈ 2253 kJ − গড়তে ≈ 2346 kJ ⇒ বইয়ে ΔH = −92 kJ"}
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
