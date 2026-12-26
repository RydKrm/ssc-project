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
    title: "বিক্রিয়ক অণুগুলো নিচের শক্তি স্তরে (E₁) থাকে — এদের বন্ধন বেশ শক্ত!",
    body: "ধরো বিকারে বেকিং সোডা ও ভিনেগার (25°C) আছে (অথবা বাতাসে থাকা N₂ ও O₂ গ্যাস)। শুরুতে এদের স্থিতিশক্তি E₁ উৎপাদের চেয়ে অনেক কম — তাই নিজেরা সহজে ভেঙে নতুন অণু বানাতে চায় না।",
    stageCaption: "শুরুতে পাত্র সাধারণ তাপমাত্রায় (25°C) এবং শক্তি-রেখায় বলটি নিচের E₁ স্তরে আছে।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · প্রচুর তাপ শোষণ!",
    title: "পুরোনো বন্ধন ভাঙতে পরিবেশ থেকে প্রচুর তাপ ভেতরে টেনে নেয়!",
    body: "শক্ত পুরোনো বন্ধন ভাঙতে প্রচুর শক্তি লাগে। তাই বিক্রিয়াটি চারপাশের দ্রবণ ও পরিবেশ থেকে তাপ শোষণ (+) করে নেয় — দেখো মোটা নীল তীরগুলো বাইরে থেকে ভেতরে ঢুকছে এবং বলটি অনেক উঁচু শক্তি-পাহাড় (Eₐ) পেরোচ্ছে!",
    stageCaption: "মোটা নীল তীর: পরিবেশ থেকে তাপ শুষে নিয়ে পুরোনো বন্ধন ভাঙা হচ্ছে।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · নতুন বন্ধন গঠন",
    title: "নতুন বন্ধন গড়তে সামান্য তাপ ছাড়লেও ঘাটতি মেটে না!",
    body: "নতুন বন্ধন তৈরি হলে অবশ্যই কিছুটা শক্তি ছাড়ে (ছোট হলুদ তীর), কিন্তু শুরুতে যত তাপ শোষিত হয়েছিল তার তুলনায় এটা অনেক কম! তাই বলটি E₁-এ ফিরে না গিয়ে তার অনেক উপরে E₂ স্তরে থামে — অর্থাৎ বাড়তি তাপ উৎপাদের ভেতরে জমা থাকে।",
    stageCaption: "নতুন বন্ধনে অল্প তাপ মুক্ত হলেও নিট ফলাফল: তাপ ভেতরেই শোষিত হয়ে থাকে!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · থার্মোমিটারে প্রভাব",
    title: "দ্রবণ নিজের তাপ খরচ করে ফেলায় পাত্র ঠান্ডা হয়ে যায় (25°C → 16°C)!",
    body: "বেকিং সোডা + ভিনেগার বিক্রিয়ায় যেহেতু দ্রবণ থেকে তাপ টেনে নেওয়া হয়, তাই থার্মোমিটার 25°C থেকে নেমে 16°C-এ চলে আসে এবং গ্লাসটা হাতে ঠান্ডা লাগে! আর N₂ + O₂ ⇌ 2NO ঘটাতে প্রকৃতিতে বজ্রপাতের তীব্র তাপ (~3000°C) প্রয়োজন হয়।",
    stageCaption: "তাপ শোষিত হওয়ায় দ্রবণের তাপমাত্রা কমে গিয়ে পাত্র ঠান্ডা অনুভূত হয়।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ΔH-এর চিহ্ন ও পাঠ্যবই",
    title: "E₂ > E₁ হওয়ায় ΔH হয় ধনাত্মক (+) — যেমন N₂ + O₂ ⇌ 2NO; ΔH = +180 kJ!",
    body: "হিসাব করে দেখো: N≡N ও O=O ভাঙতে লাগে প্রায় 1443 kJ, আর ২টি NO বন্ধন গড়তে মুক্ত হয় প্রায় 1262 kJ! তাই ΔH = 1443 − 1262 ≈ +181 kJ (পাঠ্যবইয়ে +180 kJ)। মনে রেখো, “+” চিহ্ন মানে সিস্টেম পরিবেশ থেকে তাপ গ্রহণ করেছে!",
    stageCaption: "উৎপাদ (E₂) > বিক্রিয়ক (E₁) ⇒ ΔH ধনাত্মক (+) = তাপহারী বিক্রিয়া!",
  },
];

