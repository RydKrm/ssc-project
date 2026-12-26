"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface RuleStep {
  id: number;
  tag: string;
  title: string;
  body: string;
  stageCaption: string;
}

const STEPS: RuleStep[] = [
  {
    id: 0,
    tag: "নিয়ম ১ · বাম ও ডান পাশ",
    title: "বিক্রিয়ক সবসময় বামে, উৎপাদ সবসময় ডানে লেখো!",
    body: "যারা বিক্রিয়ায় অংশ নেয় (বিক্রিয়ক / Reactants) তাদের তীরের বাম পাশে, আর বিক্রিয়া শেষে যা তৈরি হয় (উৎপাদ / Products) তাকে ডান পাশে লেখা হয়: বিক্রিয়ক → উৎপাদ।",
    stageCaption: "বিক্রিয়ক (Na, Cl₂) বামে আর উৎপাদ (NaCl) ডানে বসবে।",
  },
  {
    id: 1,
    tag: "নিয়ম ২ · একাধিক হলে ‘+’",
    title: "একাধিক বিক্রিয়ক বা উৎপাদ থাকলে মাঝখানে ‘+’ চিহ্ন দাও",
    body: "বাম পাশে বা ডান পাশে যদি একাধিক পদার্থ থাকে, তবে তাদের মাঝে যোগ চিহ্ন (+) বসাতে হবে — যেমন Mg + O₂ → MgO অথবা CaO + CO₂।",
    stageCaption: "‘+’ চিহ্নের অর্থ এখানে ‘সাথে বিক্রিয়া করে’ বা ‘এবং উৎপন্ন হয়’।",
  },
  {
    id: 2,
    tag: "নিয়ম ৩ · তীর চিহ্ন (→ / ⇌)",
    title: "একমুখী বিক্রিয়ায় → এবং উভমুখী বিক্রিয়ায় ⇌ চিহ্ন ব্যবহার করো",
    body: "বিক্রিয়ক থেকে উৎপাদ তৈরির দিক বোঝাতে মাঝখানে তীর (→) চিহ্ন দিতে হয়। আধুনিক রসায়নে সমান (=)-এর বদলে ‘→’ চিহ্নই আদর্শ! আর উভমুখী বিক্রিয়ায় ‘⇌’ চিহ্ন বসে।",
    stageCaption: "‘→’ মানে বিক্রিয়া একদিকে এগোচ্ছে; ‘⇌’ মানে দুই দিকেই চলে!",
  },
  {
    id: 3,
    tag: "নিয়ম ৪ · দ্বিমৌল গ্যাস সতর্কতা ★",
    title: "দ্বিমৌল গ্যাসগুলো সবসময় অণু আকারে (H₂, O₂, N₂, Cl₂) লেখো!",
    body: "খুব কমন ভুল! হাইড্রোজেন, অক্সিজেন, নাইট্রোজেন, ক্লোরিন ইত্যাদি প্রকৃতিতে একা পরমাণু হিসেবে থাকে না — তাই সমীকরণে কখনো একা Cl, H, O লিখবে না; লিখবে Cl₂, H₂, O₂, N₂!",
    stageCaption: "ভুল: Na + Cl → NaCl  |  সঠিক: 2Na + Cl₂ → 2NaCl!",
  },
  {
    id: 4,
    tag: "নিয়ম ৫ · ভৌত অবস্থা",
    title: "সংকেতের পাশে ব্র্যাকেটে (s), (l), (g), (aq) দিয়ে অবস্থা দেখাও",
    body: "(s) = কঠিন (solid), (l) = তরল (liquid), (g) = গ্যাসীয় (gas), এবং (aq) = জলীয় দ্রবণ (aqueous)। এতে পুরো বিক্রিয়ার বাস্তব চিত্রটি এক নজরে পরিষ্কার হয়ে যায়!",
    stageCaption: "উদাহরণ: 2Na(s) + Cl₂(g) → 2NaCl(s)",
  },
  {
    id: 5,
    tag: "নিয়ম ৬ · শর্ত, ↑ ও ↓ চিহ্ন",
    title: "তাপ (Δ), প্রভাবক তীরের ওপর এবং গ্যাস ↑ / অধঃক্ষেপ ↓ পাশে লেখো",
    body: "বিক্রিয়ায় বিশেষ তাপ লাগলে তীরের ওপরে Δ, প্রভাবক লাগলে তার নাম (Fe/Ni) লেখো। উৎপন্ন পদার্থ গ্যাস হলে পাশে ↑ এবং অদ্রবণীয় কঠিন অধঃক্ষেপ পড়লে ↓ চিহ্ন দাও!",
    stageCaption: "উদাহরণ: CaCO₃(s) —(Δ)→ CaO(s) + CO₂(g)↑",
  },
];

