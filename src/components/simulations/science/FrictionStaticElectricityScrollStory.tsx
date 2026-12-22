"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface FrictionStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: FrictionStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ঘর্ষণের আগে",
    title: "সাধারণ অবস্থায় দুটি বস্তুই সম্পূর্ণ নিরপেক্ষ (চার্জ-শূন্য)",
    body: (
      <>
        সাধারণ অবস্থায় দুটি ভিন্ন নিরপেক্ষ বস্তু (যেমন একটি{" "}
        <strong>প্লাস্টিকের চিরুনি</strong> ও <strong>শুকনো চুল</strong>,
        অথবা <strong>কাচদণ্ড</strong> ও <strong>রেশম কাপড়</strong>) আলাদা করে
        রাখলে দুটির মধ্যেই প্রোটন (<strong>+</strong>) ও ইলেকট্রনের (
        <strong>−</strong>) সংখ্যা সমান থাকে। ফলে কোনো বস্তুতেই অতিরিক্ত চার্জ
        থাকে না এবং কোনো তড়িৎ আকর্ষণ বা বিকর্ষণও দেখা যায় না।
      </>
    ),
    caption: "ঘর্ষণের আগে: দুটি বস্তুতেই সমান (+) ও (−) চার্জ ⇒ মোট চার্জ ০ ও ০।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ট্রাইবোইলেকট্রিক ক্রিয়া",
    title: "ঘর্ষণের সময় আলগা ইলেকট্রন এক বস্তু থেকে অন্য বস্তুতে চলে যায়!",
    body: (
      <>
        যখন দুটি ভিন্ন বস্তুকে একসাথে <strong>ঘষা হয়</strong>, তখন তাদের পৃষ্ঠের
        পরমাণুগুলো খুব কাছাকাছি সংস্পর্শে আসে এবং ঘর্ষণের ফলে সামান্য তাপ ও
        যান্ত্রিক শক্তি তৈরি হয়। প্রতিটি পদার্থের পরমাণু ইলেকট্রনকে সমান শক্তিতে
        ধরে রাখে না — তাই ঘর্ষণের সময় যে বস্তুটির বাইরের ইলেকট্রনগুলো তুলনামূলক
        আলগা অবস্থায় থাকে, সেটি কিছু ইলেকট্রন ছেড়ে দেয়, আর যার ইলেকট্রনের প্রতি
        আকর্ষণ বেশি থাকে, সেটি সেই ইলেকট্রনগুলো টেনে নেয়। পদার্থবিজ্ঞানে এই
        ঘটনাটিকে <strong>ট্রাইবোইলেকট্রিক ক্রিয়া (Triboelectric Effect)</strong>{" "}
        বা ঘর্ষণজনিত তড়িৎ আধান বলে।
      </>
    ),
    caption: "ঘর্ষণে শক্তি পেয়ে আলগা ইলেকট্রন (−) বেশি আকর্ষণযুক্ত বস্তুতে স্থানান্তরিত হচ্ছে →",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "কেন \"স্থির\" বিদ্যুৎ?",
    title: "আলাদা করার পর চার্জগুলো প্রবাহিত না হয়ে স্থির হয়ে আটকে থাকে!",
    body: (
      <>
        বস্তু দুটি আলাদা করার পর দেখা যায়, যে বস্তুটি ইলেকট্রন হারিয়েছে সেখানে
        প্রোটন বেশি হয়ে যাওয়ায় সেটি <strong>ধনাত্মক চার্জে (+)</strong> এবং যেটি
        অতিরিক্ত ইলেকট্রন গ্রহণ করেছে সেটি <strong>ঋণাত্মক চার্জে (−)</strong>{" "}
        আহিত হয়ে গেছে। আর একে <strong>&ldquo;স্থির&rdquo; বিদ্যুৎ (Static Electricity)</strong>{" "}
        বলা হয় কারণ চিরুনি, কাচদণ্ড, রাবার বা প্লাস্টিকের মতো বেশিরভাগ বস্তুই{" "}
        <strong>অন্তরক (Insulator)</strong> — তাই জমা হওয়া অতিরিক্ত ইলেকট্রনগুলো
        তামার তারের মতো প্রবাহিত হতে পারে না, বরং ঘর্ষণের জায়গাতেই স্থির হয়ে
        আটকে থাকে!
      </>
    ),
    caption: "অন্তরক পদার্থে চার্জ প্রবাহিত হয় না — ঘর্ষণের জায়গাতেই স্থির থাকে ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "শীতকাল বনাম বর্ষাকাল",
    title: "শীতের শুকনো বাতাসে স্থির বিদ্যুৎ বেশি বোঝা যায় কেন?",
    body: (
      <>
        বর্ষাকালের আর্দ্র বাতাসের চেয়ে <strong>শীতের শুকনো আবহাওয়ায়</strong>{" "}
        স্থির বিদ্যুৎ অনেক বেশি বোঝা যায়। কারণ ভেজা বাতাসের জলীয়বাষ্প বস্তুর
        পৃষ্ঠে একটি অদৃশ্য পাতলা পরিবাহী স্তর তৈরি করে, যা দিয়ে জমে থাকা চার্জ
        সহজেই বাতাস বা মাটিতে ছড়িয়ে (লিক হয়ে) যায়। শুকনো শীতকালে বাতাসে
        জলীয়বাষ্প কম থাকায় চার্জ সহজে পালাতে পারে না এবং অনেকক্ষণ জমে থাকে!
      </>
    ),
    caption: "শুকনো বাতাসে চার্জ জমে থাকে ✓ · আর্দ্র বাতাসে জলীয়বাষ্পের মাধ্যমে লিক হয়ে যায়।",
  },
];