export function EndothermicReactionScrollStory() {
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
      const ball = ".endo-s-ball";
      const dhGroup = ".endo-s-dh";
      const inArrows = ".endo-s-in-arrows";
      const smallOut = ".endo-s-small-out";
      const glow = ".endo-s-glow";
      const mercury = ".endo-s-mercury";
      const mols = ".endo-s-mol";

      const targetBall =
        activeStep === 0
          ? { cx: 278, cy: 144 }
          : activeStep === 1
            ? { cx: 340, cy: 44 }
            : { cx: 402, cy: 82 };

      const targetMercury =
        activeStep === 0
          ? { y: 92, h: 46 }
          : activeStep === 1
            ? { y: 112, h: 26 }
            : activeStep === 2
              ? { y: 118, h: 20 }
              : { y: 120, h: 18 };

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
        opacity: activeStep === 1 ? 1 : activeStep >= 2 ? 0.35 : 0,
        duration: 0.45,
      });

      gsap.to(smallOut, {
        opacity: activeStep === 2 ? 1 : 0,
        duration: 0.4,
      });

      gsap.to(glow, {
        opacity: activeStep >= 1 ? 0.9 : 0,
        duration: 0.55,
      });

      gsap.to(dhGroup, {
        opacity: activeStep >= 1 ? 1 : 0.25,
        duration: 0.45,
      });

      if (activeStep >= 1) {
        gsap.to(mols, {
          y: -10,
          duration: 0.72,
          stagger: 0.08,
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
    activeStep === 0 ? 25 : activeStep === 1 ? 19 : activeStep === 2 ? 17 : 16;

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
                GSAP অ্যানিমেশন · তাপহারী বিক্রিয়া · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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
              aria-label={`তাপহারী বিক্রিয়ার স্ক্রল অ্যানিমেশন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <defs>
                <radialGradient id="endoStoryGlow" cx="50%" cy="55%" r="50%">
                  <stop offset="0%" stopColor="rgba(56,189,248,0.34)" />
                  <stop offset="70%" stopColor="rgba(14,165,233,0.12)" />
                  <stop offset="100%" stopColor="rgba(14,165,233,0)" />
                </radialGradient>
              </defs>

              {/* Top Banner */}
              <text x={235} y={19} textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep >= 1 ? "#7dd3fc" : "#e2e8f0"}>
                {activeStep === 0
                  ? "বিক্রিয়ক অবস্থা: বেকিং সোডা + ভিনেগার (25°C) · E₁ স্তরে কম শক্তি"
                  : activeStep === 1
                    ? "পুরোনো বন্ধন ভাঙতে পরিবেশ থেকে প্রচুর তাপ ভেতরে টানছে!"
                    : activeStep === 2
                      ? "নতুন বন্ধন গড়তে অল্প তাপ ছাড়ে — তবুও নিট তাপ শোষিত!"
                      : activeStep === 3
                        ? "তাপ শোষণের ফলে বিকার ও থার্মোমিটার ঠান্ডা (25°C → 16°C!)"
                        : "E₂ > E₁ ⇒ ΔH ধনাত্মক (+180 kJ for N₂ + O₂ ⇌ 2NO)"}
              </text>

              {/* Subtle divider */}
              <line x1={224} y1={32} x2={224} y2={178} stroke="#1e293b" strokeWidth={1.5} strokeDasharray="4 4" />

              {/* Left Half: Cool Aura + Beaker + Inward Heat Arrows + Thermometer */}
              <circle className="endo-s-glow" cx={96} cy={112} r={70} fill="url(#endoStoryGlow)" style={{ opacity: 0 }} />

              {/* Thick INWARD blue arrows (Step 2+) */}
              <g className="endo-s-in-arrows" style={{ opacity: 0 }}>
                <path d="M14 110 L46 110" stroke="#38bdf8" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="51,110 42,105 42,115" fill="#38bdf8" />
                <path d="M34 40 L56 62" stroke="#0ea5e9" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="60,66 49,63 57,55" fill="#0ea5e9" />
                <path d="M96 30 L96 58" stroke="#38bdf8" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="96,63 91,54 101,54" fill="#38bdf8" />
                <path d="M158 40 L136 62" stroke="#0ea5e9" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="132,66 135,55 143,63" fill="#0ea5e9" />
                <path d="M172 110 L146 110" stroke="#38bdf8" strokeWidth={2.7} strokeLinecap="round" />
                <polygon points="141,110 149,105 149,115" fill="#38bdf8" />
                <text x={96} y={173} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#7dd3fc">
                  তাপ ভেতরে শোষিত!
                </text>
              </g>

              {/* Tiny amber outward tick in Step 3 showing bond making returns less heat */}
              <g className="endo-s-small-out" style={{ opacity: 0 }}>
                <path d="M144 134 L164 134" stroke="#fbbf24" strokeWidth={2} strokeDasharray="3 2" />
                <polygon points="169,134 161,130 161,138" fill="#fbbf24" />
                <text x={156} y={148} textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#fde68a">
                  অল্প ছাড়ে
                </text>
              </g>

              {/* Beaker */}
              <path
                d="M52 68 L52 146 Q52 154 60 154 L132 154 Q140 154 140 146 L140 68"
                fill="rgba(15,23,42,0.88)"
                stroke={activeStep >= 1 ? "#38bdf8" : "#94a3b8"}
                strokeWidth={2.6}
              />
              <line x1={46} y1={68} x2={58} y2={68} stroke="#cbd5e1" strokeWidth={2.4} />
              <line x1={134} y1={68} x2={146} y2={68} stroke="#cbd5e1" strokeWidth={2.4} />

              {/* Frosty liquid */}
              <rect
                x={55}
                y={96}
                width={82}
                height={55}
                rx={6}
                fill={activeStep >= 1 ? "rgba(14,165,233,0.32)" : "rgba(148,163,184,0.16)"}
                style={{ transition: "fill 450ms ease" }}
              />

              {/* Bubbles/particles */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle
                  key={i}
                  className="endo-s-mol"
                  cx={69 + (i % 3) * 27}
                  cy={124 + Math.floor(i / 3) * 16}
                  r={i % 2 === 0 ? 5.6 : 4.6}
                  fill={activeStep >= 1 ? (i % 2 === 0 ? "#7dd3fc" : "#e0f2fe") : "#cbd5e1"}
                  stroke="#0284c7"
                  strokeWidth={0.9}
                />
              ))}

              {/* Thermometer */}
              <rect x={184} y={42} width={12} height={96} rx={6} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.6} />
              <circle cx={190} cy={142} r={11} fill="#0284c7" stroke="#bae6fd" strokeWidth={1.5} />
              <rect className="endo-s-mercury" x={187} y={92} width={6} height={46} rx={3} fill={activeStep >= 1 ? "#38bdf8" : "#60a5fa"} />
              <text x={190} y={168} textAnchor="middle" fontSize="10" fontWeight="800" fill={activeStep >= 1 ? "#7dd3fc" : "#e2e8f0"}>
                {toBanglaDigits(tempVal)}°C
              </text>

              {/* Right Half: Energy Level Diagram (Low -> Peak -> High) */}
              <line x1={254} y1={36} x2={254} y2={164} stroke="#64748b" strokeWidth={1.6} />
              <line x1={254} y1={164} x2={450} y2={164} stroke="#64748b" strokeWidth={1.6} />
              <text x={242} y={102} textAnchor="middle" fontSize="8.2" fill="#94a3b8" transform="rotate(-90 242 102)">
                স্থিতিশক্তি (H)
              </text>
              <text x={352} y={177} textAnchor="middle" fontSize="8.3" fill="#94a3b8">
                বিক্রিয়ার অগ্রগতি →
              </text>

              {/* Dashed E₁ reference line */}
              <line x1={298} y1={144} x2={446} y2={144} stroke="#475569" strokeWidth={1.2} strokeDasharray="3 3" />

              {/* Curve: E₁ (144) -> Peak (44) -> E₂ (82) */}
              <path
                d="M258 144 L298 144 C318 144, 320 44, 340 44 C358 44, 364 82, 382 82 L446 82"
                fill="none"
                stroke="#38bdf8"
                strokeWidth={3}
                strokeLinecap="round"
              />

              <text x={278} y={158} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cbd5e1">
                E₁ (কম)
              </text>
              <text x={340} y={35} textAnchor="middle" fontSize="8" fontWeight="700" fill="#bae6fd">
                Eₐ
              </text>
              <text x={402} y={72} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#7dd3fc">
                E₂ (বেশি)
              </text>

              {/* ΔH Upward Arrow + Pill */}
              <g className="endo-s-dh">
                <line x1={438} y1={141} x2={438} y2={87} stroke="#38bdf8" strokeWidth={2.4} />
                <polygon points="438,82 433,91 443,91" fill="#38bdf8" />
                <rect x={374} y={103} width={58} height={20} rx={5} fill="#082f49" stroke="#38bdf8" strokeWidth={1.2} />
                <text x={403} y={116} textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#bae6fd">
                  ΔH &gt; 0
                </text>
              </g>

              {/* Traveling Energy Ball */}
              <circle className="endo-s-ball" cx={278} cy={144} r={6.5} fill="#fde047" stroke="#fffbeb" strokeWidth={1.8} />

              {/* Bottom Bond-Energy Summary Bar */}
              <rect x={20} y={187} width={430} height={27} rx={8} fill={activeStep === 4 ? "rgba(56,189,248,0.16)" : "rgba(30,41,59,0.75)"} stroke={activeStep === 4 ? "#38bdf8" : "#334155"} strokeWidth={1.2} />
              <text x={235} y={204} textAnchor="middle" fontSize="9.3" fontWeight="800" fill={activeStep >= 1 ? "#bae6fd" : "#cbd5e1"}>
                {activeStep === 0
                  ? "শুরুতে বিক্রিয়কগুলো নিচের শক্তি স্তরে (E₁) আছে — বন্ধন ভাঙা বেশ কঠিন!"
                  : activeStep === 1
                    ? "ভাঙতে প্রচুর তাপ শোষিত (+) · চারপাশের তাপ ভেতরে টেনে নেওয়া হচ্ছে!"
                    : activeStep === 2
                      ? "পুরোনো ভাঙতে শোষিত (+) > নতুন গড়তে মুক্ত (−) ⇒ তাপ ভেতরেই আটকে থাকে!"
                      : activeStep === 3
                        ? "বেকিং সোডা + ভিনেগার: তাপমাত্রা কমে ১৬°C! (N₂+O₂-এ ~3000°C বজ্রপাত লাগে)"
                        : "N₂+O₂ ⇌ 2NO: ভাঙতে ≈ 1443 kJ − গড়তে ≈ 1262 kJ ⇒ বইয়ে ΔH = +180 kJ"}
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
