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
    tag: "ধাপ ১ · অধিক সক্রিয় ধাতু নিষ্কাশনের চ্যালেঞ্জ",
    title: "K, Na, Ca, Mg, Al — এদের কার্বন দিয়ে আলাদা করা যায় না!",
    body: "লোহা (Fe) বা জিংকের (Zn) অক্সাইডকে কয়লা/কার্বন দিয়ে তাপ দিলেই ধাতু পাওয়া যায়। কিন্তু অ্যালুমিনিয়ামের (Al) মতো অধিক সক্রিয় ধাতুগুলো অক্সিজেনকে এত শক্তিশালী বন্ধনে ধরে রাখে যে কার্বন তা ভাঙতে পারে না! তাই একমাত্র তড়িৎ বিশ্লেষণ (জোরপূর্বক ইলেকট্রন দিয়ে বিজারণ) করেই এদের নিষ্কাশন করতে হয়।",
    stageCaption: "বক্সাইট আকরিক → বিশুদ্ধ অ্যালুমিনা (Al₂O₃) → তড়িৎ বিশ্লেষণে বিশুদ্ধ অ্যালুমিনিয়াম (Al)!",
  },
  {
    id: 1,
    tag: "ধাপ ২ · ক্রায়োলাইট মিশিয়ে গলনাঙ্ক কমানো",
    title: "2050°C নয় — ক্রায়োলাইট (Na₃AlF₆) দিলে ≈950°C-তেই গলে!",
    body: "বিশুদ্ধ অ্যালুমিনার (Al₂O₃) গলনাঙ্ক প্রায় 2050°C — এত তাপ দেওয়া অসম্ভব ও ভীষণ ব্যয়বহুল! তাই এতে গলিত ক্রায়োলাইট (Na₃AlF₆) ও সামান্য AlF₃/CaF₂ মেশানো হয়। এতে মিশ্রণটি মাত্র ≈950°C–960°C তাপমাত্রাতেই গলে যায় এবং মুক্ত Al³⁺ ও O²⁻ আয়ন তৈরি হয়ে বিদ্যুৎ পরিবহণ অনেক সহজ হয়!",
    stageCaption: "Al₂O₃ (2050°C) + ক্রায়োলাইট (Na₃AlF₆) → ≈950°C-এ গলিত মিশ্রণ · মুক্ত Al³⁺ ও O²⁻!",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · হল-হেরোল্ট কোষের গঠন",
    title: "ইস্পাত ট্যাঙ্কের গ্রাফাইট আস্তরণ = ক্যাথোড (−), ঝোলানো দণ্ড = অ্যানোড (+)!",
    body: "এই শিল্পকোষটির নাম হল-হেরোল্ট কোষ (Hall-Héroult Cell)। বিশাল ইস্পাতের ট্যাঙ্কের ভেতরের দেয়াল ও তলায় পুরু গ্রাফাইট/কার্বনের আস্তরণ দেওয়া থাকে, যা ব্যাটারির ঋণাত্মক (−) প্রান্তে যুক্ত (ক্যাথোড)। আর উপর থেকে গলিত মিশ্রণে ঝোলানো থাকে কয়েকটি মোটা কার্বন দণ্ড, যা ধনাত্মক (+) প্রান্তে যুক্ত (অ্যানোড)।",
    stageCaption: "ক্যাথোড (−) = ট্যাঙ্কের গ্রাফাইট আস্তরণ · অ্যানোড (+) = ঝোলানো কার্বন দণ্ডসমূহ।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · ক্যাথোডে (−) বিজারণ বিক্রিয়া",
    title: "Al³⁺ আয়ন 3e⁻ গ্রহণ করে তরল Al হয়ে তলায় জমা হয়!",
    body: "বিদ্যুৎ চালু করতেই ধনাত্মক Al³⁺ আয়নগুলো ট্যাঙ্কের তলা ও দেয়ালের ঋণাত্মক (−) গ্রাফাইট ক্যাথোডের দিকে ছুটে যায়। সেখানে প্রতিটি Al³⁺ আয়ন ৩টি ইলেকট্রন গ্রহণ করে বিজারিত হয়: Al³⁺ + 3e⁻ → Al(l)! (≈950°C তাপে অ্যালুমিনিয়াম তরল অবস্থায় থাকে — তাই ঘন তরল Al ট্যাঙ্কের তলায় জমা হয় ও নল দিয়ে বের করে নেওয়া হয়!)",
    stageCaption: "ক্যাথোড (−) বিজারণ: 4Al³⁺ + 12e⁻ → 4Al(l) (তরল অ্যালুমিনিয়াম তলায় জমে!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · অ্যানোডে (+) জারণ ও দণ্ড ক্ষয়!",
    title: "O²⁻ থেকে O₂ তৈরি হয়, যা কার্বন অ্যানোড পুড়িয়ে CO₂ বানায়!",
    body: "অন্যদিকে ঋণাত্মক O²⁻ আয়নগুলো উপরের ধনাত্মক (+) কার্বন অ্যানোডে ছুটে গিয়ে ইলেকট্রন ত্যাগ করে (জারণ): 2O²⁻ → O₂(g)↑ + 4e⁻! কিন্তু ≈950°C উত্তপ্ত তাপমাত্রায় এই উৎপন্ন O₂ গ্যাস সাথে সাথে কার্বন অ্যানোডের সাথে বিক্রিয়া করে CO₂ গ্যাস বানায়: C(s) + O₂(g) → CO₂(g)↑! এ কারণেই অ্যানোড দণ্ডগুলো ধীরে ধীরে ক্ষয় হয় ও নিয়মিত বদলাতে হয়!",
    stageCaption: "অ্যানোড (+) জারণ: 6O²⁻ → 3O₂ + 12e⁻ · তারপর 3C + 3O₂ → 3CO₂↑ (অ্যানোড ক্ষয় হয়!)।",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পূর্ণ বিক্রিয়া ও শক্তি সাশ্রয়",
    title: "2Al₂O₃(l) + 3C(s) → 4Al(l) + 3CO₂(g)↑!",
    body: "দুই তড়িৎদ্বারের বিক্রিয়া যোগ করলে 12e⁻ ও 3O₂ কেটে গিয়ে পাই পূর্ণ সমীকরণ: 2Al₂O₃(l) + 3C(s) → 4Al(l) + 3CO₂(g)↑! (একই নীতিতে গলিত NaCl থেকে Na ও গলিত MgCl₂ থেকে Mg নিষ্কাশন করা হয়। আর যেহেতু তড়িৎ বিশ্লেষণে প্রচুর বিদ্যুৎ লাগে, তাই পুরোনো অ্যালুমিনিয়াম রিসাইকেল করলে প্রায় ৯৫% পর্যন্ত শক্তি বাঁচে!)",
    stageCaption: "পূর্ণ সমীকরণ: 2Al₂O₃ + 3C → 4Al(l) + 3CO₂(g)↑ · প্রায় ৯৫% শক্তি বাঁচে রিসাইক্লিংয়ে! ✓",
  },
];

