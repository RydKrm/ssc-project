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
    tag: "ধাপ ১ · দুটি আলাদা কাচের পাত্র (অর্ধ-কোষ)",
    title: "প্রথমেই জারণ ও বিজারণকে আলাদা করতে দুটি বিকার নেওয়া হয়!",
    body: "একই পাত্রে জিংক (Zn) ও কপার সালফেট (CuSO₄) মিশিয়ে দিলে ইলেকট্রন সরাসরি পরমাণু থেকে পরমাণুতে চলে যায় — ফলে বিদ্যুৎ না পেয়ে সব শক্তি তাপ হয়ে হারিয়ে যায়! তাই বিদ্যুৎ তৈরি করতে হলে বিক্রিয়ার দুটি অর্ধেককে দুটি আলাদা কাচের পাত্রে (বাম অর্ধ-কোষ ও ডান অর্ধ-কোষ) ভাগ করে রাখতে হয়।",
    stageCaption: "অংশ ১: দুটি আলাদা পাত্র — বাম অর্ধ-কোষ (জারণ) · ডান অর্ধ-কোষ (বিজারণ)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · তড়িৎ বিশ্লেষ্য দ্রবণ ভরা",
    title: "বাম পাত্রে ZnSO₄(aq) এবং ডান পাত্রে নীল CuSO₄(aq) দ্রবণ!",
    body: "বাম পাত্রে নেওয়া হয় বর্ণহীন জিংক সালফেট (ZnSO₄) জলীয় দ্রবণ — যেখানে Zn²⁺ ও SO₄²⁻ আয়ন সমান সংখ্যায় থাকে। আর ডান পাত্রে নেওয়া হয় উজ্জ্বল নীল কপার সালফেট (CuSO₄) জলীয় দ্রবণ — যেখানে Cu²⁺ ও SO₄²⁻ আয়ন সমান সংখ্যায় থাকে। শুরুতে দুটি দ্রবণই সম্পূর্ণ তড়িৎ নিরপেক্ষ!",
    stageCaption: "অংশ ২: দুটি তড়িৎ বিশ্লেষ্য দ্রবণ — ZnSO₄(aq) (বর্ণহীন) ও CuSO₄(aq) (নীল)।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · দুটি ভিন্ন ধাতব তড়িৎদ্বার বসানো",
    title: "Zn দণ্ড = অ্যানোড (−), আর Cu দণ্ড = ক্যাথোড (+)!",
    body: "এবার প্রতিটি পাত্রে তারই নিজস্ব ধাতুর একটি দণ্ড (তড়িৎদ্বার) ডোবানো হয়: বাম পাত্রে ZnSO₄-এ জিংক (Zn) দণ্ড, আর ডান পাত্রে CuSO₄-এ কপার (Cu) দণ্ড! ধাতুর সক্রিয়তা সিরিজে Zn, Cu-এর উপরে থাকায় Zn ইলেকট্রন ছাড়বে (অ্যানোড −) এবং Cu ইলেকট্রন টানবে (ক্যাথোড +)।",
    stageCaption: "অংশ ৩: অ্যানোড (−) = Zn দণ্ড (বেশি সক্রিয়) · ক্যাথোড (+) = Cu দণ্ড (কম সক্রিয়)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · বহিঃস্থ বর্তনী (তার + বাল্ব/ভোল্টমিটার)",
    title: "উপরে পরিবাহী তার ও বাল্ব/ভোল্টমিটার দিয়ে দুটি দণ্ড যুক্ত করো!",
    body: "Zn ও Cu দণ্ড দুটিকে একটি ধাতব পরিবাহী তার দিয়ে যুক্ত করা হয়, এবং তারের মাঝখানে একটি ছোট বাল্ব বা ভোল্টমিটার লাগানো হয়। এই তারই হলো ইলেকট্রনের একমাত্র রাস্তা — ফলে অ্যানোডে মুক্ত হওয়া ইলেকট্রন বাধ্য হয়ে এই তার ও বাল্বের ভেতর দিয়ে ক্যাথোডে ছুটে যাবে!",
    stageCaption: "অংশ ৪: বহিঃস্থ বর্তনী — পরিবাহী তার + বাল্ব/ভোল্টমিটার (ইলেকট্রন চলার পথ)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · লবণ সেতু (U-আকৃতির কাচনল)",
    title: "দুটি দ্রবণকে যুক্ত করতে উল্টানো U-নলে KCl বা KNO₃ জেল!",
    body: "তার লাগালেও বর্তনী কিন্তু এখনো অর্ধেক খোলা! তাই একটি উল্টানো U-আকৃতির কাচনলে নিষ্ক্রিয় লবণ (যেমন KCl, KNO₃ বা NH₄NO₃) ও আগার-আগার জেল ভরে দুই মুখ তুলা দিয়ে আটকে দুই পাত্রে ডুবিয়ে দেওয়া হয়। এর নাম লবণ সেতু (Salt Bridge) — যা দুটি দ্রবণের মধ্যে আয়নের রাস্তা তৈরি করে!",
    stageCaption: "অংশ ৫: লবণ সেতু (KCl / KNO₃ / NH₄NO₃ + আগার জেল) — অভ্যন্তরীণ বর্তনী পূর্ণ করে!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পূর্ণ গ্যালভানিক কোষ প্রস্তুত!",
    title: "৫টি অংশ মিলেই তৈরি হলো পূর্ণ ডেনিয়েল/গ্যালভানিক কোষ!",
    body: "এবার এক নজরে দেখো — (১) দুটি অর্ধ-কোষ পাত্র, (২) ZnSO₄ ও CuSO₄ দ্রবণ, (৩) Zn অ্যানোড (−) ও Cu ক্যাথোড (+), (৪) তার ও বাল্ব/ভোল্টমিটার, এবং (৫) KCl লবণ সেতু! (লবণ সেতুর বদলে কখনো ছিদ্রযুক্ত মাটির পাত্র বা Porous Pot-ও ব্যবহার করা হয়।) এখন কোষটি বিদ্যুৎ উৎপাদনের জন্য একদম প্রস্তুত!",
    stageCaption: "পূর্ণ গঠন সম্পন্ন! প্রমাণ অবস্থায় (1 M, 25°C) বিভব পার্থক্য ≈ 1.10 V ✓",
  },
];

