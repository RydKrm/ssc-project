"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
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

function useActiveScrollStep(count: number) {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    let rafId: number | null = null;
    const updateActive = () => {
      rafId = null;
      const isDesktop = window.innerWidth >= 768;
      const focalY = window.innerHeight * (isDesktop ? 0.46 : 0.68);
      let closestIdx = 0;
      let closestDist = Number.POSITIVE_INFINITY;
      for (let i = 0; i < count; i += 1) {
        const el = stepRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = i;
        }
      }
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
  }, [count]);

  return { activeStep, setActiveStep, stepRefs };
}

function StoryFrame({
  headerLabel,
  steps,
  activeStep,
  setActiveStep,
  stepRefs,
  stageRef,
  children,
}: {
  headerLabel: string;
  steps: StoryStep[];
  activeStep: number;
  setActiveStep: (idx: number) => void;
  stepRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  const step = steps[activeStep] ?? steps[0];

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      <div className="order-2 space-y-4 md:order-1 md:space-y-11 md:py-5">
        {steps.map((item, idx) => {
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
                GSAP অ্যানিমেশন · {headerLabel} · ধাপ {toBanglaDigits(activeStep + 1)} / {toBanglaDigits(steps.length)}
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">{step.title}</div>
            </div>
            <div className="flex items-center gap-1">
              {steps.map((dot, idx) => (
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

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">{children}</div>

          <div className="mt-2.5 hidden rounded-lg bg-surface-muted/60 px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. 8.2.4 Fuel Purity, Acid Rain & Photochemical Smog Scroll Story          */
/* -------------------------------------------------------------------------- */

const PURITY_STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · অবিশুদ্ধ জ্বালানি",
    title: "প্রাকৃতিক জ্বালানিতে মিশে থাকে N, S এবং P-এর অপদ্রব্য!",
    body: "বাজারে ছাড়ার আগে জ্বালানি ভালোভাবে বিশুদ্ধ না করলে পোড়ানোর সময় বাতাসে কেবল CO₂ নয় — বরং সালফার (S), নাইট্রোজেন (N) ও ফসফরাসের (P) ক্ষতিকর অক্সাইডও বেরোয়! আর কম বাতাসে তৈরি হয় বিষাক্ত CO গ্যাস।",
    stageCaption: "অবিশুদ্ধ জ্বালানি বিশুদ্ধ না করে পোড়ালে বিষাক্ত অক্সাইড বাতাসে ছড়ায়!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · কার্বনিক এসিড",
    title: "CO₂ + H₂O → H₂CO₃ (বৃষ্টির পানিতে কার্বনিক এসিড!)",
    body: "বাতাসের CO₂ বৃষ্টির পানিতে মিশে মৃদু কার্বনিক এসিড (H₂CO₃) তৈরি করে। (সৎ নোট: সাধারণ বৃষ্টি এমনিতেই সামান্য অম্লীয়, pH ≈ 5.6; বিপজ্জনক এসিড বৃষ্টি মূলত H₂SO₄ ও HNO₃-এর কারণে হয়!)",
    stageCaption: "CO₂ + H₂O → H₂CO₃ (কার্বনিক এসিড)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · সালফিউরিক এসিড",
    title: "2SO₂ + O₂ → 2SO₃ এবং 2SO₃ + 2H₂O → 2H₂SO₄!",
    body: "অবিশুদ্ধ জ্বালানির সালফার পুড়ে SO₂ বানায়। সেটি বাতাসের অক্সিজেনের সাথে বিক্রিয়া করে SO₃ হয়, এবং বৃষ্টির পানিতে মিশে তৈরি করে তীব্র ক্ষয়কারক সালফিউরিক এসিড (H₂SO₄)!",
    stageCaption: "সালফিউরিক এসিড (H₂SO₄) — এসিড বৃষ্টির প্রধান ক্ষতিকর উপাদান!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · নাইট্রিক এসিড",
    title: "4NO₂ + 2H₂O + O₂ → 4HNO₃ (নাইট্রিক এসিড!)",
    body: "যানবাহন ও কারখানা থেকে বেরোনো NO₂ গ্যাস বৃষ্টির পানি ও অক্সিজেনের সাথে মিশে তীব্র নাইট্রিক এসিড (HNO₃) তৈরি করে।",
    stageCaption: "4NO₂ + 2H₂O + O₂ → 4HNO₃ (নাইট্রিক এসিড)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ক্ষতি ও ফটোকেমিক্যাল ধোঁয়া",
    title: "গাছ মরে, মাছ বাঁচে না + সূর্যালোকে ফটোকেমিক্যাল ধোঁয়া!",
    body: "এসিড বৃষ্টিতে গাছপালা মরে যায় এবং জলাশয়ের পানি অম্লীয় হয়ে মাছ ও জলজ প্রাণী মারা যায়। এছাড়া গাড়ির ধোঁয়ার CO, NOₓ ও অব্যবহৃত মিথেন সূর্যের আলোয় বিক্রিয়া করে বিষাক্ত ‘ফটোকেমিক্যাল ধোঁয়া’ (Photochemical Smog) তৈরি করে!",
    stageCaption: "বিশুদ্ধ জ্বালানি ব্যবহার = এসিড বৃষ্টি ও ফটোকেমিক্যাল ধোঁয়া রোধ ✓",
  },
];

export function FuelPurityAcidRainScrollStory() {
  const { activeStep, setActiveStep, stepRefs } = useActiveScrollStep(PURITY_STEPS.length);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(".fp-scene", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  return (
    <StoryFrame headerLabel="৮.২.৪ জ্বালানির বিশুদ্ধতা" steps={PURITY_STEPS} activeStep={activeStep} setActiveStep={setActiveStep} stepRefs={stepRefs} stageRef={stageRef}>
      <svg viewBox="0 0 470 218" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label="এসিড বৃষ্টি ও ফটোকেমিক্যাল ধোঁয়া তৈরির বিক্রিয়া">
        {activeStep === 0 && (
          <g className="fp-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fdba74">অবিশুদ্ধ জ্বালানিতে মিশ্রিত অপদ্রব্য</text>
            <rect x={44} y={62} width={166} height={86} rx={14} fill="rgba(249,115,22,0.14)" stroke="#fb923c" strokeWidth={1.8} />
            <text x={127} y={96} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fdba74">অবিশুদ্ধ জ্বালানি</text>
            <text x={127} y={118} textAnchor="middle" fontSize="9.8" fill="#fef3c7">S · N · P যৌগ মিশ্রিত</text>
            <text x={235} y={112} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fde047">→</text>
            <rect x={260} y={62} width={166} height={86} rx={14} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.8} />
            <text x={343} y={96} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fda4af">দহনে ক্ষতিকর গ্যাস</text>
            <text x={343} y={118} textAnchor="middle" fontSize="9.8" fill="#fecdd3">SO₂ · NO₂ · CO (কম O₂)</text>
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#fecdd3">তাই বাজারে ছাড়ার আগে জ্বালানি বিশুদ্ধ করা একান্ত জরুরি!</text>
          </g>
        )}
        {activeStep === 1 && (
          <g className="fp-scene">
            <text x={235} y={28} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#7dd3fc">১. কার্বনিক এসিড গঠন</text>
            <rect x={46} y={76} width={378} height={58} rx={14} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={2} />
            <text x={235} y={112} textAnchor="middle" fontSize="18" fontWeight="900" fill="#e0f2fe">CO₂ + H₂O  →  H₂CO₃</text>
            <text x={235} y={160} textAnchor="middle" fontSize="10" fill="#bae6fd">কার্বন ডাই-অক্সাইড + পানি → কার্বনিক এসিড</text>
            <text x={235} y={184} textAnchor="middle" fontSize="9.2" fill="#94a3b8">(স্বাভাবিক বৃষ্টি pH ≈ 5.6 · তীব্র এসিড বৃষ্টির মূল কারণ H₂SO₄ ও HNO₃)</text>
          </g>
        )}
        {activeStep === 2 && (
          <g className="fp-scene">
            <text x={235} y={26} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde047">২. সালফিউরিক এসিড গঠন (২ ধাপ)</text>
            <rect x={44} y={54} width={382} height={46} rx={12} fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth={1.6} />
            <text x={235} y={82} textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#fef08a">2SO₂ + O₂  →  2SO₃</text>
            <text x={235} y={116} textAnchor="middle" fontSize="14" fontWeight="900" fill="#fb923c">↓ + বৃষ্টির পানি (H₂O)</text>
            <rect x={44} y={128} width={382} height={48} rx={12} fill="rgba(244,63,94,0.16)" stroke="#fb7185" strokeWidth={1.8} />
            <text x={235} y={158} textAnchor="middle" fontSize="15.5" fontWeight="900" fill="#fda4af">2SO₃ + 2H₂O  →  2H₂SO₄</text>
            <text x={235} y={196} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#fecdd3">তীব্র ক্ষয়কারক সালফিউরিক এসিড!</text>
          </g>
        )}
        {activeStep === 3 && (
          <g className="fp-scene">
            <text x={235} y={28} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fb923c">৩. নাইট্রিক এসিড গঠন</text>
            <rect x={36} y={72} width={398} height={64} rx={14} fill="rgba(249,115,22,0.16)" stroke="#fb923c" strokeWidth={2} />
            <text x={235} y={110} textAnchor="middle" fontSize="16" fontWeight="900" fill="#fed7aa">4NO₂ + 2H₂O + O₂  →  4HNO₃</text>
            <text x={235} y={162} textAnchor="middle" fontSize="10.2" fill="#fdba74">নাইট্রোজেন ডাই-অক্সাইড + পানি + অক্সিজেন → নাইট্রিক এসিড</text>
            <text x={235} y={186} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">এসিড বৃষ্টিতে মাটি, গাছপালা ও জলাশয়ের মারাত্মক ক্ষতি হয়!</text>
          </g>
        )}
        {activeStep === 4 && (
          <g className="fp-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fda4af">এসিড বৃষ্টি ও ফটোকেমিক্যাল ধোঁয়ার প্রভাব</text>
            <rect x={28} y={54} width={196} height={102} rx={14} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.8} />
            <text x={126} y={88} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fda4af">এসিড বৃষ্টি</text>
            <text x={126} y={112} textAnchor="middle" fontSize="9.4" fill="#e2e8f0">গাছপালা মরে যায়</text>
            <text x={126} y={132} textAnchor="middle" fontSize="9.4" fill="#e2e8f0">মাছ ও জলজ প্রাণীর ক্ষতি</text>
            <rect x={246} y={54} width={196} height={102} rx={14} fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth={1.8} />
            <text x={344} y={88} textAnchor="middle" fontSize="11.2" fontWeight="900" fill="#fde047">ফটোকেমিক্যাল ধোঁয়া</text>
            <text x={344} y={112} textAnchor="middle" fontSize="9.2" fill="#e2e8f0">CO + NOₓ + অব্যবহৃত CH₄</text>
            <text x={344} y={132} textAnchor="middle" fontSize="9.2" fill="#fde68a">+ সূর্যালোক → বিষাক্ত ধোঁয়া!</text>
            <rect x={44} y={170} width={382} height={28} rx={9} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.2} />
            <text x={235} y={188} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#6ee7b7">সমাধান: জ্বালানি বিশুদ্ধকরণ ও পরিমিত ব্যবহার ✓</text>
          </g>
        )}
      </svg>
    </StoryFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. 8.2.5 Greenhouse Effect & Global Warming Scroll Story                   */
/* -------------------------------------------------------------------------- */

const GW_STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · ভারী CO₂ স্তর",
    title: "CO₂ ভারী গ্যাস বলে বায়ুমণ্ডলের নিচের অংশেই জমে থাকে!",
    body: "গাছপালা সালোকসংশ্লেষণে CO₂ নেয় বটে, কিন্তু প্রতিবছর এত বেশি জীবাশ্ম জ্বালানি পোড়ানো হচ্ছে যে বাড়তি CO₂ বাতাসে থেকে যাচ্ছে এবং অন্য গ্যাসের সাথে বিক্রিয়াও করছে না।",
    stageCaption: "অতিরিক্ত CO₂ বায়ুমণ্ডলের নিচের স্তরে একটি অদৃশ্য চাদর তৈরি করে!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · গ্রিনহাউস প্রভাব",
    title: "এই CO₂ প্রচুর তাপ ধরে রাখে — একেই বলে গ্রিনহাউস প্রভাব!",
    body: "সূর্যের আলো পৃথিবীতে ঢুকে ভূপৃষ্ঠ গরম করে। রাতে পৃথিবী সেই তাপ মহাকাশে ছেড়ে দিতে চায় — কিন্তু CO₂-সহ গ্রিনহাউস গ্যাসগুলো সেই তাপ আটকে রেখে পৃথিবীকে ধীরে ধীরে গরম করছে!",
    stageCaption: "গ্রিনহাউস প্রভাব: সূর্যের তাপ ঢোকে, কিন্তু CO₂ স্তরে আটকে বেরোতে পারে না!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · মেরুর বরফ গলন",
    title: "বৈশ্বিক উষ্ণায়নে মেরু অঞ্চলের বরফ গলে সমুদ্রের পানি বাড়ছে!",
    body: "পৃথিবীর গড় তাপমাত্রা বাড়তে থাকায় উত্তর ও দক্ষিণ মেরুর বিশাল বরফের স্তর গলে সমুদ্রে মিশছে — ফলে সমুদ্রপৃষ্ঠের উচ্চতা ধীরে ধীরে বৃদ্ধি পাচ্ছে!",
    stageCaption: "উষ্ণতা ↑ ⇒ মেরুর বরফ গলন ⇒ সমুদ্রের পানির উচ্চতা ↑",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · বাংলাদেশের ঝুঁকি",
    title: "বাংলাদেশসহ নিচু উপকূলীয় অঞ্চল পানির নিচে ডুবে যাওয়ার ঝুঁকিতে!",
    body: "সমুদ্রপৃষ্ঠের উচ্চতা বাড়তে থাকলে বাংলাদেশসহ বিশ্বের বহু দেশের নিচু উপকূলীয় এলাকা স্থায়ীভাবে তলিয়ে যেতে পারে! তাই গ্রিনহাউস গ্যাস কমানো আমাদের সবার দায়িত্ব।",
    stageCaption: "সবুজ শক্তি ও গাছ লাগানো — বৈশ্বিক উষ্ণায়ন রোধের প্রধান পথ ✓",
  },
];

export function GlobalWarmingGreenhouseScrollStory() {
  const { activeStep, setActiveStep, stepRefs } = useActiveScrollStep(GW_STEPS.length);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(".gw-scene", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  return (
    <StoryFrame headerLabel="৮.২.৫ বৈশ্বিক উষ্ণায়ন" steps={GW_STEPS} activeStep={activeStep} setActiveStep={setActiveStep} stepRefs={stepRefs} stageRef={stageRef}>
      <svg viewBox="0 0 470 218" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label="গ্রিনহাউস প্রভাব ও বৈশ্বিক উষ্ণায়নের ধাপসমূহ">
        {activeStep === 0 && (
          <g className="gw-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">বায়ুমণ্ডলের নিচের স্তরে জমে থাকা CO₂ চাদর</text>
            <circle cx={235} cy={176} r={96} fill="#0f766e" stroke="#34d399" strokeWidth={2.5} />
            <path d="M126 112 Q235 56 344 112" fill="none" stroke="rgba(251,113,133,0.75)" strokeWidth={10} strokeDasharray="10 6" />
            <text x={235} y={76} textAnchor="middle" fontSize="11" fontWeight="900" fill="#fda4af">ভারী CO₂ গ্যাসের স্তর</text>
            <text x={235} y={168} textAnchor="middle" fontSize="13" fontWeight="900" fill="#ecfdf5">পৃথিবী</text>
            <text x={235} y={196} textAnchor="middle" fontSize="9.4" fill="#a7f3d0">গাছ যতটা নেয়, তার চেয়ে অনেক বেশি CO₂ জমে যাচ্ছে!</text>
          </g>
        )}
        {activeStep === 1 && (
          <g className="gw-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fdba74">গ্রিনহাউস প্রভাব: তাপ আটকে পড়ছে!</text>
            <circle cx={72} cy={52} r={20} fill="#facc15" />
            <line x1={94} y1={66} x2={180} y2={132} stroke="#facc15" strokeWidth={3} />
            <polygon points="186,136 174,134 181,125" fill="#facc15" />
            <path d="M84 156 Q235 128 386 156 L386 196 L84 196 Z" fill="#1e3a8a" />
            <path d="M84 92 Q235 66 386 92" fill="none" stroke="#fb7185" strokeWidth={8} opacity={0.7} />
            <line x1={264} y1={142} x2={264} y2={88} stroke="#fb923c" strokeWidth={3} />
            <line x1={264} y1={88} x2={316} y2={140} stroke="#ef4444" strokeWidth={3} strokeDasharray="5 3" />
            <polygon points="322,146 310,142 318,134" fill="#ef4444" />
            <text x={235} y={64} textAnchor="middle" fontSize="9.6" fontWeight="900" fill="#fda4af">CO₂ স্তরে তাপ প্রতিফলিত হয়ে ফিরে আসে!</text>
            <text x={235} y={182} textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#fed7aa">ভূপৃষ্ঠের গড় তাপমাত্রা বাড়ছে ↑↑</text>
          </g>
        )}
        {activeStep === 2 && (
          <g className="gw-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#7dd3fc">মেরু অঞ্চলের বরফ গলে সমুদ্রের উচ্চতা বৃদ্ধি</text>
            <rect x={44} y={132} width={382} height={46} rx={6} fill="#0284c7" />
            <polygon points="94,132 140,68 188,132" fill="#e0f2fe" stroke="#bae6fd" strokeWidth={2} />
            <text x={140} y={120} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0c4a6e">বরফ গলছে</text>
            <text x={326} y={114} textAnchor="middle" fontSize="12" fontWeight="900" fill="#7dd3fc">সমুদ্রপৃষ্ঠ ↑↑</text>
            <line x1={284} y1={132} x2={370} y2={132} stroke="#fde047" strokeWidth={2.5} strokeDasharray="5 3" />
            <rect x={44} y={184} width={382} height={24} rx={8} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.2} />
            <text x={235} y={200} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#bae6fd">বৈশ্বিক উষ্ণায়ন → বরফ গলন → সমুদ্রের পানি বৃদ্ধি</text>
          </g>
        )}
        {activeStep === 3 && (
          <g className="gw-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fda4af">নিচু উপকূলীয় অঞ্চল ডুবে যাওয়ার ঝুঁকি!</text>
            <rect x={44} y={118} width={220} height={58} rx={6} fill="#0369a1" />
            <rect x={240} y={102} width={186} height={74} rx={8} fill="#166534" stroke="#4ade80" strokeWidth={1.8} />
            <rect x={230} y={120} width={54} height={56} fill="rgba(14,165,233,0.65)" />
            <text x={142} y={150} textAnchor="middle" fontSize="11" fontWeight="900" fill="#bae6fd">বাড়তি সমুদ্রের পানি →</text>
            <text x={346} y={142} textAnchor="middle" fontSize="11" fontWeight="900" fill="#dcfce7">বাংলাদেশসহ</text>
            <text x={346} y={158} textAnchor="middle" fontSize="9.5" fill="#fde68a">উপকূলীয় অঞ্চল ঝুঁকিতে!</text>
            <rect x={44} y={184} width={382} height={24} rx={8} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.2} />
            <text x={235} y={200} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6ee7b7">সমাধান: কম CO₂ নির্গমন · বেশি গাছ লাগানো · পরিষ্কার শক্তি ✓</text>
          </g>
        )}
      </svg>
    </StoryFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. 8.2.6 Ethanol as Fuel Scroll Story                                      */
/* -------------------------------------------------------------------------- */

const ETH_STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · ইথানল কী?",
    title: "ইথানলের অপর নাম ইথাইল অ্যালকোহল — সংকেত CH₃–CH₂–OH!",
    body: "এটি একটি জৈব জ্বালানি (বায়োফুয়েল) যা শস্য বা উদ্ভিজ্জ উৎস থেকে তৈরি করা যায়। জীবাশ্ম জ্বালানি পেট্রল বা ডিজেলের মতোই ইথানল দহনযোগ্য!",
    stageCaption: "ইথানল (ইথাইল অ্যালকোহল): CH₃–CH₂–OH (বা C₂H₅OH)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · ইথানলের দহন",
    title: "ইথানল পোড়ালে প্রচুর তাপ উৎপন্ন হয়!",
    body: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O + তাপ! তাই জীবাশ্ম জ্বালানির মতোই তাপ ইঞ্জিনে ইথানল ব্যবহার করে কলকারখানা, গাড়ি, বিমান ও জাহাজ চালানো সম্ভব!",
    stageCaption: "ইথানলের পূর্ণ দহনে CO₂, H₂O ও প্রয়োজনীয় তাপশক্তি তৈরি হয়।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · E10 জ্বালানি মিশ্রণ",
    title: "যুক্তরাষ্ট্রের গাড়িতে পেট্রলের সাথে ১০% ইথানল মেশানো হয়!",
    body: "উত্তর আমেরিকাসহ অনেক দেশে জীবাশ্ম জ্বালানির সাথে ইথানল মিশিয়ে (যেমন 10% ইথানল + 90% পেট্রল = E10) তাপ ইঞ্জিনে ব্যবহার করা হচ্ছে!",
    stageCaption: "10% ইথানল + 90% পেট্রল = বাস্তবে ব্যবহৃত আধুনিক মোটর জ্বালানি!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · পরিবেশ ও ভবিষ্যতের লাভ",
    title: "ইথানলের ব্যবহার বাড়লে জীবাশ্ম জ্বালানির ওপর চাপ কমে!",
    body: "আমরা যত বেশি নবায়নযোগ্য ইথানলকে জ্বালানি হিসেবে ব্যবহার করব, ততই সীমিত পেট্রোলিয়াম ও জীবাশ্ম জ্বালানির ওপর চাপ কমবে ও পরিবেশ সুরক্ষিত থাকবে!",
    stageCaption: "ইথানল ব্যবহার ↑ ⇒ জীবাশ্ম জ্বালানির ওপর চাপ ↓ ✓",
  },
];

export function EthanolFuelScrollStory() {
  const { activeStep, setActiveStep, stepRefs } = useActiveScrollStep(ETH_STEPS.length);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(".et-scene", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  return (
    <StoryFrame headerLabel="৮.২.৬ ইথানল জ্বালানি" steps={ETH_STEPS} activeStep={activeStep} setActiveStep={setActiveStep} stepRefs={stepRefs} stageRef={stageRef}>
      <svg viewBox="0 0 470 218" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label="জ্বালানি হিসেবে ইথানলের ব্যবহার">
        {activeStep === 0 && (
          <g className="et-scene">
            <text x={235} y={26} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6ee7b7">ইথানল / ইথাইল অ্যালকোহল</text>
            <rect x={80} y={66} width={310} height={68} rx={16} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={2.2} />
            <text x={235} y={108} textAnchor="middle" fontSize="22" fontWeight="900" fill="#a7f3d0">CH₃–CH₂–OH</text>
            <text x={235} y={162} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#cbd5e1">পেট্রল, ডিজেল বা কেরোসিনের মতোই দহনযোগ্য!</text>
            <text x={235} y={186} textAnchor="middle" fontSize="9.4" fill="#6ee7b7">আণবিক সংকেত: C₂H₅OH (নবায়নযোগ্য জৈব জ্বালানি)</text>
          </g>
        )}
        {activeStep === 1 && (
          <g className="et-scene">
            <text x={235} y={26} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fdba74">ইথানলের পূর্ণ দহন</text>
            <rect x={36} y={66} width={398} height={60} rx={14} fill="rgba(249,115,22,0.14)" stroke="#fb923c" strokeWidth={2} />
            <text x={235} y={102} textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#fed7aa">C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O + তাপ</text>
            <text x={235} y={158} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#cbd5e1">তাপ ইঞ্জিনে পুড়িয়ে চালানো যায়:</text>
            <text x={235} y={182} textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#fde047">গাড়ি · কলকারখানা · জাহাজ · বিমান</text>
          </g>
        )}
        {activeStep === 2 && (
          <g className="et-scene">
            <text x={235} y={26} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#7dd3fc">E10 মিশ্রণ (যুক্তরাষ্ট্রে ব্যবহৃত!)</text>
            <rect x={60} y={72} width={350} height={54} rx={12} fill="#1e293b" stroke="#64748b" strokeWidth={1.8} />
            <rect x={64} y={76} width={308} height={46} rx={9} fill="#f59e0b" />
            <rect x={372} y={76} width={34} height={46} rx={9} fill="#34d399" />
            <text x={218} y={104} textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#451a03">90% পেট্রল</text>
            <text x={235} y={154} textAnchor="middle" fontSize="11" fontWeight="900" fill="#6ee7b7">ডান দিকের সবুজ অংশ = 10% ইথানল!</text>
            <text x={235} y={180} textAnchor="middle" fontSize="9.6" fill="#cbd5e1">উত্তর আমেরিকাসহ বহু দেশে গাড়িতে এই মিশ্রণ ব্যবহৃত হয়</text>
          </g>
        )}
        {activeStep === 3 && (
          <g className="et-scene">
            <text x={235} y={26} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6ee7b7">জীবাশ্ম জ্বালানির ওপর চাপ কমে!</text>
            <rect x={44} y={64} width={170} height={82} rx={14} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.8} />
            <text x={129} y={98} textAnchor="middle" fontSize="12" fontWeight="900" fill="#6ee7b7">ইথানল ব্যবহার ↑</text>
            <text x={129} y={118} textAnchor="middle" fontSize="9.4" fill="#d1fae5">নবায়নযোগ্য বিকল্প</text>
            <text x={235} y={112} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fde047">⇒</text>
            <rect x={256} y={64} width={170} height={82} rx={14} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.8} />
            <text x={341} y={98} textAnchor="middle" fontSize="12" fontWeight="900" fill="#7dd3fc">জীবাশ্মের চাপ ↓</text>
            <text x={341} y={118} textAnchor="middle" fontSize="9.4" fill="#bae6fd">ভবিষ্যৎ জ্বালানি সুরক্ষিত</text>
            <rect x={44} y={168} width={382} height={28} rx={9} fill="rgba(16,185,129,0.18)" stroke="#34d399" strokeWidth={1.2} />
            <text x={235} y={186} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#a7f3d0">টেকসই জ্বালানির পথে ইথানল একটি বড় পদক্ষেপ! ✓</text>
          </g>
        )}
      </svg>
    </StoryFrame>
  );
}
