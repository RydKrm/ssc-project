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
    title: "হাইড্রোজেন (H) ও ক্লোরিন (Cl) — ভেতরে ধনাত্মক নিউক্লিয়াস ও ঋণাত্মক ইলেকট্রন!",
    body: "H পরমাণুর ১টি প্রোটন ও ১টি ইলেকট্রন (1s¹), আর Cl পরমাণুর ১৭টি প্রোটন ও শেষ কক্ষপথে ৭টি ইলেকট্রন (2, 8, 7)। শুরুতে দুটি H মিলে H–H (436 kJ/mol) এবং দুটি Cl মিলে দুর্বল Cl–Cl (242 kJ/mol) বন্ধনে বাঁধা আছে।",
    stageCaption: "মৌলের গঠন: নিউক্লিয়াস (+) ও ইলেকট্রনের (−) বৈদ্যুতিক টানই রাসায়নিক বন্ধন তৈরি করে।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · পুরোনো বন্ধন ভাঙন",
    title: "বন্ধন ভাঙতে শুরুতে বাইরে থেকে +678 kJ শক্তি দিতে হয়!",
    body: "পরমাণুগুলোকে আলাদা করতে হলে তাদের মাঝখানের বৈদ্যুতিক আকর্ষণের বিরুদ্ধে টেনে তুলতে হয়! তাই ১ মোল H–H ভাঙতে +436 kJ এবং ১ মোল Cl–Cl ভাঙতে +242 kJ — মোট +678 kJ শক্তি শোষিত হয়। শক্তি-রেখায় বলটি পাহাড়ের চূড়ায় (Eₐ) উঠে যায়!",
    stageCaption: "পুরোনো বন্ধন ভাঙন: B₁ = 436 + 242 = +678 kJ শক্তি শোষিত (তাপমাত্রা সামান্য কমে)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · মুক্ত পরমাণুর অবস্থা",
    title: "পাহাড়ের চূড়ায় আলাদা H ও Cl পরমাণুগুলো ভীষণ অস্থিতিশীল!",
    body: "ভাঙনের ঠিক পরের মুহূর্তে ২টি H এবং ২টি Cl পরমাণু একা অবস্থায় থাকে — এদের স্থিতিশক্তি এখন সর্বোচ্চ! প্রকৃতির নিয়ম অনুযায়ী প্রতিটি অস্থিতিশীল কণা চায় শক্তি ছেড়ে দিয়ে নিচু, স্থিতিশীল অবস্থায় নামতে।",
    stageCaption: "সর্বোচ্চ শক্তি স্তর (Eₐ): ২টি মুক্ত H ও ২টি মুক্ত Cl এখন শক্ত বন্ধন গড়তে প্রস্তুত!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · নতুন শক্তিশালী বন্ধন গঠন",
    title: "এবার প্রতিটি H ও Cl পরস্পরকে শক্তভাবে টেনে ধরে 2HCl বানায় — −864 kJ মুক্ত!",
    body: "নতুন H–Cl বন্ধনে H ও Cl ইলেকট্রন জোড়াটিকে এত শক্তভাবে ধরে যে এর বন্ধন শক্তি 432 kJ/mol! তাই ২ মোল H–Cl তৈরি হলে মোট 2 × 432 = 864 kJ শক্তি মুক্ত হয় (−)। বলটি E₁-এর চেয়ে অনেক নিচে E₂ স্তরে নেমে আসে!",
    stageCaption: "নতুন বন্ধন গঠন: B₂ = 2 × 432 = 864 kJ শক্তি বাইরে মুক্ত হলো!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · তাপ কীভাবে তৈরি হয়?",
    title: "বাড়তি 186 kJ শক্তি অণুর গতিশক্তি হয়ে চারপাশকে গরম করে দেয়!",
    body: "একটু হিসাব করো: দিতে হয়েছিল মাত্র 678 kJ, কিন্তু ফেরত পেলাম 864 kJ! এই বাড়তি 864 − 678 = 186 kJ শক্তি কোথায় যাবে? এটি তৈরি হওয়া HCl অণুগুলোর প্রবল কম্পন ও গতিশক্তিতে রূপান্তরিত হয়ে আশপাশের বাতাস ও পাত্রের দেয়ালে ধাক্কা দেয় — এটাই আমাদের অনুভব করা তাপ (এবং কখনো আলো)!",
    stageCaption: "মুক্ত শক্তি → অণুর গতিশক্তি বৃদ্ধি → আশপাশের বাতাস ও পাত্র গরম (তাপ ↑)!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · চূড়ান্ত হিসাব (ΔH < 0)",
    title: "ΔH = B₁ − B₂ = 678 − 864 = −186 kJ (প্রায় −185 kJ) — তাপোৎপাদী!",
    body: "যেহেতু বিক্রিয়কের শক্তি (E₁) > উৎপাদের শক্তি (E₂), তাই ΔH-এর মান ঋণাত্মক (−186 kJ)! মনে রেখো, “−” মানে সিস্টেমের শক্তি কমেছে, আর সেই কমে যাওয়া শক্তিটাই পরিবেশে তাপ হিসেবে বেরিয়ে এসেছে!",
    stageCaption: "H₂ + Cl₂ → 2HCl; ΔH ≈ −186 kJ (পরীক্ষালব্ধ মান ≈ −185 kJ) · তাপোৎপাদী প্রমাণিত ✓",
  },
];

