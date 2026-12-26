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
    tag: "ধাপ ১ · ধীরগতির নিউট্রনের আগমন",
    title: "একটি ধীরগতির নিউট্রন (¹₀n) ছুটে আসে ভারী ²³⁵₉₂U-এর দিকে!",
    body: "নিউক্লিয়ার ফিশন (Fission মানে ‘ভেঙে যাওয়া’) শুরু করতে একটি চার্জহীন ধীরগতির নিউট্রন (থার্মাল নিউট্রন) ব্যবহার করা হয়। চার্জ না থাকায় এটি ইউরেনিয়াম-২৩৫ (²³⁵₉₂U)-এর ধনাত্মক নিউক্লিয়াস থেকে বিকর্ষিত হয় না — সোজা ভেতরে ঢুকে যেতে পারে!",
    stageCaption: "¹₀n (চার্জহীন, তাই বিকর্ষণ নেই!) → ²³⁵₉₂U (৯২ প্রোটন + ১৪৩ নিউট্রন)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · অস্থিতিশীল ²³⁶₉₂U* গঠন",
    title: "নিউট্রন শুষে নিয়ে তৈরি হয় ভীষণ অস্থিতিশীল ²³⁶₉₂U*!",
    body: "নিউট্রনটি শোষণ করার পর ²³⁵U পরিণত হয় উত্তেজিত ও অতি অস্থিতিশীল ²³⁶₉₂U* নিউক্লিয়াসে! ভেতরে বাড়তি শক্তি জমে যাওয়ায় এটি এক ফোঁটা পানির মতো প্রচণ্ডভাবে কাঁপতে শুরু করে (১ সেকেন্ডের বহু কোটি ভাগের ১ ভাগ সময়েই এটি ভেঙে পড়ে!)।",
    stageCaption: "¹₀n + ²³⁵₉₂U → [²³⁶₉₂U*] (অতি অস্থিতিশীল যৌগিক নিউক্লিয়াস!)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · ডাম্বেল আকার ও বিকর্ষণের জয়",
    title: "বিকর্ষণ বল সবল নিউক্লীয় বলকে হারিয়ে দেয়!",
    body: "কাঁপতে কাঁপতে নিউক্লিয়াসটি চিনাবাদাম বা ডাম্বেলের মতো লম্বা হয়ে যায়। তখন মাঝখানের ৯২টি ধনাত্মক প্রোটনের মধ্যে তীব্র তড়িৎ বিকর্ষণ বল নিউক্লিয়াসকে ধরে রাখা স্বল্পপাল্লার সবল নিউক্লীয় বলকে ছাপিয়ে যায় — ফলে মাঝখানে ছিঁড়ে যাওয়ার মুহূর্ত তৈরি হয়!",
    stageCaption: "দুই পাশে ধনাত্মক প্রোটনের বিকর্ষণ বল > স্বল্পপাল্লার সবল নিউক্লীয় আকর্ষণ!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ভেঙে দুটি মাঝারি নিউক্লিয়াস!",
    title: "ছিঁড়ে তৈরি হয় বেরিয়াম (¹⁴¹₅₆Ba) ও ক্রিপটন (⁹²₃₆Kr)!",
    body: "ডাম্বেলের সরু গলাটা ছিঁড়ে গিয়ে তৈরি হয় দুটি অপেক্ষাকৃত হালকা ও স্থিতিশীল নিউক্লিয়াস: ¹⁴¹₅₆Ba এবং ⁹²₃₆Kr! লক্ষ্য করো, প্রোটন সংখ্যা একদম ঠিক আছে: 56 + 36 = 92! (এছাড়া কখনো ¹⁴⁰Xe + ⁹⁴Sr বা ¹⁴⁴Ba + ⁸⁹Kr-এর মতো অন্য জোড়াও তৈরি হতে পারে!)",
    stageCaption: "প্রোটন সংরক্ষণ: 92 = 56 (Ba) + 36 (Kr) ✓",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · ৩টি নতুন দ্রুতগতির নিউট্রন!",
    title: "সাথে ছিটকে বেরোয় ৩টি নতুন নিউট্রন (3¹₀n)!",
    body: "একটি নিউট্রন আঘাত করে শুরু করেছিল, কিন্তু ভাঙনের পর বেরিয়ে আসে ৩টি নতুন দ্রুতগতির নিউট্রন! (ভর সংখ্যা মিলিয়ে দেখো: বামে 1 + 235 = 236, ডানে 141 + 92 + 3×1 = 236!) এই নতুন নিউট্রনগুলোই পরবর্তীতে চেইন বিক্রিয়া শুরু করতে পারে!",
    stageCaption: "ভর সংখ্যা সংরক্ষণ: 1 + 235 = 141 + 92 + 3(1) = 236 ✓",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · ভরত্রুটি (Δm) → ≈ 200 MeV শক্তি!",
    title: "বিক্রিয়ার আগের চেয়ে পরের ভর কম — হারানো ভরই ≈ 200 MeV শক্তি!",
    body: "সূক্ষ্মভাবে মাপলে দেখা যায়, উৎপন্ন Ba, Kr ও 3টি নিউট্রনের মোট ভর শুরুর (²³⁵U + ¹n)-এর চেয়ে প্রায় 0.215 u কম! আইনস্টাইনের E = Δmc² সূত্র অনুযায়ী এই ক্ষুদ্র ভরত্রুটি ≈ 200 MeV বিপুল শক্তি (তাপ ও গামা রশ্মি) রূপে বেরিয়ে আসে!",
    stageCaption: "পূর্ণ সমীকরণ: ¹₀n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3¹₀n + ≈ 200 MeV ✓",
  },
];

