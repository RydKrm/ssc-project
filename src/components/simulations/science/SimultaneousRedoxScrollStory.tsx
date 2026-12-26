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
    tag: "ধাপ ১ · পরীক্ষার শুরু",
    title: "নীল CuSO₄ দ্রবণে একটি রূপালি জিংক (Zn) দণ্ড ডোবানো হলো!",
    body: "দ্রবণে CuSO₄ ভেঙে নীল রঙের Cu²⁺ আয়ন ও বর্ণহীন SO₄²⁻ আয়ন হিসেবে ভেসে আছে। আর দণ্ডের ওপর আছে নিরপেক্ষ Zn পরমাণু (জারণ সংখ্যা 0)।",
    stageCaption: "শুরুতে: Zn দণ্ড (0), নীল দ্রবণে Cu²⁺ (+2) এবং দর্শক আয়ন SO₄²⁻ (−2)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · একা সম্ভব নয়!",
    title: "ভাবো: শুধু Zn কি একা ২টি ইলেকট্রন ছেড়ে দিতে পারত?",
    body: "না! পানির দ্রবণে মুক্ত ইলেকট্রন (2e⁻) কখনো একা ভেসে থাকতে পারে না — তাতে চার্জের ভারসাম্য নষ্ট হয়ে যাবে। তাই পাশে ইলেকট্রন নেওয়ার মতো কোনো গ্রহীতা (যেমন Cu²⁺) না থাকলে Zn একা জারিত হতেই পারে না!",
    stageCaption: "মুক্ত ইলেকট্রন (e⁻) দ্রবণে জমতে পারে না — গ্রহণ করার কেউ থাকা চাই-ই চাই!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · জারণ অর্ধ-বিক্রিয়া",
    title: "Zn পরমাণু ২টি e⁻ ছেড়ে Zn²⁺ আয়ন হয়ে দ্রবণে নামে!",
    body: "Cu²⁺ উপস্থিত থাকায় Zn দণ্ডের একটি পরমাণু তার ২টি ইলেকট্রন (2e⁻) ছেড়ে দেয় ও বর্ণহীন Zn²⁺ আয়ন হয়ে দ্রবণে মিশে যায়। এটিই জারণ অর্ধ-বিক্রিয়া: Zn → Zn²⁺ + 2e⁻ (Zn হলো বিজারক; জারণ সংখ্যা 0 → +2 বেড়েছে!)।",
    stageCaption: "জারণ অর্ধ-বিক্রিয়া: Zn → Zn²⁺ + 2e⁻ (বর্জিত ইলেকট্রন = 2টি)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ঠিক একই মুহূর্তে বিজারণ!",
    title: "একই ক্ষণে নীল Cu²⁺ ওই 2e⁻ ধরে লালচে Cu ধাতু হয়ে যায়!",
    body: "Zn ছাড়ার ঠিক একই মুহূর্তে দ্রবণের একটি নীল Cu²⁺ আয়ন ওই 2e⁻ গ্রহণ করে নিরপেক্ষ লালচে-বাদামি তামা (Cu) পরমাণুতে পরিণত হয় এবং দণ্ডের গায়ে জমা হয়! এটিই বিজারণ অর্ধ-বিক্রিয়া: Cu²⁺ + 2e⁻ → Cu (Cu²⁺ হলো জারক; +2 → 0 কমেছে!)।",
    stageCaption: "বিজারণ অর্ধ-বিক্রিয়া: Cu²⁺ + 2e⁻ → Cu (গৃহীত ইলেকট্রন = 2টি, একই মুহূর্তে!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · দুটি অর্ধ-বিক্রিয়ার যোগ",
    title: "বামের ও ডানের 2e⁻ কেটে যায় — কোনো ইলেকট্রন অবশিষ্ট থাকে না!",
    body: "জারণ ও বিজারণ অর্ধ-বিক্রিয়া দুটিকে পাশাপাশি যোগ করো: বামেও 2e⁻, ডানেও 2e⁻ — দুটোই কেটে যায়! পাওয়া গেল আয়নিক সমীকরণ: Zn + Cu²⁺ → Zn²⁺ + Cu। আর SO₄²⁻ আয়ন দুই পাশেই অপরিবর্তিত থাকে বলে এটি দর্শক আয়ন!",
    stageCaption: "2e⁻ (বর্জিত) = 2e⁻ (গৃহীত) ⇒ দুটো কেটে গিয়ে তৈরি হয় Zn + CuSO₄ → ZnSO₄ + Cu!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · যুগপৎ ক্রিয়ার প্রমাণ!",
    title: "নীল রঙ ফিকে হয়, লালচে Cu জমে — এটাই যুগপৎ বিক্রিয়ার জীবন্ত প্রমাণ!",
    body: "যেহেতু নীল Cu²⁺ আয়নগুলো ক্রমে লালচে Cu হয়ে দণ্ডে জমে যাচ্ছে এবং বর্ণহীন Zn²⁺ দ্রবণে আসছে, তাই দ্রবণের নীল রঙ ধীরে ধীরে হালকা হয়ে বর্ণহীন হয়ে যায়! এই পুরো ঘটনাটাই প্রমাণ করে যে জারণ ও বিজারণ আলাদা সময়ে নয় — একই মুহূর্তে একসাথে (যুগপৎ) ঘটে!",
    stageCaption: "বর্জিত 2e⁻ ≡ গৃহীত 2e⁻ · নীল রঙ ফিকে ও লালচে তামা জমা = যুগপৎ ক্রিয়া প্রমাণিত!",
  },
];

