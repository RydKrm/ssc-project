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
    tag: "ধাপ ১ · অজানাটিকে x ধরো",
    title: "H₂SO₄-এ সালফারের (S) জারণ সংখ্যা বের করব — তাই S = x!",
    body: "আমাদের প্রশ্ন হলো: H₂SO₄ যৌগে S-এর জারণ সংখ্যা কত? যেটির মান আমরা জানি না, ক্লাস ৬-এর বীজগণিতের মতো সেটিকে শুধু একটি সহজ নাম দিয়ে দাও: x!",
    stageCaption: "প্রথম কাজ: যার জারণ সংখ্যা বের করতে হবে, তাকে x ধরে নাও (S = x)।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · জানা মানগুলো বসাও",
    title: "নিয়ম থেকে জানি: H = +1 এবং O = −2!",
    body: "নিয়ম অনুযায়ী সাধারণ যৌগে হাইড্রোজেনের (H) জারণ সংখ্যা +1 এবং অক্সিজেনের (O) জারণ সংখ্যা −2। তাই H-এর মাথার ওপর +1 আর O-এর মাথার ওপর −2 বসিয়ে দাও।",
    stageCaption: "পরিচিত মান বসানো হলো: H = +1, S = x, O = −2।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · সংখ্যা দিয়ে গুণ করো!",
    title: "সাবধান! কয়টি পরমাণু আছে তা দিয়ে গুণ করতে ভুলো না!",
    body: "H₂SO₄-এ ২টি H আছে (তাই 2 × (+1) = +2), ১টি S আছে (তাই x), আর ৪টি O আছে (তাই 4 × (−2) = −8)! এখানেই শিক্ষার্থীরা সবচেয়ে বেশি ভুল করে — নিচের ছোট সংখ্যাটি দিয়ে অবশ্যই গুণ করবে!",
    stageCaption: "গুণফল: 2টি H = +2  ·  1টি S = x  ·  4টি O = −8।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · সমান 0 বসাও!",
    title: "H₂SO₄-এর মাথায় কোনো চার্জ নেই — তাই মোট যোগফল = 0!",
    body: "নিরপেক্ষ যৌগের সব পরমাণুর জারণ সংখ্যার যোগফল সবসময় 0 হয়! তাই আমরা সহজ একটা সমীকরণ লিখলাম: (+2) + x + (−8) = 0। (মনে রেখো: যদি যৌগ না হয়ে আয়ন হতো, যেমন SO₄²⁻, তবে ডান পাশে −2 বসাতাম!)",
    stageCaption: "সমীকরণ তৈরি: 2 + x − 8 = 0।",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · উত্তর বের হলো!",
    title: "একদম সহজ যোগ-বিয়োগ: x − 6 = 0 ⇒ x = +6!",
    body: "+2 এবং −8 মিলে হয় −6। এবার −6 ডান পাশে গেলে হয়ে যায় +6! তাই H₂SO₄ যৌগে সালফারের (S) জারণ সংখ্যা হলো +6। (উত্তরের সামনে অবশ্যই “+” চিহ্ন লিখতে ভুলো না!)",
    stageCaption: "চূড়ান্ত উত্তর: H₂SO₄-এ S-এর জারণ সংখ্যা = +6 ✓",
  },
];

