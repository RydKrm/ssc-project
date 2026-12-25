"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface GenStructStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: GenStructStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "স্থায়ী চুম্বক",
    title: "স্থায়ী চুম্বক (N ও S মেরু): প্রবল চৌম্বক ক্ষেত্র দেয়",
    body: (
      <>
        জেনারেটরের দুই পাশে মুখোমুখি থাকে শক্তিশালী চুম্বকের{" "}
        <strong>উত্তর (N)</strong> ও <strong>দক্ষিণ (S)</strong> মেরু। এদের
        কাজ হলো মাঝখানের জায়গায় একটি সুষম ও শক্তিশালী{" "}
        <strong>চৌম্বক ক্ষেত্র (N → S)</strong> তৈরি করে রাখা — যার ভেতরে
        কুণ্ডলীটি ঘুরে চৌম্বক বলরেখা কাটবে!
      </>
    ),
    caption: "শক্তিশালী N ও S মেরু কুণ্ডলীর চারপাশে সুষম চৌম্বক ক্ষেত্র দেয়।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "আর্মেচার কুণ্ডলী",
    title: "আর্মেচার কুণ্ডলী (ABCD): ঘোরানোর ফলে বিদ্যুৎ তৈরি হয়!",
    body: (
      <>
        চুম্বকের মাঝখানে একটি ঘূর্ণায়মান অক্ষের (Shaft) সাথে থাকে আয়তাকার
        তামার তারের কুণ্ডলী <strong>ABCD</strong>। বাইরে থেকে হাত, ইঞ্জিন,
        জলপ্রপাত বা বাষ্পের টারবাইন দিয়ে এই কুণ্ডলীটিকে ঘোরানো হয়! কুণ্ডলীতে
        অনেকগুলো পাক ও ভেতরে <strong>নরম লোহার মজ্জা</strong> থাকলে অনেক বেশি
        ভোল্টেজ উৎপন্ন হয়।
      </>
    ),
    caption: "আর্মেচার ABCD ঘোরার ফলে এর ভেতরের চৌম্বক ফ্লাক্স বদলে বিদ্যুৎ জন্মে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "দুটি পূর্ণ স্লিপ-রিং!",
    title: "স্লিপ-রিং (S₁ ও S₂): মোটরের কাটা রিংয়ের বদলে পূর্ণ আংটি!",
    body: (
      <>
        ডিসি মোটর থেকে জেনারেটরের সবচেয়ে বড় পার্থক্যটি ঠিক এখানেই! মোটরে ছিল
        মাঝখান থেকে কাটা একটি <strong>স্প্লিট-রিং</strong>; কিন্তু AC
        জেনারেটরে থাকে <strong>দুটি আলাদা পূর্ণ গোল আংটি (Slip Rings, S₁ ও S₂)</strong>।
        কুণ্ডলীর এক প্রান্ত (<strong>A</strong>) চিরস্থায়ীভাবে যুক্ত থাকে{" "}
        <strong>S₁</strong>-এর সাথে, আর অন্য প্রান্ত (<strong>D</strong>) যুক্ত
        থাকে <strong>S₂</strong>-এর সাথে — এবং দুটিই কুণ্ডলীর সাথে একসাথে ঘোরে!
      </>
    ),
    caption: "AC জেনারেটরে থাকে দুটি পূর্ণ স্লিপ-রিং (S₁ ও S₂) — কাটা রিং নয়!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "কার্বন ব্রাশ",
    title: "কার্বন ব্রাশ (B₁ ও B₂): ঘূর্ণন থেকে বাইরে বিদ্যুৎ নিয়ে আসে!",
    body: (
      <>
        স্থির দুটি <strong>কার্বন ব্রাশ B₁ ও B₂</strong> স্প্রিংয়ের আলতো চাপে
        স্লিপ-রিং <strong>S₁ ও S₂</strong>-এর গায়ে ছুঁয়ে থাকে। কুণ্ডলী ও রিং
        প্রচণ্ড বেগে ঘুরলেও ব্রাশগুলো স্থির থাকে — ফলে কোনো তার পেঁচায় না এবং
        উৎপন্ন বিদ্যুৎ নিরাপদে বাইরের তারে পৌঁছে যায়!
      </>
    ),
    caption: "স্থির ব্রাশ B₁ (S₁ ছুঁয়ে) ও B₂ (S₂ ছুঁয়ে) বিদ্যুৎ বাইরে পৌঁছে দেয়।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "বাল্ব বা লোড (ব্যাটারি নেই!)",
    title: "ব্যাটারির বদলে বাল্ব জুড়ে দাও — জেনারেটর প্রস্তুত!",
    body: (
      <>
        মোটরে যেমন ব্রাশে <strong>ব্যাটারি</strong> জুড়ে বিদ্যুৎ দেওয়া হতো,
        জেনারেটরে তার ঠিক উল্টো — ব্রাশ দুটির সাথে জুড়ে দেওয়া হয় একটি{" "}
        <strong>বাল্ব, গ্যালভানোমিটার বা বাড়ির লোড</strong>! এবার বাইরে থেকে
        কুণ্ডলীটি ঘোরালেই কোনো ব্যাটারি ছাড়াই বাল্বটি ঝলমল করে জ্বলে উঠবে!
      </>
    ),
    caption: "যান্ত্রিক ঘূর্ণন (টারবাইন/ইঞ্জিন) ⇒ বৈদ্যুতিক শক্তি (AC আউটপুট) ✓",
  },
];

