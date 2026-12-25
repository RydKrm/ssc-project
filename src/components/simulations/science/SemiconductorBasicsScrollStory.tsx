"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ScStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ScStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "তিন ধরনের পদার্থ",
    title: "পরিবাহী, অন্তরক ও মাঝামাঝি সেমিকন্ডাক্টর!",
    body: (
      <>
        বিদ্যুৎ পরিবহনের ক্ষমতার ওপর ভিত্তি করে কঠিন পদার্থকে তিন ভাগে ভাগ করা
        হয়। <strong>পরিবাহী</strong> (যেমন তামা, রুপা) বিদ্যুৎকে অনায়াসে যেতে
        দেয়; <strong>অন্তরক</strong> (যেমন কাচ, রাবার) মোটেও যেতে দেয় না। আর
        এদের ঠিক মাঝামাঝি অবস্থায় থাকে{" "}
        <strong>অর্ধপরিবাহী বা সেমিকন্ডাক্টর (Semiconductor)</strong> — যেমন{" "}
        <strong>সিলিকন (Si)</strong> ও <strong>জার্মেনিয়াম (Ge)</strong>!
      </>
    ),
    caption: "পরিবাহিতা: পরিবাহী (খুব বেশি) > সেমিকন্ডাক্টর (মাঝামাঝি ও নিয়ন্ত্রণযোগ্য) > অন্তরক (≈ ০)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "সিলিকনের বন্ধন",
    title: "পরম শূন্য তাপমাত্রায় বিশুদ্ধ সিলিকন অন্তরকের মতো আচরণ করে!",
    body: (
      <>
        একটি সিলিকন (<strong>Si</strong>) পরমাণুর সর্বশেষ কক্ষপথে{" "}
        <strong>৪টি যোজ্যতা ইলেকট্রন</strong> থাকে। তাই স্ফটিকের ভেতরে প্রতিটি
        সিলিকন পরমাণু পাশের ৪টি পরমাণুর সাথে ইলেকট্রন ভাগাভাগি করে শক্তিশালী{" "}
        <strong>সমযোজী বন্ধন (Covalent Bond)</strong> গড়ে তোলে। অতি কম
        তাপমাত্রায় সব ইলেকট্রনই বন্ধনে আটকা থাকে — কোনো মুক্ত ইলেকট্রন না
        থাকায় তখন বিশুদ্ধ সিলিকন বিদ্যুৎ যেতে দেয় না!
      </>
    ),
    caption: "প্রতিটি Si পরমাণু ৪টি সমযোজী বন্ধন গড়ে → কম তাপে কোনো মুক্ত ইলেকট্রন নেই।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ইলেকট্রন ও হোল সৃষ্টি",
    title: "ঘরের তাপমাত্রায় কিছু বন্ধন ভেঙে তৈরি হয় ইলেকট্রন ও হোল!",
    body: (
      <>
        তাপমাত্রা বাড়িয়ে ঘরের তাপমাত্রায় আনলে তাপশক্তির কারণে কিছু সমযোজী বন্ধন
        ভেঙে যায়! একটি ইলেকট্রন বন্ধন ছেড়ে মুক্ত হয়ে ঘুরে বেড়াতে শুরু করে —
        আর সে যে ফাঁকা জায়গাটি ছেড়ে যায়, তাকে বলে একটি{" "}
        <strong>হোল (Hole)</strong>! এই হোলটি একটি{" "}
        <strong>ধনাত্মক (+) চার্জ বাহকের</strong> মতো আচরণ করে, কারণ পাশের
        ইলেকট্রন এসে ওই ফাঁকা জায়গা ভরাট করলে হোলটি যেন উল্টো দিকে সরে যায়!
      </>
    ),
    caption: "বন্ধন ভাঙলে ১টি মুক্ত ইলেকট্রন (−) এবং ১টি ফাঁকা স্থান বা হোল (+) তৈরি হয় ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "ধাতুর ঠিক উল্টো!",
    title: "তাপমাত্রা বাড়লে ধাতুর রোধ বাড়ে, কিন্তু সেমিকন্ডাক্টরের কমে!",
    body: (
      <>
        এখানে একটি চমৎকার পার্থক্য মনে রাখো! <strong>ধাতুতে</strong> (যেমন
        তামা) আগে থেকেই অসংখ্য মুক্ত ইলেকট্রন থাকে, তাই তাপমাত্রা বাড়ালে আয়নের
        কম্পন বেড়ে গিয়ে সংঘর্ষ বাড়ে এবং রোধ <strong>বাড়ে</strong>। কিন্তু{" "}
        <strong>সেমিকন্ডাক্টরে</strong> তাপমাত্রা বাড়ালে আরও বেশি সমযোজী বন্ধন
        ভেঙে প্রচুর নতুন <strong>ইলেকট্রন ও হোল</strong> তৈরি হয় — ফলে এর
        পরিবাহিতা <strong>বেড়ে যায়</strong> এবং রোধ <strong>কমে যায়!</strong>
      </>
    ),
    caption: "ধাতু: তাপ ↑ ⇒ রোধ ↑ · সেমিকন্ডাক্টর: তাপ ↑ ⇒ পরিবাহিতা ↑ (রোধ ↓) ✓",
  },
];

