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
    tag: "ধাপ ১ · স্থির সাম্যাবস্থা",
    title: "শুরুতে সম্মুখ ও পশ্চাৎ বিক্রিয়ার গতিবেগ একদম সমান!",
    body: "একটি বদ্ধ পাত্রে N₂ + 3H₂ ⇌ 2NH₃ বিক্রিয়াটি সাম্যাবস্থায় আছে। অর্থাৎ প্রতি সেকেন্ডে যতগুলো N₂ ও H₂ মিলে NH₃ বানাচ্ছে, ঠিক ততগুলো NH₃ ভেঙে আবার N₂ ও H₂ তৈরি করছে!",
    stageCaption: "সাম্যাবস্থা: সম্মুখ বেগ (→) = পশ্চাৎ বেগ (←)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · বাইরে থেকে ধাক্কা!",
    title: "এবার বাইরে থেকে কোনো নিয়ামক (তাপ, চাপ বা ঘনমাত্রা) বদলে দেওয়া হলো!",
    body: "মনে করো সাম্যাবস্থার আরামদায়ক পাল্লাটিকে কেউ হঠাৎ ধাক্কা দিয়ে কাত করে দিল! ফলে একদিকের পরিমাণ বা চাপ/তাপ বেড়ে গিয়ে আগের সাম্যাবস্থাটি ভেঙে যায়।",
    stageCaption: "বাইরের পরিবর্তন (ধাক্কা) সাম্যাবস্থার ভারসাম্য নষ্ট করে দেয়!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · লা-শাতেলিয়ারের মূল কথা",
    title: "সিস্টেম ঠিক উল্টো কাজ করে ধাক্কাটির প্রভাব প্রশমিত করতে চায়!",
    body: "১৮৮৪ সালে ফরাসি রসায়নবিদ অঁরি লুই লা-শাতেলিয়ার বলেন: “সাম্যাবস্থায় থাকা কোনো সিস্টেমে তাপমাত্রা, চাপ বা ঘনমাত্রার পরিবর্তন ঘটালে, সাম্যাবস্থা এমন দিকে সরে যাবে যাতে ওই পরিবর্তনের ফলাফল প্রশমিত (কমানো) হয়!”",
    stageCaption: "লা-শাতেলিয়ার নীতি: বাড়িয়ে দিলে কমানোর চেষ্টা, কমিয়ে দিলে বাড়ানোর চেষ্টা!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · সাম্যাবস্থার সরণ",
    title: "বাড়ানো হলে খরচ করার দিকে, আর কমানো হলে তৈরি করার দিকে সরে!",
    body: "সহজ ছন্দ মনে রাখো: তুমি কিছু বাড়ালে বিক্রিয়া সেটিকে খরচ করে ফেলবে; আর তুমি কিছু কমিয়ে দিলে বিক্রিয়া সেটিকে আবার বানিয়ে ঘাটতি পূরণ করবে! এভাবেই সিস্টেম নিজেকে রক্ষা করে।",
    stageCaption: "যেদিকে গেলে বাইরের ধাক্কাটি কমে যায়, বিক্রিয়ার বেগ সেদিকেই সাময়িকভাবে বেড়ে যায়।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · নতুন সাম্যাবস্থা!",
    title: "কিছুক্ষণ পর আবার দুই দিকের বেগ সমান হয়ে নতুন সাম্যাবস্থা গড়ে ওঠে!",
    body: "প্রশমনের কাজটি শেষ হলে সম্মুখ ও পশ্চাৎ বিক্রিয়ার গতি আবার সমান হয়ে যায় — তবে এবার বিক্রিয়ক ও উৎপাদের পরিমাণ আগের চেয়ে আলাদা! এভাবেই শিল্প-কারখানায় কাঙ্ক্ষিত উৎপাদ (যেমন NH₃) বেশি পরিমাণে তৈরি করা হয়।",
    stageCaption: "নতুন সাম্যাবস্থা অর্জিত: দুই দিকের বেগ আবার সমান, কিন্তু উৎপাদের পরিমাণ বদলে গেছে!",
  },
];

