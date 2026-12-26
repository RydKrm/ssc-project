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
    tag: "ধাপ ১ · মৌলের গঠন",
    title: "N≡N ত্রিবন্ধন (945 kJ) ও O=O দ্বিবন্ধন (498 kJ) — ভীষণ শক্ত ও স্থিতিশীল!",
    body: "নাইট্রোজেনের (N: 2, 5) শেষ কক্ষপথে ৩টি ইলেকট্রন দরকার বলে দুটি N ত্রিবন্ধনে (N≡N) বাঁধা থাকে! আর অক্সিজেন (O: 2, 6) দ্বিবন্ধনে (O=O) বাঁধা। তাই বিক্রিয়ার আগে এরা নিচের গভীর স্থিতিশীল শক্তি স্তরে (E₁) থাকে!",
    stageCaption: "মৌলের গঠন: N≡N (945 kJ/mol) ও O=O (498 kJ/mol) ভাঙা অত্যন্ত কঠিন!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · পুরোনো বন্ধন ভাঙন",
    title: "শক্ত বন্ধন দুটি ভাঙতে বাইরে থেকে +1443 kJ প্রচুর তাপ শোষণ করতে হয়!",
    body: "এক মোল N≡N ভাঙতে +945 kJ এবং এক মোল O=O ভাঙতে +498 kJ — মোট +1443 kJ শক্তি লাগে! এজন্যই সাধারণ তাপমাত্রায় বাতাসের N₂ ও O₂ বিক্রিয়া করে না; প্রকৃতিতে বজ্রপাতের তীব্র তাপ (~3000°C) লাগে!",
    stageCaption: "পুরোনো বন্ধন ভাঙন: B₁ = 945 + 498 = +1443 kJ শক্তি পরিবেশ থেকে শোষিত!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · মুক্ত পরমাণুর অবস্থা",
    title: "পাহাড়ের চূড়ায় আলাদা N ও O পরমাণুগুলো এখন সর্বোচ্চ শক্তি স্তরে (Eₐ)!",
    body: "প্রচুর তাপ শুষে নিয়ে ২টি N ও ২টি O পরমাণু অবশেষে আলাদা হয়েছে। এদের স্থিতিশক্তি এখন অনেক বেশি — এবার এরা নতুন বন্ধন গড়ে একটু স্থিতিশীল হওয়ার চেষ্টা করবে।",
    stageCaption: "সর্বোচ্চ শক্তি স্তর (Eₐ): ২টি মুক্ত N ও ২টি মুক্ত O নতুন বন্ধন গড়তে প্রস্তুত!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · নতুন বন্ধন গঠন",
    title: "২টি NO বন্ধন তৈরি হলে মাত্র −1262 kJ শক্তি ফিরে আসে!",
    body: "প্রতিটি NO অণুর বন্ধন শক্তি প্রায় 631 kJ/mol — তাই ২ মোল NO তৈরি হলে মোট 2 × 631 = 1262 kJ শক্তি মুক্ত হয় (−)। কিন্তু লক্ষ করো: এটা ভাঙতে লাগা 1443 kJ-এর চেয়ে অনেক কম! তাই বলটি নিচের E₁-এ আর নামতে পারে না, বরং উপরের E₂ স্তরে থামে!",
    stageCaption: "নতুন বন্ধন গঠন: B₂ = 2 × 631 = 1262 kJ মুক্ত (কিন্তু 1443 kJ-এর চেয়ে কম!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · তাপের ঘাটতি কোথায় যায়?",
    title: "ঘাটতি +181 kJ তাপ উৎপাদ NO অণুর ভেতরে স্থিতিশক্তি হিসেবে জমা থাকে!",
    body: "দিতে হয়েছিল 1443 kJ, ফেরত পেলাম মাত্র 1262 kJ — তাহলে বাকি 181 kJ গেল কোথায়? সেটি 2NO অণুর ভেতরে বাড়তি রাসায়নিক স্থিতিশক্তি হয়ে জমা থাকে! আর ঘরের তাপমাত্রায় ঘটে এমন বিক্রিয়ায় (যেমন বেকিং সোডা + ভিনেগার) এই ঘাটতি মেটাতে দ্রবণের অণুগুলোর গতিশক্তি (তাপ) শুষে নেওয়া হয় — ফলে পাত্র ঠান্ডা হয়ে যায়!",
    stageCaption: "ঘাটতি তাপ = দ্রবণ/পরিবেশ থেকে শোষিত ⇒ তাপমাত্রা কমে (ঠান্ডা অনুভূতি) বা বাইরে থেকে তাপ দিতে হয়!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · চূড়ান্ত হিসাব (ΔH > 0)",
    title: "ΔH = B₁ − B₂ = 1443 − 1262 = +181 kJ (বইয়ে +180 kJ) — তাপহারী!",
    body: "যেহেতু উৎপাদের শক্তি (E₂) > বিক্রিয়কের শক্তি (E₁), তাই ΔH ধনাত্মক (+181 kJ)! মনে রেখো: “+” চিহ্ন মানে বিক্রিয়ার সিস্টেম বাইরে থেকে তাপ শোষণ করেছে — তাই এটি তাপহারী বিক্রিয়া!",
    stageCaption: "N₂ + O₂ ⇌ 2NO; ΔH ≈ +181 kJ (পাঠ্যবইয়ে +180 kJ) · তাপহারী প্রমাণিত ✓",
  },
];

