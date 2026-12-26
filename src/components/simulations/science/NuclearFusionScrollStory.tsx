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
    tag: "ধাপ ১ · দুটি হালকা নিউক্লিয়াস (D ও T)",
    title: "হাইড্রোজেনের দুই আইসোটোপ: ডিউটেরিয়াম (²₁H) ও ট্রিটিয়াম (³₁H)!",
    body: "ফিশনে ভারী নিউক্লিয়াস ভাঙে, আর নিউক্লিয়ার ফিউশনে (Fusion মানে ‘জোড়া লাগা’) দুটি হালকা নিউক্লিয়াস একত্র হয়ে ভারী নিউক্লিয়াস বানায়! যেমন সমুদ্রের পানিতে থাকা ডিউটেরিয়াম (²₁H) এবং লিথিয়াম থেকে তৈরি ট্রিটিয়াম (³₁H)।",
    stageCaption: "শুরু: ডিউটেরিয়াম (²₁H = ১p + ১n) ও ট্রিটিয়াম (³₁H = ১p + ২n)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · সাধারণ তাপমাত্রায় বিকর্ষণের দেয়াল!",
    title: "দুটোই ধনাত্মক (+) চার্জযুক্ত হওয়ায় কাছে আসতে চায় না!",
    body: "সাধারণ ঘরের তাপমাত্রায় ²₁H ও ³₁H নিউক্লিয়াসকে কাছাকাছি আনলে তাদের ধনাত্মক প্রোটনের মধ্যে তীব্র তড়িৎ বিকর্ষণ বল কাজ করে — ফলে তারা ধাক্কা না খেয়ে ছিটকে দূরে সরে যায়! তাই সাধারণ অবস্থায় ফিউশন ঘটে না।",
    stageCaption: "সাধারণ তাপমাত্রায়: (+) ↔ (+) তীব্র বিকর্ষণ → জোড়া লাগে না!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · কোটি ডিগ্রি তাপ ও প্রচণ্ড চাপ (প্লাজমা)!",
    title: "সূর্যের কেন্দ্রে ≈ ১.৫ কোটি °C, পৃথিবীর ল্যাবে > ১০ কোটি °C!",
    body: "ওই বিকর্ষণের দেয়াল ভাঙতে লাগে অকল্পনীয় তাপমাত্রা ও চাপ! সূর্যের কেন্দ্রে প্রচণ্ড অভিকর্ষ চাপ ও ≈ 1.5 কোটি °C তাপে নিউক্লিয়াসগুলো তীব্র গতিতে ছোটে এবং পরস্পরের খুব কাছে এসে পড়ে! (পৃথিবীতে চাপ কম থাকায় ১০ কোটি °C-এর বেশি উত্তপ্ত প্লাজমা লাগে!)",
    stageCaption: "প্রচণ্ড তাপ ও চাপ → বিকর্ষণ অতিক্রম করে সবল নিউক্লীয় বলের পাল্লায় প্রবেশ!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · জোড়া লেগে হিলিয়াম (⁴₂He) ও নিউট্রন (¹₀n)!",
    title: "তীব্র নিউক্লীয় আকর্ষণে যুক্ত হয়ে তৈরি হয় ⁴₂He + ¹₀n!",
    body: "যেই মুহূর্তে দুটি নিউক্লিয়াস পরস্পরের অতি কাছাকাছি পৌঁছায়, স্বল্পপাল্লার সবল নিউক্লীয় বল তাদের শক্তভাবে জুড়ে দেয়! তৈরি হয় একটি অত্যন্ত স্থিতিশীল হিলিয়াম নিউক্লিয়াস (⁴₂He) ও একটি দ্রুতগতির নিউট্রন (¹₀n)!",
    stageCaption: "ভর ও প্রোটন সংরক্ষণ: (2+3 = 4+1 = 5) এবং (1+1 = 2+0 = 2) ✓",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ১৭.৬ MeV শক্তি (প্রতি গ্রামে ফিশনের ৪ গুণ!)",
    title: "ভরত্রুটি থেকে বেরোয় ১৭.৬ MeV — সূর্য ও নক্ষত্রের আলোর উৎস!",
    body: "প্রতিটি D-T ফিউশন বিক্রিয়ায় প্রায় 17.6 MeV শক্তি বের হয়! যদিও এটি ১টি ²³⁵U ফিশনের (200 MeV) চেয়ে কম মনে হতে পারে, কিন্তু D ও T ভীষণ হালকা বলে প্রতি ১ গ্রাম জ্বালানিতে ফিউশন ≈ 3.4 × 10¹¹ J শক্তি দেয় — যা ফিশনের প্রায় ৪ গুণ এবং প্রায় ১১.৫ টন কয়লার সমান!",
    stageCaption: "²₁H + ³₁H → ⁴₂He + ¹₀n + 17.6 MeV (সূর্য ও নক্ষত্র এভাবেই কোটি কোটি বছর জ্বলে!) ✓",
  },
];

