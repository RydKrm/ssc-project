"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface PowerStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: PowerStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "বিদ্যুৎ সরবরাহ পথ",
    title: "বিদ্যুৎকেন্দ্র থেকে আমাদের বাসাবাড়িতে বিদ্যুৎ আসে কীভাবে?",
    body: (
      <>
        দূরের একটি <strong>বিদ্যুৎকেন্দ্রে</strong> (গ্যাস, কয়লা, জলবিদ্যুৎ বা
        সৌরশক্তি) জেনারেটরের মাধ্যমে সাধারণত মাঝারি ভোল্টেজে (প্রায়{" "}
        <span className="font-mono text-[0.92em]">11–25 kV</span>) বিদ্যুৎ তৈরি
        হয়। এরপর একটি <strong>স্টেপ-আপ ট্রান্সফরমার</strong> সেই ভোল্টেজকে বহুগুণ
        বাড়িয়ে উচ্চ-ভোল্টেজ টাওয়ার লাইনে (যেমন{" "}
        <span className="font-mono text-[0.92em]">132–400 kV</span>) পাঠিয়ে
        দেয়। শহরের কাছাকাছি পৌঁছে <strong>সাবস্টেশন ও স্টেপ-ডাউন ট্রান্সফরমার</strong>{" "}
        সেটিকে ধাপে ধাপে কমিয়ে আমাদের বাসায় নিরাপদ{" "}
        <strong><span className="font-mono text-[0.92em]">220 V</span></strong>{" "}
        হিসেবে সরবরাহ করে!
      </>
    ),
    caption: "বিদ্যুৎকেন্দ্র → স্টেপ-আপ → হাই-ভোল্টেজ লাইন → স্টেপ-ডাউন → বাসা (২২০ V)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "সিস্টেম লস কী?",
    title: "বিদ্যুৎ আসার পথে শক্তি হারিয়ে যাওয়াই হলো সিস্টেম লস!",
    body: (
      <>
        বিদ্যুৎকেন্দ্র থেকে শত শত কিলোমিটার দীর্ঘ তার বেয়ে বিদ্যুৎ আসার সময় তারের
        নিজস্ব <strong>রোধ (R)</strong> থাকে। ফলে কিছু বৈদ্যুতিক শক্তি অকারণে{" "}
        <strong>তাপ শক্তি</strong> হয়ে বাতাসে হারিয়ে যায়! এর সাথে ট্রান্সফরমারের
        ভেতরের ক্ষয় (কারিগরি ক্ষয়) এবং অবৈধ সংযোগ বা মিটারে কারচুপি (অকারিগরি
        ক্ষয়) যুক্ত হয়ে যে মোট বিদ্যুৎ অপচয় হয়, তাকেই{" "}
        <strong>সিস্টেম লস (System Loss)</strong> বলে।
      </>
    ),
    caption: "সিস্টেম লস = তারের তাপীয় ক্ষয় (I²R) + ট্রান্সফরমার ক্ষয় + অবৈধ ব্যবহার।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "I²R তাপীয় ক্ষয়",
    title: "কারেন্ট (I) দ্বিগুণ হলে তাপীয় অপচয় ৪ গুণ বেড়ে যায়!",
    body: (
      <>
        জুলের তাপীয় সূত্র অনুযায়ী, <span className="font-mono text-[0.92em]">R</span>{" "}
        রোধের একটি দীর্ঘ তারে <span className="font-mono text-[0.92em]">I</span>{" "}
        প্রবাহ চললে প্রতি সেকেন্ডে যে পরিমাণ শক্তি তাপ হয়ে নষ্ট হয়, তার সূত্র হলো:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">P_loss = I² × R</span>
        </strong>
        । খেয়াল করো — এখানে <strong>I-এর ওপর বর্গ (²)</strong> আছে! তাই তারের
        ভেতরে কারেন্ট মাত্র <strong>২ গুণ</strong> বাড়লেই তাপীয় অপচয়{" "}
        <strong>৪ গুণ</strong> হয়ে যায়, আর কারেন্ট <strong>১০ গুণ</strong> কমলে
        অপচয় কমে <strong>১০০ গুণ!</strong>
      </>
    ),
    caption: "P_loss = I²R — কারেন্ট কমানোই হলো সিস্টেম লস কমানোর সবচেয়ে বড় রহস্য ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "উচ্চ ভোল্টেজের জাদু!",
    title: "স্টেপ-আপ ট্রান্সফরমার ভোল্টেজ বাড়িয়ে অপচয় প্রায় শূন্যে নামায়!",
    body: (
      <>
        মোট বিদ্যুৎ ক্ষমতা হলো{" "}
        <span className="font-mono text-[0.92em]">P = V × I</span>। অর্থাৎ একই
        পরিমাণ বিদ্যুৎ (<span className="font-mono text-[0.92em]">P</span>)
        পাঠানোর সময় <strong>স্টেপ-আপ ট্রান্সফরমার</strong> দিয়ে ভোল্টেজ (
        <span className="font-mono text-[0.92em]">V</span>) যদি{" "}
        <strong>১০ গুণ বাড়িয়ে</strong> দেওয়া হয়, তবে তারের ভেতরের কারেন্ট (
        <span className="font-mono text-[0.92em]">I = P/V</span>) ঠিক{" "}
        <strong>১০ গুণ কমে</strong> যায়! ফলে{" "}
        <span className="font-mono text-[0.92em]">I²R</span> সূত্র অনুযায়ী
        তাপীয় সিস্টেম লস কমে দাঁড়ায় মাত্র{" "}
        <strong>১/১০০ ভাগ (১%!)</strong>! এজন্যই বড় বড় টাওয়ার লাইনে লক্ষ লক্ষ
        ভোল্টে বিদ্যুৎ পাঠানো হয়।
      </>
    ),
    caption: "V ১০ গুণ ↑ ⇒ I ১০ গুণ ↓ ⇒ তাপীয় অপচয় (I²R) ১০০ গুণ কমে যায় ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "নিরাপদ ২২০ V",
    title: "ঘরে ঢোকার আগে স্টেপ-ডাউন করে নিরাপদ ২২০ V করা হয়!",
    body: (
      <>
        দূরপাল্লার লাইনের{" "}
        <span className="font-mono text-[0.92em]">132–400 kV</span> সরাসরি
        বাসাবাড়িতে ঢুকলে সব লাইট-ফ্যান মুহূর্তেই পুড়ে যাবে এবং মানুষের প্রাণঘাতী
        দুর্ঘটনা ঘটবে! তাই এলাকার <strong>সাবস্টেশন ও খুঁটির স্টেপ-ডাউন
        ট্রান্সফরমার</strong> দিয়ে সেই উচ্চ ভোল্টেজকে আবার কমিয়ে বাসাবাড়ির জন্য{" "}
        <strong><span className="font-mono text-[0.92em]">220 V</span> (AC, ৫০ Hz)</strong>{" "}
        এবং বড় কলকারখানার জন্য{" "}
        <span className="font-mono text-[0.92em]">400–440 V</span> (থ্রি-ফেজ)
        করে সরবরাহ করা হয়!
      </>
    ),
    caption: "গ্রিড থেকে ধাপে ধাপে নামিয়ে বাসায় নিরাপদ ২২০ V (৫০ Hz) পৌঁছানো হয় ✓",
  },
];