export function EndothermicDeepScrollStory() {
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
      const ball = ".end-ball";
      const glow = ".end-glow";
      const intake = ".end-intake";
      const smallOut = ".end-small-out";

      const ballPt =
        activeStep === 0
          ? { cx: 282, cy: 148 }
          : activeStep === 1 || activeStep === 2
            ? { cx: 344, cy: 44 }
            : { cx: 404, cy: 84 };

      gsap.to(ball, { attr: ballPt, duration: 0.65, ease: "power2.inOut" });
      gsap.to(intake, { opacity: activeStep === 1 ? 1 : activeStep >= 2 ? 0.35 : 0, duration: 0.4 });
      gsap.to(smallOut, { opacity: activeStep === 3 ? 1 : 0, duration: 0.4 });
      gsap.to(glow, { opacity: activeStep >= 1 ? 0.85 : 0, duration: 0.5 });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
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
                stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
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
                <span className={cn("text-[11px] font-bold transition-colors", isActive || isPassed ? "text-accent" : "text-subtle")}>
                  {item.tag}
                </span>
              </div>
              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">{item.title}</div>
              <div className={cn("mt-1.5 text-[13.5px] leading-relaxed sm:text-sm", isActive ? "text-foreground" : "text-foreground/85")}>
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · তাপহারী বিক্রিয়া · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">{step.title}</div>
            </div>
            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep ? "w-5 bg-accent" : idx < activeStep ? "w-2 bg-accent/45" : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg viewBox="0 0 470 222" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`তাপহারী বিক্রিয়ায় তাপের পরিবর্তন ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              <defs>
                <radialGradient id="endDeepGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(56,189,248,0.38)" />
                  <stop offset="70%" stopColor="rgba(14,165,233,0.12)" />
                  <stop offset="100%" stopColor="rgba(14,165,233,0)" />
                </radialGradient>
              </defs>

              <text x={235} y={19} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={activeStep >= 1 ? "#7dd3fc" : "#e2e8f0"}>
                {activeStep === 0
                  ? "মৌলের গঠন: N≡N (945 kJ) ও O=O (498 kJ)"
                  : activeStep === 1
                    ? "প্রচুর তাপ শোষিত: +1443 kJ ভেতরে টেনে নেওয়া হচ্ছে!"
                    : activeStep === 2
                      ? "পাহাড়ের চূড়া: মুক্ত N ও O (সর্বোচ্চ শক্তি!)"
                      : activeStep === 3
                        ? "নতুন 2 NO বন্ধন গঠন ⇒ মাত্র −1262 kJ মুক্ত!"
                        : activeStep === 4
                          ? "ঘাটতি +181 kJ → অণুর স্থিতিশক্তি হয়ে জমা!"
                          : "ΔH = 1443 − 1262 = +181 kJ (তাপহারী!)"}
              </text>

              {/* Left Half */}
              <circle className="end-glow" cx={120} cy={104} r={78} fill="url(#endDeepGlow)" style={{ opacity: 0 }} />

              <g className="end-intake" style={{ opacity: 0 }}>
                <path d="M24 44 L54 68" stroke="#38bdf8" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="59,72 48,70 55,61" fill="#38bdf8" />
                <path d="M214 44 L184 68" stroke="#0ea5e9" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="179,72 183,61 190,70" fill="#0ea5e9" />
                <path d="M24 162 L54 138" stroke="#38bdf8" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="59,134 55,145 48,136" fill="#38bdf8" />
                <path d="M214 162 L184 138" stroke="#0ea5e9" strokeWidth={2.9} strokeLinecap="round" />
                <polygon points="179,134 190,136 183,145" fill="#0ea5e9" />
                <text x={120} y={169} textAnchor="middle" fontSize="9" fontWeight="900" fill="#7dd3fc">
                  +1443 kJ শোষিত!
                </text>
              </g>

              <g className="end-small-out" style={{ opacity: 0 }}>
                <path d="M180 104 L208 104" stroke="#fde047" strokeWidth={2.2} strokeDasharray="3 2" />
                <polygon points="214,104 205,99 205,109" fill="#fde047" />
                <text x={120} y={169} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fde68a">
                  −1262 kJ ছাড়ে (কম!)
                </text>
              </g>

              {activeStep === 0 && (
                <>
                  <line x1={62} y1={78} x2={62} y2={130} stroke="#38bdf8" strokeWidth={2.4} />
                  <line x1={68} y1={78} x2={68} y2={130} stroke="#38bdf8" strokeWidth={2.4} />
                  <line x1={74} y1={78} x2={74} y2={130} stroke="#38bdf8" strokeWidth={2.4} />
                  <line x1={168} y1={78} x2={168} y2={130} stroke="#fb7185" strokeWidth={2.6} />
                  <line x1={176} y1={78} x2={176} y2={130} stroke="#fb7185" strokeWidth={2.6} />
                  <circle cx={68} cy={78} r={16} fill="#38bdf8" />
                  <text x={68} y={82} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">N</text>
                  <circle cx={68} cy={130} r={16} fill="#38bdf8" />
                  <text x={68} y={134} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">N</text>
                  <circle cx={172} cy={78} r={16} fill="#fb7185" />
                  <text x={172} y={82} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#4c0519">O</text>
                  <circle cx={172} cy={130} r={16} fill="#fb7185" />
                  <text x={172} y={134} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#4c0519">O</text>
                  <text x={68} y={158} textAnchor="middle" fontSize="8.5" fill="#7dd3fc">N≡N (945)</text>
                  <text x={172} y={158} textAnchor="middle" fontSize="8.5" fill="#fda4af">O=O (498)</text>
                </>
              )}

              {(activeStep === 1 || activeStep === 2) && (
                <>
                  <circle cx={78} cy={72} r={16} fill="#38bdf8" stroke="#fde047" strokeWidth={1.6} />
                  <text x={78} y={76} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">N</text>
                  <circle cx={78} cy={136} r={16} fill="#38bdf8" stroke="#fde047" strokeWidth={1.6} />
                  <text x={78} y={140} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">N</text>
                  <circle cx={162} cy={72} r={16} fill="#fb7185" stroke="#fde047" strokeWidth={1.6} />
                  <text x={162} y={76} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#4c0519">O</text>
                  <circle cx={162} cy={136} r={16} fill="#fb7185" stroke="#fde047" strokeWidth={1.6} />
                  <text x={162} y={140} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#4c0519">O</text>
                  <text x={120} y={108} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fde047">
                    বন্ধন ভাঙা!
                  </text>
                </>
              )}

              {activeStep >= 3 && (
                <>
                  <line x1={96} y1={79} x2={146} y2={79} stroke="#fde047" strokeWidth={3} />
                  <line x1={96} y1={85} x2={146} y2={85} stroke="#fde047" strokeWidth={3} />
                  <line x1={96} y1={125} x2={146} y2={125} stroke="#fde047" strokeWidth={3} />
                  <line x1={96} y1={131} x2={146} y2={131} stroke="#fde047" strokeWidth={3} />
                  <circle cx={96} cy={82} r={15} fill="#38bdf8" />
                  <text x={96} y={86} textAnchor="middle" fontSize="11" fontWeight="900" fill="#082f49">N</text>
                  <circle cx={146} cy={82} r={15} fill="#fb7185" />
                  <text x={146} y={86} textAnchor="middle" fontSize="11" fontWeight="900" fill="#4c0519">O</text>
                  <circle cx={96} cy={128} r={15} fill="#38bdf8" />
                  <text x={96} y={132} textAnchor="middle" fontSize="11" fontWeight="900" fill="#082f49">N</text>
                  <circle cx={146} cy={128} r={15} fill="#fb7185" />
                  <text x={146} y={132} textAnchor="middle" fontSize="11" fontWeight="900" fill="#4c0519">O</text>
                </>
              )}

              {/* Divider */}
              <line x1={232} y1={32} x2={232} y2={174} stroke="#1e293b" strokeWidth={1.5} strokeDasharray="4 4" />

              {/* Right Half: Energy Curve (Low -> Peak -> High) */}
              <line x1={256} y1={34} x2={256} y2={166} stroke="#64748b" strokeWidth={1.6} />
              <line x1={256} y1={166} x2={450} y2={166} stroke="#64748b" strokeWidth={1.6} />
              <text x={244} y={102} textAnchor="middle" fontSize="8" fill="#94a3b8" transform="rotate(-90 244 102)">
                স্থিতিশক্তি (H)
              </text>
              <line x1={302} y1={148} x2={446} y2={148} stroke="#475569" strokeWidth={1.2} strokeDasharray="3 3" />
              <path d="M260 148 L302 148 C320 148, 326 44, 344 44 C362 44, 366 84, 384 84 L446 84" fill="none" stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" />

              <text x={281} y={160} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#cbd5e1">E₁</text>
              <text x={344} y={36} textAnchor="middle" fontSize="8" fontWeight="700" fill="#bae6fd">Eₐ</text>
              <text x={408} y={73} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#7dd3fc">E₂</text>

              <line x1={438} y1={145} x2={438} y2={89} stroke="#38bdf8" strokeWidth={2.3} />
              <polygon points="438,85 433,94 443,94" fill="#38bdf8" />
              <rect x={374} y={106} width={58} height={20} rx={5} fill="#082f49" stroke="#38bdf8" strokeWidth={1.2} />
              <text x={403} y={119} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#bae6fd">+181 kJ</text>

              <circle className="end-ball" cx={282} cy={148} r={6.5} fill="#fde047" stroke="#fffbeb" strokeWidth={1.8} />

              {/* Bottom Summary */}
              <rect x={22} y={182} width={426} height={29} rx={9} fill={activeStep === 5 ? "rgba(56,189,248,0.18)" : "rgba(30,41,59,0.8)"} stroke={activeStep === 5 ? "#38bdf8" : "#334155"} strokeWidth={1.2} />
              <text x={235} y={200} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={activeStep >= 1 ? "#bae6fd" : "#cbd5e1"}>
                {activeStep === 5
                  ? "ΔH = B₁ (1443 kJ) − B₂ (1262 kJ) = +181 kJ ⇒ তাপহারী বিক্রিয়া! ✓"
                  : activeStep === 4
                    ? "1443 − 1262 = +181 kJ ঘাটতি → তাপ শোষিত হয়ে অণুর ভেতর জমা!"
                    : "B₁ = ভাঙতে শোষিত (+)   ·   B₂ = নতুন বন্ধন গড়তে মুক্ত (−)"}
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
