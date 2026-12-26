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
    tag: "ধাপ ১ · জলীয় দ্রবণে ৪টি আয়ন!",
    title: "গাঢ় NaCl পানিতে গুলে তৈরি হয় Na⁺, Cl⁻, H⁺ ও OH⁻ আয়ন!",
    body: "গলিত NaCl-এ মাত্র ২ ধরনের আয়ন (Na⁺, Cl⁻) ছিল। কিন্তু পানির দ্রবণে (Brine) লবণও ভাঙে (NaCl → Na⁺ + Cl⁻), আবার পানির কিছু অণুও আয়নিত হয় (H₂O ⇌ H⁺ + OH⁻)। তাই এখন পাত্রে ২টি ক্যাটায়ন (Na⁺ ও H⁺) এবং ২টি অ্যানায়ন (Cl⁻ ও OH⁻) উপস্থিত!",
    stageCaption: "মোট ৪ আয়ন: ক্যাটায়ন = Na⁺, H⁺  ·  অ্যানায়ন = Cl⁻, OH⁻ (এখানে NaCl বেশি ঘন!)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · দুই তড়িৎদ্বারে প্রতিযোগিতা শুরু!",
    title: "ক্যাথোডে (−) দৌড়ায় Na⁺ ও H⁺, অ্যানোডে (+) দৌড়ায় Cl⁻ ও OH⁻!",
    body: "ব্যাটারি চালু করতেই বিপরীত চার্জের টানে একসাথে দুই-দুইটি আয়ন প্রতিটি দণ্ডের দিকে ছুটে যায়! অ্যানোডের (+) সামনে দাঁড়ায় Cl⁻ ও OH⁻, আর ক্যাথোডের (−) সামনে দাঁড়ায় Na⁺ ও H⁺। এখন প্রশ্ন: কে আগে ইলেকট্রন ছেড়ে বা নিয়ে চার্জমুক্ত হবে?",
    stageCaption: "দুটি লড়াই: অ্যানোডে (+) Cl⁻ বনাম OH⁻  ·  ক্যাথোডে (−) Na⁺ বনাম H⁺।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · ক্যাথোডের লড়াই: H⁺ জেতে!",
    title: "সারির নিচে থাকায় H⁺ আগে e⁻ নিয়ে হাইড্রোজেন গ্যাস (H₂↑) দেয়!",
    body: "ধাতুর তড়িৎ রাসায়নিক সারিতে H⁺, Na⁺-এর অনেক নিচে অবস্থান করে — তাই H⁺ আয়নের ইলেকট্রন গ্রহণ করার প্রবণতা Na⁺-এর চেয়ে অনেক বেশি! ফলে ক্যাথোডে H⁺ আগে চার্জমুক্ত হয়: H⁺ + e⁻ → H, তারপর H + H → H₂(g)↑। আর Na⁺ পাত্রেই দর্শকের মতো রয়ে যায়!",
    stageCaption: "ক্যাথোড (−) বিজারণ: 2H⁺ + 2e⁻ → H₂(g)↑ (রঙহীন বুদ্বুদ বেরোয়; Na⁺ পাত্রে থেকে যায়!)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · অ্যানোডের লড়াই: ঘনমাত্রায় Cl⁻ জেতে!",
    title: "OH⁻-এর চেয়ে ১০ লক্ষ গুণ বেশি হওয়ায় Cl⁻ আগে জারিত হয়!",
    body: "অবাক লাগলেও সত্য: সক্রিয়তা সারিতে OH⁻ নিচে থাকলেও (অর্থাৎ চার্জমুক্ত হওয়ার প্রবণতা বেশি থাকলেও) গাঢ় NaCl দ্রবণে Cl⁻-এর সংখ্যা OH⁻-এর চেয়ে প্রায় 10⁶ গুণ (১০ লক্ষ গুণ!) বেশি! ফলে অ্যানোডে Cl⁻ আগে ইলেকট্রন ছাড়ে: Cl⁻ → Cl + e⁻, তারপর Cl + Cl → Cl₂(g)↑!",
    stageCaption: "অ্যানোড (+) জারণ: 2Cl⁻ → Cl₂(g)↑ + 2e⁻ (ঘনমাত্রার প্রভাবে Cl⁻ জিতে যায়!)।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · পাত্রে অবশিষ্ট থাকে NaOH ক্ষার!",
    title: "ছেড়ে যাওয়া Na⁺ ও OH⁻ মিলে তৈরি করে কস্টিক সোডা (NaOH)!",
    body: "খেয়াল করো — H⁺ গ্যাস (H₂) হয়ে আর Cl⁻ গ্যাস (Cl₂) হয়ে পাত্র থেকে বেরিয়ে গেল! তাহলে পাত্রের ভেতরে কে পড়ে রইল? একদম ঠিক: Na⁺ আর OH⁻! তারা মিলেই তৈরি করে শক্তিশালী ক্ষার সোডিয়াম হাইড্রোক্সাইড (NaOH) — ফলে দ্রবণটি ক্ষারীয় হয়ে যায় এবং লাল লিটমাসকে নীল করে!",
    stageCaption: "পাত্রের অবশিষ্ট: Na⁺ + OH⁻ → NaOH(aq) (শক্তিশালী ক্ষার; pH > 7!)।",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · পূর্ণ বিক্রিয়া (ক্লোর-অ্যালকালি প্রক্রিয়া)!",
    title: "2NaCl(aq) + 2H₂O(l) → 2NaOH(aq) + H₂(g) + Cl₂(g)!",
    body: "শিল্পকারখানায় এই এক বিক্রিয়া থেকেই একসাথে ৩টি অতি-দরকারি জিনিস পাওয়া যায়: (১) ক্লোরিন গ্যাস (Cl₂ — জীবাণুনাশক ও ব্লিচিং), (২) হাইড্রোজেন গ্যাস (H₂ — জ্বালানি ও সার তৈরি), এবং (৩) কস্টিক সোডা (NaOH — সাবান, কাগজ ও ডিটারজেন্ট শিল্পে)! একে ক্লোর-অ্যালকালি প্রক্রিয়া বলে।",
    stageCaption: "এক বিক্রিয়ায় ৩ শিল্পপণ্য: Cl₂(g)↑ + H₂(g)↑ + NaOH(aq) ✓",
  },
];