export function NuclearFusionScrollStory() {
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
      if (activeStep === 1) {
        gsap.fromTo(".fu-d", { x: 0 }, { x: 32, duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.fromTo(".fu-t", { x: 0 }, { x: -32, duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" });
      } else if (activeStep === 2) {
        gsap.to(".fu-d", { x: 84, duration: 0.65, ease: "power2.in" });
        gsap.to(".fu-t", { x: -84, duration: 0.65, ease: "power2.in" });
      } else if (activeStep >= 3) {
        gsap.set(".fu-d, .fu-t", { opacity: 0 });
        gsap.to(".fu-he", { opacity: 1, x: -24, duration: 0.55 });
        gsap.to(".fu-n", { opacity: 1, x: 76, y: -22, duration: 0.55 });
      }

      gsap.to(".fu-heat-glow", {
        opacity: activeStep === 2 || activeStep === 4 ? 0.9 : 0,
        duration: 0.4,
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
                GSAP অ্যানিমেশন · নিউক্লিয়ার ফিউশন · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 218" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="ডিউটেরিয়াম ও ট্রিটিয়ামের নিউক্লিয়ার ফিউশন বিক্রিয়া">
              {/* Intense plasma / star burst glow */}
              <circle className="fu-heat-glow" cx="235" cy="106" r="76" fill="#f59e0b" fillOpacity={0.2} stroke="#fde047" strokeWidth="1.6" strokeDasharray="5 4" opacity={0} />

              {/* D & T */}
              <g className="fu-d">
                <circle cx="132" cy="106" r="24" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="2.2" />
                <text x="132" y="104" textAnchor="middle" fill="#dbeafe" fontSize="11.5" fontWeight="800">²₁H</text>
                <text x="132" y="118" textAnchor="middle" fill="#93c5fd" fontSize="7.4">ডিউটেরিয়াম</text>
              </g>
              <g className="fu-t">
                <circle cx="338" cy="106" r="26" fill="#6b21a8" stroke="#d8b4fe" strokeWidth="2.2" />
                <text x="338" y="104" textAnchor="middle" fill="#f3e8ff" fontSize="11.5" fontWeight="800">³₁H</text>
                <text x="338" y="118" textAnchor="middle" fill="#e9d5ff" fontSize="7.6">ট্রিটিয়াম</text>
              </g>

              {activeStep === 1 && (
                <text x="235" y="109" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="800">
                  ← বিকর্ষণ →
                </text>
              )}

              {activeStep === 2 && (
                <text x="235" y="32" textAnchor="middle" fill="#fde047" fontSize="9.8" fontWeight="700">
                  সূর্যে ≈ ১.৫ কোটি °C · ল্যাবে &gt; ১০ কোটি °C!
                </text>
              )}

              {/* Fused He-4 + n */}
              <g className="fu-he" opacity={0}>
                <circle cx="235" cy="106" r="30" fill="#ea580c" stroke="#fde047" strokeWidth="2.4" />
                <text x="235" y="104" textAnchor="middle" fill="#fff7ed" fontSize="12" fontWeight="800">⁴₂He</text>
                <text x="235" y="119" textAnchor="middle" fill="#fed7aa" fontSize="8">হিলিয়াম</text>
              </g>
              <g className="fu-n" opacity={0}>
                <circle cx="250" cy="106" r="10" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.6" />
                <text x="250" y="109.5" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontWeight="800">¹n</text>
              </g>

              {activeStep >= 4 && (
                <g>
                  <rect x="165" y="14" width="140" height="26" rx="7" fill="#78350f" stroke="#fde047" strokeWidth="1.2" />
                  <text x="235" y="31" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="800">+ 17.6 MeV বিপুল শক্তি! ☀️</text>
                </g>
              )}

              <text x="235" y="202" textAnchor="middle" fill="#e2e8f0" fontSize="9.4" fontWeight="600">
                ²₁H + ³₁H → ⁴₂He + ¹₀n + 17.6 MeV (ফিউশন: সূর্যের জ্বালানি!)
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