export function SimultaneousRedoxScrollStory() {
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
      const eOrb = ".sr-e-orb";
      const znIon = ".sr-zn-ion";
      const cuAtom = ".sr-cu-atom";
      const eqPanel = ".sr-eq-panel";
      const blocked = ".sr-blocked";

      if (activeStep === 0) {
        gsap.set([eOrb, eqPanel, blocked], { opacity: 0 });
        gsap.set(znIon, { x: 0, opacity: 0 });
        gsap.set(cuAtom, { x: 0, opacity: 1 });
      } else if (activeStep === 1) {
        gsap.set([eqPanel, znIon], { opacity: 0 });
        gsap.set(cuAtom, { opacity: 1, x: 0 });
        gsap.fromTo(blocked, { opacity: 0 }, { opacity: 1, duration: 0.4 });
        gsap.fromTo(
          eOrb,
          { x: 0, opacity: 1 },
          { x: 26, opacity: 1, duration: 0.55, repeat: -1, yoyo: true, ease: "power1.inOut" }
        );
      } else if (activeStep === 2) {
        gsap.set([blocked, eqPanel], { opacity: 0 });
        gsap.to(znIon, { x: 44, y: 12, opacity: 1, duration: 0.7, ease: "power2.out" });
        gsap.fromTo(
          eOrb,
          { x: 0, opacity: 1 },
          { x: 46, opacity: 1, duration: 0.75, ease: "power2.out" }
        );
      } else if (activeStep === 3) {
        gsap.set([blocked, eqPanel], { opacity: 0 });
        gsap.set(znIon, { x: 44, y: 12, opacity: 1 });
        gsap.fromTo(
          eOrb,
          { x: 26, opacity: 1 },
          { x: 52, opacity: 0.9, duration: 0.7, ease: "power2.inOut" }
        );
        gsap.to(cuAtom, { x: -44, opacity: 1, duration: 0.75, ease: "power2.out" });
      } else {
        gsap.set([blocked, eOrb], { opacity: 0 });
        gsap.set(znIon, { x: 44, y: 12, opacity: 1 });
        gsap.set(cuAtom, { x: -78, opacity: 1 });
        gsap.fromTo(eqPanel, { opacity: 0 }, { opacity: 1, duration: 0.5 });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const solutionColor =
    activeStep <= 2
      ? "rgba(14,165,233,0.34)"
      : activeStep === 3
        ? "rgba(56,189,248,0.22)"
        : "rgba(148,163,184,0.12)";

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
                GSAP অ্যানিমেশন · যুগপৎ ক্রিয়া · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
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
              aria-label={`জারণ-বিজারণ যুগপৎ ক্রিয়ার স্ক্রল অ্যানিমেশন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={activeStep === 5 ? "#6ee7b7" : activeStep === 1 ? "#fda4af" : "#fde68a"}>
                {activeStep === 0
                  ? "নীল CuSO₄ দ্রবণে রূপালি Zn দণ্ড ডোবানো হলো"
                  : activeStep === 1
                    ? "প্রশ্ন: মুক্ত 2e⁻ কি দ্রবণে একা থাকতে পারে? না!"
                    : activeStep === 2
                      ? "জারণ: Zn দণ্ড থেকে 2e⁻ ছাড়া হলো → Zn²⁺ দ্রবণে!"
                      : activeStep === 3
                        ? "একই মুহূর্তে বিজারণ: নীল Cu²⁺ ওই 2e⁻ নিয়ে লালচে Cu!"
                        : activeStep === 4
                          ? "বামের ও ডানের 2e⁻ কেটে যায় → Zn + CuSO₄ → ZnSO₄ + Cu"
                          : "নীল রঙ ফিকে + লালচে Cu জমা ⇒ যুগপৎ ক্রিয়া প্রমাণিত!"}
              </text>

              {/* Beaker on left half */}
              <path
                d="M42 54 L42 162 Q42 172 52 172 L222 172 Q232 172 232 162 L232 54"
                fill="rgba(15,23,42,0.88)"
                stroke="#94a3b8"
                strokeWidth={2.5}
              />
              <rect x={45} y={84} width={184} height={85} rx={6} fill={solutionColor} style={{ transition: "fill 500ms ease" }} />

              {/* Zinc rod */}
              <rect x={68} y={34} width={28} height={124} rx={5} fill="#cbd5e1" stroke="#475569" strokeWidth={1.6} />
              <text x={82} y={50} textAnchor="middle" fontSize="10" fontWeight="900" fill="#0f172a">
                Zn
              </text>
              {/* Reddish copper coating grows on Steps 4–6 */}
              {activeStep >= 3 && (
                <rect
                  x={94}
                  y={96}
                  width={6}
                  height={activeStep >= 5 ? 58 : 34}
                  rx={3}
                  fill="#ea580c"
                  style={{ transition: "height 500ms ease" }}
                />
              )}

              {/* Spectator ion SO₄²⁻ quietly floating */}
              <text x={138} y={156} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#94a3b8">
                SO₄²⁻ (দর্শক আয়ন)
              </text>

              {/* Blocked symbol on Step 2 */}
              <g className="sr-blocked" style={{ opacity: 0 }}>
                <line x1={144} y1={90} x2={144} y2={132} stroke="#fb7185" strokeWidth={3} strokeLinecap="round" />
                <text x={144} y={80} textAnchor="middle" fontSize="8.4" fontWeight="800" fill="#fda4af">
                  একা ✕
                </text>
              </g>

              {/* Leaving Zn²⁺ ion */}
              <g className="sr-zn-ion" style={{ opacity: 0 }}>
                <circle cx={98} cy={126} r={14} fill="#e2e8f0" stroke="#475569" strokeWidth={1.4} />
                <text x={98} y={130} textAnchor="middle" fontSize="8.4" fontWeight="900" fill="#0f172a">
                  Zn²⁺
                </text>
              </g>

              {/* Moving 2e⁻ orb */}
              <g className="sr-e-orb" style={{ opacity: 0 }}>
                <circle cx={102} cy={102} r={9.5} fill="#fde047" stroke="#422006" strokeWidth={1.4} />
                <text x={102} y={105.5} textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#422006">
                  2e⁻
                </text>
              </g>

              {/* Cu²⁺ -> Cu atom */}
              <g className="sr-cu-atom">
                <circle
                  cx={196}
                  cy={106}
                  r={15}
                  fill={activeStep >= 3 ? "#f97316" : "#38bdf8"}
                  stroke="#f8fafc"
                  strokeWidth={1.5}
                  style={{ transition: "fill 450ms ease" }}
                />
                <text x={196} y={110} textAnchor="middle" fontSize="8.6" fontWeight="900" fill="#082f49">
                  {activeStep >= 3 ? "Cu" : "Cu²⁺"}
                </text>
              </g>

              {/* Right Half: Equation & Half-reaction live board */}
              <rect x={246} y={38} width={206} height={134} rx={12} fill="rgba(15,23,42,0.85)" stroke="#334155" strokeWidth={1.5} />

              {/* Oxidation Half */}
              <rect
                x={256}
                y={48}
                width={186}
                height={36}
                rx={8}
                fill={activeStep >= 2 ? "rgba(244,63,94,0.16)" : "rgba(30,41,59,0.7)"}
                stroke={activeStep >= 2 ? "#fb7185" : "#334155"}
                strokeWidth={1.2}
              />
              <text x={264} y={62} fontSize="8.4" fontWeight="800" fill="#fda4af">
                জারণ অর্ধ-বিক্রিয়া (বিজারক Zn):
              </text>
              <text x={264} y={76} fontSize="10.2" fontWeight="900" fill="#f8fafc">
                Zn → Zn²⁺ + 2e⁻  (0→+2)
              </text>

              {/* Reduction Half */}
              <rect
                x={256}
                y={90}
                width={186}
                height={36}
                rx={8}
                fill={activeStep >= 3 ? "rgba(16,185,129,0.16)" : "rgba(30,41,59,0.7)"}
                stroke={activeStep >= 3 ? "#34d399" : "#334155"}
                strokeWidth={1.2}
              />
              <text x={264} y={104} fontSize="8.4" fontWeight="800" fill="#6ee7b7">
                বিজারণ অর্ধ-বিক্রিয়া (জারক Cu²⁺):
              </text>
              <text x={264} y={118} fontSize="10.2" fontWeight="900" fill="#f8fafc">
                Cu²⁺ + 2e⁻ → Cu  (+2→0)
              </text>

              {/* Combined Equation panel */}
              <g className="sr-eq-panel" style={{ opacity: 0 }}>
                <rect x={256} y={132} width={186} height={32} rx={8} fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth={1.3} />
                <text x={349} y={145} textAnchor="middle" fontSize="7.8" fontWeight="800" fill="#fde68a">
                  2e⁻ কেটে দিয়ে যোগ করলে:
                </text>
                <text x={349} y={158} textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#fef08a">
                  Zn + Cu²⁺ → Zn²⁺ + Cu
                </text>
              </g>

              {/* Bottom summary bar */}
              <rect x={24} y={183} width={422} height={28} rx={9} fill={activeStep === 5 ? "rgba(16,185,129,0.18)" : "rgba(30,41,59,0.8)"} stroke={activeStep === 5 ? "#34d399" : "#334155"} strokeWidth={1.3} />
              <text x={235} y={201} textAnchor="middle" fontSize="9.8" fontWeight="800" fill={activeStep === 5 ? "#6ee7b7" : "#cbd5e1"}>
                {activeStep === 5
                  ? "বর্জিত 2e⁻ = গৃহীত 2e⁻ · নীল রঙ ফিকে ও লালচে Cu জমা ⇒ যুগপৎ ক্রিয়া! ✓"
                  : activeStep === 4
                    ? "SO₄²⁻ দর্শক আয়ন যোগ করলে: Zn + CuSO₄ → ZnSO₄ + Cu"
                    : "জারণ ও বিজারণ কখনো আলাদা সময়ে ঘটে না — সবসময় একসাথেই ঘটে!"}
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