export function LeChatelierIntroScrollStory() {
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
      const beam = ".lci-beam";
      const push = ".lci-push";
      const counter = ".lci-counter";

      const tilt = activeStep === 0 ? 0 : activeStep === 1 ? -14 : activeStep === 2 ? -7 : activeStep === 3 ? 6 : 0;
      gsap.to(beam, {
        rotation: tilt,
        svgOrigin: "235 124",
        duration: 0.72,
        ease: "power2.out",
      });
      gsap.to(push, { opacity: activeStep === 1 || activeStep === 2 ? 1 : 0, duration: 0.4 });
      gsap.to(counter, { opacity: activeStep >= 2 ? 1 : 0, duration: 0.45 });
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
                GSAP অ্যানিমেশন · লা-শাতেলিয়ার নীতি · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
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
            <svg viewBox="0 0 470 220" className="mx-auto block w-full max-h-[210px] sm:max-h-none" role="img" aria-label={`লা-শাতেলিয়ার নীতির ধাপ ${toBanglaDigits(activeStep + 1)}`}>
              <text x={235} y={22} textAnchor="middle" fontSize="11.2" fontWeight="800" fill={activeStep === 1 ? "#fda4af" : activeStep === 4 ? "#6ee7b7" : "#fde68a"}>
                {activeStep === 0
                  ? "সাম্যাবস্থা: সম্মুখ (→) ও পশ্চাৎ (←) গতিবেগ সমান"
                  : activeStep === 1
                    ? "হঠাৎ বাইরের ধাক্কা! (চাপ / তাপ / ঘনমাত্রা বদল)"
                    : activeStep === 2
                      ? "সিস্টেমের জবাব: পরিবর্তনের ফলাফল কমানোর চেষ্টা!"
                      : activeStep === 3
                        ? "উল্টো দিকে সাম্যাবস্থার সরণ (প্রশমন) চলছে →"
                        : "নতুন সাম্যাবস্থা অর্জিত! (দুই দিকের বেগ আবার সমান ✓)"}
              </text>

              {/* External push arrow */}
              <g className="lci-push" style={{ opacity: 0 }}>
                <line x1={120} y1={36} x2={120} y2={62} stroke="#fb7185" strokeWidth={3.5} />
                <polygon points="120,68 113,57 127,57" fill="#fb7185" />
                <text x={120} y={32} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fda4af">
                  ধাক্কা!
                </text>
              </g>

              {/* Counter-shift arrow */}
              <g className="lci-counter" style={{ opacity: 0 }}>
                <line x1={196} y1={72} x2={274} y2={72} stroke="#34d399" strokeWidth={3.5} />
                <polygon points="282,72 271,65 271,79" fill="#34d399" />
                <text x={235} y={62} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#6ee7b7">
                  প্রশমনের সরণ!
                </text>
              </g>

              {/* Pivot */}
              <polygon points="235,126 216,162 254,162" fill="#475569" stroke="#94a3b8" strokeWidth={1.4} />

              {/* Beam */}
              <g className="lci-beam">
                <rect x={68} y={118} width={334} height={9} rx={4.5} fill="#64748b" />
                <circle cx={235} cy={123} r={7} fill="#fde047" />
                <rect x={54} y={76} width={132} height={36} rx={10} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.6} />
                <text x={120} y={98} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#bae6fd">
                  বিক্রিয়ক (N₂ + 3H₂)
                </text>
                <rect x={284} y={76} width={132} height={36} rx={10} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.6} />
                <text x={350} y={98} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#a7f3d0">
                  উৎপাদ (2NH₃)
                </text>
              </g>

              <rect x={28} y={176} width={414} height={30} rx={9} fill={activeStep === 4 ? "rgba(16,185,129,0.16)" : "rgba(30,41,59,0.82)"} stroke={activeStep === 4 ? "#34d399" : "#475569"} strokeWidth={1.2} />
              <text x={235} y={195} textAnchor="middle" fontSize="9.4" fontWeight="800" fill={activeStep === 4 ? "#6ee7b7" : "#f1f5f9"}>
                {activeStep === 0
                  ? "সম্মুখ বিক্রিয়ার বেগ (→) ≡ পশ্চাৎ বিক্রিয়ার বেগ (←)"
                  : activeStep === 1
                    ? "অবস্থা বদলেছে → সাম্যাবস্থা এখন বিঘ্নিত!"
                    : activeStep === 2
                      ? "মূল সূত্র: বাড়ালে কমায়, কমালে বাড়ায় — ফলাফল প্রশমন করে!"
                      : activeStep === 3
                        ? "প্রশমন করতে ডানে (→) সরে বেশি NH₃ তৈরি হচ্ছে!"
                        : "ফলাফল: নতুন সাম্যাবস্থায় দুই বেগ সমান, NH₃ পরিমাণ বেশি ✓"}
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
