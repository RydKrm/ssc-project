"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ImgTermStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ImgTermStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মূল ধারণা",
    title: "প্রতিবিম্ব কী এবং কীভাবে তৈরি হয়?",
    body: (
      <>
        কোনো আলোকোজ্জ্বল বস্তুর প্রতিটি বিন্দু থেকে অসংখ্য আলোকরশ্মি চারদিকে
        ছড়িয়ে পড়ে। এই রশ্মিগুলো যখন কোনো <strong>লেন্সে প্রতিসরিত</strong> হওয়ার
        পর দ্বিতীয় কোনো বিন্দুতে <strong>সত্যি সত্যিই মিলিত হয়</strong> অথবা কোনো
        বিন্দু থেকে <strong>ছড়িয়ে পড়ছে বলে মনে হয়</strong>, তখন ওই দ্বিতীয়
        বিন্দুটিকেই প্রথম বিন্দুর <strong>প্রতিবিম্ব (Image)</strong> বলে।
        বস্তুর সবগুলো বিন্দুর প্রতিবিম্ব একসাথে মিলেই তৈরি হয় সম্পূর্ণ ছবি!
        (কোনো বস্তুর প্রতিবিম্ব আঁকার জন্য শীর্ষ থেকে বের হওয়া যেকোনো{" "}
        <strong>২টি প্রতিসৃত রশ্মির</strong> ছেদবিন্দু খুঁজে বের করলেই চলে।)
      </>
    ),
    caption: "বস্তুর শীর্ষ থেকে ২টি রশ্মি প্রতিসরিত হয়ে যেখানে মেলে সেখানেই প্রতিবিম্ব তৈরি হয় ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "বাস্তব / সদ",
    title: "বাস্তব প্রতিবিম্ব (Real Image)",
    body: (
      <>
        লেন্সের মধ্য দিয়ে প্রতিসরণের পর আলোকরশ্মিগুলো যদি অপর পাশে{" "}
        <strong>প্রকৃতপক্ষেই</strong> একে অপরকে ছেদ করে (অর্থাৎ কোনো ডটেড রেখা
        পেছন দিকে বাড়াতে না হয়), তবে যে প্রতিবিম্ব তৈরি হয় তাকে{" "}
        <strong>বাস্তব বা সদ প্রতিবিম্ব</strong> বলে। এই প্রতিবিম্বকে{" "}
        <strong>পর্দায় ধরা যায়</strong> — যেমন সিনেমা হলের পর্দায়, ক্যামেরার
        সেন্সরে কিংবা আমাদের চোখের রেটিনায় তৈরি হওয়া ছবি। বাস্তব প্রতিবিম্ব
        সাধারণত <strong>উল্টো</strong> হয়।
      </>
    ),
    caption: "প্রকৃত রশ্মি মিলিত হয়েছে → বাস্তব প্রতিবিম্ব (পর্দায় ধরা যায়) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "অবাস্তব / অসদ",
    title: "অবাস্তব প্রতিবিম্ব (Virtual Image)",
    body: (
      <>
        প্রতিসৃত রশ্মিগুলো যদি লেন্স থেকে বের হয়ে মিলিত না হয়ে{" "}
        <strong>চারদিকে ছড়িয়ে (অপসারী হয়ে)</strong> পড়ে, তবে বাস্তবে কোনো
        ছেদবিন্দু তৈরি হয় না। কিন্তু ওই ছড়িয়ে পড়া রশ্মিগুলোকে{" "}
        <strong>পেছন দিকে (ডটেড রেখায়)</strong> সোজা বাড়িয়ে দিলে তারা একটি
        নির্দিষ্ট বিন্দু থেকে বেরিয়ে আসছে বলে মনে হয় — একেই{" "}
        <strong>অবাস্তব বা অসদ প্রতিবিম্ব</strong> বলে। এটি{" "}
        <strong>পর্দায় ধরা যায় না</strong>, কেবল লেন্সের মধ্য দিয়ে তাকালে দেখা
        যায় (যেমন আতশি কাচে দেখা বড় অক্ষর বা সাধারণ আয়নায় দেখা নিজের চেহারা)।
      </>
    ),
    caption: "ডটেড রেখা পেছনে বাড়িয়ে মিলন → অবাস্তব প্রতিবিম্ব (পর্দায় ধরা যায় না) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সোজা বনাম উল্টো",
    title: "সোজা (Erect) বনাম উল্টো (Inverted) প্রতিবিম্ব",
    body: (
      <>
        প্রতিবিম্বের দিক বোঝা খুব সহজ: মূল বস্তুর শীর্ষ যদি প্রধান অক্ষের{" "}
        <strong>ওপরে</strong> থাকে এবং প্রতিবিম্বের শীর্ষও প্রধান অক্ষের{" "}
        <strong>ওপরেই</strong> তৈরি হয় (অর্থাৎ মাথা ওপরেই থাকে), তবে সেটি{" "}
        <strong>সোজা প্রতিবিম্ব (Erect)</strong>। আর প্রতিবিম্বের শীর্ষ যদি
        প্রধান অক্ষের <strong>নিচে</strong> তৈরি হয় (অর্থাৎ বস্তুটি উল্টে যায়),
        তবে সেটি <strong>উল্টো প্রতিবিম্ব (Inverted)</strong>।
      </>
    ),
    caption: "একই পাশে মাথা → সোজা (Erect); বিপরীত পাশে মাথা → উল্টো (Inverted) ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "আকার ও বিবর্ধন",
    title: "খর্বিত, সমান ও বিবর্ধিত প্রতিবিম্ব (m = h' / h)",
    body: (
      <>
        মূল বস্তুর উচ্চতা (<span className="font-mono text-[0.92em]">h</span>)-এর
        সাথে প্রতিবিম্বের উচ্চতা (
        <span className="font-mono text-[0.92em]">h&apos;</span>) তুলনা করে
        আকার বোঝা হয়। প্রতিবিম্ব বস্তুর চেয়ে <strong>ছোট</strong> হলে তাকে{" "}
        <strong>খর্বিত (Diminished, m &lt; 1)</strong>, ঠিক{" "}
        <strong>সমান</strong> হলে <strong>সমান আকার (m = 1)</strong>, এবং
        বস্তুর চেয়ে <strong>বড়</strong> হলে তাকে{" "}
        <strong>বিবর্ধিত (Magnified, m &gt; 1)</strong> প্রতিবিম্ব বলে। এখানে{" "}
        <span className="font-mono text-[0.92em]">m = h&apos;/h</span> হলো{" "}
        <strong>রৈখিক বিবর্ধন (Magnification)</strong>।
      </>
    ),
    caption: "m < 1 খর্বিত (ছোট) · m = 1 সমান · m > 1 বিবর্ধিত (বড়) ✓",
  },
];

