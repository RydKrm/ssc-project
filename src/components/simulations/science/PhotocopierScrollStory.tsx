"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface CopyStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: CopyStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "চার্জ প্রদান",
    title: "ড্রামের পৃষ্ঠে সুষম ধনাত্মক (+) চার্জ দেওয়া হয়",
    body: (
      <>
        ফটোকপি মেশিনের একেবারে ভেতরে থাকে একটি মসৃণ ঘূর্ণায়মান ধাতব{" "}
        <strong>ড্রাম</strong>, যার বাইরের গায়ে <strong>সেলেনিয়াম</strong> বা
        বিশেষ আলোক-পরিবাহী (photoconductor) পদার্থের পাতলা প্রলেপ দেওয়া থাকে।
        এই পদার্থের একটি অদ্ভুত ও চমৎকার গুণ হলো — অন্ধকারে এটি{" "}
        <strong>অন্তরক</strong> (বিদ্যুৎ যেতে দেয় না), কিন্তু আলো পড়লেই এটি
        হঠাৎ <strong>পরিবাহী</strong> হয়ে যায়! কাজের শুরুতে মেশিনের ভেতরের
        অন্ধকার অবস্থায় একটি সূক্ষ্ম উচ্চ-ভোল্টেজ তারের (corona wire) সাহায্যে
        পুরো ড্রামের পৃষ্ঠে সুষমভাবে <strong>ধনাত্মক (+) স্থির চার্জ</strong>{" "}
        ছড়িয়ে দেওয়া হয়। অন্ধকারে প্রলেপটি অন্তরক থাকায় চার্জগুলো মাটিতে যেতে না
        পেরে ড্রামের গায়ে স্থিরভাবে আটকে থাকে।
      </>
    ),
    caption: "অন্ধকারে সেলেনিয়াম অন্তরক → পুরো ড্রামে (+) চার্জ স্থিরভাবে আটকে থাকে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "আলো ও প্রতিবিম্ব",
    title: "সাদা অংশে চার্জ চলে যায়, কালো লেখার অংশে (+) থাকে!",
    body: (
      <>
        এবার যে কাগজটির ফটোকপি করতে হবে, তার ওপর উজ্জ্বল আলো ফেলে লেন্স ও
        দর্পণের মাধ্যমে প্রতিবিম্বটি ঘূর্ণায়মান ড্রামের ওপর ফেলা হয়। মূল কাগজের{" "}
        <strong>সাদা অংশ</strong> প্রায় সব আলো প্রতিফলিত করে ড্রামের ওপর
        পাঠায় — ফলে ড্রামের যেসব জায়গায় আলো পড়ে, সেখানকার সেলেনিয়াম মুহূর্তেই{" "}
        <strong>পরিবাহী</strong> হয়ে যায় এবং ওই জায়গার (+) চার্জ ড্রামের ভেতর
        দিয়ে মাটিতে চলে গিয়ে নিরপেক্ষ হয়ে যায়! কিন্তু কাগজের{" "}
        <strong>কালো লেখা বা দাগের অংশ</strong> আলো শোষণ করে, তাই সেখান থেকে
        কোনো আলো প্রতিফলিত হয় না। ফলে ড্রামের ওই অংশগুলো অন্ধকারই থাকে,
        সেলেনিয়াম অন্তরক থাকে এবং সেখানে <strong>(+) চার্জ</strong> ঠিকই
        আটকে থাকে! এভাবেই ড্রামের গায়ে মূল লেখার একটি অদৃশ্য &ldquo;চার্জের
        নকশা&rdquo; তৈরি হয়ে যায়।
      </>
    ),
    caption: "সাদা জায়গায় আলো পড়ে ⇒ চার্জ নিরপেক্ষ; কালো লেখায় অন্ধকার ⇒ (+) চার্জ থেকে যায় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "টোনার আকর্ষণ",
    title: "ঋণাত্মক (−) টোনার পাউডার কেবল (+) লেখায় আটকে যায়!",
    body: (
      <>
        এখন ড্রামের ওপর ছড়িয়ে দেওয়া হয় <strong>টোনার</strong> — এটি আসলে
        প্লাস্টিক ও কার্বন কণার মিশ্রণে তৈরি খুব সূক্ষ্ম শুকনো কালো পাউডার,
        যাকে আগেই <strong>ঋণাত্মক (−) চার্জে</strong> আহিত করে রাখা হয়।
        আমরা জানি বিপরীতধর্মী চার্জ একে অপরকে প্রচণ্ডভাবে আকর্ষণ করে! তাই
        ড্রামটি ঘুরতে ঘুরতে টোনারের কাছে এলে (−) চার্জের কালো কণাগুলো কেবল সেই
        জায়গাগুলোতেই তীব্রভাবে আটকে যায়, যেখানে মূল লেখার কারণে{" "}
        <strong>(+) চার্জ</strong> অবশিষ্ট ছিল। অন্যদিকে আলো পড়ে নিরপেক্ষ হয়ে
        যাওয়া সাদা অংশে কোনো (+) চার্জ না থাকায় সেখানে টোনার আটকায় না। এভাবেই
        অদৃশ্য চার্জের নকশাটি ড্রামের গায়ে স্পষ্ট কালো লেখায় রূপ নেয়!
      </>
    ),
    caption: "বিপরীত চার্জের আকর্ষণ: (−) টোনার শুধু (+) লেখার অংশেই লেগে থাকে ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "কাগজে স্থানান্তর",
    title: "আরও বেশি (+) চার্জ দিয়ে টোনার কাগজে তুলে আনা হয়",
    body: (
      <>
        ড্রামের গায়ে কালো লেখা তৈরি হলেও আমাদের দরকার তা একটি সাদা কাগজে
        পাওয়া। এজন্য একটি পরিষ্কার সাদা কাগজকে ড্রামের গা ঘেঁষে চালানো হয় এবং
        ঠিক ওই মুহূর্তে কাগজটির পেছন দিক থেকে ড্রামের চেয়েও{" "}
        <strong>বেশি শক্তিশালী ধনাত্মক (+) চার্জ</strong> দেওয়া হয়। যেহেতু
        ড্রামের চেয়ে কাগজের ধনাত্মক আকর্ষণ বেশি শক্তিশালী, তাই ঋণাত্মক (−)
        চার্জযুক্ত কালো টোনার কণাগুলো ড্রাম ছেড়ে সরাসরি{" "}
        <strong>সাদা কাগজের ওপর</strong> একই আকৃতিতে উঠে আসে! আর লেখা
        স্থানান্তর হয়ে যাওয়ার পর ড্রামটি পরিষ্কার ও চার্জমুক্ত হয়ে পরবর্তী
        ফটোকপির জন্য আবার প্রস্তুত হয়ে যায়।
      </>
    ),
    caption: "কাগজে শক্তিশালী (+) চার্জ ⇒ (−) টোনার ড্রাম ছেড়ে কাগজে চলে আসে ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "তাপ ও চাপ (Fusing)",
    title: "গরম রোলারে টোনার গলে স্থায়ী ছাপা তৈরি হয়!",
    body: (
      <>
        এই পর্যায়ে কালো লেখাটি কাগজের ওপর চলে এসেছে ঠিকই, কিন্তু টোনার পাউডারটি
        এখনো কেবল স্থির বিদ্যুতের হালকা আকর্ষণে কাগজের ওপর বসে আছে — এই
        অবস্থায় আঙুল দিয়ে ছুঁলেই পুরো লেখা মুছে যাবে! তাই কাগজটিকে মেশিনের
        শেষ প্রান্তে দুটি <strong>গরম ও চাপযুক্ত রোলারের (Fuser)</strong> মাঝ
        দিয়ে পাঠানো হয়। প্রচণ্ড তাপের কারণে টোনারের সূক্ষ্ম প্লাস্টিক কণাগুলো
        গলে যায় এবং রোলারের চাপ সেগুলোকে কাগজের আঁশের ভেতরে স্থায়ীভাবে বসিয়ে
        দেয়। ঠিক এই কারণেই ফটোকপি মেশিন থেকে সদ্য বের হওয়া কাগজটি হাতে ধরলে
        বেশ <strong>গরম</strong> লাগে, আর তার ছাপা আর কখনো মুছে যায় না!
      </>
    ),
    caption: "গরম ফিউজার রোলার → টোনার গলে কাগজে স্থায়ীভাবে বসে যায় ✓",
  },
];