export function FrictionStaticElectricityScrollStory() {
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

      if (activeStep === 1) {
        const cloth = root.querySelector<SVGGElement>(".fs-rub-cloth");
        const electrons = root.querySelectorAll<SVGGElement>(".fs-rub-e");
        const sim = { t: 0 };

        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 4,
          duration: 4,
          ease: "none",
          onUpdate: () => {
            // Smooth back-and-forth rubbing motion of the top cloth
            const dy = Math.sin(sim.t * Math.PI * 2) * 14;
            cloth?.setAttribute("transform", `translate(0, ${dy.toFixed(1)})`);

            // Electrons hopping from left rod surface to right cloth surface
            electrons.forEach((g, idx) => {
              const p = (sim.t * 0.55 + idx * 0.33) % 1;
              const x = 186 + p * 84;
              const y = 78 + idx * 28 - Math.sin(p * Math.PI) * 10;
              const op = p < 0.08 ? p / 0.08 : p > 0.92 ? (1 - p) / 0.08 : 1;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
              g.setAttribute("opacity", Math.max(0, op).toFixed(2));
            });
          },
        });
      } else if (activeStep === 3) {
        const leaks = root.querySelectorAll<SVGGElement>(".fs-leak-e");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 3.2,
          duration: 3.2,
          ease: "none",
          onUpdate: () => {
            leaks.forEach((g, idx) => {
              const p = (sim.t * 0.5 + idx * 0.33) % 1;
              const x = 318 + (idx - 1) * 26 + Math.sin(p * 6 + idx) * 6;
              const y = 104 - p * 44;
              const op = 1 - p;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
              g.setAttribute("opacity", Math.max(0, op).toFixed(2));
            });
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
      data-friction-static-story="true"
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
                অ্যানিমেশন · ঘর্ষণে স্থির বিদ্যুৎ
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
              aria-label="ঘর্ষণের মাধ্যমে স্থির বিদ্যুৎ তৈরি, ইলেকট্রন স্থানান্তর এবং শীতকাল ও বর্ষাকালের তুলনা"
            >
              <defs>
                <filter id="fsGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 0: Before rubbing (both neutral) */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    ঘর্ষণের আগে: দুটি বস্তুই নিরপেক্ষ (চার্জ-শূন্য)
                  </text>

                  {/* Left: Glass rod */}
                  <rect x="44" y="60" width="144" height="108" rx="12" fill="#0c2238" stroke="#7dd3fc" strokeWidth="1.8" />
                  <text x="116" y="84" textAnchor="middle" fill="#bae6fd" fontSize="10.8" fontWeight="700">কাচদণ্ড</text>
                  <text x="116" y="114" textAnchor="middle" fill="#fda4af" fontSize="15" fontWeight="800">+  +  +  +</text>
                  <text x="116" y="138" textAnchor="middle" fill="#7dd3fc" fontSize="15" fontWeight="800">−  −  −  −</text>
                  <text x="116" y="158" textAnchor="middle" fill="#86efac" fontSize="9.2" fontWeight="700">মোট চার্জ = ০</text>

                  {/* Right: Silk cloth */}
                  <rect x="282" y="60" width="144" height="108" rx="12" fill="#3b0764" fillOpacity="0.45" stroke="#c4b5fd" strokeWidth="1.8" />
                  <text x="354" y="84" textAnchor="middle" fill="#ddd6fe" fontSize="10.8" fontWeight="700">রেশম কাপড়</text>
                  <text x="354" y="114" textAnchor="middle" fill="#fda4af" fontSize="15" fontWeight="800">+  +  +  +</text>
                  <text x="354" y="138" textAnchor="middle" fill="#7dd3fc" fontSize="15" fontWeight="800">−  −  −  −</text>
                  <text x="354" y="158" textAnchor="middle" fill="#86efac" fontSize="9.2" fontWeight="700">মোট চার্জ = ০</text>

                  <text x="235" y="202" textAnchor="middle" fill="#cbd5e1" fontSize="10.2">
                    কোনো আকর্ষণ বা বিকর্ষণ নেই (উভয়েই +৪ ও −৪)
                  </text>
                </g>
              )}

              {/* Step 1: Rubbing together & electrons hopping across */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#fde047" fontSize="11.2" fontWeight="700">
                    ঘর্ষণ হচ্ছে: আলগা ইলেকট্রন কাচ থেকে রেশমে যাচ্ছে!
                  </text>

                  {/* Left stationary glass rod */}
                  <rect x="64" y="54" width="122" height="118" rx="12" fill="#0c2238" stroke="#7dd3fc" strokeWidth="2" />
                  <text x="125" y="80" textAnchor="middle" fill="#bae6fd" fontSize="10.8" fontWeight="700">কাচদণ্ড</text>
                  <text x="125" y="112" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="800">+  +  +  +</text>
                  <text x="125" y="134" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">−</text>
                  <text x="125" y="156" textAnchor="middle" fill="#fca5a5" fontSize="9.2" fontWeight="700">ইলেকট্রন ছাড়ছে</text>

                  {/* Right moving silk cloth */}
                  <g className="fs-rub-cloth">
                    <rect x="272" y="54" width="134" height="118" rx="12" fill="#3b0764" fillOpacity="0.6" stroke="#c4b5fd" strokeWidth="2" />
                    <text x="339" y="80" textAnchor="middle" fill="#ddd6fe" fontSize="10.8" fontWeight="700">রেশম কাপড়</text>
                    <text x="339" y="112" textAnchor="middle" fill="#fda4af" fontSize="14" fontWeight="800">+  +  +  +</text>
                    <text x="339" y="134" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800">− − − − − −</text>
                    <text x="339" y="156" textAnchor="middle" fill="#e9d5ff" fontSize="9.2" fontWeight="700">ইলেকট্রন নিচ্ছে</text>
                  </g>

                  {/* Heat/friction wave indicator in gap */}
                  <text x="229" y="50" textAnchor="middle" fill="#fb923c" fontSize="10" fontWeight="700">
                    ঘর্ষণ শক্তি ↔
                  </text>

                  {/* Hopping electrons */}
                  {[0, 1, 2].map((i) => (
                    <g key={i} className="fs-rub-e">
                      <circle r="6.8" fill="#38bdf8" filter="url(#fsGlow)" />
                      <text y="3.4" textAnchor="middle" fill="#082f49" fontSize="10" fontWeight="800">−</text>
                    </g>
                  ))}

                  <text x="235" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="10">
                    ট্রাইবোইলেকট্রিক ক্রিয়া: ইলেকট্রন বেশি আকর্ষণযুক্ত বস্তুতে যায় →
                  </text>
                </g>
              )}

              {/* Step 2: Separated & charges trapped stationary (insulators) */}
              {activeStep === 2 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bbf7d0" fontSize="11.2" fontWeight="700">
                    আলাদা করার পর: চার্জ ঘর্ষণের জায়গাতেই স্থির থাকে!
                  </text>

                  {/* Left rod: positively charged (+) */}
                  <rect x="34" y="58" width="144" height="106" rx="12" fill="#4c0519" fillOpacity="0.45" stroke="#fb7185" strokeWidth="2.2" />
                  <text x="106" y="82" textAnchor="middle" fill="#ffe4e6" fontSize="10.8" fontWeight="700">কাচদণ্ড (অন্তরক)</text>
                  <text x="106" y="114" textAnchor="middle" fill="#fda4af" fontSize="18" fontWeight="800">+  +  +</text>
                  <text x="106" y="140" textAnchor="middle" fill="#fecdd3" fontSize="9.2" fontWeight="700">মোট চার্জ = +৩</text>
                  <text x="106" y="155" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">(চার্জ স্থির হয়ে আছে)</text>

                  {/* Attraction arrow between opposite charges */}
                  <line x1="186" y1="111" x2="284" y2="111" stroke="#4ade80" strokeDasharray="4 3" strokeWidth="2" />
                  <text x="235" y="102" textAnchor="middle" fill="#86efac" fontSize="9.5" fontWeight="700">আকর্ষণ</text>

                  {/* Right cloth: negatively charged (-) */}
                  <rect x="292" y="58" width="144" height="106" rx="12" fill="#3b0764" fillOpacity="0.55" stroke="#c084fc" strokeWidth="2.2" />
                  <text x="364" y="82" textAnchor="middle" fill="#f3e8ff" fontSize="10.8" fontWeight="700">রেশম কাপড় (অন্তরক)</text>
                  <text x="364" y="114" textAnchor="middle" fill="#d8b4fe" fontSize="18" fontWeight="800">−  −  −</text>
                  <text x="364" y="140" textAnchor="middle" fill="#e9d5ff" fontSize="9.2" fontWeight="700">মোট চার্জ = −৩</text>
                  <text x="364" y="155" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">(প্রবাহিত হতে পারে না)</text>

                  <rect x="78" y="184" width="314" height="28" rx="9" fill="#14532d" stroke="#4ade80" strokeWidth="1" />
                  <text x="235" y="202" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                    এজন্যই নাম &ldquo;স্থির বিদ্যুৎ&rdquo; — মোট চার্জ (+৩) + (−৩) = ০ ✓
                  </text>
                </g>
              )}

              {/* Step 3: Dry winter vs humid rainy weather */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    শীতের শুকনো বাতাস বনাম বর্ষার আর্দ্র বাতাস
                  </text>

                  {/* Left: Winter dry air */}
                  <rect x="22" y="46" width="204" height="162" rx="12" fill="#0c2238" stroke="#38bdf8" strokeWidth="1.6" />
                  <text x="124" y="68" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700">শীতকাল (শুকনো বাতাস)</text>
                  <rect x="64" y="112" width="120" height="28" rx="7" fill="#1e293b" stroke="#c084fc" strokeWidth="1.8" />
                  <text x="124" y="131" textAnchor="middle" fill="#e9d5ff" fontSize="14" fontWeight="800">−  −  −  −</text>
                  <text x="124" y="166" textAnchor="middle" fill="#bbf7d0" fontSize="9.4" fontWeight="700">চার্জ পালাতে পারে না</text>
                  <text x="124" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">স্থির বিদ্যুৎ বেশি বোঝা যায় ✓</text>

                  {/* Right: Rainy humid air */}
                  <rect x="244" y="46" width="204" height="162" rx="12" fill="#042f2e" stroke="#2dd4bf" strokeWidth="1.6" />
                  <text x="346" y="68" textAnchor="middle" fill="#99f6e4" fontSize="10.5" fontWeight="700">বর্ষাকাল (আর্দ্র বাতাস)</text>
                  <rect x="286" y="112" width="120" height="28" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
                  <text x="346" y="131" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="700">− (কম)</text>

                  {/* Leaking electrons going up into moist air */}
                  {[0, 1, 2].map((i) => (
                    <g key={i} className="fs-leak-e">
                      <circle r="5.2" fill="#38bdf8" />
                      <text y="2.8" textAnchor="middle" fill="#082f49" fontSize="8" fontWeight="800">−</text>
                    </g>
                  ))}

                  <text x="346" y="166" textAnchor="middle" fill="#fed7aa" fontSize="9.4" fontWeight="700">জলীয়বাষ্প দিয়ে লিক হয়ে যায়</text>
                  <text x="346" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">তাই চার্জ তেমন জমে থাকে না</text>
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
