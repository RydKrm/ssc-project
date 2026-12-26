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
    tag: "ধাপ ১ · লবণ সেতু কীভাবে তৈরি হয়?",
    title: "উল্টানো U-নলে KCl/KNO₃ + আগার-আগার জেল ও দুই মুখে তুলা!",
    body: "একটি উল্টানো U-আকৃতির কাচনলের ভেতরে নিষ্ক্রিয় তড়িৎ বিশ্লেষ্য লবণের (যেমন KCl, KNO₃ বা NH₄NO₃) সম্পৃক্ত দ্রবণ ও আগার-আগার (agar-agar) জেল মিশিয়ে ভরা হয় এবং দুই মুখ তুলা দিয়ে আলগাভাবে বন্ধ করা হয়। জেল থাকায় দ্রবণ গড়িয়ে পড়ে না, কিন্তু ভেতরের + ও − আয়ন সহজেই চলাচল করতে পারে!",
    stageCaption: "গঠন: উল্টানো U-নল · KCl / KNO₃ / NH₄NO₃ + আগার-আগার জেল · দুই প্রান্তে তুলার ছিপি।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · লবণ সেতু না থাকলে কী হয়?",
    title: "বামে Zn²⁺ (+) ও ডানে SO₄²⁻ (−) জমে ১ সেকেন্ডেই বিদ্যুৎ বন্ধ!",
    body: "দুটি দণ্ডকে শুধু উপরের তার দিয়ে জুড়ে দিলে শুরুতে ক্ষণিকের জন্য Zn → Zn²⁺ + 2e⁻ ঘটলেও, সাথে সাথে বাম পাত্রে অতিরিক্ত Zn²⁺ (+) এবং ডান পাত্রে অতিরিক্ত SO₄²⁻ (−) জমে যায়! তখন চার্জের ভারসাম্য নষ্ট হয়ে ইলেকট্রন আর যেতে পারে না — ভোল্টেজ নেমে যায় 0.00 V-এ এবং বাল্ব নিভে যায়!",
    stageCaption: "লবণ সেতু ছাড়া: বামে বাড়তি Zn²⁺ (+) · ডানে বাড়তি SO₄²⁻ (−) → 0.00 V (বন্ধ!)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · কাজ ১: অভ্যন্তরীণ বর্তনী পূর্ণ করা!",
    title: "উপরের তার বহিঃস্থ বর্তনী, আর লবণ সেতু অভ্যন্তরীণ বর্তনী!",
    body: "যেই মুহূর্তে U-আকৃতির লবণ সেতুটি দুই পাত্রে ডুবিয়ে দেওয়া হয়, দুটি দ্রবণের মধ্যে আয়নিক যোগাযোগ তৈরি হয়। উপরের ধাতব তারে চলে ইলেকট্রন (বহিঃস্থ বর্তনী), আর নিচের লবণ সেতুতে চলে আয়ন (অভ্যন্তরীণ বর্তনী) — এভাবেই সম্পূর্ণ বৈদ্যুতিক চক্র পূর্ণ হয়!",
    stageCaption: "কাজ ১: তারে e⁻ প্রবাহ (বহিঃস্থ) + লবণ সেতুতে আয়ন প্রবাহ (অভ্যন্তরীণ) = পূর্ণ বর্তনী!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · কাজ ২: তড়িৎ নিরপেক্ষতা রক্ষা!",
    title: "Cl⁻ যায় অ্যানোডে ও K⁺ যায় ক্যাথোডে — বাল্ব উজ্জ্বলভাবে জ্বলে (1.10 V)!",
    body: "সবচেয়ে জরুরি কাজ! লবণ সেতু থেকে ঋণাত্মক Cl⁻ আয়ন বাম পাত্রে (অ্যানোডে) নেমে এসে বাড়তি Zn²⁺ প্রশমিত করে, আর ধনাত্মক K⁺ আয়ন ডান পাত্রে (ক্যাথোডে) নেমে এসে বাড়তি SO₄²⁻ প্রশমিত করে! ফলে দুটি পাত্রই তড়িৎ নিরপেক্ষ থাকে এবং তার বেয়ে e⁻ অবিরাম ছুটে ≈ 1.10 V বিদ্যুৎ দেয়!",
    stageCaption: "কাজ ২: Cl⁻ → অ্যানোড (Zn²⁺ প্রশমন) · K⁺ → ক্যাথোড (SO₄²⁻ প্রশমন) → 1.10 V চালু ✓!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · কাজ ৩ ও ৪: বিভব রক্ষা ও দ্রবণ মেশা রোধ!",
    title: "সমান আয়ন-বেগ বিভব ধরে রাখে, আর দুই দ্রবণ মিশেও যায় না!",
    body: "দুটি ভিন্ন দ্রবণ সরাসরি ছুঁয়ে থাকলে সংযোগস্থলে অবাঞ্ছিত তরল সংযোগ বিভব (Liquid Junction Potential) তৈরি হয়ে ভোল্টেজ কমিয়ে দিত। K⁺ ও Cl⁻-এর চলাচলের বেগ প্রায় সমান হওয়ায় সেই ক্ষতি কমে যায়! পাশাপাশি লবণ সেতু ZnSO₄ ও CuSO₄ দ্রবণকে সরাসরি মিশে যাওয়া থেকেও রক্ষা করে।",
    stageCaption: "কাজ ৩ ও ৪: তরল সংযোগ বিভব কমায় (u(K⁺) ≈ u(Cl⁻)) · দুই দ্রবণ আলাদা রাখে!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · লবণের ৩ শর্ত ও পরীক্ষার ফাঁদ (KCl বনাম KNO₃)!",
    title: "Ag⁺ বা Pb²⁺ থাকলে KCl নয় — AgCl↓ অধঃক্ষেপে মুখ আটকে যাবে!",
    body: "লবণ সেতুর লবণকে হতে হয়: (১) নিষ্ক্রিয়, (২) প্রায় সমান বেগের ক্যাটায়ন-অ্যানায়নযুক্ত, এবং (৩) পানিতে অতি দ্রবণীয়। সতর্কতা: কোনো অর্ধ-কোষে Ag⁺ (AgNO₃), Pb²⁺ বা Hg₂²⁺ থাকলে KCl ব্যবহার করা যাবে না — কারণ Cl⁻ মিলে সাদা অদ্রবণীয় AgCl↓ অধঃক্ষেপ বানিয়ে সেতুর মুখ বন্ধ করে দেয়! তখন KNO₃ বা NH₄NO₃ নিতে হয়! (বিকল্প: আগার-জেল পেপার বা Porous Pot।)",
    stageCaption: "ফাঁদ সতর্কতা: Ag⁺ + Cl⁻ → AgCl↓ (সাদা অধঃক্ষেপ!) → KCl নয়, KNO₃ / NH₄NO₃ ব্যবহার করো ✓",
  },
];

