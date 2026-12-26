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
    tag: "ধাপ ১ · রিঅ্যাক্টর কোর ও ²³⁵U জ্বালানি",
    title: "ইউরেনিয়াম-২৩৫ জ্বালানির নিউক্লিয়াসে ঘটে নিউক্লিয়ার ফিশন!",
    body: "সাধারণ তাপবিদ্যুৎ কেন্দ্রে কয়লা বা গ্যাস পোড়ানো হয়, কিন্তু পারমাণবিক বিদ্যুৎকেন্দ্রের হৃদয় হলো রিঅ্যাক্টর কোর (Reactor Core)! এখানে সমৃদ্ধ ইউরেনিয়াম-২৩৫ (²³⁵U) রড রাখা থাকে, যার নিউক্লিয়াসে ধীরগতির নিউট্রন আঘাত করলে পরমাণুর কেন্দ্র ভেঙে যায়।",
    stageCaption: "রিঅ্যাক্টর কোর: ²³⁵U জ্বালানি রড + নিউট্রন আঘাত → কোনো ধোঁয়া বা দহন ছাড়াই শুরু ফিশন!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · ভরত্রুটি থেকে বিপুল তাপশক্তি (E = mc²)",
    title: "ভরের সামান্য অংশ বদলে যায় অবিশ্বাস্য তাপশক্তিতে!",
    body: "নিউক্লিয়াস ভাঙার পর উৎপাদগুলোর মোট ভর বিক্রিয়ার আগের ভরের চেয়ে সামান্য কম হয় (ভরত্রুটি, Δm)। আইনস্টাইনের বিখ্যাত সূত্র E = Δmc² অনুযায়ী এই ক্ষুদ্র ভর বিপুল তাপশক্তিতে পরিণত হয়! মাত্র ১ গ্রাম ²³⁵U ভেঙে ≈ 2.8–3 টন কয়লা পোড়ানোর সমান তাপ পাওয়া যায়!",
    stageCaption: "শক্তির রূপান্তর ১: নিউক্লীয় শক্তি (E = Δmc²) → বিপুল তাপশক্তি (≈ 200 MeV/ফিশন)!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · কন্ট্রোল রড ও মডারেটর (নিরাপদ নিয়ন্ত্রণ)",
    title: "বোরন/ক্যাডমিয়াম কন্ট্রোল রড বাড়তি নিউট্রন শুষে বিক্রিয়া নিয়ন্ত্রণে রাখে!",
    body: "বিক্রিয়াটি যেন বোমার মতো হঠাৎ বিস্ফোরিত না হয়, তাই কোরে থাকে দুটি রক্ষাকবচ: (১) মডারেটর (সাধারণ পানি, ভারী পানি D₂O বা গ্রাফাইট) — নিউট্রনের গতি কমায়; (২) কন্ট্রোল রড (বোরন/ক্যাডমিয়াম) — অতিরিক্ত নিউট্রন শোষণ করে তাপ উৎপাদন স্থির রাখে!",
    stageCaption: "নিরাপত্তা ব্যবস্থা: কন্ট্রোল রড (B/Cd) = নিউট্রন শোষক · মডারেটর = নিউট্রনের গতি কমায়!",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · তাপ বিনিময় ও উচ্চচাপের বাষ্প তৈরি",
    title: "তীব্র তাপে পানি ফুটে তৈরি হয় উচ্চচাপের জলীয় বাষ্প (Steam)!",
    body: "রিঅ্যাক্টরে উৎপন্ন তীব্র তাপ শীতলকারক পানিকে উত্তপ্ত করে স্টিম জেনারেটরে পাঠায়। সেখানে পানি টগবগ করে ফুটে উচ্চচাপ ও উচ্চ তাপমাত্রার বাষ্পে (Steam) পরিণত হয় — ঠিক যেন এক বিশাল প্রেশার কুকার!",
    stageCaption: "শক্তির রূপান্তর ২: রিঅ্যাক্টরের তাপশক্তি → পানির তীব্র উষ্ণতা → উচ্চচাপের বাষ্প!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · বাষ্প দিয়ে টারবাইন ঘোরানো",
    title: "দ্রুতগতির বাষ্প ধাক্কা দিয়ে বিশাল টারবাইনের পাখা ঘোরায়!",
    body: "উচ্চচাপের বাষ্প সরু নল দিয়ে বেরিয়ে টারবাইনের (Turbine) ব্লেডে সজোরে আঘাত করে। এতে টারবাইনটি প্রচণ্ড গতিতে ঘুরতে থাকে — অর্থাৎ তাপশক্তি এবার যান্ত্রিক গতিশক্তিতে রূপান্তরিত হলো!",
    stageCaption: "শক্তির রূপান্তর ৩: বাষ্পের তাপশক্তি → টারবাইনের ঘূর্ণন (যান্ত্রিক শক্তি)!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · জেনারেটরে বিদ্যুৎ ও কুলিং টাওয়ারে শীতলীকরণ!",
    title: "জেনারেটর ঘুরে বিদ্যুৎ তৈরি হয়, আর বাষ্প ঠান্ডা হয়ে আবার পানি হয়!",
    body: "টারবাইনের সাথে যুক্ত জেনারেটর (Generator) ঘুরতেই তৈরি হয় বিদ্যুৎ শক্তি, যা গ্রিডের মাধ্যমে ঘরবাড়ি ও কারখানায় পৌঁছায়! ব্যবহৃত বাষ্পটি কনডেনসারে ও কুলিং টাওয়ারে ঠান্ডা হয়ে আবার পানিতে ফিরে আসে — যাতে চক্রে পুনরায় ব্যবহার করা যায়!",
    stageCaption: "পূর্ণ ধারা: নিউক্লীয় শক্তি → তাপশক্তি → যান্ত্রিক শক্তি → বিদ্যুৎ শক্তি ✓",
  },
];