export function ExothermicDeepScrollStory() {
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
      const ball = ".exd-ball";
      const glow = ".exd-glow";
      const waves = ".exd-waves";
      const intake = ".exd-intake";

      const ballPt =
        activeStep === 0
          ? { cx: 282, cy: 82 }
          : activeStep === 1 || activeStep === 2
            ? { cx: 344, cy: 44 }
            : { cx: 404, cy: 148 };

      gsap.to(ball, { attr: ballPt, duration: 0.65, ease: "power2.inOut" });
      gsap.to(intake, { opacity: activeStep === 1 ? 1 : 0, duration: 0.35 });
      gsap.to(waves, { opacity: activeStep >= 3 ? 1 : 0, duration: 0.45 });
      gsap.to(glow, { opacity: activeStep >= 4 ? 0.92 : activeStep === 3 ? 0.55 : 0, duration: 0.5 });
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
                GSAP অ্যানিমেশন · তাপের পরিবর্তন · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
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
            <svg viewBox="0 0 470 222" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`তাপোৎপাদী বিক্রিয়ায় তাপের পরিবর্তন ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              <defs>
                <radialGradient id="exdDeepGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(249,115,22,0.45)" />
                  <stop offset="70%" stopColor="rgba(239,68,68,0.14)" />
                  <stop offset="100%" stopColor="rgba(239,68,68,0)" />
                </radialGradient>
              </defs>

              <text x={235} y={19} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={activeStep >= 3 ? "#fdba74" : activeStep === 1 ? "#7dd3fc" : "#e2e8f0"}>
                {activeStep === 0
                  ? "মৌলের গঠন: H–H (436 kJ) ও Cl–Cl (242 kJ)"
                  : activeStep === 1
                    ? "বন্ধন ভাঙতে +678 kJ শক্তি শোষিত!"
                    : activeStep === 2
                      ? "পাহাড়ের চূড়া: মুক্ত H ও Cl (সর্বোচ্চ অস্থিতিশীল!)"
                      : activeStep === 3
                        ? "নতুন 2 H–Cl বন্ধন গঠন ⇒ −864 kJ শক্তি মুক্ত!"
                        : activeStep === 4
                          ? "বাড়তি 186 kJ → গতিশক্তি ও তাপে পরিবেশ গরম!"
                          : "ΔH = 678 − 864 = −186 kJ (তাপোৎপাদী!)"}
              </text>

              {/* Left Half: Atomic / Bond Scene */}
              <circle className="exd-glow" cx={120} cy={104} r={78} fill="url(#exdDeepGlow)" style={{ opacity: 0 }} />

              <g className="exd-intake" style={{ opacity: 0 }}>
                <path d="M22 104 L52 104" stroke="#38bdf8" strokeWidth={2.5} strokeDasharray="3 2" />
                <polygon points="58,104 49,99 49,109" fill="#38bdf8" />
                <text x={120} y={168} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#7dd3fc">
                  +678 kJ শোষিত (ভাঙন)
                </text>
              </g>

              <g className="exd-waves" style={{ opacity: 0 }}>
                <path d="M58 68 L30 48" stroke="#fb923c" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="24,44 35,46 28,54" fill="#fb923c" />
                <path d="M180 68 L206 48" stroke="#f97316" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="212,44 208,54 201,46" fill="#f97316" />
                <path d="M58 140 L30 158" stroke="#fb923c" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="24,162 28,152 35,160" fill="#fb923c" />
                <path d="M180 140 L206 158" stroke="#ef4444" strokeWidth={2.8} strokeLinecap="round" />
                <polygon points="212,162 201,160 208,152" fill="#ef4444" />
                <text x={120} y={169} textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#fdba74">
                  −864 kJ মুক্ত (তাপ ↑)
                </text>
              </g>

              {/* Atoms inside left stage */}
              {activeStep === 0 && (
                <>
                  <line x1={68} y1={78} x2={68} y2={130} stroke="#38bdf8" strokeWidth={4} />
                  <line x1={172} y1={78} x2={172} y2={130} stroke="#34d399" strokeWidth={4} />
                  <circle cx={68} cy={78} r={14} fill="#38bdf8" />
                  <text x={68} y={82} textAnchor="middle" fontSize="11" fontWeight="900" fill="#082f49">H</text>
                  <circle cx={68} cy={130} r={14} fill="#38bdf8" />
                  <text x={68} y={134} textAnchor="middle" fontSize="11" fontWeight="900" fill="#082f49">H</text>
                  <circle cx={172} cy={78} r={18} fill="#34d399" />
                  <text x={172} y={82} textAnchor="middle" fontSize="11" fontWeight="900" fill="#064e3b">Cl</text>
                  <circle cx={172} cy={130} r={18} fill="#34d399" />
                  <text x={172} y={134} textAnchor="middle" fontSize="11" fontWeight="900" fill="#064e3b">Cl</text>
                  <text x={68} y={158} textAnchor="middle" fontSize="8.5" fill="#7dd3fc">H–H (436)</text>
                  <text x={172} y={158} textAnchor="middle" fontSize="8.5" fill="#6ee7b7">Cl–Cl (242)</text>
                </>
              )}

              {(activeStep === 1 || activeStep === 2) && (
                <>
                  <circle cx={78} cy={72} r={14} fill="#38bdf8" stroke="#fde047" strokeWidth={1.6} />
                  <text x={78} y={76} textAnchor="middle" fontSize="11" fontWeight="900" fill="#082f49">H</text>
                  <circle cx={78} cy={136} r={14} fill="#38bdf8" stroke="#fde047" strokeWidth={1.6} />
                  <text x={78} y={140} textAnchor="middle" fontSize="11" fontWeight="900" fill="#082f49">H</text>
                  <circle cx={162} cy={72} r={18} fill="#34d399" stroke="#fde047" strokeWidth={1.6} />
                  <text x={162} y={76} textAnchor="middle" fontSize="11" fontWeight="900" fill="#064e3b">Cl</text>
                  <circle cx={162} cy={136} r={18} fill="#34d399" stroke="#fde047" strokeWidth={1.6} />
                  <text x={162} y={140} textAnchor="middle" fontSize="11" fontWeight="900" fill="#064e3b">Cl</text>
                  <text x={120} y={108} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fde047">
                    বন্ধন ভাঙা!
                  </text>
                </>
              )}

              {activeStep >= 3 && (
                <>
                  <line x1={96} y1={82} x2={146} y2={82} stroke="#fde047" strokeWidth={5} />
                  <line x1={96} y1={128} x2={146} y2={128} stroke="#fde047" strokeWidth={5} />
                  <circle cx={96} cy={82} r={13} fill="#38bdf8" />
                  <text x={96} y={86} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#082f49">H</text>
                  <circle cx={146} cy={82} r={17} fill="#34d399" />
                  <text x={146} y={86} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#064e3b">Cl</text>
                  <circle cx={96} cy={128} r={13} fill="#38bdf8" />
                  <text x={96} y={132} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#082f49">H</text>
                  <circle cx={146} cy={128} r={17} fill="#34d399" />
                  <text x={146} y={132} textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#064e3b">Cl</text>
                </>
              )}

              {/* Divider */}
              <line x1={232} y1={32} x2={232} y2={174} stroke="#1e293b" strokeWidth={1.5} strokeDasharray="4 4" />

              {/* Right Half: Energy Curve */}
              <line x1={256} y1={34} x2={256} y2={166} stroke="#64748b" strokeWidth={1.6} />
              <line x1={256} y1={166} x2={450} y2={166} stroke="#64748b" strokeWidth={1.6} />
              <text x={244} y={102} textAnchor="middle" fontSize="8" fill="#94a3b8" transform="rotate(-90 244 102)">
                স্থিতিশক্তি (H)
              </text>
              <line x1={302} y1={82} x2={446} y2={82} stroke="#475569" strokeWidth={1.2} strokeDasharray="3 3" />
              <path d="M260 82 L302 82 C318 82, 326 44, 344 44 C362 44, 366 148, 384 148 L446 148" fill="none" stroke="#fb923c" strokeWidth={3} strokeLinecap="round" />

              <text x={281} y={72} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#cbd5e1">E₁</text>
              <text x={344} y={36} textAnchor="middle" fontSize="8" fontWeight="700" fill="#7dd3fc">Eₐ</text>
              <text x={408} y={160} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#6ee7b7">E₂</text>

              <line x1={438} y1={85} x2={438} y2={143} stroke="#ef4444" strokeWidth={2.3} />
              <polygon points="438,147 433,138 443,138" fill="#ef4444" />
              <rect x={374} y={103} width={58} height={20} rx={5} fill="#431407" stroke="#fb923c" strokeWidth={1.2} />
              <text x={403} y={116} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#fed7aa">−186 kJ</text>

              <circle className="exd-ball" cx={282} cy={82} r={6.5} fill="#fde047" stroke="#fffbeb" strokeWidth={1.8} />

              {/* Bottom Summary */}
              <rect x={22} y={182} width={426} height={29} rx={9} fill={activeStep === 5 ? "rgba(249,115,22,0.18)" : "rgba(30,41,59,0.8)"} stroke={activeStep === 5 ? "#fb923c" : "#334155"} strokeWidth={1.2} />
              <text x={235} y={200} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={activeStep >= 3 ? "#fed7aa" : "#cbd5e1"}>
                {activeStep === 5
                  ? "ΔH = B₁ (678 kJ) − B₂ (864 kJ) = −186 kJ ⇒ তাপোৎপাদী বিক্রিয়া! ✓"
                  : activeStep === 4
                    ? "864 − 678 = 186 kJ বাড়তি শক্তি → পরিবেশে তাপ হয়ে ছড়িয়ে পড়ে!"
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