export function PhotocopierScrollStory() {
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

      const drum = root.querySelector<SVGGElement>(".pc-drum-rot");
      if (!drum) return;
      const sim = { angle: 0 };
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        angle: 360,
        duration: 8,
        ease: "none",
        onUpdate: () => {
          drum.setAttribute("transform", `rotate(${sim.angle.toFixed(1)} 235 110)`);
        },
      });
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
      data-photocopier-story="true"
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
                অ্যানিমেশন · ফটোকপি মেশিন (উপকারী ব্যবহার)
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
              aria-label="ফটোকপি মেশিনে স্থির বিদ্যুতের সাহায্যে কপি তৈরির ৫টি ধাপ"
            >
              {/* Photoconductor drum */}
              <g className="pc-drum-rot">
                <circle cx="235" cy="110" r="56" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
                <line x1="235" y1="54" x2="235" y2="166" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="179" y1="110" x2="291" y2="110" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
              </g>
              <circle cx="235" cy="110" r="14" fill="#475569" />
              <text x="235" y="114" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontWeight="700">ড্রাম</text>

              {/* Step 0: Uniform + charge around drum */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#fecdd3" fontSize="11.2" fontWeight="700">
                    পুরো ড্রামের পৃষ্ঠে সুষম (+) চার্জ ছড়িয়ে দেওয়া হলো
                  </text>
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <text
                        key={deg}
                        x={(235 + 66 * Math.cos(rad)).toFixed(1)}
                        y={(110 + 66 * Math.sin(rad) + 4).toFixed(1)}
                        textAnchor="middle"
                        fill="#fb7185"
                        fontSize="13"
                        fontWeight="800"
                      >
                        +
                      </text>
                    );
                  })}
                  <text x="235" y="206" textAnchor="middle" fill="#94a3b8" fontSize="9.8">
                    সেলেনিয়াম প্রলেপ অন্ধকারে অন্তরক থাকে
                  </text>
                </g>
              )}

              {/* Step 1: Light erases white parts, + remains on dark text */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#fde047" fontSize="11.2" fontWeight="700">
                    আলো পড়লে সাদা অংশ নিরপেক্ষ; লেখার অংশে (+) থাকে!
                  </text>
                  <rect x="34" y="42" width="110" height="22" rx="4" fill="#f8fafc" />
                  <text x="89" y="57" textAnchor="middle" fill="#0f172a" fontSize="10.5" fontWeight="800">মূল লেখা: A</text>
                  <line x1="89" y1="68" x2="184" y2="96" stroke="#fde047" strokeWidth="2.4" strokeDasharray="4 3" />
                  <line x1="120" y1="68" x2="198" y2="74" stroke="#fde047" strokeWidth="2.4" strokeDasharray="4 3" />
                  {/* Remaining + charges only on dark letter region */}
                  <text x="235" y="48" textAnchor="middle" fill="#fb7185" fontSize="13" fontWeight="800">+ +</text>
                  <text x="304" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="700">০ (নিরপেক্ষ)</text>
                  <text x="235" y="206" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                    কেবল লেখার ছায়ায় (+) স্থির চার্জ অক্ষত আছে ✓
                  </text>
                </g>
              )}

              {/* Step 2: Negative toner sticks to + letter */}
              {activeStep === 2 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#c4b5fd" fontSize="11.2" fontWeight="700">
                    ঋণাত্মক (−) টোনার পাউডার (+) লেখায় আটকে যাচ্ছে!
                  </text>
                  <rect x="328" y="84" width="108" height="52" rx="10" fill="#1e293b" stroke="#c084fc" strokeWidth="1.8" />
                  <text x="382" y="106" textAnchor="middle" fill="#e9d5ff" fontSize="10" fontWeight="700">টোনার (−)</text>
                  <text x="382" y="122" textAnchor="middle" fill="#cbd5e1" fontSize="8.8">কালো পাউডার</text>
                  {/* Toner dots attracted onto top of drum */}
                  {[216, 228, 242, 254].map((x) => (
                    <circle key={x} cx={x} cy="52" r="4.8" fill="#0f172a" stroke="#c084fc" strokeWidth="1.6" />
                  ))}
                  <line x1="322" y1="96" x2="264" y2="56" stroke="#c084fc" strokeDasharray="3 3" strokeWidth="1.6" />
                  <text x="235" y="206" textAnchor="middle" fill="#ddd6fe" fontSize="9.8" fontWeight="700">
                    বিপরীত চার্জের আকর্ষণ: (−) টোনার → (+) লেখায় ✓
                  </text>
                </g>
              )}

              {/* Step 3: Transfer to stronger + charged paper */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#7dd3fc" fontSize="11.2" fontWeight="700">
                    আরও বেশি (+) চার্জযুক্ত কাগজে টোনার স্থানান্তর!
                  </text>
                  <rect x="116" y="168" width="238" height="22" rx="4" fill="#f8fafc" stroke="#fb7185" strokeWidth="2" />
                  <text x="235" y="183" textAnchor="middle" fill="#0f172a" fontSize="10.2" fontWeight="800">
                    সাদা কাগজ (শক্তিশালী + + +)
                  </text>
                  {[216, 228, 242, 254].map((x) => (
                    <circle key={x} cx={x} cy="166" r="4" fill="#0f172a" stroke="#c084fc" strokeWidth="1.2" />
                  ))}
                  <text x="235" y="210" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                    ড্রাম থেকে (−) টোনার কাগজের ওপর উঠে আসে ✓
                  </text>
                </g>
              )}

              {/* Step 4: Heated fuser rollers melt toner permanently */}
              {activeStep === 4 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#fdba74" fontSize="11.2" fontWeight="700">
                    গরম ফিউজার রোলারে টোনার গলে স্থায়ী ছাপা তৈরি!
                  </text>
                  <circle cx="195" cy="96" r="24" fill="#9a3412" stroke="#fb923c" strokeWidth="2.4" />
                  <text x="195" y="100" textAnchor="middle" fill="#ffedd5" fontSize="9" fontWeight="700">গরম রোলার</text>
                  <circle cx="195" cy="148" r="24" fill="#9a3412" stroke="#fb923c" strokeWidth="2.4" />
                  <text x="195" y="152" textAnchor="middle" fill="#ffedd5" fontSize="9" fontWeight="700">চাপ রোলার</text>
                  <rect x="64" y="114" width="330" height="16" rx="3" fill="#f8fafc" />
                  <text x="316" y="126" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">স্থায়ী ফটোকপি ✓</text>
                  <text x="235" y="206" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="700">
                    তাপ ও চাপে কালি কাগজের সাথে স্থায়ীভাবে মিশে যায় ✓
                  </text>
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