export function NuclearPowerPlantScrollStory() {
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
      // Reactor core glow
      gsap.to(".npp-core-glow", {
        opacity: activeStep >= 1 ? 0.9 : 0.35,
        duration: 0.5,
      });

      // Control rods lower slightly at step 2
      gsap.to(".npp-ctrl-rod", {
        y: activeStep === 2 ? 18 : activeStep >= 3 ? 10 : 0,
        duration: 0.6,
        ease: "power2.out",
      });

      // Steam bubbles moving toward turbine
      if (activeStep >= 3) {
        gsap.fromTo(
          ".npp-steam",
          { x: 0, opacity: 0.9 },
          { x: 95, opacity: 0.2, duration: 1.3, repeat: -1, ease: "none" }
        );
      } else {
        gsap.set(".npp-steam", { opacity: 0 });
      }

      // Turbine spinning
      if (activeStep >= 4) {
        gsap.to(".npp-turbine", {
          rotation: 360,
          svgOrigin: "306 102",
          duration: 1.4,
          repeat: -1,
          ease: "none",
        });
      }

      // Electricity output glow
      gsap.to(".npp-power-out", {
        opacity: activeStep >= 5 ? 1 : 0.18,
        duration: 0.45,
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
                GSAP অ্যানিমেশন · পারমাণবিক বিদ্যুৎকেন্দ্র · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="পারমাণবিক বিদ্যুৎকেন্দ্রে বিদ্যুৎ উৎপাদনের ৬টি ধাপ">
              {/* Reactor dome / vessel */}
              <rect x="28" y="64" width="110" height="114" rx="22" fill="#1e293b" stroke="#64748b" strokeWidth="2.4" />
              {/* Water moderator */}
              <rect x="38" y="84" width="90" height="84" rx="10" fill="#0284c7" fillOpacity="0.28" />
              {/* Core glow */}
              <rect className="npp-core-glow" x="48" y="106" width="70" height="52" rx="8" fill="#f59e0b" fillOpacity={0.35} />
              {/* U-235 fuel rods */}
              <rect x="54" y="110" width="9" height="44" rx="2" fill="#fbbf24" />
              <rect x="78" y="110" width="9" height="44" rx="2" fill="#fbbf24" />
              <rect x="102" y="110" width="9" height="44" rx="2" fill="#fbbf24" />
              {/* Control rods (B/Cd) */}
              <g className="npp-ctrl-rod">
                <rect x="66" y="72" width="7" height="36" rx="2" fill="#334155" stroke="#cbd5e1" strokeWidth="0.9" />
                <rect x="90" y="72" width="7" height="36" rx="2" fill="#334155" stroke="#cbd5e1" strokeWidth="0.9" />
              </g>
              <text x="83" y="54" textAnchor="middle" fill="#cbd5e1" fontSize="8.8" fontWeight="700">রিঅ্যাক্টর কোর (²³⁵U)</text>
              <text x="83" y="192" textAnchor="middle" fill="#fde68a" fontSize="8.2">কন্ট্রোল রড + মডারেটর</text>

              {/* Steam pipe from reactor to turbine */}
              <path d="M138 96 L282 96" fill="none" stroke="#94a3b8" strokeWidth="14" />
              <path d="M138 96 L282 96" fill="none" stroke="#0f172a" strokeWidth="9" />
              <text x="208" y="82" textAnchor="middle" fill="#e2e8f0" fontSize="8.4" fontWeight="600">উচ্চচাপের বাষ্প (Steam) →</text>

              {/* Moving steam puffs */}
              <circle className="npp-steam" cx="152" cy="96" r="4" fill="#f8fafc" opacity={0} />
              <circle className="npp-steam" cx="176" cy="96" r="3.5" fill="#e0f2fe" opacity={0} />

              {/* Return cooled water pipe */}
              <path d="M306 130 L306 158 L138 158" fill="none" stroke="#0284c7" strokeWidth="6" opacity={0.65} />
              <text x="220" y="172" textAnchor="middle" fill="#7dd3fc" fontSize="7.8">← ঠান্ডা হয়ে ফিরে আসা পানি</text>

              {/* Turbine */}
              <circle cx="306" cy="102" r="24" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
              <g className="npp-turbine">
                <line x1="306" y1="82" x2="306" y2="122" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
                <line x1="286" y1="102" x2="326" y2="102" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
                <circle cx="306" cy="102" r="5" fill="#e2e8f0" />
              </g>
              <text x="306" y="68" textAnchor="middle" fill="#7dd3fc" fontSize="8.8" fontWeight="700">টারবাইন</text>

              {/* Shaft to Generator */}
              <line x1="330" y1="102" x2="356" y2="102" stroke="#cbd5e1" strokeWidth="5" />

              {/* Generator */}
              <rect x="356" y="78" width="54" height="48" rx="8" fill="#1e293b" stroke="#fbbf24" strokeWidth="2" />
              <text x="383" y="106" textAnchor="middle" fill="#fde047" fontSize="13" fontWeight="800">⚡</text>
              <text x="383" y="68" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">জেনারেটর</text>

              {/* Output Power Tower / Grid */}
              <g className="npp-power-out" opacity={0.18}>
                <path d="M410 102 L454 102" stroke="#fde047" strokeWidth="2.5" strokeDasharray="4 3" />
                <rect x="418" y="128" width="44" height="36" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="1.2" />
                <text x="440" y="144" textAnchor="middle" fill="#a7f3d0" fontSize="8" fontWeight="700">বিদ্যুৎ</text>
                <text x="440" y="156" textAnchor="middle" fill="#fef08a" fontSize="7.5">গ্রিডে ✓</text>
              </g>

              {/* Energy transformation ribbon */}
              <rect x="26" y="198" width="418" height="17" rx="4" fill="#0f172a" />
              <text x="235" y="210" textAnchor="middle" fill="#94a3b8" fontSize="8.2" fontWeight="600">
                নিউক্লীয় শক্তি → তাপশক্তি → বাষ্প → যান্ত্রিক শক্তি (টারবাইন) → বিদ্যুৎ শক্তি (জেনারেটর)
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