export function GeneratorStructureScrollStory() {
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

      const hl = root.querySelector<SVGElement>(".gs-hl");
      if (hl) {
        tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
          hl,
          { opacity: 0.45 },
          { opacity: 1, duration: 0.7, ease: "sine.inOut" }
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

  const hlMagnet = activeStep === 0 || activeStep === 4;
  const hlCoil = activeStep === 1 || activeStep === 4;
  const hlRings = activeStep === 2 || activeStep === 4;
  const hlBrush = activeStep === 3 || activeStep === 4;

  return (
    <div
      data-generator-structure-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-emerald-500 sm:text-[11px]">
                GSAP অ্যানিমেশন · জেনারেটরের গঠন · {current.badge}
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="AC জেনারেটরের গঠন: চুম্বক, আর্মেচার কুণ্ডলী ABCD, দুটি পূর্ণ স্লিপ-রিং S1 ও S2, কার্বন ব্রাশ এবং বাইরের বাল্ব"
            >
              {/* Magnets */}
              <g opacity={hlMagnet ? 1 : 0.25} className={activeStep === 0 ? "gs-hl" : undefined}>
                <rect x="34" y="38" width="54" height="96" rx="6" fill="#e11d48" />
                <text x="61" y="92" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">N</text>
                <rect x="382" y="38" width="54" height="96" rx="6" fill="#2563eb" />
                <text x="409" y="92" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">S</text>
                {[62, 86, 110].map((fy) => (
                  <line key={fy} x1="88" y1={fy} x2="382" y2={fy} stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="6 6" />
                ))}
              </g>

              {/* Armature ABCD */}
              <g opacity={hlCoil ? 1 : 0.25} className={activeStep === 1 ? "gs-hl" : undefined}>
                <path
                  d="M 218 148 L 218 126 L 146 126 L 146 52 L 324 52 L 324 126 L 252 126 L 252 174"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="4.8"
                  strokeLinejoin="round"
                />
                <text x="136" y="128" textAnchor="end" fill="#fde047" fontSize="10.8" fontWeight="800">A</text>
                <text x="136" y="50" textAnchor="end" fill="#fde047" fontSize="10.8" fontWeight="800">B</text>
                <text x="334" y="50" textAnchor="start" fill="#fde047" fontSize="10.8" fontWeight="800">C</text>
                <text x="334" y="128" textAnchor="start" fill="#fde047" fontSize="10.8" fontWeight="800">D</text>
                <text x="235" y="40" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                  আর্মেচার কুণ্ডলী (ABCD)
                </text>
              </g>

              {/* Two FULL Slip Rings S1 (top) and S2 (bottom) */}
              <g opacity={hlRings ? 1 : 0.25} className={activeStep === 2 ? "gs-hl" : undefined}>
                <ellipse cx="235" cy="148" rx="34" ry="9" fill="none" stroke="#34d399" strokeWidth="4.8" />
                <ellipse cx="235" cy="174" rx="34" ry="9" fill="none" stroke="#38bdf8" strokeWidth="4.8" />
                <text x="235" y="138" textAnchor="middle" fill="#6ee7b7" fontSize="8.8" fontWeight="800">S₁ (পূর্ণ রিং)</text>
                <text x="235" y="194" textAnchor="middle" fill="#7dd3fc" fontSize="8.8" fontWeight="800">S₂ (পূর্ণ রিং)</text>
              </g>

              {/* Carbon brushes B1 & B2 */}
              <g opacity={hlBrush ? 1 : 0.25} className={activeStep === 3 ? "gs-hl" : undefined}>
                <rect x="182" y="140" width="18" height="14" rx="2" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.2" />
                <rect x="270" y="166" width="18" height="14" rx="2" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.2" />
                <text x="174" y="151" textAnchor="end" fill="#e2e8f0" fontSize="9.2" fontWeight="700">ব্রাশ B₁</text>
                <text x="296" y="177" textAnchor="start" fill="#e2e8f0" fontSize="9.2" fontWeight="700">ব্রাশ B₂</text>
              </g>

              {/* External Bulb / Load */}
              <g opacity={activeStep === 4 ? 1 : 0.25}>
                <path d="M 182 147 L 116 147 L 116 208 L 354 208 L 354 173 L 288 173" fill="none" stroke="#64748b" strokeWidth="2.8" />
                <circle cx="235" cy="208" r="14" fill="#fef08a" fillOpacity="0.32" stroke="#fde047" strokeWidth="2.2" />
                <text x="235" y="212" textAnchor="middle" fill="#fef08a" fontSize="8.5" fontWeight="800">বাল্ব</text>
              </g>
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