export function OxidationNumberScrollStory() {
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
      const known = ".ox-s-known";
      const mult = ".ox-s-mult";
      const eq = ".ox-s-eq";
      const ans = ".ox-s-ans";

      gsap.to(known, { opacity: activeStep >= 1 ? 1 : 0.15, duration: 0.4 });
      gsap.to(mult, { opacity: activeStep >= 2 ? 1 : 0, duration: 0.45 });
      gsap.to(eq, { opacity: activeStep >= 3 ? 1 : 0, duration: 0.45 });
      gsap.to(ans, { opacity: activeStep === 4 ? 1 : 0, duration: 0.5 });
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];

  return (
    <div className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8">
      {/* Left column: scrolling step cards */}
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
                stepRefs.current[idx]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                });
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
                <span
                  className={cn(
                    "text-[11px] font-bold transition-colors",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {item.tag}
                </span>
              </div>

              <div className="text-[15px] font-bold leading-snug text-foreground sm:text-base">
                {item.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:text-sm",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {item.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP stage */}
      <div ref={stageRef} className="order-1 story-stage-sticky md:order-2">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · জারণ সংখ্যা নির্ণয় · ধাপ {toBanglaDigits(activeStep + 1)} / ৫
              </div>
              <div className="mt-0.5 text-xs font-bold text-foreground sm:text-sm">
                {step.title}
              </div>
            </div>

            <div className="flex items-center gap-1">
              {STEPS.map((dot, idx) => (
                <button
                  key={dot.id}
                  type="button"
                  aria-label={`ধাপ ${toBanglaDigits(idx + 1)}`}
                  onClick={() => {
                    setActiveStep(idx);
                    stepRefs.current[idx]?.scrollIntoView({
                      behavior: "smooth",
                      block: "center",
                    });
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-border-strong"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`H₂SO₄ যৌগে S-এর জারণ সংখ্যা নির্ণয়ের ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              <text x={235} y={22} textAnchor="middle" fontSize="11.2" fontWeight="800" fill={activeStep === 4 ? "#6ee7b7" : "#fde68a"}>
                {activeStep === 0
                  ? "লক্ষ্য: H₂SO₄-এ S-এর জারণ সংখ্যা কত? ধরি S = x"
                  : activeStep === 1
                    ? "পরিচিত মান বসাও: H = +1, O = −2"
                    : activeStep === 2
                      ? "এবার প্রতিটি পরমাণু সংখ্যা দিয়ে গুণ করো!"
                      : activeStep === 3
                        ? "নিরপেক্ষ যৌগ → মোট যোগফল = 0"
                        : "উত্তর পেয়ে গেলাম: S-এর জারণ সংখ্যা = +6 ✓"}
              </text>

              {/* Top known oxidation badges */}
              <g className="ox-s-known">
                <rect x={54} y={38} width={66} height={22} rx={11} fill="#0c4a6e" stroke="#38bdf8" strokeWidth={1.3} />
                <text x={87} y={53} textAnchor="middle" fontSize="11" fontWeight="800" fill="#bae6fd">
                  +1
                </text>
              </g>

              <rect x={162} y={38} width={66} height={22} rx={11} fill={activeStep === 4 ? "#064e3b" : "#78350f"} stroke={activeStep === 4 ? "#34d399" : "#fbbf24"} strokeWidth={1.5} />
              <text x={195} y={53} textAnchor="middle" fontSize="11.5" fontWeight="900" fill={activeStep === 4 ? "#6ee7b7" : "#fef08a"}>
                {activeStep === 4 ? "x = +6" : "x = ?"}
              </text>

              <g className="ox-s-known">
                <rect x={270} y={38} width={66} height={22} rx={11} fill="#881337" stroke="#fb7185" strokeWidth={1.3} />
                <text x={303} y={53} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fecdd3">
                  −2
                </text>
              </g>

              {/* Big Atom Tiles */}
              <rect x={44} y={66} width={86} height={54} rx={12} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={1.5} />
              <text x={87} y={96} textAnchor="middle" fontSize="22" fontWeight="900" fill="#7dd3fc">
                H₂
              </text>
              <text x={87} y={113} textAnchor="middle" fontSize="9" fontWeight="700" fill="#cbd5e1">
                ২টি H
              </text>

              <text x={141} y={99} textAnchor="middle" fontSize="18" fontWeight="800" fill="#64748b">
                +
              </text>

              <rect x={152} y={66} width={86} height={54} rx={12} fill={activeStep === 4 ? "rgba(16,185,129,0.16)" : "rgba(251,191,36,0.16)"} stroke={activeStep === 4 ? "#34d399" : "#fbbf24"} strokeWidth={2} />
              <text x={195} y={96} textAnchor="middle" fontSize="22" fontWeight="900" fill={activeStep === 4 ? "#6ee7b7" : "#fde047"}>
                S
              </text>
              <text x={195} y={113} textAnchor="middle" fontSize="9" fontWeight="700" fill="#cbd5e1">
                ১টি S
              </text>

              <text x={249} y={99} textAnchor="middle" fontSize="18" fontWeight="800" fill="#64748b">
                +
              </text>

              <rect x={260} y={66} width={86} height={54} rx={12} fill="rgba(251,113,133,0.12)" stroke="#fb7185" strokeWidth={1.5} />
              <text x={303} y={96} textAnchor="middle" fontSize="22" fontWeight="900" fill="#fda4af">
                O₄
              </text>
              <text x={303} y={113} textAnchor="middle" fontSize="9" fontWeight="700" fill="#cbd5e1">
                ৪টি O
              </text>

              <text x={358} y={99} textAnchor="middle" fontSize="18" fontWeight="800" fill="#64748b">
                =
              </text>

              <rect x={370} y={66} width={66} height={54} rx={12} fill="rgba(16,185,129,0.12)" stroke="#34d399" strokeWidth={1.5} />
              <text x={403} y={97} textAnchor="middle" fontSize="22" fontWeight="900" fill="#6ee7b7">
                0
              </text>
              <text x={403} y={113} textAnchor="middle" fontSize="8.2" fontWeight="700" fill="#a7f3d0">
                মোট চার্জ
              </text>

              {/* Step 3: Multiplication Chips */}
              <g className="ox-s-mult" style={{ opacity: 0 }}>
                <text x={87} y={139} textAnchor="middle" fontSize="10" fontWeight="800" fill="#7dd3fc">
                  2 × (+1) = +2
                </text>
                <text x={195} y={139} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
                  1 × x = x
                </text>
                <text x={303} y={139} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">
                  4 × (−2) = −8
                </text>
                <text x={403} y={139} textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
                  = 0
                </text>
              </g>

              {/* Step 4: Equation Bar */}
              <g className="ox-s-eq" style={{ opacity: 0 }}>
                <rect x={44} y={152} width={392} height={26} rx={8} fill="rgba(30,41,59,0.9)" stroke="#475569" strokeWidth={1.2} />
                <text x={240} y={169} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#f1f5f9">
                  (+2)  +  x  +  (−8)  =  0     ⇒     x − 6 = 0
                </text>
              </g>

              {/* Step 5: Answer Banner */}
              <g className="ox-s-ans" style={{ opacity: 0 }}>
                <rect x={86} y={185} width={298} height={27} rx={9} fill="rgba(16,185,129,0.2)" stroke="#34d399" strokeWidth={1.5} />
                <text x={235} y={203} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#6ee7b7">
                  x = +6   ⇒   H₂SO₄-এ S-এর জারণ সংখ্যা = +6 ✓
                </text>
              </g>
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