export function MetalExtractionScrollStory() {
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
        gsap.set(".me-al, .me-o", { x: 0, y: 0 });
      } else if (activeStep === 1 || activeStep === 2) {
        gsap.to(".me-al", { y: 4, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".me-o", { y: -4, duration: 1.1, repeat: -1, yoyo: true, ease: "sine.inOut" });
      } else if (activeStep >= 3) {
        gsap.to(".me-al", { y: 30, duration: 0.9, ease: "power2.out" });
        gsap.to(".me-o", { y: -22, duration: 0.9, ease: "power2.out" });
      }

      gsap.to(".me-liquid-al", {
        attr: { height: activeStep >= 3 ? 22 : 2, y: activeStep >= 3 ? 148 : 168 },
        duration: 0.7,
        ease: "power2.out",
      });

      if (activeStep >= 4) {
        gsap.to(".me-anode-rod", { attr: { height: 54 }, duration: 0.8 });
        gsap.fromTo(
          ".me-co2-b1",
          { attr: { cy: 96 }, opacity: 0.95 },
          { attr: { cy: 28 }, opacity: 0, duration: 1.4, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".me-co2-b2",
          { attr: { cy: 96 }, opacity: 0.9 },
          { attr: { cy: 24 }, opacity: 0, duration: 1.65, delay: 0.45, repeat: -1, ease: "power1.out" }
        );
      } else {
        gsap.set(".me-co2-b1, .me-co2-b2", { opacity: 0 });
        gsap.to(".me-anode-rod", { attr: { height: 64 }, duration: 0.4 });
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
                GSAP অ্যানিমেশন · ধাতু নিষ্কাশন (Al) · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="হল-হেরোল্ট পদ্ধতিতে অ্যালুমিনিয়াম নিষ্কাশন">
              {/* Steel tank outer shell */}
              <path d="M84 82 L84 176 Q84 184 92 184 L378 184 Q386 184 386 176 L386 82" fill="#1e293b" stroke="#64748b" strokeWidth="3" />
              {/* Graphite cathode lining (-) */}
              <path d="M94 82 L94 170 L376 170 L376 82" fill="none" stroke="#38bdf8" strokeWidth="9" strokeLinejoin="round" opacity={0.85} />

              {/* Molten alumina + cryolite bath */}
              <rect x="99" y="88" width="272" height="80" rx="4" fill="#ea580c" fillOpacity="0.28" stroke="#fb923c" strokeOpacity="0.45" strokeWidth="1.2" />

              {/* Molten Al pool at bottom */}
              <rect className="me-liquid-al" x="99" y="168" width="272" height="2" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
              {activeStep >= 3 && (
                <text x="235" y="162" textAnchor="middle" fill="#0f172a" fontSize="9.8" fontWeight="800">
                  গলিত বিশুদ্ধ অ্যালুমিনিয়াম: Al(l)
                </text>
              )}

              {/* Top busbar & anode rods (+) */}
              <line x1="120" y1="36" x2="350" y2="36" stroke="#ef4444" strokeWidth="3.5" />
              <text x="235" y="25" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="700">
                ধনাত্মক (+) কার্বন অ্যানোড (ক্ষয় হয় → CO₂↑)
              </text>

              <rect className="me-anode-rod" x="148" y="36" width="24" height="64" rx="2" fill="#475569" stroke="#f87171" strokeWidth="1.5" />
              <rect className="me-anode-rod" x="223" y="36" width="24" height="64" rx="2" fill="#475569" stroke="#f87171" strokeWidth="1.5" />
              <rect className="me-anode-rod" x="298" y="36" width="24" height="64" rx="2" fill="#475569" stroke="#f87171" strokeWidth="1.5" />

              {/* CO2 gas bubbles */}
              <circle className="me-co2-b1" cx="160" cy="96" r="5" fill="#cbd5e1" opacity={0} />
              <circle className="me-co2-b2" cx="235" cy="96" r="5.5" fill="#e2e8f0" opacity={0} />
              {activeStep >= 4 && (
                <text x="358" y="66" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="700">CO₂↑</text>
              )}

              {/* Moving ions */}
              <g className="me-al">
                <circle cx="195" cy="126" r="10.5" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
                <text x="195" y="129.5" textAnchor="middle" fill="#dbeafe" fontSize="8.2" fontWeight="700">Al³⁺</text>
              </g>
              <g className="me-al">
                <circle cx="275" cy="126" r="10.5" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
                <text x="275" y="129.5" textAnchor="middle" fill="#dbeafe" fontSize="8.2" fontWeight="700">Al³⁺</text>
              </g>
              <g className="me-o">
                <circle cx="160" cy="124" r="10.5" fill="#881337" stroke="#fda4af" strokeWidth="1.5" />
                <text x="160" y="127.5" textAnchor="middle" fill="#ffe4e6" fontSize="8.2" fontWeight="700">O²⁻</text>
              </g>
              <g className="me-o">
                <circle cx="310" cy="124" r="10.5" fill="#881337" stroke="#fda4af" strokeWidth="1.5" />
                <text x="310" y="127.5" textAnchor="middle" fill="#ffe4e6" fontSize="8.2" fontWeight="700">O²⁻</text>
              </g>

              {/* Side labels */}
              <text x="42" y="132" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">ক্যাথোড (−)</text>
              <text x="42" y="145" textAnchor="middle" fill="#bae6fd" fontSize="7.8">গ্রাফাইট</text>
              <text x="42" y="156" textAnchor="middle" fill="#bae6fd" fontSize="7.8">আস্তরণ</text>

              <text x="428" y="126" textAnchor="middle" fill="#fdba74" fontSize="9.2" fontWeight="700">
                {activeStep === 0 ? "2050°C" : "≈ 950°C"}
              </text>
              <text x="428" y="140" textAnchor="middle" fill="#fed7aa" fontSize="7.8">
                {activeStep === 0 ? "Al₂O₃ কঠিন" : "+ ক্রায়োলাইট"}
              </text>

              {/* Tap outlet */}
              <rect x="386" y="156" width="32" height="10" rx="2" fill="#94a3b8" />
              <text x="428" y="164" textAnchor="start" fill="#e2e8f0" fontSize="8" fontWeight="600">Al বেরোয়</text>

              {/* Bottom caption inside SVG */}
              <text x="235" y="205" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="600">
                {activeStep < 1
                  ? "অধিক সক্রিয় Al → কার্বন বিজারণে পাওয়া অসম্ভব!"
                  : activeStep < 5
                    ? "হল-হেরোল্ট কোষ: Al₂O₃ + ক্রায়োলাইট (Na₃AlF₆) · ≈950°C"
                    : "2Al₂O₃(l) + 3C(s) → 4Al(l) + 3CO₂(g)↑"}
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
