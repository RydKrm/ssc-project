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
    tag: "ধাপ ১ · গলিত অবস্থায় মুক্ত আয়ন",
    title: "কঠিন NaCl বিদ্যুৎ পরিবাহী নয় — গলালেই Na⁺ ও Cl⁻ মুক্ত হয়!",
    body: "একটি কাচ বা চিনামাটির পাত্রে কঠিন খাবার লবণ (NaCl) নিলে তাতে বিদ্যুৎ চলে না, কারণ কঠিন অবস্থায় Na⁺ ও Cl⁻ আয়নগুলো কেলাস জালিতে আটকে থাকে। কিন্তু প্রায় 801°C তাপমাত্রায় গলিয়ে ফেললে জালি ভেঙে যায় — ফলে ধনাত্মক Na⁺ এবং ঋণাত্মক Cl⁻ আয়ন তরলের ভেতর স্বাধীনভাবে চলাচল (migrate) করতে পারে!",
    stageCaption: "NaCl(s) [আয়ন আটকা, বিদ্যুৎ চলে না] → তাপ (≈801°C) → Na⁺(l) + Cl⁻(l) [মুক্ত আয়ন!]।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · তড়িৎদ্বার ও ব্যাটারি সংযোগ",
    title: "দুটি গ্রাফাইট দণ্ড ডুবিয়ে ব্যাটারির (+) ও (−) প্রান্তে যুক্ত করো!",
    body: "গলিত NaCl-এর ভেতরে দুটি নিষ্ক্রিয় গ্রাফাইট (কার্বন) দণ্ড অর্ধেক ডুবানো হয়। ব্যাটারির ধনাত্মক (+) প্রান্তের সাথে যুক্ত দণ্ডটি হয় অ্যানোড (+ve), আর ঋণাত্মক (−) প্রান্তের সাথে যুক্ত দণ্ডটি হয় ক্যাথোড (−ve)। এখানে মনে রেখো — গ্যালভানিক কোষের ঠিক উল্টোভাবে ব্যাটারিই জোর করে দণ্ড দুটিতে চার্জ চাপিয়ে দেয়!",
    stageCaption: "অ্যানোড = ব্যাটারির (+) প্রান্ত (জারণ) · ক্যাথোড = ব্যাটারির (−) প্রান্ত (বিজারণ)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · বিপরীত চার্জের আকর্ষণ ও চলাচল",
    title: "Cl⁻ ছোটে অ্যানোডে (+) → অ্যানায়ন, Na⁺ ছোটে ক্যাথোডে (−) → ক্যাটায়ন!",
    body: "সুইচ অন করলেই বিপরীত চার্জ পরস্পরকে টানে! ঋণাত্মক Cl⁻ আয়নগুলো ধনাত্মক অ্যানোডের (+) দিকে ছুটে যায় — তাই এদের নাম অ্যানায়ন (Anion)। আর ধনাত্মক Na⁺ আয়নগুলো ঋণাত্মক ক্যাথোডের (−) দিকে ছুটে যায় — তাই এদের নাম ক্যাটায়ন (Cation)!",
    stageCaption: "আকর্ষণের নিয়ম: Cl⁻ (অ্যানায়ন) → অ্যানোড (+) · Na⁺ (ক্যাটায়ন) → ক্যাথোড (−)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · অ্যানোডে (+) জারণ বিক্রিয়া",
    title: "Cl⁻ ইলেকট্রন ছেড়ে ক্লোরিন গ্যাস (Cl₂↑) হয়ে বুদ্বুদের মতো বেরোয়!",
    body: "ধনাত্মক অ্যানোডে পৌঁছে প্রতিটি Cl⁻ আয়ন ১টি করে ইলেকট্রন (e⁻) গ্রাফাইট দণ্ডে ছেড়ে দেয় (জারণ): Cl⁻ → Cl + e⁻। কিন্তু একা Cl পরমাণু স্থায়ী নয় — তাই দুটি Cl পরমাণু সাথে সাথে জোড়া বেঁধে সবুজাভ-হলুদ ক্লোরিন গ্যাস তৈরি করে: Cl + Cl → Cl₂(g)↑! আর ছাড়া ইলেকট্রনগুলো তার বেয়ে ব্যাটারির (+) প্রান্তে উঠে যায়।",
    stageCaption: "অ্যানোড (+) জারণ: 2Cl⁻ → Cl₂(g)↑ + 2e⁻ (সবুজাভ-হলুদ বুদ্বুদ বেরোয়!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ক্যাথোডে (−) বিজারণ বিক্রিয়া",
    title: "ব্যাটারির (−) থেকে আসা e⁻ নিয়ে Na⁺ পরিণত হয় সোডিয়াম ধাতুতে!",
    body: "একই সময়ে ব্যাটারির ঋণাত্মক (−) প্রান্ত ক্যাথোডে ইলেকট্রন (e⁻) সরবরাহ করে। ক্যাথোডের গায়ে পৌঁছানো প্রতিটি Na⁺ আয়ন ১টি ইলেকট্রন গ্রহণ করে (বিজারণ): Na⁺ + e⁻ → Na! এভাবে ক্যাথোডের গায়ে রূপালি সোডিয়াম (Na) ধাতু জমতে থাকে। (কোষের তাপমাত্রায় গলিত থাকলে পরে ঠান্ডা হয়ে কঠিন Na পাওয়া যায়।)",
    stageCaption: "ক্যাথোড (−) বিজারণ: 2Na⁺ + 2e⁻ → 2Na (রূপালি সোডিয়াম ধাতু জমা হয়!)।",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পূর্ণ বিক্রিয়া ও Cl₂ শনাক্তকরণ",
    title: "পূর্ণ বিক্রিয়া: 2NaCl(l) → 2Na + Cl₂↑ (লিটমাসে প্রমাণ!)",
    body: "জারণ (2Cl⁻ → Cl₂ + 2e⁻) ও বিজারণ (2Na⁺ + 2e⁻ → 2Na) যোগ করে 2e⁻ কেটে দিলে পাই: 2NaCl(l) → 2Na + Cl₂(g)↑। অ্যানোডে উৎপন্ন গ্যাসটি সত্যিই ক্লোরিন কি না, তা পরীক্ষা করতে গ্যাসের মুখে ভেজা নীল লিটমাস পেপার ধরলে সেটি লাল হয়ে যায় (Cl₂ + H₂O → HCl + HOCl এসিড তৈরি হওয়ায়)!",
    stageCaption: "পূর্ণ বিক্রিয়া: 2NaCl(l) → 2Na + Cl₂(g)↑ · ভেজা নীল লিটমাস → লাল (Cl₂ নিশ্চিত!) ✓",
  },
];