export function SaltBridgeScrollStory() {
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
      const hasBridge = activeStep !== 1;
      const isFlowing = activeStep === 3 || activeStep === 4;
      const isTrap = activeStep === 5;

      gsap.to(".sbs-bridge", { opacity: hasBridge ? 1 : 0.14, duration: 0.4 });

      if (isFlowing) {
        gsap.fromTo(
          ".sbs-e-wire",
          { x: -128, opacity: 1 },
          { x: 128, opacity: 1, duration: 1.05, repeat: -1, ease: "none" }
        );
        gsap.fromTo(
          ".sbs-cl-drop",
          { y: -18, opacity: 0.2 },
          { y: 20, opacity: 1, duration: 1.25, repeat: -1, ease: "power1.inOut" }
        );
        gsap.fromTo(
          ".sbs-k-drop",
          { y: -18, opacity: 0.2 },
          { y: 20, opacity: 1, duration: 1.25, delay: 0.25, repeat: -1, ease: "power1.inOut" }
        );
        gsap.to(".sbs-bulb-glow", { opacity: 0.9, duration: 0.3 });
      } else {
        gsap.set(".sbs-e-wire, .sbs-cl-drop, .sbs-k-drop", { opacity: activeStep === 0 ? 0.55 : 0 });
        gsap.to(".sbs-bulb-glow", { opacity: 0, duration: 0.25 });
      }

      gsap.to(".sbs-trap-precip", {
        opacity: isTrap ? 1 : 0,
        duration: 0.45,
      });

      gsap.to(".sbs-speed-badge", {
        opacity: activeStep === 4 ? 1 : 0,
        duration: 0.4,
      });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const isBlocked = activeStep === 1;
  const isRunning = activeStep === 3 || activeStep === 4;
  const isTrap = activeStep === 5;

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
                GSAP অ্যানিমেশন · লবণ সেতু · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="লবণ সেতুর গঠন, কাজ ও পরীক্ষার ফাঁদ">
              {/* Beakers */}
              <path d="M52 104 L52 180 Q52 188 60 188 L178 188 Q186 188 186 180 L186 104" fill="#0f172a" fillOpacity="0.6" stroke="#94a3b8" strokeWidth="2" />
              <path d="M284 104 L284 180 Q284 188 292 188 L410 188 Q418 188 418 180 L418 104" fill="#0f172a" fillOpacity="0.6" stroke="#94a3b8" strokeWidth="2" />

              {/* Solutions */}
              <rect x="55" y="122" width="128" height="63" rx="5" fill={isBlocked ? "#ef4444" : "#64748b"} fillOpacity={isBlocked ? 0.18 : 0.22} />
              <rect x="287" y="122" width="128" height="63" rx="5" fill={isBlocked ? "#a855f7" : isTrap ? "#334155" : "#0284c7"} fillOpacity={isBlocked ? 0.24 : 0.36} />

              {/* Electrodes */}
              <rect x="74" y="72" width="20" height="92" rx="3" fill="#94a3b8" stroke="#38bdf8" strokeWidth="1.6" />
              <text x="84" y="64" textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">Zn (−)</text>

              <rect x="376" y="72" width="20" height="92" rx="3" fill={isTrap ? "#cbd5e1" : "#ea580c"} stroke="#fca5a5" strokeWidth="1.6" />
              <text x="386" y="64" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">
                {isTrap ? "Ag (+)" : "Cu (+)"}
              </text>

              {/* External wire + Bulb/Voltmeter */}
              <path d="M84 72 L84 28 L386 28 L386 72" fill="none" stroke="#fbbf24" strokeWidth={activeStep === 2 ? "3" : "2.3"} />
              <circle className="sbs-bulb-glow" cx="235" cy="28" r="24" fill="#fde047" fillOpacity={0.28} opacity={0} />
              <circle cx="235" cy="28" r="16" fill="#0f172a" stroke={isRunning ? "#fde047" : "#64748b"} strokeWidth="2.2" />
              <text x="235" y="32" textAnchor="middle" fill={isRunning ? "#fef08a" : "#94a3b8"} fontSize="9" fontWeight="800">
                {isRunning ? "1.10V" : isBlocked ? "0.00V" : "V"}
              </text>
              <circle className="sbs-e-wire" cx="235" cy="28" r="4.2" fill="#fde047" opacity={0} />
              <text x="235" y="10" textAnchor="middle" fill={isBlocked ? "#fca5a5" : isRunning ? "#fef08a" : "#fde68a"} fontSize="8.6" fontWeight="700">
                {isBlocked
                  ? "বর্তনী বিচ্ছিন্ন — e⁻ প্রবাহ বন্ধ!"
                  : isRunning
                    ? "বহিঃস্থ বর্তনী: e⁻ প্রবাহ চলছে → (Zn → Cu)"
                    : activeStep === 0
                      ? "লবণ সেতু প্রস্তুত: জেল থাকায় তরল পড়ে না!"
                      : activeStep === 2
                        ? "তার = বহিঃস্থ বর্তনী · লবণ সেতু = অভ্যন্তরীণ বর্তনী!"
                        : "Ag⁺ থাকলে KCl নয় — KNO₃ / NH₄NO₃ নাও!"}
              </text>

              {/* Salt Bridge U-tube */}
              <g className="sbs-bridge">
                <path
                  d="M158 148 L158 92 Q158 76 174 76 L296 76 Q312 76 312 92 L312 148"
                  fill="none"
                  stroke="#a855f7"
                  strokeOpacity="0.48"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <path
                  d="M158 148 L158 92 Q158 76 174 76 L296 76 Q312 76 312 92 L312 148"
                  fill="none"
                  stroke={activeStep === 0 || activeStep === 2 ? "#e9d5ff" : "#d8b4fe"}
                  strokeWidth="2"
                  strokeDasharray={isBlocked ? "5 5" : undefined}
                />
                <ellipse cx="158" cy="148" rx="7.5" ry="4" fill="#f8fafc" />
                <ellipse cx="312" cy="148" rx="7.5" ry="4" fill="#f8fafc" />
                <text x="235" y="70" textAnchor="middle" fill="#e9d5ff" fontSize="8.6" fontWeight="700">
                  {isTrap ? "KCl দিলে AgCl↓ জমে!" : "KCl লবণ সেতু (আগার-আগার জেল)"}
                </text>
              </g>

              {/* Moving / Shown Ions */}
              <g className="sbs-cl-drop" opacity={0}>
                <circle cx="158" cy="136" r="10.2" fill="#14532d" stroke="#84cc16" strokeWidth="1.5" />
                <text x="158" y="139.5" textAnchor="middle" fill="#d9f99d" fontSize="8" fontWeight="700">Cl⁻</text>
              </g>
              <g className="sbs-k-drop" opacity={0}>
                <circle cx="312" cy="136" r="10.2" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
                <text x="312" y="139.5" textAnchor="middle" fill="#dbeafe" fontSize="8" fontWeight="700">K⁺</text>
              </g>

              {/* Step 5 speed balance badge */}
              <g className="sbs-speed-badge" opacity={0}>
                <rect x="176" y="102" width="118" height="36" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
                <text x="235" y="117" textAnchor="middle" fill="#7dd3fc" fontSize="8.3" fontWeight="700">বেগ প্রায় সমান!</text>
                <text x="235" y="130" textAnchor="middle" fill="#cbd5e1" fontSize="7.6">u(K⁺) ≈ u(Cl⁻) · বিভব স্থির</text>
              </g>

              {/* Step 6 AgCl white precipitate plug */}
              <g className="sbs-trap-precip" opacity={0}>
                <circle cx="312" cy="150" r="13" fill="#f8fafc" stroke="#ef4444" strokeWidth="2" />
                <text x="312" y="153" textAnchor="middle" fill="#0f172a" fontSize="7.4" fontWeight="800">AgCl↓</text>
                <rect x="172" y="100" width="126" height="40" rx="7" fill="#7f1d1d" fillOpacity="0.95" stroke="#f87171" strokeWidth="1.2" />
                <text x="235" y="116" textAnchor="middle" fill="#fecaca" fontSize="8.2" fontWeight="700">মুখ আটকে গেছে! ✕</text>
                <text x="235" y="130" textAnchor="middle" fill="#fef08a" fontSize="7.8">সমাধান: KNO₃ / NH₄NO₃</text>
              </g>

              {/* Status badges inside beakers */}
              <rect x="64" y="162" width="110" height="20" rx="5" fill={isBlocked ? "#7f1d1d" : "#064e3b"} fillOpacity="0.92" />
              <text x="119" y="175.5" textAnchor="middle" fill={isBlocked ? "#fecaca" : "#a7f3d0"} fontSize="8.1" fontWeight="700">
                {isBlocked ? "বাড়তি Zn²⁺ (+) জমে!" : activeStep === 0 ? "ZnSO₄ অর্ধ-কোষ" : "Cl⁻ → নিরপেক্ষ ✓"}
              </text>

              <rect x="296" y="162" width="110" height="20" rx="5" fill={isBlocked || isTrap ? "#7f1d1d" : "#064e3b"} fillOpacity="0.92" />
              <text x="351" y="175.5" textAnchor="middle" fill={isBlocked || isTrap ? "#fecaca" : "#a7f3d0"} fontSize="8.1" fontWeight="700">
                {isBlocked
                  ? "বাড়তি SO₄²⁻ (−) জমে!"
                  : isTrap
                    ? "AgNO₃ + Cl⁻ → AgCl↓"
                    : activeStep === 0
                      ? "CuSO₄ অর্ধ-কোষ"
                      : "K⁺ → নিরপেক্ষ ✓"}
              </text>

              {isBlocked && (
                <text x="235" y="118" textAnchor="middle" fill="#fca5a5" fontSize="9.4" fontWeight="700">
                  লবণ সেতু নেই!
                </text>
              )}

              <text x="119" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="9.1" fontWeight="600">
                অ্যানোড অর্ধ-কোষ (ZnSO₄)
              </text>
              <text x="351" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="9.1" fontWeight="600">
                {isTrap ? "ক্যাথোড (AgNO₃ দ্রবণ)" : "ক্যাথোড অর্ধ-কোষ (CuSO₄)"}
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