export function SemiconductorBasicsScrollStory() {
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

      if (activeStep === 2) {
        const freeE = root.querySelector<SVGGElement>(".sb-free-e");
        if (freeE) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true })
            .fromTo(
              freeE,
              { x: 0, y: 0 },
              { x: 54, y: -32, duration: 1.4, ease: "sine.inOut" }
            );
        }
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
      data-semiconductor-basics-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-sky-500 sm:text-[11px]">
                GSAP অ্যানিমেশন · সেমিকন্ডাক্টর কী · {current.badge}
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
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="পরিবাহী, সেমিকন্ডাক্টর ও অন্তরকের তুলনা, সিলিকনের সমযোজী বন্ধন এবং ইলেকট্রন-হোল সৃষ্টি"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    শক্তি ব্যান্ডের ব্যবধান (Band Gap) অনুযায়ী ৩ ধরন
                  </text>
                  {[
                    { x: 30, t: "পরিবাহী (তামা)", gap: "ফাঁক নেই", clr: "#34d399", h: 0 },
                    { x: 174, t: "সেমিকন্ডাক্টর (Si)", gap: "ছোট ফাঁক (1.1 eV)", clr: "#38bdf8", h: 20 },
                    { x: 318, t: "অন্তরক (কাচ)", gap: "বিশাল ফাঁক (>5 eV)", clr: "#fb7185", h: 44 },
                  ].map((b) => (
                    <g key={b.t}>
                      <rect x={b.x} y="48" width="122" height="146" rx="10" fill="#1e293b" stroke={b.clr} strokeWidth="2" />
                      <text x={b.x + 61} y="68" textAnchor="middle" fill={b.clr} fontSize="10" fontWeight="800">{b.t}</text>
                      {/* Conduction band */}
                      <rect x={b.x + 16} y={102 - b.h / 2} width="90" height="22" rx="4" fill="#0f172a" stroke={b.clr} strokeWidth="1.4" />
                      {/* Valence band */}
                      <rect x={b.x + 16} y={124 + b.h / 2} width="90" height="22" rx="4" fill={b.clr} fillOpacity="0.35" stroke={b.clr} strokeWidth="1.4" />
                      <text x={b.x + 61} y="182" textAnchor="middle" fill="#e2e8f0" fontSize="8.8" fontWeight="700">{b.gap}</text>
                    </g>
                  ))}
                </g>
              )}

              {(activeStep === 1 || activeStep === 2) && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill={activeStep === 1 ? "#cbd5e1" : "#fde68a"} fontSize="11.2" fontWeight="700">
                    {activeStep === 1
                      ? "অতি কম তাপে: সব ইলেকট্রন সমযোজী বন্ধনে আটকা"
                      : "ঘরের তাপমাত্রায়: বন্ধন ভেঙে ইলেকট্রন (−) ও হোল (+) তৈরি!"}
                  </text>
                  {/* 5 Si atoms in cross lattice */}
                  {[
                    [235, 114], [140, 114], [330, 114], [235, 58], [235, 170],
                  ].map(([cx, cy], i) => (
                    <g key={i}>
                      <circle cx={cx} cy={cy} r="20" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" />
                      <text x={cx} y={cy + 5} textAnchor="middle" fill="#bae6fd" fontSize="12" fontWeight="800">Si</text>
                    </g>
                  ))}
                  {/* Covalent bonds */}
                  <line x1="160" y1="114" x2="215" y2="114" stroke="#64748b" strokeWidth="4" />
                  <line x1="255" y1="114" x2="310" y2="114" stroke="#64748b" strokeWidth="4" />
                  <line x1="235" y1="78" x2="235" y2="94" stroke="#64748b" strokeWidth="4" />
                  <line x1="235" y1="134" x2="235" y2="150" stroke="#64748b" strokeWidth="4" />

                  {/* Hole + Free electron on step 2 */}
                  {activeStep === 2 && (
                    <g>
                      {/* Empty hole where electron escaped */}
                      <circle cx="282" cy="114" r="9" fill="none" stroke="#fb7185" strokeWidth="2.5" strokeDasharray="3 2" />
                      <text x="282" y="138" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontWeight="700">হোল (+)</text>
                      {/* Moving free electron */}
                      <g className="sb-free-e">
                        <circle cx="282" cy="114" r="8" fill="#38bdf8" />
                        <text x="282" y="117.5" textAnchor="middle" fill="#082f49" fontSize="9.5" fontWeight="800">e⁻</text>
                      </g>
                    </g>
                  )}

                  <text x="235" y="206" textAnchor="middle" fill="#86efac" fontSize="9.6" fontWeight="700">
                    {activeStep === 1
                      ? "মুক্ত ইলেকট্রন নেই ⇒ পরিবাহিতা প্রায় শূন্য"
                      : "বিশুদ্ধ সিলিকনে মুক্ত ইলেকট্রন ও হোলের সংখ্যা সর্বদা সমান (n = p) ✓"}
                  </text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    তাপমাত্রা বাড়ালে কী ঘটে? (ধাতু বনাম সেমিকন্ডাক্টর)
                  </text>
                  <rect x="26" y="56" width="198" height="132" rx="12" fill="#1e293b" stroke="#fb7185" strokeWidth="2.2" />
                  <text x="125" y="86" textAnchor="middle" fill="#fca5a5" fontSize="12" fontWeight="800">ধাতু (তামা, লোহা)</text>
                  <text x="125" y="120" textAnchor="middle" fill="#e2e8f0" fontSize="11">তাপমাত্রা ↑</text>
                  <text x="125" y="148" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">রোধ ↑ · পরিবাহিতা ↓</text>
                  <text x="125" y="172" textAnchor="middle" fill="#94a3b8" fontSize="9">আয়নের কম্পন ও সংঘর্ষ বাড়ে</text>

                  <rect x="246" y="56" width="198" height="132" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2.4" />
                  <text x="345" y="86" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="800">সেমিকন্ডাক্টর (Si, Ge)</text>
                  <text x="345" y="120" textAnchor="middle" fill="#ecfdf5" fontSize="11">তাপমাত্রা ↑</text>
                  <text x="345" y="148" textAnchor="middle" fill="#a7f3d0" fontSize="11" fontWeight="700">রোধ ↓ · পরিবাহিতা ↑ ✓</text>
                  <text x="345" y="172" textAnchor="middle" fill="#6ee7b7" fontSize="9">নতুন ইলেকট্রন ও হোল তৈরি হয়</text>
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
