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
    tag: "ধাপ ১ · শুরুর অবস্থা",
    title: "দুটি অস্থিতিশীল নিরপেক্ষ পরমাণু কাছাকাছি আসে",
    body: "সোডিয়াম (Na: 2, 8, 1) ও ক্লোরিন (Cl: 2, 8, 7) — দুজনেরই মোট চার্জ ০। কিন্তু Na-এর শেষ স্তরে ১টি বাড়তি ইলেকট্রন আর Cl-এর অষ্টক পূর্ণ করতে ১টি ইলেকট্রন কম। তাই দুজনই অস্থির!",
    stageCaption: "Na (+11p, −11e⁻ = 0) এবং Cl (+17p, −17e⁻ = 0) — দুজনই স্থিতিশীল হতে চায়।",
  },
  {
    id: 1,
    tag: "ধাপ ২ · ইলেকট্রন ত্যাগ",
    title: "ধাতু (Na) তার বাইরের ইলেকট্রনটি ছাড়তে শুরু করে",
    body: "Na-এর আয়নিকরণ শক্তি কম — তাই ৩য় শক্তিস্তরের একমাত্র ইলেকট্রনটির ওপর নিউক্লিয়াসের টান দুর্বল। Cl কাছাকাছি আসতেই Na-এর ওই বাড়তি e⁻-টি কক্ষপথ থেকে আলাদা হতে শুরু করে (Na → Na⁺ + e⁻)।",
    stageCaption: "কম আয়নিকরণ শক্তির কারণে Na সহজেই তার বাইরের ১টি e⁻ ছেড়ে দেয়।",
  },
  {
    id: 2,
    tag: "ধাপ ৩ · ইলেকট্রন স্থানান্তর",
    title: "ইলেকট্রনটি Na থেকে সরাসরি Cl-এর খালি ঘরে চলে যায়!",
    body: "অধাতু Cl-এর ইলেকট্রন আসক্তি ও তড়িৎ ঋণাত্মকতা অনেক বেশি! তাই Na থেকে ছাড়া পাওয়া হলুদ ইলেকট্রনটি (e⁻) তীব্র আকর্ষণে Cl-এর ৩য় শক্তিস্তরের খালি ঘরে গিয়ে বসে যায় (Cl + e⁻ → Cl⁻)।",
    stageCaption: "স্থায়ীভাবে ১টি ইলেকট্রন Na → Cl এ স্থানান্তরিত হলো (কোনো শেয়ার নয়!)।",
  },
  {
    id: 3,
    tag: "ধাপ ৪ · আয়ন সৃষ্টি",
    title: "তৈরি হয় ক্যাটায়ন (Na⁺) ও অ্যানায়ন (Cl⁻)!",
    body: "Na-এর এখন ১১টি প্রোটন ও ১০টি ইলেকট্রন → Na⁺ (2, 8), ৩য় স্তর খালি বলে আকার ছোট! অন্যদিকে Cl-এর ১৭টি প্রোটন ও ১৮টি ইলেকট্রন → Cl⁻ (2, 8, 8), বিকর্ষণে আকার কিছুটা বড়! দুজনেরই অষ্টক পূর্ণ!",
    stageCaption: "Na⁺ (নিয়নের মতো 2,8) ও Cl⁻ (আর্গনের মতো 2,8,8) — দুজনই এখন স্থিতিশীল!",
  },
  {
    id: 4,
    tag: "ধাপ ৫ · আকর্ষণ ও বন্ধন",
    title: "বিপরীত চার্জের আকর্ষণে তৈরি হয় শক্ত আয়নিক বন্ধন!",
    body: "ধনাত্মক Na⁺ এবং ঋণাত্মক Cl⁻ পরস্পরকে প্রবল স্থির বৈদ্যুতিক আকর্ষণ বলে (Electrostatic Force) কাছে টেনে ধরে! এই অদৃশ্য কিন্তু অত্যন্ত শক্তিশালী টানই হলো আয়নিক বন্ধন (Na⁺ — Cl⁻ ⇒ NaCl)।",
    stageCaption: "বিপরীত চার্জ (+) ও (−)-এর স্থির বৈদ্যুতিক আকর্ষণ বল = আয়নিক বন্ধন!",
  },
  {
    id: 5,
    tag: "ধাপ ৬ · স্ফটিক জালক",
    title: "কোটি কোটি আয়ন মিলে গড়ে লবণের স্ফটিক (NaCl)!",
    body: "বাস্তবে একটি মাত্র Na⁺ ও একটি Cl⁻ আলাদা থাকে না — অসংখ্য Na⁺ ও Cl⁻ পর্যায়ক্রমে সাজিয়ে শক্ত ত্রিমাত্রিক স্ফটিক জালক তৈরি করে! এই বিশাল আকর্ষণ ভাঙতে প্রচুর তাপ লাগে বলেই NaCl-এর গলনাঙ্ক ৮০১°C!",
    stageCaption: "অসংখ্য Na⁺ ও Cl⁻ আয়ন সাজিয়ে তৈরি হয় কঠিন, স্ফটিকাকার খাদ্যলবণ।",
  },
];