export function MoltenNaClElectrolysisScrollStory() {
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
      const showElectrodes = activeStep >= 1;
      gsap.to(".mn-electrodes", {
        opacity: showElectrodes ? 1 : 0,
        duration: 0.4,
      });

      if (activeStep === 0) {
        gsap.to(".mn-cl-a", { x: 10, y: -6, duration: 1.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".mn-cl-b", { x: -12, y: 8, duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".mn-na-a", { x: 8, y: 6, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".mn-na-b", { x: -10, y: -8, duration: 1.3, repeat: -1, yoyo: true, ease: "sine.inOut" });
      } else if (activeStep === 1) {
        gsap.set(".mn-cl-a, .mn-cl-b, .mn-na-a, .mn-na-b", { x: 0, y: 0 });
      } else {
        gsap.to(".mn-cl-a", { x: -24, y: -2, duration: 0.9, ease: "power2.out" });
        gsap.to(".mn-cl-b", { x: -72, y: -6, duration: 1.0, ease: "power2.out" });
        gsap.to(".mn-na-a", { x: 64, y: -26, duration: 0.9, ease: "power2.out" });
        gsap.to(".mn-na-b", { x: 12, y: 24, duration: 1.0, ease: "power2.out" });
      }

      if (activeStep >= 3) {
        gsap.fromTo(
          ".mn-cl-bubble-1",
          { attr: { cy: 126 }, opacity: 0.95 },
          { attr: { cy: 66 }, opacity: 0, duration: 1.35, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".mn-cl-bubble-2",
          { attr: { cy: 146 }, opacity: 0.95 },
          { attr: { cy: 70 }, opacity: 0, duration: 1.55, delay: 0.45, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".mn-e-up",
          { attr: { cy: 96 }, opacity: 1 },
          { attr: { cy: 40 }, opacity: 0.15, duration: 1.0, repeat: -1, ease: "none" }
        );
      } else {
        gsap.set(".mn-cl-bubble-1, .mn-cl-bubble-2, .mn-e-up", { opacity: 0 });
      }

      if (activeStep >= 4) {
        gsap.to(".mn-na-deposit", { opacity: 1, duration: 0.55 });
        gsap.fromTo(
          ".mn-e-down",
          { attr: { cy: 40 }, opacity: 1 },
          { attr: { cy: 100 }, opacity: 0.15, duration: 1.0, repeat: -1, ease: "none" }
        );
      } else {
        gsap.set(".mn-na-deposit", { opacity: 0 });
        gsap.set(".mn-e-down", { opacity: 0 });
      }

      if (activeStep === 5) {
        gsap.to(".mn-litmus", { opacity: 1, duration: 0.4 });
        gsap.fromTo(
          ".mn-litmus-tip",
          { attr: { fill: "#3b82f6" } },
          { attr: { fill: "#ef4444" }, duration: 1.4, delay: 0.35 }
        );
      } else {
        gsap.set(".mn-litmus", { opacity: 0 });
      }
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
                GSAP অ্যানিমেশন · গলিত NaCl · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="গলিত NaCl তড়িৎ বিশ্লেষণের ধাপে ধাপে কৌশল">
              <defs>
                <linearGradient id="moltenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#b45309" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Beaker / crucible */}
              <rect x="116" y="102" width="238" height="84" rx="10" fill="url(#moltenGrad)" stroke="#f59e0b" strokeOpacity="0.55" strokeWidth="1.5" />
              <path d="M116 96 L116 178 Q116 186 124 186 L346 186 Q354 186 354 178 L354 96" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
              <text x="235" y="205" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="600">
                গলিত NaCl (≈ 801°C) · মুক্ত Na⁺ ও Cl⁻ আয়ন
              </text>

              {/* Electrodes + Battery */}
              <g className="mn-electrodes" opacity={0}>
                {/* Wires */}
                <path d="M164 80 L164 36 L208 36" fill="none" stroke="#fbbf24" strokeWidth="2.2" />
                <path d="M306 80 L306 36 L262 36" fill="none" stroke="#fbbf24" strokeWidth="2.2" />

                {/* Battery symbol */}
                <rect x="208" y="22" width="54" height="28" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" />
                <line x1="226" y1="27" x2="226" y2="45" stroke="#ef4444" strokeWidth="2.6" />
                <line x1="244" y1="31" x2="244" y2="41" stroke="#38bdf8" strokeWidth="3.2" />
                <text x="217" y="40" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">+</text>
                <text x="253" y="40" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">−</text>
                <text x="235" y="14" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">ডিসি ব্যাটারি</text>

                {/* Anode (+) */}
                <rect x="155" y="76" width="18" height="94" rx="3" fill="#475569" stroke="#f87171" strokeWidth="1.8" />
                <text x="116" y="74" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="700">অ্যানোড (+)</text>
                <text x="116" y="87" textAnchor="middle" fill="#fca5a5" fontSize="8.8">জারণ (e⁻ বর্জন)</text>

                {/* Cathode (-) */}
                <rect x="297" y="76" width="18" height="94" rx="3" fill="#475569" stroke="#38bdf8" strokeWidth="1.8" />
                <text x="364" y="74" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">ক্যাথোড (−)</text>
                <text x="364" y="87" textAnchor="middle" fill="#7dd3fc" fontSize="8.8">বিজারণ (e⁻ গ্রহণ)</text>
              </g>

              {/* Moving e- dots on wires */}
              <g className="mn-e-up" opacity={0}>
                <circle cx="164" cy="96" r="5" fill="#fde047" />
              </g>
              {activeStep >= 3 && (
                <text x="148" y="64" textAnchor="end" fill="#fde047" fontSize="9.5" fontWeight="700">e⁻ ↑</text>
              )}
              <g className="mn-e-down" opacity={0}>
                <circle cx="306" cy="40" r="5" fill="#fde047" />
              </g>
              {activeStep >= 4 && (
                <text x="322" y="64" textAnchor="start" fill="#fde047" fontSize="9.5" fontWeight="700">e⁻ ↓</text>
              )}

              {/* Na deposit layer on cathode */}
              <g className="mn-na-deposit" opacity={0}>
                <rect x="292" y="114" width="6" height="54" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
                <rect x="314" y="114" width="5" height="54" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
                <text x="392" y="142" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">Na ধাতু</text>
                <text x="392" y="155" textAnchor="middle" fill="#94a3b8" fontSize="8.5">জমা হচ্ছে!</text>
              </g>

              {/* Cl2 gas bubbles at anode */}
              <circle className="mn-cl-bubble-1" cx="177" cy="126" r="6" fill="#a3e635" fillOpacity="0.85" stroke="#ecfccb" strokeWidth="1" opacity={0} />
              <circle className="mn-cl-bubble-2" cx="149" cy="146" r="5" fill="#84cc16" fillOpacity="0.85" stroke="#ecfccb" strokeWidth="1" opacity={0} />

              {/* Ions with traveling labels */}
              <g className="mn-cl-a">
                <circle cx="208" cy="132" r="11.5" fill="#14532d" stroke="#84cc16" strokeWidth="1.6" />
                <text x="208" y="135.5" textAnchor="middle" fill="#d9f99d" fontSize="9.5" fontWeight="700">Cl⁻</text>
              </g>
              <g className="mn-cl-b">
                <circle cx="256" cy="162" r="11.5" fill="#14532d" stroke="#84cc16" strokeWidth="1.6" />
                <text x="256" y="165.5" textAnchor="middle" fill="#d9f99d" fontSize="9.5" fontWeight="700">Cl⁻</text>
              </g>
              <g className="mn-na-a">
                <circle cx="222" cy="162" r="11.5" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.6" />
                <text x="222" y="165.5" textAnchor="middle" fill="#bfdbfe" fontSize="9.5" fontWeight="700">Na⁺</text>
              </g>
              <g className="mn-na-b">
                <circle cx="274" cy="134" r="11.5" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.6" />
                <text x="274" y="137.5" textAnchor="middle" fill="#bfdbfe" fontSize="9.5" fontWeight="700">Na⁺</text>
              </g>

              {/* Ion labels synced in center bottom legend for crystal readability */}
              <rect x="20" y="132" width="84" height="44" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1" />
              <circle cx="34" cy="146" r="5.5" fill="#14532d" stroke="#84cc16" strokeWidth="1.2" />
              <text x="45" y="149" fill="#d9f99d" fontSize="9.2" fontWeight="600">Cl⁻ (অ্যানায়ন)</text>
              <circle cx="34" cy="164" r="5.5" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.2" />
              <text x="45" y="167" fill="#bfdbfe" fontSize="9.2" fontWeight="600">Na⁺ (ক্যাটায়ন)</text>

              {/* Step badges */}
              {activeStep >= 3 && (
                <g>
                  <rect x="14" y="18" width="118" height="32" rx="7" fill="#14532d" fillOpacity="0.9" stroke="#84cc16" strokeWidth="1" />
                  <text x="73" y="32" textAnchor="middle" fill="#ecfccb" fontSize="9" fontWeight="700">Cl₂ গ্যাস ↑ (সবুজাভ-হলুদ)</text>
                  <text x="73" y="44" textAnchor="middle" fill="#bef264" fontSize="8.3">2Cl⁻ → Cl₂ + 2e⁻</text>
                </g>
              )}

              {activeStep >= 4 && (
                <g>
                  <rect x="334" y="18" width="122" height="32" rx="7" fill="#1e3a8a" fillOpacity="0.9" stroke="#60a5fa" strokeWidth="1" />
                  <text x="395" y="32" textAnchor="middle" fill="#dbeafe" fontSize="9" fontWeight="700">সোডিয়াম জমা (ক্যাথোড)</text>
                  <text x="395" y="44" textAnchor="middle" fill="#93c5fd" fontSize="8.3">2Na⁺ + 2e⁻ → 2Na</text>
                </g>
              )}

              {/* Step 6 wet blue litmus test */}
              <g className="mn-litmus" opacity={0}>
                <rect x="180" y="58" width="12" height="36" rx="2" fill="#3b82f6" opacity="0.9" />
                <rect className="mn-litmus-tip" x="180" y="76" width="12" height="18" rx="2" fill="#3b82f6" />
                <text x="200" y="72" fill="#fca5a5" fontSize="8.7" fontWeight="700">ভেজা নীল লিটমাস</text>
                <text x="200" y="83" fill="#fecaca" fontSize="8.2">→ লাল (এসিড তৈরি!)</text>
              </g>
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
