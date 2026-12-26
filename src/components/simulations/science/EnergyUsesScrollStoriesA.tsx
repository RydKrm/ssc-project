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
/* 1. 8.2.1 Energy Conversion Uses Scroll Story                               */
/* -------------------------------------------------------------------------- */

const CONV_STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "উদাহরণ ১ · জ্বালানি পোড়ানো",
    title: "কয়লা, কাঠ বা প্রাকৃতিক গ্যাস (CH₄) পোড়ালে পাই তাপ ও আলো!",
    body: "প্রাকৃতিক গ্যাসের প্রধান উপাদান মিথেন (CH₄)। বাতাসের অক্সিজেনের (O₂) সাথে দহন ঘটলে তৈরি হয় CO₂, জলীয় বাষ্প (H₂O), তাপ এবং আলো!",
    stageCaption: "CH₄ + 2O₂ → CO₂ + 2H₂O + তাপ ও আলো (রাসায়নিক → তাপ + আলো)।",
  },
  {
    id: 1,
    tag: "উদাহরণ ২ · আতশবাজি",
    title: "আতশবাজির রাসায়নিক বিক্রিয়া → আকাশে রঙিন আলো ও শব্দ!",
    body: "উৎসবের রাতে আকাশে ফোটা আতশবাজির ভেতরে বিশেষ রাসায়নিক পদার্থ থাকে। বিক্রিয়া ঘটলে সঞ্চিত রাসায়নিক শক্তি মুহূর্তেই উজ্জ্বল আলো ও জোরে শব্দ শক্তিতে রূপান্তরিত হয়!",
    stageCaption: "আতশবাজি: রাসায়নিক শক্তি → আলো শক্তি + শব্দ শক্তি!",
  },
  {
    id: 2,
    tag: "উদাহরণ ৩ · ড্রাই সেল (পেনসিল ব্যাটারি)",
    title: "টর্চলাইট, ঘড়ি, মাউস ও রিমোটের ড্রাই সেল → বিদ্যুৎ শক্তি!",
    body: "আমাদের প্রতিদিনের পেনসিল ব্যাটারি আসলে ড্রাই সেল। এর ভেতরের রাসায়নিক বিক্রিয়ায় ইলেকট্রন প্রবাহ তৈরি হয় — ফলে রাসায়নিক শক্তি সরাসরি বিদ্যুৎ শক্তিতে বদলে যায়!",
    stageCaption: "ড্রাই সেল: রাসায়নিক শক্তি → বিদ্যুৎ শক্তি (টর্চ, ঘড়ি, রিমোট চলে!)।",
  },
  {
    id: 3,
    tag: "উদাহরণ ৪ · ডেনিয়েল সেল",
    title: "Zn + CuSO₄ → ZnSO₄ + Cu: দুটি দ্রবণে রাসায়নিক থেকে বিদ্যুৎ!",
    body: "ZnSO₄ দ্রবণে Zn দণ্ড এবং CuSO₄ দ্রবণে Cu দণ্ড বসিয়ে ডেনিয়েল সেল বানানো হয়। Zn → Zn²⁺ + 2e⁻ ও Cu²⁺ + 2e⁻ → Cu বিক্রিয়ায় তারের মধ্য দিয়ে বিদ্যুৎ শক্তি উৎপন্ন হয়!",
    stageCaption: "ডেনিয়েল সেল: Zn(s) + CuSO₄(aq) → ZnSO₄(aq) + Cu(s) + বিদ্যুৎ!",
  },
];