export function PowerTransmissionLossScrollStory() {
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

      const heat = root.querySelectorAll<SVGElement>(".ptl-heat");
      if (heat.length > 0 && (activeStep === 1 || activeStep === 2)) {
        tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
          heat,
          { opacity: 0.25 },
          { opacity: 1, duration: 0.55, stagger: 0.12, ease: "sine.inOut" }
        );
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
      data-power-transmission-loss-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-amber-500 sm:text-[11px]">
                অ্যানিমেশন · বিদ্যুৎ সরবরাহ ও সিস্টেম লস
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
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="বিদ্যুৎকেন্দ্র থেকে স্টেপ-আপ, হাই-ভোল্টেজ ট্রান্সমিশন লাইন, সিস্টেম লস ও স্টেপ-ডাউন হয়ে বাসায় ২২০ ভোল্ট সরবরাহ"
            >
              <text x="235" y="24" textAnchor="middle" fill="#fde68a" fontSize="11" fontWeight="700">
                {activeStep === 0 && "বিদ্যুৎকেন্দ্র থেকে বাসাবাড়ি: ধাপে ধাপে সরবরাহ"}
                {activeStep === 1 && "দীর্ঘ তারের রোধে (R) শক্তি তাপ হয়ে হারিয়ে যায় = সিস্টেম লস"}
                {activeStep === 2 && "P_loss = I² × R — কারেন্ট ২× ⇒ তাপীয় অপচয় ৪×!"}
                {activeStep === 3 && "হাই ভোল্টেজ (V ↑) ⇒ কম কারেন্ট (I ↓) ⇒ অপচয় অনেক কম ✓"}
                {activeStep === 4 && "স্টেপ-ডাউন ট্রান্সফরমার → নিরাপদ ২২০ V (৫০ Hz) ✓"}
              </text>

              {/* Pipeline nodes */}
              {/* 1. Power Plant */}
              <rect x="16" y="102" width="76" height="54" rx="8" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
              <text x="54" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="700">বিদ্যুৎকেন্দ্র</text>
              <text x="54" y="142" textAnchor="middle" fill="#fde047" fontSize="8.8" fontWeight="700">১১–২৫ kV</text>

              {/* Wire 1 */}
              <line x1="92" y1="129" x2="118" y2="129" stroke="#64748b" strokeWidth="3" />

              {/* 2. Step-Up */}
              <rect x="118" y="104" width="68" height="50" rx="8" fill={activeStep === 3 ? "#0c4a6e" : "#1e293b"} stroke={activeStep === 3 ? "#38bdf8" : "#f59e0b"} strokeWidth="2.2" />
              <text x="152" y="126" textAnchor="middle" fill="#7dd3fc" fontSize="9" fontWeight="700">স্টেপ-আপ</text>
              <text x="152" y="141" textAnchor="middle" fill="#bae6fd" fontSize="8.2">V ↑, I ↓</text>

              {/* Long HV Transmission line */}
              <line
                x1="186"
                y1="129"
                x2="286"
                y2="129"
                stroke={activeStep === 1 || activeStep === 2 ? "#fb7185" : activeStep === 3 ? "#34d399" : "#fde047"}
                strokeWidth="4"
              />
              <text x="236" y="149" textAnchor="middle" fill="#cbd5e1" fontSize="8.6" fontWeight="700">
                ১৩২–৪০০ kV লাইন
              </text>

              {/* Heat loss waves on Steps 1 & 2 */}
              {(activeStep === 1 || activeStep === 2) && (
                <g>
                  {[208, 236, 264].map((hx, idx) => (
                    <path
                      key={idx}
                      className="ptl-heat"
                      d={`M ${hx} 118 Q ${hx - 6} 102 ${hx} 88 Q ${hx + 6} 76 ${hx} 64`}
                      fill="none"
                      stroke="#fb7185"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  ))}
                  <text x="236" y="56" textAnchor="middle" fill="#fda4af" fontSize="9.6" fontWeight="800">
                    তাপ হয়ে অপচয় (I²R)
                  </text>
                </g>
              )}

              {/* Step 3 low loss highlight */}
              {activeStep === 3 && (
                <rect x="190" y="54" width="92" height="44" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
              )}
              {activeStep === 3 && (
                <text x="236" y="73" textAnchor="middle" fill="#6ee7b7" fontSize="9.2" fontWeight="800">
                  V ১০× ⇒ I ÷১০
                </text>
              )}
              {activeStep === 3 && (
                <text x="236" y="88" textAnchor="middle" fill="#a7f3d0" fontSize="9.2" fontWeight="800">
                  অপচয় ÷১০০ ✓
                </text>
              )}

              {/* 3. Step-Down */}
              <rect x="286" y="104" width="68" height="50" rx="8" fill={activeStep === 4 ? "#064e3b" : "#1e293b"} stroke={activeStep === 4 ? "#34d399" : "#f59e0b"} strokeWidth="2.2" />
              <text x="320" y="126" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="700">স্টেপ-ডাউন</text>
              <text x="320" y="141" textAnchor="middle" fill="#6ee7b7" fontSize="8.2">সাবস্টেশন</text>

              {/* Wire 2 */}
              <line x1="354" y1="129" x2="380" y2="129" stroke="#64748b" strokeWidth="3" />

              {/* 4. Home */}
              <rect x="380" y="102" width="74" height="54" rx="8" fill={activeStep === 4 ? "#064e3b" : "#1e293b"} stroke={activeStep === 4 ? "#4ade80" : "#94a3b8"} strokeWidth="2.2" />
              <text x="417" y="126" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="700">বাসাবাড়ি</text>
              <text x="417" y="142" textAnchor="middle" fill="#4ade80" fontSize="9.4" fontWeight="800">২২০ V</text>

              {/* Bottom summary */}
              <rect x="64" y="174" width="342" height="32" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
              <text x="235" y="194" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontWeight="700">
                {activeStep === 2
                  ? "তাপীয় অপচয় সূত্র: P_loss = I² × R (I যত কম, লস তত কম)"
                  : "মোট ক্ষমতা P = V × I (স্থির P-তে V বাড়ালে I কমে যায়!)"}
              </text>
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
