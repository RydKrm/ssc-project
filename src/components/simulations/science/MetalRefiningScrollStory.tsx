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
    tag: "ধাপ ১ · কেন ৯৯.৯৯% বিশুদ্ধ কপার দরকার?",
    title: "বৈদ্যুতিক তারে মাত্র ১% ভেজাল থাকলেও বিদ্যুৎ নষ্ট ও তার গরম হয়!",
    body: "আকরিক থেকে পাওয়া অবিশুদ্ধ কপারে (প্রায় ৯৮–৯৯%) সামান্য লোহা (Fe), জিংক (Zn), নিকেল (Ni) এবং সোনা-রুপা-প্ল্যাটিনাম (Au, Ag, Pt) ভেজাল হিসেবে মিশে থাকে। তাই তড়িৎ বিশুদ্ধকরণের (Electrorefining) মাধ্যমে একে ৯৯.৯৯% খাঁটি বানানো হয়!",
    stageCaption: "অ্যানোড (+) = মোটা অবিশুদ্ধ Cu · ক্যাথোড (−) = পাতলা বিশুদ্ধ Cu · দ্রবণ = CuSO₄ + সামান্য H₂SO₄।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · অ্যানোডে (+) কপারের জারণ",
    title: "মোটা অবিশুদ্ধ অ্যানোড থেকে Cu পরমাণু Cu²⁺ হয়ে দ্রবণে নামে!",
    body: "ব্যাটারি চালু করলে ধনাত্মক (+) অ্যানোডে থাকা কপার পরমাণুগুলো ২টি করে ইলেকট্রন (2e⁻) তারে ছেড়ে দিয়ে Cu²⁺ আয়ন হিসেবে নীল CuSO₄ দ্রবণে নেমে আসে: Cu(s) → Cu²⁺(aq) + 2e⁻! ফলে অ্যানোড দণ্ডটি সময়ের সাথে ক্ষয় হয়ে পাতলা হতে থাকে।",
    stageCaption: "অ্যানোড (+) জারণ: Cu(s) → Cu²⁺(aq) + 2e⁻ (অবিশুদ্ধ দণ্ড ধীরে ধীরে ক্ষয় হয়!)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · বেশি সক্রিয় ভেজালের কী হয়?",
    title: "Fe, Zn, Ni আয়ন হয়ে দ্রবণেই থেকে যায় — ক্যাথোডে জমে না!",
    body: "অবিশুদ্ধ দণ্ডে থাকা বেশি সক্রিয় ভেজাল ধাতুগুলো (Fe, Zn, Ni) জারিত হয়ে Fe²⁺, Zn²⁺, Ni²⁺ আয়ন হয়ে দ্রবণে মিশে যায়। কিন্তু সক্রিয়তা সারিতে এরা Cu²⁺-এর অনেক উপরে থাকায় ক্যাথোডে বিজারিত হতে পারে না — শান্ত হয়ে দ্রবণেই রয়ে যায়!",
    stageCaption: "বেশি সক্রিয় ভেজাল: Fe²⁺, Zn²⁺, Ni²⁺ দ্রবণে দ্রবীভূত হয়ে থাকে (ক্যাথোডে জমে না!)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · কম সক্রিয় ভেজাল = অ্যানোড মাড!",
    title: "সোনা (Au), রুপা (Ag), প্ল্যাটিনাম (Pt) জারিত না হয়ে তলায় জমে!",
    body: "Cu ক্ষয় হয়ে যেতে থাকলে এর ভেতরে লুকানো কম সক্রিয় ও মূল্যবান ধাতুগুলো (Ag, Au, Pt) ইলেকট্রন ছাড়তে পারে না! তাই তারা কোনো বিক্রিয়া না করেই অ্যানোডের ঠিক নিচে কাদা বা গুঁড়ো আকারে জমে থাকে — একে অ্যানোড মাড (Anode Mud) বলে! পরে এখান থেকেই দামি সোনা-রুপা আলাদা করে বিক্রি করা হয়।",
    stageCaption: "অ্যানোড মাড (Anode Mud) = তলায় জমা মূল্যবান ভেজাল (Ag, Au, Pt)!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ক্যাথোডে (−) বিশুদ্ধ কপার জমা!",
    title: "Cu²⁺ সারির নিচে থাকায় কেবল খাঁটি কপারই ক্যাথোডে জমে!",
    body: "দ্রবণে Cu²⁺, H⁺, Fe²⁺, Zn²⁺ থাকলেও ধাতুর তড়িৎ রাসায়নিক সারিতে Cu²⁺ সবার নিচে! তাই ক্যাথোডে কেবল Cu²⁺ আয়নই তার বেয়ে আসা 2e⁻ গ্রহণ করে বিজারিত হয়: Cu²⁺(aq) + 2e⁻ → Cu(s)! ফলে পাতলা ক্যাথোড পাতটি মোটা হয়ে ৯৯.৯৯% বিশুদ্ধ কপারে পরিণত হয়।",
    stageCaption: "ক্যাথোড (−) বিজারণ: Cu²⁺(aq) + 2e⁻ → Cu(s) (৯৯.৯৯% বিশুদ্ধ লালচে কপার জমা হয়!)।",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · দ্রবণের নীল রঙ বদলায় না কেন?",
    title: "যতগুলো Cu²⁺ জমে, ঠিক ততগুলো অ্যানোড থেকে দ্রবণে আসে!",
    body: "অসাধারণ ভারসাম্য! অ্যানোড থেকে ঠিক যতটি Cu²⁺ আয়ন দ্রবণে নেমে আসে, ক্যাথোডেও ঠিক ততটি Cu²⁺ আয়ন জমে যায়! তাই দ্রবণে Cu²⁺ আয়নের ঘনমাত্রা স্থির থাকে — এবং CuSO₄ দ্রবণের উজ্জ্বল নীল রঙও প্রায় অপরিবর্তিত থাকে!",
    stageCaption: "মোট ফল: অ্যানোড পাতলা · ক্যাথোড মোটা (৯৯.৯৯% Cu) · CuSO₄ নীল রঙ অপরিবর্তিত ✓",
  },
];