export function NuclearFissionScrollStory() {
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
      if (activeStep === 0) {
        gsap.fromTo(
          ".nf-in-n",
          { x: -30, opacity: 1 },
          { x: 96, opacity: 1, duration: 1.2, repeat: -1, ease: "power1.inOut" }
        );
      } else {
        gsap.set(".nf-in-n", { opacity: 0 });
      }

      if (activeStep === 1) {
        gsap.to(".nf-u-main", { attr: { rx: 46, ry: 40 }, duration: 0.2, repeat: -1, yoyo: true });
      }

      if (activeStep >= 3) {
        gsap.to(".nf-ba", { x: -78, y: -14, duration: 0.65, ease: "power2.out" });
        gsap.to(".nf-kr", { x: 78, y: 14, duration: 0.65, ease: "power2.out" });
      }

      if (activeStep >= 4) {
        gsap.to(".nf-out-n1", { x: 90, y: -56, opacity: 1, duration: 0.7, ease: "power2.out" });
        gsap.to(".nf-out-n2", { x: 112, y: 0, opacity: 1, duration: 0.7, ease: "power2.out" });
        gsap.to(".nf-out-n3", { x: 90, y: 56, opacity: 1, duration: 0.7, ease: "power2.out" });
      } else {
        gsap.set(".nf-out-n1, .nf-out-n2, .nf-out-n3", { opacity: 0, x: 0, y: 0 });
      }

      gsap.to(".nf-energy-ring", { opacity: activeStep >= 5 ? 0.9 : 0, duration: 0.45 });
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
                GSAP অ্যানিমেশন · নিউক্লিয়ার ফিশন · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="ইউরেনিয়াম-২৩৫ ফিশন বিক্রিয়ার ৬ ধাপ">
              {/* Energy release ring at step 6 */}
              <g className="nf-energy-ring" opacity={0}>
                <circle cx="235" cy="108" r="78" fill="#f59e0b" fillOpacity="0.16" stroke="#fde047" strokeWidth="1.8" strokeDasharray="6 4" />
                <rect x="172" y="14" width="126" height="28" rx="7" fill="#78350f" stroke="#fde047" strokeWidth="1.2" />
                <text x="235" y="32" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontWeight="800">≈ 200 MeV শক্তি! ⚡</text>
              </g>

              {/* Incoming neutron */}
              <g className="nf-in-n" opacity={activeStep === 0 ? 1 : 0}>
                <circle cx="88" cy="108" r="10" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.8" />
                <text x="88" y="111.5" textAnchor="middle" fill="#0f172a" fontSize="8.8" fontWeight="800">¹n</text>
              </g>

              {/* Steps 1-2: Whole / vibrating U nucleus */}
              {(activeStep === 0 || activeStep === 1) && (
                <g>
                  <ellipse className="nf-u-main" cx="235" cy="108" rx="44" ry="44" fill={activeStep === 1 ? "#b45309" : "#1e3a8a"} stroke={activeStep === 1 ? "#fde047" : "#60a5fa"} strokeWidth="2.4" />
                  <text x="235" y="106" textAnchor="middle" fill="#f8fafc" fontSize="13.5" fontWeight="800">
                    {activeStep === 0 ? "²³⁵₉₂U" : "²³⁶₉₂U*"}
                  </text>
                  <text x="235" y="122" textAnchor="middle" fill="#fef08a" fontSize="8.6">
                    {activeStep === 0 ? "লক্ষ্য নিউক্লিয়াস" : "অতি অস্থিতিশীল!"}
                  </text>
                </g>
              )}

              {/* Step 3: Dumbbell peanut shape */}
              {activeStep === 2 && (
                <g>
                  <path
                    d="M174 108 Q174 68 214 78 Q235 86 256 78 Q296 68 296 108 Q296 148 256 138 Q235 130 214 138 Q174 148 174 108 Z"
                    fill="#9a3412"
                    stroke="#fbbf24"
                    strokeWidth="2.4"
                  />
                  <text x="206" y="112" textAnchor="middle" fill="#ffedd5" fontSize="10" fontWeight="700">+ +</text>
                  <text x="264" y="112" textAnchor="middle" fill="#ffedd5" fontSize="10" fontWeight="700">+ +</text>
                  <text x="235" y="54" textAnchor="middle" fill="#fde047" fontSize="9.2" fontWeight="700">← প্রোটন বিকর্ষণ →</text>
                </g>
              )}

              {/* Steps 4-6: Split into Ba + Kr */}
              {activeStep >= 3 && (
                <g>
                  <g className="nf-ba">
                    <circle cx="235" cy="108" r="31" fill="#9a3412" stroke="#fb923c" strokeWidth="2.2" />
                    <text x="235" y="106" textAnchor="middle" fill="#ffedd5" fontSize="11.2" fontWeight="800">¹⁴¹₅₆Ba</text>
                    <text x="235" y="120" textAnchor="middle" fill="#fed7aa" fontSize="8">বেরিয়াম</text>
                  </g>
                  <g className="nf-kr">
                    <circle cx="235" cy="108" r="25" fill="#6b21a8" stroke="#d8b4fe" strokeWidth="2.2" />
                    <text x="235" y="106" textAnchor="middle" fill="#f3e8ff" fontSize="11" fontWeight="800">⁹²₃₆Kr</text>
                    <text x="235" y="120" textAnchor="middle" fill="#e9d5ff" fontSize="8">ক্রিপটন</text>
                  </g>
                </g>
              )}

              {/* 3 emitted neutrons */}
              <g className="nf-out-n1" opacity={0}>
                <circle cx="255" cy="108" r="8.5" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="255" y="111" textAnchor="middle" fill="#0f172a" fontSize="7.6" fontWeight="800">¹n</text>
              </g>
              <g className="nf-out-n2" opacity={0}>
                <circle cx="255" cy="108" r="8.5" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="255" y="111" textAnchor="middle" fill="#0f172a" fontSize="7.6" fontWeight="800">¹n</text>
              </g>
              <g className="nf-out-n3" opacity={0}>
                <circle cx="255" cy="108" r="8.5" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="255" y="111" textAnchor="middle" fill="#0f172a" fontSize="7.6" fontWeight="800">¹n</text>
              </g>

              {/* Bottom conservation bar */}
              <text x="235" y="204" textAnchor="middle" fill="#e2e8f0" fontSize="9.4" fontWeight="600">
                ¹₀n + ²³⁵₉₂U → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3¹₀n + ≈ 200 MeV (Δm → E)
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