export function GalvanicCellStructureScrollStory() {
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
      gsap.to(".gcs-solutions", {
        opacity: activeStep >= 1 ? 1 : 0,
        duration: 0.55,
      });
      gsap.to(".gcs-electrodes", {
        opacity: activeStep >= 2 ? 1 : 0,
        y: activeStep >= 2 ? 0 : -14,
        duration: 0.55,
        ease: "power2.out",
      });
      gsap.to(".gcs-wire", {
        opacity: activeStep >= 3 ? 1 : 0,
        duration: 0.5,
      });
      gsap.to(".gcs-bridge", {
        opacity: activeStep >= 4 ? 1 : 0,
        y: activeStep >= 4 ? 0 : -16,
        duration: 0.55,
        ease: "power2.out",
      });
      gsap.to(".gcs-complete-glow", {
        opacity: activeStep >= 5 ? 1 : 0,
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
                GSAP অ্যানিমেশন · গ্যালভানিক কোষের গঠন · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="গ্যালভানিক কোষের ৫টি অংশের ধাপে ধাপে গঠন">
              {/* Step 1: Two separate glass beakers */}
              <path d="M58 102 L58 180 Q58 188 66 188 L178 188 Q186 188 186 180 L186 102" fill="#0f172a" fillOpacity="0.6" stroke={activeStep === 0 ? "#38bdf8" : "#94a3b8"} strokeWidth={activeStep === 0 ? "2.6" : "2"} />
              <path d="M284 102 L284 180 Q284 188 292 188 L404 188 Q412 188 412 180 L412 102" fill="#0f172a" fillOpacity="0.6" stroke={activeStep === 0 ? "#38bdf8" : "#94a3b8"} strokeWidth={activeStep === 0 ? "2.6" : "2"} />

              <text x="122" y="205" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontWeight="600">
                বাম অর্ধ-কোষ (অ্যানোড)
              </text>
              <text x="348" y="205" textAnchor="middle" fill="#cbd5e1" fontSize="9.4" fontWeight="600">
                ডান অর্ধ-কোষ (ক্যাথোড)
              </text>

              {/* Step 2: Electrolyte Solutions */}
              <g className="gcs-solutions" opacity={0}>
                <rect x="61" y="122" width="122" height="63" rx="5" fill="#94a3b8" fillOpacity="0.22" stroke={activeStep === 1 ? "#e2e8f0" : "none"} strokeWidth="1.2" />
                <text x="122" y="176" textAnchor="middle" fill="#e2e8f0" fontSize="9.2" fontWeight="700">ZnSO₄(aq) (বর্ণহীন)</text>

                <rect x="287" y="122" width="122" height="63" rx="5" fill="#0284c7" fillOpacity="0.4" stroke={activeStep === 1 ? "#7dd3fc" : "none"} strokeWidth="1.2" />
                <text x="348" y="176" textAnchor="middle" fill="#bae6fd" fontSize="9.2" fontWeight="700">CuSO₄(aq) (নীল)</text>
              </g>

              {/* Step 3: Metal Electrodes */}
              <g className="gcs-electrodes" opacity={0}>
                {/* Zn Anode (-) */}
                <rect x="86" y="74" width="22" height="90" rx="3" fill="#94a3b8" stroke={activeStep === 2 ? "#38bdf8" : "#cbd5e1"} strokeWidth={activeStep === 2 ? "2.4" : "1.5"} />
                <text x="97" y="66" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontWeight="700">Zn (−)</text>
                <text x="34" y="116" textAnchor="middle" fill="#7dd3fc" fontSize="8.2" fontWeight="700">অ্যানোড</text>
                <text x="34" y="128" textAnchor="middle" fill="#94a3b8" fontSize="7.4">(জারণ)</text>

                {/* Cu Cathode (+) */}
                <rect x="362" y="74" width="22" height="90" rx="3" fill="#ea580c" stroke={activeStep === 2 ? "#fca5a5" : "#fdba74"} strokeWidth={activeStep === 2 ? "2.4" : "1.5"} />
                <text x="373" y="66" textAnchor="middle" fill="#fca5a5" fontSize="9.6" fontWeight="700">Cu (+)</text>
                <text x="438" y="116" textAnchor="middle" fill="#fca5a5" fontSize="8.2" fontWeight="700">ক্যাথোড</text>
                <text x="438" y="128" textAnchor="middle" fill="#94a3b8" fontSize="7.4">(বিজারণ)</text>
              </g>

              {/* Step 4: External Wire + Bulb / Voltmeter */}
              <g className="gcs-wire" opacity={0}>
                <path d="M97 74 L97 30 L373 30 L373 74" fill="none" stroke="#fbbf24" strokeWidth={activeStep === 3 ? "3" : "2.4"} />
                {/* Voltmeter / Bulb circle */}
                <circle cx="235" cy="30" r="17" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.2" />
                <text x="235" y="34" textAnchor="middle" fill="#fde047" fontSize="11.5" fontWeight="800">V</text>
                <text x="235" y="11" textAnchor="middle" fill="#fde68a" fontSize="8.6" fontWeight="600">বহিঃস্থ তার ও ভোল্টমিটার / বাল্ব</text>
              </g>

              {/* Step 5: U-shaped Salt Bridge */}
              <g className="gcs-bridge" opacity={0}>
                <path
                  d="M158 148 L158 92 Q158 76 174 76 L296 76 Q312 76 312 92 L312 148"
                  fill="none"
                  stroke="#a855f7"
                  strokeOpacity="0.45"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M158 148 L158 92 Q158 76 174 76 L296 76 Q312 76 312 92 L312 148"
                  fill="none"
                  stroke={activeStep === 4 ? "#d8b4fe" : "#cbd5e1"}
                  strokeWidth="2"
                />
                {/* Cotton plugs at ends */}
                <ellipse cx="158" cy="148" rx="7" ry="4" fill="#f8fafc" />
                <ellipse cx="312" cy="148" rx="7" ry="4" fill="#f8fafc" />
                <text x="235" y="70" textAnchor="middle" fill="#e9d5ff" fontSize="8.8" fontWeight="700">লবণ সেতু (KCl / KNO₃ জেল)</text>
                <text x="235" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="7.6">দুই প্রান্তে তুলার ছিপি</text>
              </g>

              {/* Step 6: Complete ready glow */}
              <g className="gcs-complete-glow" opacity={0}>
                <circle cx="235" cy="30" r="22" fill="none" stroke="#fde047" strokeWidth="1.5" strokeDasharray="3 3" />
                <rect x="190" y="114" width="90" height="32" rx="8" fill="#064e3b" fillOpacity="0.92" stroke="#34d399" strokeWidth="1.3" />
                <text x="235" y="128" textAnchor="middle" fill="#d1fae5" fontSize="8.8" fontWeight="700">কোষ প্রস্তুত! ✓</text>
                <text x="235" y="140" textAnchor="middle" fill="#fef08a" fontSize="8.8" fontWeight="700">বিভব ≈ 1.10 V</text>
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
