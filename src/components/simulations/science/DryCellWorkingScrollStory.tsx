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
    tag: "ধাপ ১ · বর্তনী যুক্ত করা",
    title: "তার ও বাল্ব দিয়ে জিংক (−) ও পিতলের টুপি (+) যুক্ত করো!",
    body: "ব্যাটারিটা এমনি পড়ে থাকলে বিক্রিয়া হয় না বললেই চলে। যেই মুহূর্তে তুমি একটি পরিবাহী তার ও বাল্ব দিয়ে নিচের জিংক কৌটা (−) এবং উপরের পিতলের টুপি (+) যুক্ত করো, সাথে সাথেই রাসায়নিক বিক্রিয়া শুরু হয়ে যায়!",
    stageCaption: "শুরু: বাইরের তার দিয়ে অ্যানোড (−) ও ক্যাথোড (+) যুক্ত → পূর্ণ বর্তনী তৈরি!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · অ্যানোডে (−) জারণ বিক্রিয়া",
    title: "জিংক কৌটা 2e⁻ ছেড়ে Zn²⁺ আয়ন হয়ে পেস্টে ঢোকে!",
    body: "জিংক (Zn) বেশি সক্রিয় হওয়ায় প্রতিটি Zn পরমাণু ২টি ইলেকট্রন (2e⁻) কৌটার গায়েই রেখে Zn²⁺ আয়ন হয়ে ভেতরের আর্দ্র পেস্টে নেমে আসে: Zn(s) → Zn²⁺(aq) + 2e⁻! তাই সময়ের সাথে জিংক কৌটা ধীরে ধীরে ক্ষয় হয়ে পাতলা হয়।",
    stageCaption: "অ্যানোড (−) জারণ: Zn(s) → Zn²⁺ + 2e⁻ (Zn কৌটা ক্ষয় হয়, e⁻ জমা হয়!)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · তার ও বাল্বে ইলেকট্রন প্রবাহ!",
    title: "2e⁻ তার বেয়ে বাল্ব জ্বালিয়ে কার্বন দণ্ডে পৌঁছায়!",
    body: "জিংক কৌটায় জমা হওয়া 2e⁻ বাইরের ধাতব তার দিয়ে ছুটে গিয়ে পথে থাকা বাল্বটিকে উজ্জ্বলভাবে জ্বালিয়ে দেয়! তারপর পিতলের টুপি হয়ে মাঝখানের কার্বন দণ্ডের ভেতর নেমে আসে। (মনে রেখো: প্রচলিত বিদ্যুৎ প্রবাহের দিক উল্টো — পিতলের টুপি + থেকে জিংক − দিকে!)",
    stageCaption: "e⁻ প্রবাহ: Zn (−) → বাল্ব → পিতলের টুপি (+) → কার্বন দণ্ড (প্রায় 1.5 V)!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ক্যাথোডে (+) বিজারণ বিক্রিয়া",
    title: "পেস্টের NH₄⁺ আয়ন ওই 2e⁻ নিয়ে NH₃ ও H₂ তৈরি করে!",
    body: "আর্দ্র পেস্টে থাকা অ্যামোনিয়াম আয়ন (NH₄⁺) কার্বন দণ্ডের দিকে এসে তার বেয়ে নামা 2e⁻ গ্রহণ করে: 2NH₄⁺ + 2e⁻ → 2NH₃(g) + H₂(g)! খেয়াল করো — এখানেই কিন্তু H₂ গ্যাস তৈরি হওয়ার একটি বড় বিপদ দেখা দেয়!",
    stageCaption: "প্রাথমিক বিজারণ: 2NH₄⁺ + 2e⁻ → 2NH₃ + H₂ (এই H₂ জমে গেলে বিদ্যুৎ বন্ধ হতো!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · MnO₂-এর জাদু (ডিপোলারাইজার!)",
    title: "MnO₂ এসে H₂ গ্যাসকে পানি বানায়, আর NH₃ জিংকের সাথে আটকে থাকে!",
    body: "H₂ গ্যাস জমতে পারলে ব্যাটারি সাথে সাথে অচল (পোলারাইজড) হয়ে যেত! তাই চারপাশের MnO₂ সাথে সাথে H₂-কে জারিত করে নিরাপদ পানি বানিয়ে ফেলে: 2MnO₂ + H₂ → Mn₂O₃ + H₂O! (একসাথে: 2MnO₂ + 2NH₄⁺ + 2e⁻ → Mn₂O₃ + 2NH₃ + H₂O।) আর NH₃ গ্যাসও Zn²⁺ ও Cl⁻-এর সাথে জটিল যৌগ Zn(NH₃)₂Cl₂ বানিয়ে আটকে থাকে!",
    stageCaption: "ক্যাথোড (+) পূর্ণ: 2MnO₂ + 2NH₄⁺ + 2e⁻ → Mn₂O₃ + 2NH₃ + H₂O (বুদ্বুদমুক্ত ✓)!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পূর্ণ বিক্রিয়া ও ব্যাটারি ফুরায়/লিক করে কেন?",
    title: "Zn + 2MnO₂ + 2NH₄Cl → Mn₂O₃ + Zn(NH₃)₂Cl₂ + H₂O!",
    body: "দুই অর্ধ-বিক্রিয়া যোগ করলে পাই পূর্ণ বিক্রিয়া! দীর্ঘদিন ব্যবহারে জিংক কৌটা ক্ষয় হয়ে ফুটো হয়ে গেলে ভেতরের আর্দ্র পেস্ট বাইরে বেরিয়ে আসে (লিক করে) — আর যেহেতু এই বিক্রিয়াটিকে সহজে উল্টানো যায় না, তাই সাধারণ ড্রাই সেল একবার শেষ হলে আর রিচার্জ করা যায় না!",
    stageCaption: "পূর্ণ সমীকরণ: Zn + 2MnO₂ + 2NH₄Cl → Mn₂O₃ + Zn(NH₃)₂Cl₂ + H₂O ✓",
  },
];