const LX = 235;
const LY = 114;

export function LensImageTermsScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    let rafId = 0;

    function updateStepFromScroll() {
      const vh = window.innerHeight;
      const isDesktop = window.innerWidth >= 768;
      const focalY = vh * (isDesktop ? 0.46 : 0.68);

      let closestIdx = 0;
      let minDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveStep((prev) => (prev !== closestIdx ? closestIdx : prev));
    }

    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateStepFromScroll();
      });
    }

    updateStepFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }
      const root = stageRef.current;
      if (!root) return;

      const lerp = (ax: number, ay: number, bx: number, by: number, t: number) => ({
        x: ax + (bx - ax) * t,
        y: ay + (by - ay) * t,
      });

      if (activeStep === 0 || activeStep === 1) {
        const d1 = root.querySelector<SVGCircleElement>(".lit-d1");
        const d2 = root.querySelector<SVGCircleElement>(".lit-d2");
        if (!d1 || !d2) return;
        const sim = { p: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          p: 1,
          duration: 2.5,
          ease: "none",
          onUpdate: () => {
            const p = sim.p;
            const pt1 =
              p < 0.5
                ? lerp(86, 78, LX, 78, p / 0.5)
                : lerp(LX, 78, 356, 146, (p - 0.5) / 0.5);
            const pt2 = lerp(86, 78, 356, 146, p);
            d1.setAttribute("cx", pt1.x.toFixed(1));
            d1.setAttribute("cy", pt1.y.toFixed(1));
            d2.setAttribute("cx", pt2.x.toFixed(1));
            d2.setAttribute("cy", pt2.y.toFixed(1));
          },
        });
      } else if (activeStep === 2) {
        const d1 = root.querySelector<SVGCircleElement>(".lit-v1");
        const d2 = root.querySelector<SVGCircleElement>(".lit-v2");
        if (!d1 || !d2) return;
        const sim = { p: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          p: 1,
          duration: 2.5,
          ease: "none",
          onUpdate: () => {
            const p = sim.p;
            const pt1 =
              p < 0.45
                ? lerp(196, 86, LX, 86, p / 0.45)
                : lerp(LX, 86, 396, 162, (p - 0.45) / 0.55);
            const pt2 = lerp(196, 86, 378, 214, p);
            d1.setAttribute("cx", pt1.x.toFixed(1));
            d1.setAttribute("cy", pt1.y.toFixed(1));
            d2.setAttribute("cx", pt2.x.toFixed(1));
            d2.setAttribute("cy", pt2.y.toFixed(1));
          },
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-lens-image-terms-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {STEPS.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;
          return (
            <button
              key={step.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => scrollToStep(idx)}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left transition-all duration-300 sm:px-5 sm:py-4",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>
              <div className="text-[14.5px] font-semibold leading-snug text-foreground sm:text-[15.5px]">
                {step.title}
              </div>
              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:mt-2 sm:text-[14px]",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · প্রতিবিম্বের মূল ধারণা
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold text-foreground sm:text-sm">
                {current.title}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1 pt-1">
              {STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={s.badge}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 228"
              className="h-auto w-full"
              role="img"
              aria-label="প্রতিবিম্ব গঠন, বাস্তব ও অবাস্তব, সোজা ও উল্টো এবং খর্বিত ও বিবর্ধিত প্রতিবিম্বের তুলনা"
            >
              <defs>
                <filter id="litGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 0 & Step 1: Real converging image (+ screen on Step 1) */}
              {(activeStep === 0 || activeStep === 1) && (
                <g>
                  <line x1="16" y1={LY} x2="454" y2={LY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />
                  <path
                    d={`M ${LX} 40 Q ${LX + 28} ${LY} ${LX} 188 Q ${LX - 28} ${LY} ${LX} 40 Z`}
                    fill="#38bdf8"
                    fillOpacity="0.24"
                    stroke="#7dd3fc"
                    strokeWidth="2.1"
                  />

                  {/* Object */}
                  <line x1="86" y1={LY} x2="86" y2="78" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
                  <polygon points="86,73 81,82 91,82" fill="#fde047" />
                  <text x="86" y="132" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="700">বস্তু</text>

                  {/* Two converging rays meeting at (356, 146) */}
                  <line x1="86" y1="78" x2={LX} y2="78" stroke="#fde047" strokeWidth="2" />
                  <line x1={LX} y1="78" x2="356" y2="146" stroke="#4ade80" strokeWidth="2" />
                  <line x1="86" y1="78" x2="356" y2="146" stroke="#38bdf8" strokeWidth="2" />
                  <circle className="lit-d1" r="3.8" fill="#fde047" filter="url(#litGlow)" />
                  <circle className="lit-d2" r="3.8" fill="#38bdf8" filter="url(#litGlow)" />

                  {/* Screen highlight on Step 1 */}
                  {activeStep === 1 && (
                    <g>
                      <line x1="362" y1="54" x2="362" y2="176" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
                      <text x="372" y="70" fill="#e2e8f0" fontSize="9.5" fontWeight="700">পর্দা</text>
                    </g>
                  )}

                  {/* Image */}
                  <line x1="356" y1={LY} x2="356" y2="146" stroke="#fb923c" strokeWidth="3.2" strokeLinecap="round" />
                  <polygon points="356,151 351,142 361,142" fill="#fb923c" />
                  <circle cx="356" cy="146" r="5" fill="none" stroke="#fb923c" strokeWidth="1.5" />
                  <text x="356" y="168" textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="700">
                    {activeStep === 1 ? "বাস্তব প্রতিবিম্ব (পর্দায়)" : "ছেদবিন্দু = প্রতিবিম্ব"}
                  </text>

                  <text x="235" y="24" textAnchor="middle" fill="#bbf7d0" fontSize="11" fontWeight="700">
                    {activeStep === 1
                      ? "রশ্মি দুটি প্রকৃতপক্ষে মিলিত → বাস্তব (সদ) প্রতিবিম্ব ✓"
                      : "প্রতিসৃত রশ্মি যেখানে মেলে সেখানেই তৈরি হয় প্রতিবিম্ব ✓"}
                  </text>
                </g>
              )}

              {/* Step 2: Virtual image (diverging rays traced backward) */}
              {activeStep === 2 && (
                <g>
                  <line x1="16" y1={LY} x2="454" y2={LY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.2" />
                  <path
                    d={`M ${LX} 40 Q ${LX + 28} ${LY} ${LX} 188 Q ${LX - 28} ${LY} ${LX} 40 Z`}
                    fill="#38bdf8"
                    fillOpacity="0.24"
                    stroke="#7dd3fc"
                    strokeWidth="2.1"
                  />

                  {/* Object close to lens */}
                  <line x1="196" y1={LY} x2="196" y2="86" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
                  <polygon points="196,81 191,90 201,90" fill="#fde047" />
                  <text x="196" y="132" textAnchor="middle" fill="#fef08a" fontSize="9.2" fontWeight="700">বস্তু</text>

                  {/* Actual diverging rays */}
                  <line x1="196" y1="86" x2={LX} y2="86" stroke="#fde047" strokeWidth="2" />
                  <line x1={LX} y1="86" x2="396" y2="162" stroke="#4ade80" strokeWidth="2" />
                  <line x1="196" y1="86" x2="378" y2="214" stroke="#38bdf8" strokeWidth="2" />
                  <circle className="lit-v1" r="3.8" fill="#fde047" filter="url(#litGlow)" />
                  <circle className="lit-v2" r="3.8" fill="#38bdf8" filter="url(#litGlow)" />

                  {/* Dotted backward extensions meeting at (114, 28) approx */}
                  <line x1={LX} y1="86" x2="118" y2="30" stroke="#4ade80" strokeDasharray="4 3" strokeWidth="1.5" />
                  <line x1="196" y1="86" x2="118" y2="30" stroke="#38bdf8" strokeDasharray="4 3" strokeWidth="1.5" />

                  {/* Virtual image */}
                  <line x1="118" y1={LY} x2="118" y2="34" stroke="#c4b5fd" strokeWidth="3.2" strokeDasharray="4 3" strokeLinecap="round" />
                  <polygon points="118,28 113,38 123,38" fill="#c4b5fd" />
                  <text x="72" y="76" textAnchor="middle" fill="#ddd6fe" fontSize="9.2" fontWeight="700">অবাস্তব</text>
                  <text x="72" y="89" textAnchor="middle" fill="#ddd6fe" fontSize="9.2" fontWeight="700">প্রতিবিম্ব</text>

                  <text x="348" y="66" textAnchor="middle" fill="#fca5a5" fontSize="9.4" fontWeight="700">
                    রশ্মি ছড়িয়ে পড়ে
                  </text>
                  <text x="348" y="80" textAnchor="middle" fill="#fca5a5" fontSize="8.8">
                    (পর্দায় ধরা যায় না)
                  </text>

                  <text x="235" y="218" textAnchor="middle" fill="#ddd6fe" fontSize="10.4" fontWeight="700">
                    ডটেড রেখা পেছনে বাড়িয়ে মিলন → অবাস্তব (অসদ) প্রতিবিম্ব ✓
                  </text>
                </g>
              )}

              {/* Step 3: Erect vs Inverted comparison */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    সোজা (Erect) বনাম উল্টো (Inverted) প্রতিবিম্ব
                  </text>

                  {/* Left: Erect */}
                  <rect x="20" y="42" width="206" height="166" rx="12" fill="#0c2238" stroke="#c4b5fd" strokeOpacity="0.6" />
                  <line x1="36" y1="138" x2="210" y2="138" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />
                  <line x1="84" y1="138" x2="84" y2="90" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="84,84 78,94 90,94" fill="#fde047" />
                  <text x="84" y="154" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="700">বস্তু</text>
                  <line x1="158" y1="138" x2="158" y2="78" stroke="#c4b5fd" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="158,72 152,82 164,82" fill="#c4b5fd" />
                  <text x="158" y="154" textAnchor="middle" fill="#ddd6fe" fontSize="9.5" fontWeight="700">প্রতিবিম্ব</text>
                  <text x="123" y="180" textAnchor="middle" fill="#ddd6fe" fontSize="10.5" fontWeight="700">সোজা (Erect) ✓</text>
                  <text x="123" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">দুটোরই মাথা অক্ষের ওপরে</text>

                  {/* Right: Inverted */}
                  <rect x="244" y="42" width="206" height="166" rx="12" fill="#1c1917" stroke="#fb923c" strokeOpacity="0.6" />
                  <line x1="260" y1="118" x2="434" y2="118" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.2" />
                  <line x1="308" y1="118" x2="308" y2="70" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="308,64 302,74 314,74" fill="#fde047" />
                  <text x="308" y="134" textAnchor="middle" fill="#fef08a" fontSize="9.5" fontWeight="700">বস্তু</text>
                  <line x1="382" y1="118" x2="382" y2="164" stroke="#fb923c" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="382,170 376,160 388,160" fill="#fb923c" />
                  <text x="382" y="108" textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="700">প্রতিবিম্ব</text>
                  <text x="347" y="186" textAnchor="middle" fill="#fed7aa" fontSize="10.5" fontWeight="700">উল্টো (Inverted) ✓</text>
                  <text x="347" y="200" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">প্রতিবিম্বের মাথা অক্ষের নিচে</text>
                </g>
              )}

              {/* Step 4: Diminished, Same Size, Magnified */}
              {activeStep === 4 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    মূল বস্তুর (h) তুলনায় প্রতিবিম্বের আকার (h&apos;)
                  </text>

                  <line x1="22" y1="162" x2="448" y2="162" stroke="#64748b" strokeWidth="1.5" />

                  {/* Reference Object */}
                  <line x1="76" y1="162" x2="76" y2="108" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
                  <polygon points="76,102 69,113 83,113" fill="#fde047" />
                  <text x="76" y="180" textAnchor="middle" fill="#fef08a" fontSize="10" fontWeight="700">মূল বস্তু (h)</text>
                  <text x="76" y="196" textAnchor="middle" fill="#94a3b8" fontSize="8.6">তুলনার ভিত্তি</text>

                  {/* Divider */}
                  <line x1="126" y1="54" x2="126" y2="202" stroke="#334155" strokeDasharray="3 3" strokeWidth="1.2" />

                  {/* Diminished */}
                  <line x1="184" y1="162" x2="184" y2="134" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
                  <polygon points="184,128 177,139 191,139" fill="#38bdf8" />
                  <text x="184" y="180" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">খর্বিত (ছোট)</text>
                  <text x="184" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">m &lt; 1</text>

                  {/* Same size */}
                  <line x1="286" y1="162" x2="286" y2="108" stroke="#4ade80" strokeWidth="4" strokeLinecap="round" />
                  <polygon points="286,102 279,113 293,113" fill="#4ade80" />
                  <text x="286" y="180" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">সমান আকার</text>
                  <text x="286" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">m = 1</text>

                  {/* Magnified */}
                  <line x1="392" y1="162" x2="392" y2="68" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
                  <polygon points="392,62 385,73 399,73" fill="#fb923c" />
                  <text x="392" y="180" textAnchor="middle" fill="#fed7aa" fontSize="10" fontWeight="700">বিবর্ধিত (বড়)</text>
                  <text x="392" y="196" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">m &gt; 1</text>

                  {/* Faint reference height line */}
                  <line x1="76" y1="108" x2="430" y2="108" stroke="#fde047" strokeOpacity="0.28" strokeDasharray="4 4" strokeWidth="1" />
                </g>
              )}
            </svg>
          </div>

          <div className="mt-2 hidden rounded-xl bg-slate-50 px-3 py-2 text-center text-[11.5px] font-medium text-muted sm:block dark:bg-slate-800/60">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