export function AqueousNaClElectrolysisScrollStory() {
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
        gsap.set(".aq-cl, .aq-oh, .aq-h, .aq-na", { x: 0, y: 0 });
        gsap.to(".aq-cl", { y: -5, duration: 1.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".aq-h", { y: 5, duration: 1.3, repeat: -1, yoyo: true, ease: "sine.inOut" });
      } else if (activeStep === 1) {
        gsap.to(".aq-cl", { x: -24, y: -4, duration: 0.75, ease: "power2.out" });
        gsap.to(".aq-oh", { x: -34, y: 4, duration: 0.85, ease: "power2.out" });
        gsap.to(".aq-h", { x: 40, y: -8, duration: 0.75, ease: "power2.out" });
        gsap.to(".aq-na", { x: 24, y: 8, duration: 0.85, ease: "power2.out" });
      } else if (activeStep === 2) {
        gsap.to(".aq-cl", { x: -24, y: -4, duration: 0.4 });
        gsap.to(".aq-oh", { x: -34, y: 4, duration: 0.4 });
        gsap.to(".aq-h", { x: 48, y: -12, duration: 0.6 });
        gsap.to(".aq-na", { x: 4, y: 12, duration: 0.7 });
      } else if (activeStep === 3) {
        gsap.to(".aq-cl", { x: -36, y: -8, duration: 0.6 });
        gsap.to(".aq-oh", { x: -4, y: 8, duration: 0.7 });
        gsap.to(".aq-h", { x: 48, y: -12, duration: 0.4 });
        gsap.to(".aq-na", { x: 4, y: 12, duration: 0.4 });
      } else {
        gsap.to(".aq-cl", { x: -36, y: -8, opacity: 0.45, duration: 0.5 });
        gsap.to(".aq-h", { x: 48, y: -12, opacity: 0.45, duration: 0.5 });
        gsap.to(".aq-na", { x: 0, y: 8, duration: 0.6 });
        gsap.to(".aq-oh", { x: 6, y: 8, duration: 0.6 });
      }

      if (activeStep >= 2) {
        gsap.fromTo(
          ".aq-h2-b1",
          { attr: { cy: 124 }, opacity: 0.95 },
          { attr: { cy: 64 }, opacity: 0, duration: 1.25, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".aq-h2-b2",
          { attr: { cy: 146 }, opacity: 0.9 },
          { attr: { cy: 68 }, opacity: 0, duration: 1.5, delay: 0.4, repeat: -1, ease: "power1.out" }
        );
      } else {
        gsap.set(".aq-h2-b1, .aq-h2-b2", { opacity: 0 });
      }

      if (activeStep >= 3) {
        gsap.fromTo(
          ".aq-cl2-b1",
          { attr: { cy: 126 }, opacity: 0.95 },
          { attr: { cy: 64 }, opacity: 0, duration: 1.35, repeat: -1, ease: "power1.out" }
        );
        gsap.fromTo(
          ".aq-cl2-b2",
          { attr: { cy: 148 }, opacity: 0.9 },
          { attr: { cy: 70 }, opacity: 0, duration: 1.55, delay: 0.45, repeat: -1, ease: "power1.out" }
        );
      } else {
        gsap.set(".aq-cl2-b1, .aq-cl2-b2", { opacity: 0 });
      }

      if (activeStep >= 4) {
        gsap.to(".aq-sol-tint", { attr: { fill: "#a855f7", "fill-opacity": 0.28 }, duration: 0.9 });
        gsap.to(".aq-naoh-badge", { opacity: 1, duration: 0.5 });
      } else {
        gsap.to(".aq-sol-tint", { attr: { fill: "#0284c7", "fill-opacity": 0.25 }, duration: 0.5 });
        gsap.set(".aq-naoh-badge", { opacity: 0 });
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
                GSAP অ্যানিমেশন · গাঢ় NaCl দ্রবণ · ধাপ {toBanglaDigits(activeStep + 1)}/{toBanglaDigits(STEPS.length)}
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
            <svg viewBox="0 0 470 220" className="max-h-[210px] w-full sm:max-h-none" role="img" aria-label="গাঢ় NaCl জলীয় দ্রবণের তড়িৎ বিশ্লেষণ">
              {/* Solution */}
              <rect className="aq-sol-tint" x="112" y="102" width="246" height="84" rx="10" fill="#0284c7" fillOpacity="0.25" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.4" />
              <path d="M112 96 L112 178 Q112 186 120 186 L350 186 Q358 186 358 178 L358 96" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
              <text x="235" y="205" textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="600">
                {activeStep >= 4 ? "ক্ষারীয় NaOH(aq) দ্রবণ তৈরি হয়েছে!" : "গাঢ় জলীয় NaCl দ্রবণ (Brine) · ৪ ধরনের আয়ন"}
              </text>

              {/* Wires + Battery */}
              <path d="M162 78 L162 34 L208 34" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <path d="M308 78 L308 34 L262 34" fill="none" stroke="#fbbf24" strokeWidth="2" />
              <rect x="208" y="20" width="54" height="28" rx="6" fill="#0f172a" stroke="#64748b" strokeWidth="1.4" />
              <line x1="226" y1="25" x2="226" y2="43" stroke="#ef4444" strokeWidth="2.5" />
              <line x1="244" y1="29" x2="244" y2="39" stroke="#38bdf8" strokeWidth="3.2" />
              <text x="217" y="38" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">+</text>
              <text x="253" y="38" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="700">−</text>

              {/* Anode (+) & Cathode (-) */}
              <rect x="154" y="76" width="16" height="92" rx="3" fill="#475569" stroke="#f87171" strokeWidth="1.7" />
              <text x="112" y="76" textAnchor="middle" fill="#fca5a5" fontSize="9.5" fontWeight="700">অ্যানোড (+)</text>

              <rect x="300" y="76" width="16" height="92" rx="3" fill="#475569" stroke="#38bdf8" strokeWidth="1.7" />
              <text x="362" y="76" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">ক্যাথোড (−)</text>

              {/* Bubbles */}
              <circle className="aq-cl2-b1" cx="174" cy="126" r="5.5" fill="#a3e635" opacity={0} />
              <circle className="aq-cl2-b2" cx="147" cy="148" r="4.5" fill="#84cc16" opacity={0} />
              <circle className="aq-h2-b1" cx="294" cy="124" r="5.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" opacity={0} />
              <circle className="aq-h2-b2" cx="323" cy="146" r="4.5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="0.8" opacity={0} />

              {/* 4 Ion Types */}
              <g className="aq-cl">
                <circle cx="212" cy="130" r="11" fill="#14532d" stroke="#84cc16" strokeWidth="1.5" />
                <text x="212" y="133.5" textAnchor="middle" fill="#d9f99d" fontSize="9" fontWeight="700">Cl⁻</text>
              </g>
              <g className="aq-oh">
                <circle cx="222" cy="160" r="11" fill="#581c87" stroke="#c084fc" strokeWidth="1.5" />
                <text x="222" y="163.5" textAnchor="middle" fill="#f3e8ff" fontSize="8.2" fontWeight="700">OH⁻</text>
              </g>
              <g className="aq-h">
                <circle cx="248" cy="130" r="11" fill="#0c4a6e" stroke="#f8fafc" strokeWidth="1.5" />
                <text x="248" y="133.5" textAnchor="middle" fill="#f8fafc" fontSize="9.2" fontWeight="700">H⁺</text>
              </g>
              <g className="aq-na">
                <circle cx="256" cy="160" r="11" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
                <text x="256" y="163.5" textAnchor="middle" fill="#bfdbfe" fontSize="8.8" fontWeight="700">Na⁺</text>
              </g>

              {/* Gas & product labels */}
              {activeStep >= 3 && (
                <g>
                  <rect x="12" y="18" width="128" height="34" rx="7" fill="#14532d" fillOpacity="0.92" stroke="#84cc16" strokeWidth="1" />
                  <text x="76" y="32" textAnchor="middle" fill="#ecfccb" fontSize="9" fontWeight="700">Cl₂ গ্যাস ↑ (10⁶× ঘন!)</text>
                  <text x="76" y="45" textAnchor="middle" fill="#bef264" fontSize="8.2">2Cl⁻ → Cl₂ + 2e⁻</text>
                </g>
              )}

              {activeStep >= 2 && (
                <g>
                  <rect x="330" y="18" width="128" height="34" rx="7" fill="#0c4a6e" fillOpacity="0.92" stroke="#38bdf8" strokeWidth="1" />
                  <text x="394" y="32" textAnchor="middle" fill="#f0f9ff" fontSize="9" fontWeight="700">H₂ গ্যাস ↑ (H⁺ জেতে!)</text>
                  <text x="394" y="45" textAnchor="middle" fill="#bae6fd" fontSize="8.2">2H⁺ + 2e⁻ → H₂</text>
                </g>
              )}

              {/* NaOH badge */}
              <g className="aq-naoh-badge" opacity={0}>
                <rect x="180" y="108" width="110" height="24" rx="6" fill="#581c87" fillOpacity="0.92" stroke="#d8b4fe" strokeWidth="1" />
                <text x="235" y="123.5" textAnchor="middle" fill="#f3e8ff" fontSize="9.5" fontWeight="700">পাত্রে: NaOH (ক্ষার!)</text>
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