export function IonicBondScrollStory() {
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
      const electron = ".ionic-flying-e";
      const bondLine = ".ionic-bond-line";
      const naGroup = ".ionic-na-group";
      const clGroup = ".ionic-cl-group";
      const lattice = ".ionic-lattice-group";

      if (activeStep === 0) {
        gsap.set(naGroup, { x: 0 });
        gsap.set(clGroup, { x: 0 });
        gsap.set(electron, { x: 0, y: 0, opacity: 1 });
        gsap.set(bondLine, { opacity: 0 });
        gsap.set(lattice, { opacity: 0 });
      } else if (activeStep === 1) {
        gsap.set(naGroup, { x: 0 });
        gsap.set(clGroup, { x: 0 });
        gsap.set(bondLine, { opacity: 0 });
        gsap.set(lattice, { opacity: 0 });
        gsap.fromTo(
          electron,
          { x: 0, y: 0, opacity: 1 },
          { x: 34, y: -12, duration: 0.75, ease: "power2.out" }
        );
      } else if (activeStep === 2) {
        gsap.set(naGroup, { x: 0 });
        gsap.set(clGroup, { x: 0 });
        gsap.set(bondLine, { opacity: 0 });
        gsap.set(lattice, { opacity: 0 });
        gsap.fromTo(
          electron,
          { x: 34, y: -12, opacity: 1 },
          { x: 112, y: 0, duration: 0.85, ease: "power2.inOut" }
        );
      } else if (activeStep === 3) {
        gsap.set(naGroup, { x: 0 });
        gsap.set(clGroup, { x: 0 });
        gsap.set(electron, { x: 112, y: 0, opacity: 1 });
        gsap.set(bondLine, { opacity: 0 });
        gsap.set(lattice, { opacity: 0 });
      } else if (activeStep === 4) {
        gsap.set(lattice, { opacity: 0 });
        gsap.set(electron, { x: 74, y: 0, opacity: 0 });
        gsap.fromTo(naGroup, { x: 0 }, { x: 38, duration: 0.75, ease: "power2.out" });
        gsap.fromTo(clGroup, { x: 0 }, { x: -38, duration: 0.75, ease: "power2.out" });
        gsap.fromTo(
          bondLine,
          { opacity: 0 },
          { opacity: 1, duration: 0.55, delay: 0.35, ease: "power1.out" }
        );
      } else {
        gsap.fromTo(
          lattice,
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: "power2.out" }
        );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const step = STEPS[activeStep] ?? STEPS[0];
  const isIonState = activeStep >= 3;
  const isBonded = activeStep === 4;
  const isLattice = activeStep === 5;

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
      <div
        ref={stageRef}
        className="order-1 story-stage-sticky md:order-2"
      >
        <div className="overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm sm:p-4 md:p-5">
          {/* Header */}
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wide text-accent">
                GSAP অ্যানিমেশন · আয়নিক বন্ধন · ধাপ {toBanglaDigits(activeStep + 1)} / ৬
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

          {/* Dark SVG stage */}
          <div className="overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="mx-auto block w-full max-h-[210px] sm:max-h-none"
              role="img"
              aria-label={`আয়নিক বন্ধন গঠন ধাপ ${toBanglaDigits(activeStep + 1)}`}
            >
              {/* Main 2-atom view (Steps 1..5) */}
              <g style={{ opacity: isLattice ? 0 : 1, transition: "opacity 400ms ease" }}>
                {/* Electrostatic bond line (Step 5) */}
                <g className="ionic-bond-line" style={{ opacity: 0 }}>
                  <line
                    x1={174}
                    y1={108}
                    x2={296}
                    y2={108}
                    stroke="#fde047"
                    strokeWidth={3.5}
                    strokeDasharray="6 4"
                  />
                  <text
                    x={235}
                    y={94}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="800"
                    fill="#fde047"
                  >
                    স্থির বৈদ্যুতিক আকর্ষণ
                  </text>
                </g>

                {/* Na / Na+ group */}
                <g className="ionic-na-group">
                  {/* 3rd shell (fades when ionized) */}
                  <circle
                    cx={118}
                    cy={108}
                    r={54}
                    fill="none"
                    stroke={isIonState ? "#475569" : "#fb7185"}
                    strokeWidth={isIonState ? 1 : 2}
                    strokeOpacity={isIonState ? 0.2 : 0.9}
                    strokeDasharray={isIonState ? "4 4" : undefined}
                  />
                  {/* 2nd shell (glows emerald when stable Na+) */}
                  <circle
                    cx={118}
                    cy={108}
                    r={36}
                    fill={isIonState ? "rgba(52,211,153,0.12)" : "none"}
                    stroke={isIonState ? "#34d399" : "#64748b"}
                    strokeWidth={isIonState ? 2.4 : 1.2}
                    strokeDasharray={isIonState ? undefined : "3 3"}
                  />
                  <circle cx={118} cy={108} r={20} fill="#fb7185" />
                  <text x={118} y={107} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                    {isIonState ? "Na⁺" : "Na"}
                  </text>
                  <text x={118} y={118} textAnchor="middle" fontSize="7.5" fill="#ffe4e6">
                    +11p
                  </text>
                  <text
                    x={118}
                    y={184}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill={isIonState ? "#6ee7b7" : "#cbd5e1"}
                  >
                    {isIonState ? "2, 8 (আকার ছোট, +1)" : "2, 8, 1 (চার্জ 0)"}
                  </text>
                </g>

                {/* Cl / Cl- group */}
                <g className="ionic-cl-group">
                  <circle
                    cx={340}
                    cy={108}
                    r={isIonState ? 56 : 52}
                    fill={isIonState ? "rgba(52,211,153,0.08)" : "none"}
                    stroke={isIonState ? "#34d399" : "#818cf8"}
                    strokeWidth={isIonState ? 2.5 : 2}
                  />
                  <circle
                    cx={340}
                    cy={108}
                    r={36}
                    fill="none"
                    stroke="#64748b"
                    strokeWidth={1.2}
                    strokeDasharray="3 3"
                  />
                  {/* 7 existing electrons */}
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                    const angle = ((i + 1) * 2 * Math.PI) / 8 + Math.PI;
                    const rr = isIonState ? 56 : 52;
                    return (
                      <circle
                        key={i}
                        cx={340 + rr * Math.cos(angle)}
                        cy={108 + rr * Math.sin(angle)}
                        r={3.5}
                        fill="#38bdf8"
                      />
                    );
                  })}
                  {/* Vacancy slot before electron arrives */}
                  {activeStep < 3 && (
                    <circle
                      cx={288}
                      cy={108}
                      r={6.5}
                      fill="rgba(253,224,71,0.14)"
                      stroke="#fde047"
                      strokeWidth={1.4}
                      strokeDasharray="2 2"
                    />
                  )}
                  {/* Captured electron dot on bonded Cl- */}
                  {isBonded && (
                    <circle cx={284} cy={108} r={5.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.2} />
                  )}
                  <circle cx={340} cy={108} r={20} fill="#6366f1" />
                  <text x={340} y={107} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
                    {isIonState ? "Cl⁻" : "Cl"}
                  </text>
                  <text x={340} y={118} textAnchor="middle" fontSize="7.5" fill="#e0e7ff">
                    +17p
                  </text>
                  <text
                    x={340}
                    y={184}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill={isIonState ? "#6ee7b7" : "#cbd5e1"}
                  >
                    {isIonState ? "2, 8, 8 (আকার বড়, −1)" : "2, 8, 7 (চার্জ 0)"}
                  </text>
                </g>

                {/* Flying electron (starts at Na outer edge 172 -> ends at Cl outer edge 284 = dx +112) */}
                <g className="ionic-flying-e">
                  <circle cx={172} cy={108} r={8.5} fill="#fde047" stroke="#0f172a" strokeWidth={1.6} />
                  <text x={172} y={111.5} textAnchor="middle" fontSize="8" fontWeight="800" fill="#0f172a">
                    e⁻
                  </text>
                </g>

                <text x={235} y={28} textAnchor="middle" fontSize="12" fontWeight="800" fill="#e2e8f0">
                  {isBonded
                    ? "Na⁺ — Cl⁻ ⇒ NaCl (খাদ্যলবণ)"
                    : activeStep === 3
                      ? "উভয়ের অষ্টক পূর্ণ → বিপরীত চার্জ!"
                      : activeStep === 2
                        ? "e⁻ স্থানান্তর: Na ⟶ Cl"
                        : activeStep === 1
                          ? "Na → Na⁺ + e⁻"
                          : "Na (2, 8, 1)  +  Cl (2, 8, 7)"}
                </text>
              </g>

              {/* Step 6: Ionic Crystal Lattice */}
              <g className="ionic-lattice-group" style={{ opacity: 0 }}>
                <text x={235} y={26} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#6ee7b7">
                  NaCl-এর স্ফটিক জালক (কোটি কোটি Na⁺ ও Cl⁻)
                </text>
                {[0, 1, 2, 3, 4].map((col) =>
                  [0, 1, 2].map((row) => {
                    const isNa = (col + row) % 2 === 0;
                    const x = 115 + col * 60;
                    const y = 64 + row * 52;
                    return (
                      <g key={`${col}-${row}`}>
                        {col < 4 && (
                          <line x1={x} y1={y} x2={x + 60} y2={y} stroke="#475569" strokeWidth={2} />
                        )}
                        {row < 2 && (
                          <line x1={x} y1={y} x2={x} y2={y + 52} stroke="#475569" strokeWidth={2} />
                        )}
                        <circle
                          cx={x}
                          cy={y}
                          r={isNa ? 15 : 20}
                          fill={isNa ? "#fb7185" : "#6366f1"}
                          stroke="#0f172a"
                          strokeWidth={2}
                        />
                        <text
                          x={x}
                          y={y + 4.5}
                          textAnchor="middle"
                          fontSize={isNa ? "10" : "11"}
                          fontWeight="800"
                          fill="#fff"
                        >
                          {isNa ? "Na⁺" : "Cl⁻"}
                        </text>
                      </g>
                    );
                  })
                )}
                <text x={235} y={208} textAnchor="middle" fontSize="10" fill="#cbd5e1">
                  শক্ত আকর্ষণ বল ভাঙতে প্রচুর তাপ লাগে → গলনাঙ্ক ৮০১°C!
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