export function EnergyConversionUsesScrollStory() {
  const { activeStep, setActiveStep, stepRefs } = useActiveScrollStep(CONV_STEPS.length);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(".ec-scene", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  return (
    <StoryFrame headerLabel="৮.২.১ শক্তির রূপান্তর" steps={CONV_STEPS} activeStep={activeStep} setActiveStep={setActiveStep} stepRefs={stepRefs} stageRef={stageRef}>
      <svg viewBox="0 0 470 218" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label="রাসায়নিক শক্তি রূপান্তরের উদাহরণ">
        {activeStep === 0 && (
          <g className="ec-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fdba74">জ্বালানি পোড়ানো: CH₄ + 2O₂ → CO₂ + 2H₂O + তাপ ও আলো</text>
            <rect x={44} y={62} width={130} height={80} rx={14} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={1.8} />
            <text x={109} y={96} textAnchor="middle" fontSize="13" fontWeight="900" fill="#bae6fd">মিথেন (CH₄)</text>
            <text x={109} y={116} textAnchor="middle" fontSize="9.5" fill="#7dd3fc">+ বাতাসের O₂</text>
            <text x={210} y={108} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fde047">→</text>
            <path d="M295 144 Q266 94 295 54 Q324 94 295 144 Z" fill="rgba(249,115,22,0.85)" />
            <path d="M295 138 Q278 106 295 76 Q312 106 295 138 Z" fill="rgba(254,240,138,0.92)" />
            <text x={386} y={96} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#fdba74">তাপ + আলো!</text>
            <text x={386} y={116} textAnchor="middle" fontSize="9.2" fill="#cbd5e1">+ CO₂ + H₂O</text>
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(249,115,22,0.16)" stroke="#fb923c" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fed7aa">রাসায়নিক শক্তি → তাপ শক্তি + আলোক শক্তি ✓</text>
          </g>
        )}
        {activeStep === 1 && (
          <g className="ec-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde047">আতশবাজি: রাসায়নিক শক্তি → আলো + শব্দ!</text>
            <circle cx={235} cy={98} r={46} fill="rgba(251,191,36,0.16)" stroke="#fde047" strokeWidth={1.5} strokeDasharray="5 4" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => {
              const rad = (ang * Math.PI) / 180;
              return (
                <line
                  key={ang}
                  x1={235 + Math.cos(rad) * 14}
                  y1={98 + Math.sin(rad) * 14}
                  x2={235 + Math.cos(rad) * 56}
                  y2={98 + Math.sin(rad) * 56}
                  stroke={ang % 90 === 0 ? "#fb7185" : "#fde047"}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx={235} cy={98} r={12} fill="#fff7ed" />
            <text x={94} y={102} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fda4af">রঙিন আলো ✨</text>
            <text x={378} y={102} textAnchor="middle" fontSize="11" fontWeight="800" fill="#7dd3fc">জোর শব্দ 🔊</text>
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(251,191,36,0.16)" stroke="#fbbf24" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fef08a">ভেতরের রাসায়নিক বিক্রিয়া → আলোক ও শব্দ শক্তি ✓</text>
          </g>
        )}
        {activeStep === 2 && (
          <g className="ec-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6ee7b7">ড্রাই সেল (পেনসিল ব্যাটারি) → বিদ্যুৎ শক্তি!</text>
            <rect x={78} y={66} width={144} height={74} rx={12} fill="#1e293b" stroke="#34d399" strokeWidth={2.5} />
            <rect x={222} y={88} width={14} height={30} rx={4} fill="#fbbf24" />
            <text x={150} y={98} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#6ee7b7">ড্রাই সেল</text>
            <text x={150} y={118} textAnchor="middle" fontSize="9.2" fill="#cbd5e1">(−)  রাসায়নিক বিক্রিয়া  (+)</text>
            <line x1={236} y1={103} x2={316} y2={103} stroke="#fde047" strokeWidth={3.5} strokeDasharray="6 4" />
            <polygon points="322,103 312,96 312,110" fill="#fde047" />
            <rect x={324} y={70} width={104} height={66} rx={12} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.6} />
            <text x={376} y={96} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#a7f3d0">টর্চ · ঘড়ি</text>
            <text x={376} y={115} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#a7f3d0">মাউস · রিমোট</text>
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">ড্রাই সেলে রাসায়নিক শক্তি → বিদ্যুৎ শক্তি ✓</text>
          </g>
        )}
        {activeStep === 3 && (
          <g className="ec-scene">
            <text x={235} y={22} textAnchor="middle" fontSize="11" fontWeight="800" fill="#7dd3fc">ডেনিয়েল সেল: Zn + CuSO₄ → ZnSO₄ + Cu</text>
            {/* Left Beaker: Zn in ZnSO₄ */}
            <rect x={54} y={66} width={124} height={86} rx={10} fill="rgba(148,163,184,0.16)" stroke="#94a3b8" strokeWidth={2} />
            <rect x={82} y={50} width={22} height={88} rx={4} fill="#cbd5e1" />
            <text x={93} y={98} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0f172a">Zn</text>
            <text x={116} y={142} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#e2e8f0">ZnSO₄(aq)</text>
            {/* Right Beaker: Cu in CuSO₄ */}
            <rect x={292} y={66} width={124} height={86} rx={10} fill="rgba(14,165,233,0.28)" stroke="#38bdf8" strokeWidth={2} />
            <rect x={366} y={50} width={22} height={88} rx={4} fill="#ea580c" />
            <text x={377} y={98} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#fff7ed">Cu</text>
            <text x={354} y={142} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#bae6fd">CuSO₄(aq)</text>
            {/* Wire + Voltmeter */}
            <path d="M93 50 L93 36 L377 36 L377 50" fill="none" stroke="#fde047" strokeWidth={2.8} />
            <circle cx={235} cy={36} r={14} fill="#422006" stroke="#fde047" strokeWidth={2} />
            <text x={235} y={40} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fef08a">e⁻→</text>
            {/* Salt bridge */}
            <path d="M150 92 L150 62 L320 62 L320 92" fill="none" stroke="#6ee7b7" strokeWidth={5} strokeLinecap="round" />
            <text x={235} y={76} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#6ee7b7">লবণ সেতু</text>
            <rect x={38} y={168} width={394} height={30} rx={9} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#bae6fd">Zn (2e⁻ ছাড়ে) → তারে বিদ্যুৎ প্রবাহ → Cu²⁺ (2e⁻ নেয়) ✓</text>
          </g>
        )}
      </svg>
    </StoryFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. 8.2.2 Photosynthesis & Life Uses Scroll Story                           */
/* -------------------------------------------------------------------------- */

const LIFE_STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ব্যবহার ১ · রান্না ও শিল্প-কারখানা",
    title: "রান্নাঘরের চুলা, ইটভাটা ও লোহা-ইস্পাত কারখানায় তাপশক্তি!",
    body: "কাঠ বা প্রাকৃতিক গ্যাসের রাসায়নিক শক্তি পুড়িয়ে রান্না করা হয়, ইটভাটায় ইট ও মাটির পাত্র পোড়ানো হয়, আর লোহা-ইস্পাত ও সিরামিকস কারখানায় প্রচুর তাপ তৈরি করা হয়!",
    stageCaption: "কাঠ/গ্যাস/কয়লার রাসায়নিক শক্তি → প্রয়োজনীয় তাপশক্তি!",
  },
  {
    id: 1,
    tag: "ব্যবহার ২ · তাপ ইঞ্জিন ও পরিবহন",
    title: "তাপশক্তি → যান্ত্রিক শক্তি: গাড়ি, জাহাজ, বিমান ও রেলগাড়ি চলে!",
    body: "ইঞ্জিনের দহন চেম্বারে কয়লা, পেট্রোলিয়াম বা প্রাকৃতিক গ্যাস পুড়ে যে তাপশক্তি তৈরি হয়, তা যান্ত্রিক শক্তিতে রূপান্তর হয়ে বিশাল গাড়ি, রেলগাড়ি, জাহাজ ও বিমান চালায়!",
    stageCaption: "রাসায়নিক শক্তি → তাপ শক্তি → যান্ত্রিক শক্তি (পরিবহন ব্যবস্থা)!",
  },
  {
    id: 2,
    tag: "ব্যবহার ৩ · সালোকসংশ্লেষণ",
    title: "সূর্যের আলো ক্লোরোফিলে জমা হয় গ্লুকোজ (C₆H₁₂O₆) হয়ে!",
    body: "উদ্ভিদ মাটি থেকে শোষিত পানি (12H₂O) ও বায়ু থেকে নেওয়া কার্বন ডাই-অক্সাইডের (6CO₂) সাথে সূর্যালোক ও ক্লোরোফিলের সহায়তায় গ্লুকোজ (C₆H₁₂O₆), অক্সিজেন (6O₂) ও পানি (6H₂O) তৈরি করে! এভাবেই সৌরশক্তি রাসায়নিক শক্তি হয়ে খাদ্যে জমা থাকে।",
    stageCaption: "6CO₂ + 12H₂O —[সূর্যালোক/ক্লোরোফিল]→ C₆H₁₂O₆ + 6O₂ + 6H₂O",
  },
  {
    id: 3,
    tag: "ব্যবহার ৪ · প্রাণীর দেহে শক্তির উৎস",
    title: "শর্করা, প্রোটিন ও চর্বি থেকে পাওয়া রাসায়নিক শক্তিতেই প্রাণের অস্তিত্ব!",
    body: "মানুষ ও প্রাণীরা উদ্ভিদ থেকে পাওয়া শর্করা, প্রোটিন ও চর্বি খাদ্য হিসেবে গ্রহণ করে। শরীরের ভেতর এগুলো ভেঙে রাসায়নিক শক্তি তাপ ও জৈব শক্তিতে রূপান্তর হয়ে আমাদের সব কাজকর্ম চালায়!",
    stageCaption: "রাসায়নিক শক্তি ছাড়া পৃথিবীতে প্রাণের অস্তিত্ব অসম্ভব!",
  },
];

export function PhotosynthesisAndLifeScrollStory() {
  const { activeStep, setActiveStep, stepRefs } = useActiveScrollStep(LIFE_STEPS.length);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(".pl-scene", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  return (
    <StoryFrame headerLabel="৮.২.২ শক্তির ব্যবহার" steps={LIFE_STEPS} activeStep={activeStep} setActiveStep={setActiveStep} stepRefs={stepRefs} stageRef={stageRef}>
      <svg viewBox="0 0 470 218" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label="রাসায়নিক শক্তির ব্যবহার ও সালোকসংশ্লেষণ">
        {activeStep === 0 && (
          <g className="pl-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fdba74">রান্না, ইটভাটা ও ভারী কারখানায় তাপশক্তি!</text>
            {[
              { x: 34, t: "রান্নার চুলা", s: "কাঠ ও প্রাকৃতিক গ্যাস", c: "#fb923c" },
              { x: 174, t: "ইটভাটা", s: "ইট ও মাটির পাত্র", c: "#ef4444" },
              { x: 314, t: "ইস্পাত/সিরামিকস", s: "কয়লা ও গ্যাসের তাপ", c: "#f59e0b" },
            ].map((card) => (
              <g key={card.t}>
                <rect x={card.x} y={62} width={122} height={84} rx={14} fill="rgba(249,115,22,0.14)" stroke={card.c} strokeWidth={1.8} />
                <text x={card.x + 61} y={98} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#fed7aa">{card.t}</text>
                <text x={card.x + 61} y={118} textAnchor="middle" fontSize="9.2" fill="#e2e8f0">{card.s}</text>
              </g>
            ))}
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(249,115,22,0.14)" stroke="#fb923c" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fdba74">পৃথিবীতে রাসায়নিক শক্তিই সবচেয়ে বেশি ব্যবহৃত শক্তি! ✓</text>
          </g>
        )}
        {activeStep === 1 && (
          <g className="pl-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#7dd3fc">তাপ ইঞ্জিন: জ্বালানি থেকে গাড়ি, জাহাজ, বিমান, রেল!</text>
            <rect x={30} y={76} width={114} height={62} rx={12} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.6} />
            <text x={87} y={102} textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#bae6fd">খনিজ জ্বালানি</text>
            <text x={87} y={120} textAnchor="middle" fontSize="8.8" fill="#cbd5e1">কয়লা/তেল/গ্যাস</text>
            <text x={162} y={113} textAnchor="middle" fontSize="18" fontWeight="900" fill="#fde047">→</text>
            <rect x={180} y={76} width={110} height={62} rx={12} fill="rgba(249,115,22,0.16)" stroke="#fb923c" strokeWidth={1.6} />
            <text x={235} y={102} textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#fdba74">দহন চেম্বার</text>
            <text x={235} y={120} textAnchor="middle" fontSize="8.8" fill="#cbd5e1">তাপশক্তি উৎপন্ন</text>
            <text x={308} y={113} textAnchor="middle" fontSize="18" fontWeight="900" fill="#fde047">→</text>
            <rect x={326} y={76} width={114} height={62} rx={12} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.6} />
            <text x={383} y={102} textAnchor="middle" fontSize="10.8" fontWeight="900" fill="#a7f3d0">যান্ত্রিক শক্তি</text>
            <text x={383} y={120} textAnchor="middle" fontSize="8.6" fill="#cbd5e1">গাড়ি·জাহাজ·বিমান</text>
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="10" fontWeight="800" fill="#bae6fd">রাসায়নিক শক্তি → তাপ শক্তি → যান্ত্রিক শক্তি ✓</text>
          </g>
        )}
        {activeStep === 2 && (
          <g className="pl-scene">
            <text x={235} y={22} textAnchor="middle" fontSize="10.6" fontWeight="800" fill="#6ee7b7">6CO₂ + 12H₂O —[সূর্যালোক / ক্লোরোফিল]→ C₆H₁₂O₆ + 6O₂ + 6H₂O</text>
            <circle cx={92} cy={62} r={22} fill="#facc15" />
            <text x={92} y={66} textAnchor="middle" fontSize="8.8" fontWeight="900" fill="#422006">সূর্যালোক</text>
            <ellipse cx={235} cy={104} rx={72} ry={40} fill="#166534" stroke="#4ade80" strokeWidth={2.5} />
            <text x={235} y={100} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#dcfce7">সবুজ পাতা</text>
            <text x={235} y={117} textAnchor="middle" fontSize="8.8" fill="#86efac">(ক্লোরোফিল)</text>
            <text x={82} y={116} textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#7dd3fc">6CO₂ + 12H₂O →</text>
            <text x={392} y={92} textAnchor="middle" fontSize="9.8" fontWeight="900" fill="#fde047">→ C₆H₁₂O₆</text>
            <text x={392} y={112} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#6ee7b7">+ 6O₂ + 6H₂O</text>
            <rect x={36} y={166} width={398} height={32} rx={9} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.2} />
            <text x={235} y={186} textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#a7f3d0">সূর্যালোক রাসায়নিক শক্তি হয়ে গ্লুকোজ (শর্করা) অণুতে সঞ্চিত হয়! ✓</text>
          </g>
        )}
        {activeStep === 3 && (
          <g className="pl-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">উদ্ভিদ ও প্রাণীদেহ: জৈব শক্তির রাসায়নিক যন্ত্র!</text>
            {[
              { x: 46, t: "শর্করা", s: "ভাত, আলু, ফল", c: "#fde047" },
              { x: 180, t: "প্রোটিন", s: "মাছ, ডাল, ডিম", c: "#34d399" },
              { x: 314, t: "চর্বি", s: "তেল, বাদাম, দুধ", c: "#fb923c" },
            ].map((b) => (
              <g key={b.t}>
                <rect x={b.x} y={62} width={112} height={74} rx={12} fill="rgba(30,41,59,0.9)" stroke={b.c} strokeWidth={2} />
                <text x={b.x + 56} y={96} textAnchor="middle" fontSize="13" fontWeight="900" fill={b.c}>{b.t}</text>
                <text x={b.x + 56} y={116} textAnchor="middle" fontSize="9.2" fill="#e2e8f0">{b.s}</text>
              </g>
            ))}
            <rect x={40} y={158} width={390} height={38} rx={10} fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth={1.3} />
            <text x={235} y={181} textAnchor="middle" fontSize="10.2" fontWeight="800" fill="#fef08a">দেহে রাসায়নিক শক্তি → তাপ ও জৈবিক শক্তি ⇒ প্রাণের অস্তিত্ব! ✓</text>
          </g>
        )}
      </svg>
    </StoryFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. 8.2.3 Proper Use of Fossil Fuels Scroll Story                           */
/* -------------------------------------------------------------------------- */

const FOSSIL_STEPS: StoryStep[] = [
  {
    id: 0,
    tag: "ধাপ ১ · সীমিত জীবাশ্ম জ্বালানি",
    title: "পেট্রোলিয়াম, কয়লা ও প্রাকৃতিক গ্যাস — প্রকৃতিতে সীমিত সঞ্চয়!",
    body: "কোটি কোটি বছর ধরে তৈরি হওয়া এসব জীবাশ্ম জ্বালানি আমাদের প্রয়োজনীয় তাপ ও বিদ্যুৎ দেয়। কিন্তু আজ আমরা যে হারে খরচ করছি, প্রকৃতি সেই হারে নতুন করে তৈরি করতে পারছে না!",
    stageCaption: "অতিরিক্ত ব্যবহার করলে একদিন জীবাশ্ম জ্বালানির ভাণ্ডার ফুরিয়ে যাবে!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · CO ও CO₂ নির্গমন",
    title: "জীবাশ্ম জ্বালানি পোড়ালে তৈরি হয় CO₂ ও বিষাক্ত CO!",
    body: "পাঠ্যবইয়ের তথ্য অনুযায়ী প্রতিবছর জীবাশ্ম জ্বালানি পোড়ানোর ফলে প্রায় 21.3 বিলিয়ন টন CO₂ উৎপন্ন হচ্ছে (সাম্প্রতিক বৈশ্বিক নির্গমন ৩৬–৩৭ বিলিয়ন টনেরও বেশি!)।",
    stageCaption: "দহনের ফলে বিপুল পরিমাণ কার্বন ডাই-অক্সাইড বাতাসে জমা হচ্ছে!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · উষ্ণায়ন ও এসিড বৃষ্টি",
    title: "CO₂ তাপ ধরে পৃথিবীকে গরম করে ও বৃষ্টির পানিতে H₂CO₃ বানায়!",
    body: "CO₂ একটি গ্রিনহাউস গ্যাস — এটি তাপ ধরে রেখে বিশ্বকে উষ্ণ করছে। আবার বৃষ্টির পানিতে মিশে কার্বনিক এসিড (CO₂ + H₂O → H₂CO₃) তৈরি করে (এবং অবিশুদ্ধ জ্বালানির অক্সাইডগুলোর সাথে মিলে এসিড বৃষ্টি ঘটায়)।",
    stageCaption: "একদিকে বৈশ্বিক উষ্ণায়ন, অন্যদিকে এসিড বৃষ্টি — দুটোই জীবের জন্য হুমকি!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · আমাদের করণীয়",
    title: "পরিমিত ব্যবহার ও অপচয় রোধেই ভবিষ্যৎ নিরাপদ!",
    body: "প্রয়োজনের অতিরিক্ত বিদ্যুৎ, গ্যাস বা জ্বালানি খরচ না করে পরিমিত ব্যবহার করলে একদিকে যেমন জ্বালানির ওপর চাপ কমে, অন্যদিকে পরিবেশের ক্ষতিও অনেক কমে যায়!",
    stageCaption: "জ্বালানি বাঁচাও = পৃথিবী ও আগামী প্রজন্মকে বাঁচাও ✓",
  },
];

export function FossilFuelConservationScrollStory() {
  const { activeStep, setActiveStep, stepRefs } = useActiveScrollStep(FOSSIL_STEPS.length);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(".ff-scene", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  return (
    <StoryFrame headerLabel="৮.২.৩ যথাযথ ব্যবহার" steps={FOSSIL_STEPS} activeStep={activeStep} setActiveStep={setActiveStep} stepRefs={stepRefs} stageRef={stageRef}>
      <svg viewBox="0 0 470 218" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label="জীবাশ্ম জ্বালানির যথাযথ ব্যবহার ও পরিবেশ সুরক্ষা">
        {activeStep === 0 && (
          <g className="ff-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fde68a">জীবাশ্ম জ্বালানি: সীমিত ও অনবায়নযোগ্য সম্পদ!</text>
            <rect x={80} y={64} width={310} height={38} rx={19} fill="#1e293b" stroke="#64748b" strokeWidth={1.8} />
            <rect x={84} y={68} width={118} height={30} rx={15} fill="#f59e0b" />
            <text x={235} y={88} textAnchor="middle" fontSize="11" fontWeight="900" fill="#f8fafc">মজুদ দ্রুত কমছে ↓↓↓</text>
            <text x={235} y={134} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#cbd5e1">কয়লা · পেট্রোলিয়াম · প্রাকৃতিক গ্যাস</text>
            <rect x={44} y={162} width={382} height={34} rx={9} fill="rgba(245,158,11,0.14)" stroke="#f59e0b" strokeWidth={1.2} />
            <text x={235} y={183} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#fde68a">অতিরিক্ত ব্যবহারে এগুলো একদিন পুরোপুরি ফুরিয়ে যাবে!</text>
          </g>
        )}
        {activeStep === 1 && (
          <g className="ff-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fdba74">প্রতিবছর বিশাল CO₂ নির্গমন!</text>
            <rect x={140} y={96} width={44} height={60} fill="#475569" />
            <rect x={286} y={96} width={44} height={60} fill="#475569" />
            <circle cx={162} cy={72} r={20} fill="rgba(148,163,184,0.4)" />
            <circle cx={194} cy={54} r={16} fill="rgba(148,163,184,0.3)" />
            <circle cx={308} cy={72} r={20} fill="rgba(251,113,133,0.4)" />
            <text x={235} y={84} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#fda4af">CO₂ + CO ↑</text>
            <rect x={40} y={164} width={390} height={36} rx={10} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.3} />
            <text x={235} y={186} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#fecdd3">পাঠ্যবই: 21.3 বিলিয়ন টন/বছর (সাম্প্রতিক বৈশ্বিক মান ~36–37+ বিলিয়ন টন!)</text>
          </g>
        )}
        {activeStep === 2 && (
          <g className="ff-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fda4af">দুটি বড় বিপদ: উষ্ণায়ন ও এসিড বৃষ্টি!</text>
            <rect x={30} y={56} width={192} height={96} rx={14} fill="rgba(249,115,22,0.14)" stroke="#fb923c" strokeWidth={1.8} />
            <text x={126} y={92} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fdba74">গ্রিনহাউস প্রভাব</text>
            <text x={126} y={114} textAnchor="middle" fontSize="9.5" fill="#e2e8f0">CO₂ তাপ আটকে রাখে</text>
            <text x={126} y={132} textAnchor="middle" fontSize="9.5" fill="#fca5a5">→ পৃথিবী গরম হচ্ছে!</text>
            <rect x={248} y={56} width={192} height={96} rx={14} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={1.8} />
            <text x={344} y={92} textAnchor="middle" fontSize="12" fontWeight="900" fill="#7dd3fc">এসিড বৃষ্টি</text>
            <text x={344} y={114} textAnchor="middle" fontSize="9.5" fill="#e2e8f0">CO₂ + H₂O → H₂CO₃</text>
            <text x={344} y={132} textAnchor="middle" fontSize="9.5" fill="#bae6fd">(সাথে SO₂/NO₂ এসিড)</text>
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.2} />
            <text x={235} y={187} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#fecdd3">অনিয়ন্ত্রিত ব্যবহারে জীববৈচিত্র্য ও মানবজীবন হুমকির মুখে পড়ে!</text>
          </g>
        )}
        {activeStep === 3 && (
          <g className="ff-scene">
            <text x={235} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#6ee7b7">পরিমিত ব্যবহার + নবায়নযোগ্য শক্তি = সবুজ পৃথিবী!</text>
            {[
              { x: 34, t: "অপচয় রোধ", s: "প্রয়োজনে জ্বালানি" },
              { x: 174, t: "সৌর ও বায়ু", s: "পরিষ্কার শক্তি" },
              { x: 314, t: "কম নির্গমন", s: "সুস্থ পরিবেশ" },
            ].map((item) => (
              <g key={item.t}>
                <rect x={item.x} y={64} width={122} height={82} rx={14} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.8} />
                <text x={item.x + 61} y={100} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#6ee7b7">{item.t}</text>
                <text x={item.x + 61} y={120} textAnchor="middle" fontSize="9.4" fill="#d1fae5">{item.s}</text>
              </g>
            ))}
            <rect x={44} y={168} width={382} height={30} rx={9} fill="rgba(16,185,129,0.18)" stroke="#34d399" strokeWidth={1.3} />
            <text x={235} y={187} textAnchor="middle" fontSize="10" fontWeight="800" fill="#a7f3d0">জ্বালানির ওপর চাপ কমে এবং পরিবেশও থাকে নিরাপদ ✓</text>
          </g>
        )}
      </svg>
    </StoryFrame>
  );
}