export function MetalRefiningScrollStory() {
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
      // Anode shrinks & cathode grows
      gsap.to(".mr-anode", {
        attr: { width: activeStep >= 4 ? 18 : activeStep >= 1 ? 26 : 34 },
        duration: 0.7,
        ease: "power2.out",
      });
      gsap.to(".mr-cathode", {
        attr: { width: activeStep >= 4 ? 26 : 10, x: activeStep >= 4 ? 304 : 312 },
        duration: 0.7,
        ease: "power2.out",
      });

      if (activeStep >= 1) {
        gsap.fromTo(
          ".mr-cu-ion",
          { x: 0, opacity: 1 },
          { x: 118, opacity: 0.9, duration: 1.5, repeat: -1, ease: "sine.inOut" }
        );
      } else {
        gsap.set(".mr-cu-ion", { opacity: 0 });
      }

      gsap.to(".mr-imp-active", {
        opacity: activeStep >= 2 ? 1 : 0,
        y: activeStep >= 2 ? 10 : 0,
        duration: 0.6,
      });

      gsap.to(".mr-mud", {
        opacity: activeStep >= 3 ? 1 : 0,
        duration: 0.6,
      });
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
                    : "border-border border-l-border bg-surface hover:border-accent/30"
              )}
            >
              <div className="mb-1.5 flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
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
                    "text-xs font-semibold tracking-wide",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>
              <div className="text-sm font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>
              <div
                className={cn(
                  "mt-1.5 text-xs leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold tracking-wider text-accent uppercase sm:text-[11px]">
                GSAP অ্যানিমেশন · কপার বিশুদ্ধকরণ · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
              </div>
              <div className="truncate text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              {STEPS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep ? "w-5 bg-accent" : "w-2 bg-border hover:bg-accent/50"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="অবিশুদ্ধ কপার থেকে ৯৯.৯৯% বিশুদ্ধ কপার তৈরি">
              {/* Tank & blue CuSO4 solution */}
              <rect x="96" y="88" width="278" height="94" rx="8" fill="#0284c7" fillOpacity="0.32" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.4" />
              <path d="M96 82 L96 176 Q96 184 104 184 L366 184 Q374 184 374 176 L374 82" fill="none" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Wires + Battery */}
              <path d="M150 66 L150 32 L208 32" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <path d="M317 66 L317 32 L262 32" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <rect x="208" y="18" width="54" height="28" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" />
              <line x1="226" y1="23" x2="226" y2="41" stroke="#ef4444" strokeWidth="2.5" />
              <line x1="244" y1="27" x2="244" y2="37" stroke="#38bdf8" strokeWidth="3.2" />
              <text x="217" y="36" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">+</text>
              <text x="253" y="36" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">−</text>

              {/* Anode (thick impure Cu -> shrinks) */}
              <rect className="mr-anode" x="134" y="66" width="34" height="90" rx="3" fill="#b45309" stroke="#f87171" strokeWidth="1.8" />
              <text x="52" y="98" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">অ্যানোড (+)</text>
              <text x="52" y="112" textAnchor="middle" fill="#fed7aa" fontSize="8">অবিশুদ্ধ Cu</text>
              <text x="52" y="124" textAnchor="middle" fill="#94a3b8" fontSize="7.8">(ক্ষয় হয়)</text>

              {/* Cathode (thin pure Cu -> thickens) */}
              <rect className="mr-cathode" x="312" y="66" width="10" height="90" rx="3" fill="#ea580c" stroke="#38bdf8" strokeWidth="1.8" />
              <text x="418" y="98" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">ক্যাথোড (−)</text>
              <text x="418" y="112" textAnchor="middle" fill="#fdba74" fontSize="8">বিশুদ্ধ Cu</text>
              <text x="418" y="124" textAnchor="middle" fill="#86efac" fontSize="7.8">(৯৯.৯৯%!)</text>

              {/* Traveling Cu2+ ion */}
              <g className="mr-cu-ion" opacity={0}>
                <circle cx="176" cy="118" r="11" fill="#0369a1" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="176" y="121.5" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontWeight="700">Cu²⁺</text>
              </g>

              {/* Active impurities staying dissolved */}
              <g className="mr-imp-active" opacity={0}>
                <circle cx="218" cy="144" r="9.5" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
                <text x="218" y="147.2" textAnchor="middle" fill="#e2e8f0" fontSize="7.2" fontWeight="700">Fe²⁺</text>
                <circle cx="250" cy="144" r="9.5" fill="#475569" stroke="#94a3b8" strokeWidth="1.2" />
                <text x="250" y="147.2" textAnchor="middle" fill="#e2e8f0" fontSize="7.2" fontWeight="700">Zn²⁺</text>
                <text x="234" y="169" textAnchor="middle" fill="#cbd5e1" fontSize="7.8">দ্রবণেই থেকে যায়</text>
              </g>

              {/* Anode mud under anode */}
              <g className="mr-mud" opacity={0}>
                <circle cx="136" cy="176" r="4" fill="#fbbf24" />
                <circle cx="145" cy="177" r="4.5" fill="#cbd5e1" />
                <circle cx="154" cy="175" r="3.8" fill="#f59e0b" />
                <circle cx="163" cy="177" r="4" fill="#e2e8f0" />
                <text x="150" y="198" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">
                  অ্যানোড মাড (Ag, Au, Pt)
                </text>
              </g>

              <text x="295" y="205" textAnchor="middle" fill="#bae6fd" fontSize="9.4" fontWeight="600">
                CuSO₄(aq) + সামান্য H₂SO₄ (নীল রঙ স্থির!)
              </text>
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-xl bg-surface-muted px-3 py-2 text-xs text-muted sm:block">
            {step.stageCaption}
          </div>
        </div>
      </div>
    </div>
  );
}