export function EquationWritingRulesScrollStory() {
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
        ".eqr-pulse",
        { opacity: 0.3 },
        { opacity: 1, duration: 0.45, ease: "power2.out" }
      );
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const isRule6 = activeStep === 5;

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling rule cards */}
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
                GSAP অ্যানিমেশন · সমীকরণ লেখার নিয়ম · {toBanglaDigits(activeStep + 1)} / ৬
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
                  aria-label={`নিয়ম ${toBanglaDigits(idx + 1)}`}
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
              aria-label={`সমীকরণ লেখার নিয়ম ${toBanglaDigits(activeStep + 1)}`}
            >
              {!isRule6 ? (
                <g className="eqr-pulse">
                  {/* Side labels (highlighted in Rule 1) */}
                  <rect
                    x={30}
                    y={48}
                    width={212}
                    height={96}
                    rx={14}
                    fill={activeStep === 0 ? "rgba(56,189,248,0.14)" : "rgba(30,41,59,0.5)"}
                    stroke={activeStep === 0 ? "#38bdf8" : "#334155"}
                    strokeWidth={activeStep === 0 ? 2.2 : 1.2}
                    strokeDasharray="4 4"
                  />
                  <text x={136} y={40} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={activeStep === 0 ? "#7dd3fc" : "#94a3b8"}>
                    বিক্রিয়ক (Reactants) — বাম পাশ
                  </text>

                  <rect
                    x={298}
                    y={48}
                    width={142}
                    height={96}
                    rx={14}
                    fill={activeStep === 0 ? "rgba(52,211,153,0.14)" : "rgba(30,41,59,0.5)"}
                    stroke={activeStep === 0 ? "#34d399" : "#334155"}
                    strokeWidth={activeStep === 0 ? 2.2 : 1.2}
                    strokeDasharray="4 4"
                  />
                  <text x={369} y={40} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={activeStep === 0 ? "#6ee7b7" : "#94a3b8"}>
                    উৎপাদ (Products) — ডান পাশ
                  </text>

                  {/* Reactant 1: 2Na(s) */}
                  <text x={82} y={104} textAnchor="middle" fontSize="22" fontWeight="800" fill="#fb7185">
                    2Na
                    {activeStep >= 4 && (
                      <tspan fontSize="13" fill="#fde047">
                        (s)
                      </tspan>
                    )}
                  </text>

                  {/* + sign (highlighted in Rule 2) */}
                  <g>
                    {activeStep === 1 && (
                      <circle cx={136} cy={96} r={18} fill="rgba(251,191,36,0.2)" stroke="#fbbf24" strokeWidth={2} />
                    )}
                    <text x={136} y={104} textAnchor="middle" fontSize="22" fontWeight="800" fill={activeStep === 1 ? "#fde047" : "#cbd5e1"}>
                      +
                    </text>
                  </g>

                  {/* Reactant 2: Cl₂(g) (highlighted in Rule 4!) */}
                  <g>
                    {activeStep === 3 && (
                      <rect x={156} y={70} width={78} height={50} rx={10} fill="rgba(244,114,182,0.2)" stroke="#f472b6" strokeWidth={2.2} />
                    )}
                    <text x={195} y={104} textAnchor="middle" fontSize="22" fontWeight="800" fill={activeStep === 3 ? "#f9a8d4" : "#34d399"}>
                      Cl₂
                      {activeStep >= 4 && (
                        <tspan fontSize="13" fill="#fde047">
                          (g)
                        </tspan>
                      )}
                    </text>
                  </g>

                  {/* Arrow (highlighted in Rule 3!) */}
                  <g>
                    {activeStep === 2 && (
                      <rect x={247} y={72} width={46} height={46} rx={10} fill="rgba(250,204,21,0.18)" stroke="#facc15" strokeWidth={2} />
                    )}
                    <text x={270} y={104} textAnchor="middle" fontSize="26" fontWeight="800" fill={activeStep === 2 ? "#fde047" : "#e2e8f0"}>
                      →
                    </text>
                    {activeStep === 2 && (
                      <text x={270} y={140} textAnchor="middle" fontSize="9.5" fill="#fde047">
                        উভমুখী: ⇌
                      </text>
                    )}
                  </g>

                  {/* Product: 2NaCl(s) */}
                  <text x={369} y={104} textAnchor="middle" fontSize="22" fontWeight="800" fill="#a78bfa">
                    2NaCl
                    {activeStep >= 4 && (
                      <tspan fontSize="13" fill="#fde047">
                        (s)
                      </tspan>
                    )}
                  </text>

                  {/* Rule 3, 4, 5 Contextual Bottom Callout */}
                  {activeStep === 3 ? (
                    <g>
                      <rect x={68} y={162} width={334} height={38} rx={10} fill="rgba(244,114,182,0.14)" stroke="#f472b6" strokeWidth={1.4} />
                      <text x={235} y={185} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fbcfe8">
                        ✕ একা Cl, H, O নয়   →   ✓ সবসময় H₂, O₂, N₂, Cl₂!
                      </text>
                    </g>
                  ) : activeStep === 4 ? (
                    <g>
                      <rect x={44} y={162} width={382} height={38} rx={10} fill="rgba(250,204,21,0.12)" stroke="#facc15" strokeWidth={1.4} />
                      <text x={235} y={185} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fef08a">
                        (s) = কঠিন  ·  (l) = তরল  ·  (g) = গ্যাসীয়  ·  (aq) = জলীয় দ্রবণ
                      </text>
                    </g>
                  ) : (
                    <text x={235} y={184} textAnchor="middle" fontSize="10.5" fill="#cbd5e1">
                      স্ক্রল করে পরের নিয়মগুলো এক এক করে সমীকরণে যুক্ত হতে দেখো!
                    </text>
                  )}
                </g>
              ) : (
                /* Rule 6: Heat Δ, Catalyst, ↑ gas, ↓ precipitate */
                <g className="eqr-pulse">
                  <text x={235} y={38} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde047">
                    তাপ (Δ), প্রভাবক ও গ্যাস (↑) / অধঃক্ষেপ (↓) দেখানোর নিয়ম:
                  </text>

                  {/* Reaction row */}
                  <text x={96} y={108} textAnchor="middle" fontSize="20" fontWeight="800" fill="#38bdf8">
                    CaCO₃<tspan fontSize="12" fill="#fde047">(s)</tspan>
                  </text>

                  {/* Heat Δ above arrow */}
                  <text x={198} y={84} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fb923c">
                    Δ (তাপ)
                  </text>
                  <line x1={162} y1={101} x2={234} y2={101} stroke="#fb923c" strokeWidth={3} />
                  <polygon points="234,95 246,101 234,107" fill="#fb923c" />

                  <text x={300} y={108} textAnchor="middle" fontSize="20" fontWeight="800" fill="#34d399">
                    CaO<tspan fontSize="12" fill="#fde047">(s)</tspan>
                  </text>
                  <text x={346} y={108} textAnchor="middle" fontSize="19" fontWeight="800" fill="#cbd5e1">
                    +
                  </text>
                  <text x={398} y={108} textAnchor="middle" fontSize="20" fontWeight="800" fill="#a78bfa">
                    CO₂<tspan fontSize="12" fill="#fde047">(g)</tspan>
                    <tspan fontSize="20" fill="#67e8f9">↑</tspan>
                  </text>

                  {/* Key badges */}
                  <rect x={42} y={148} width={386} height={46} rx={12} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={1.3} />
                  <text x={235} y={168} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#bae6fd">
                    Δ = তাপ  ·  Fe/Ni = প্রভাবক (তীরের ওপর লেখা হয়)
                  </text>
                  <text x={235} y={185} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6ee7b7">
                    ↑ = উৎপন্ন গ্যাস উড়ে যাচ্ছে  ·  ↓ = অদ্রবণীয় কঠিন অধঃক্ষেপ পড়ছে
                  </text>
                </g>
              )}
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