export function DryCellWorkingScrollStory() {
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
      // Electron loop along left external wire
      if (activeStep >= 2) {
        gsap.fromTo(
          ".dcw-e-dot",
          { attr: { cy: 176 }, opacity: 1 },
          { attr: { cy: 30 }, opacity: 0.9, duration: 1.15, repeat: -1, ease: "none" }
        );
        gsap.to(".dcw-bulb-glow", { opacity: 0.95, duration: 0.35 });
      } else {
        gsap.set(".dcw-e-dot", { opacity: 0 });
        gsap.to(".dcw-bulb-glow", { opacity: 0, duration: 0.25 });
      }

      // Zn2+ moving inward from zinc wall into paste
      if (activeStep >= 1) {
        gsap.fromTo(
          ".dcw-zn-ion",
          { x: 0, opacity: 1 },
          { x: 18, opacity: 0.95, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
      } else {
        gsap.set(".dcw-zn-ion", { opacity: 0 });
      }

      // NH4+ approaching carbon/MnO2
      if (activeStep >= 3) {
        gsap.to(".dcw-nh4-ion", { x: 20, opacity: 1, duration: 0.7 });
      } else {
        gsap.set(".dcw-nh4-ion", { x: 0, opacity: 0.35 });
      }

      // H2O/Mn2O3 badge
      gsap.to(".dcw-depol-badge", { opacity: activeStep >= 4 ? 1 : 0, duration: 0.45 });

      // Zinc erosion visual at step 6
      gsap.to(".dcw-zn-wall", {
        attr: { stroke: activeStep === 5 ? "#f87171" : "#38bdf8" },
        "stroke-dasharray": activeStep === 5 ? "14 4" : "none",
        duration: 0.5,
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
                GSAP অ্যানিমেশন · ড্রাই সেলের কার্যপ্রণালি · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="ড্রাই সেলের ভেতর ইলেকট্রন ও রাসায়নিক বিক্রিয়ার প্রবাহ">
              {/* External wire from bottom Zn (-) around left side through bulb to top (+) */}
              <path d="M235 198 L94 198 L94 28 L235 28" fill="none" stroke="#fbbf24" strokeWidth="2.4" />
              {/* Bulb */}
              <circle className="dcw-bulb-glow" cx="94" cy="112" r="24" fill="#fde047" fillOpacity={0.28} opacity={0} />
              <circle cx="94" cy="112" r="15" fill="#0f172a" stroke={activeStep >= 2 ? "#fde047" : "#64748b"} strokeWidth="2" />
              <text x="94" y="116" textAnchor="middle" fill={activeStep >= 2 ? "#fef08a" : "#94a3b8"} fontSize="8.8" fontWeight="800">
                {activeStep >= 2 ? "জ্বলছে!" : "বাল্ব"}
              </text>
              {/* Moving e- along left wire */}
              <circle className="dcw-e-dot" cx="94" cy="176" r="4.5" fill="#fde047" opacity={0} />
              <text x="52" y="115" textAnchor="middle" fill="#fde047" fontSize="8.6" fontWeight="700">e⁻ ↑</text>

              {/* Dry Cell cutaway body */}
              <path
                className="dcw-zn-wall"
                d="M184 48 L184 188 Q184 194 190 194 L280 194 Q286 194 286 188 L286 48"
                fill="#0f172a"
                stroke="#38bdf8"
                strokeWidth="4.5"
              />
              {/* Electrolyte paste */}
              <rect x="188" y="60" width="94" height="130" rx="2" fill="#fef3c7" fillOpacity="0.18" />
              {/* MnO2 layer */}
              <rect x="208" y="62" width="54" height="104" rx="5" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
              {/* Carbon rod & cap */}
              <rect x="226" y="34" width="18" height="122" rx="3" fill="#1e293b" stroke="#cbd5e1" strokeWidth="1.5" />
              <rect x="220" y="21" width="30" height="14" rx="4" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.2" />
              {/* Top seals */}
              <rect x="186" y="44" width="40" height="14" rx="2" fill="#451a03" />
              <rect x="244" y="44" width="40" height="14" rx="2" fill="#451a03" />

              {/* Zn2+ moving from anode wall */}
              <g className="dcw-zn-ion" opacity={0}>
                <circle cx="192" cy="144" r="9.5" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.3" />
                <text x="192" y="147.2" textAnchor="middle" fill="#dbeafe" fontSize="6.8" fontWeight="700">Zn²⁺</text>
              </g>

              {/* NH4+ moving toward MnO2/carbon */}
              <g className="dcw-nh4-ion" opacity={0.35}>
                <circle cx="198" cy="96" r="9.5" fill="#581c87" stroke="#d8b4fe" strokeWidth="1.3" />
                <text x="198" y="99.2" textAnchor="middle" fill="#f3e8ff" fontSize="6.6" fontWeight="700">NH₄⁺</text>
              </g>

              {/* Right reaction summary panel */}
              <rect x="302" y="28" width="154" height="162" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />
              <text x="379" y="48" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">অ্যানোড (−) · জারণ</text>
              <text x="379" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="8.6">Zn → Zn²⁺ + 2e⁻</text>

              <line x1="314" y1="76" x2="444" y2="76" stroke="#334155" strokeWidth="1" />

              <text x="379" y="94" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">ক্যাথোড (+) · বিজারণ</text>
              <text x="379" y="110" textAnchor="middle" fill="#e2e8f0" fontSize="7.8">2NH₄⁺ + 2e⁻ → 2NH₃ + H₂</text>
              <text x="379" y="126" textAnchor="middle" fill="#fde047" fontSize="7.6">2MnO₂ + H₂ → Mn₂O₃ + H₂O</text>

              <g className="dcw-depol-badge" opacity={0}>
                <rect x="312" y="138" width="134" height="40" rx="7" fill="#064e3b" stroke="#34d399" strokeWidth="1" />
                <text x="379" y="154" textAnchor="middle" fill="#a7f3d0" fontSize="8.1" fontWeight="700">H₂ বুদ্বুদ নেই! ✓</text>
                <text x="379" y="168" textAnchor="middle" fill="#d1fae5" fontSize="7.4">Zn²⁺+2NH₃+2Cl⁻→Zn(NH₃)₂Cl₂</text>
              </g>

              <text x="235" y="213" textAnchor="middle" fill={activeStep === 5 ? "#fca5a5" : "#cbd5e1"} fontSize="8.8" fontWeight="600">
                {activeStep === 5 ? "অতিরিক্ত ক্ষয়ে Zn কৌটা ফুটো হয়ে পেস্ট লিক করতে পারে!" : "প্রমাণ বিভব ≈ 1.5 V · একমুখী (DC) বিদ্যুৎ"}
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
