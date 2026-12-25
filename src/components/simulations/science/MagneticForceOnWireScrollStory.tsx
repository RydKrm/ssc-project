"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ForceStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: ForceStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "উল্টো প্রভাব!",
    title: "চুম্বক ক্ষেত্রের মাঝে বিদ্যুৎবাহী তার রাখলে কী হবে?",
    body: (
      <>
        অয়েরস্টেডের পরীক্ষা আমাদের দেখাল — বিদ্যুৎবাহী তার একটি কম্পাস বা
        চুম্বকের ওপর বল প্রয়োগ করে! তাহলে নিউটনের তৃতীয় সূত্রের মতো উল্টোটাও কি
        সত্য? অর্থাৎ একটি <strong>স্থায়ী চুম্বকের</strong> তৈরি ক্ষেত্রের মাঝে
        একটি <strong>বিদ্যুৎবাহী তার</strong> রাখলে তারটিও কি ধাক্কা খাবে? উত্তর
        হলো: <strong>হ্যাঁ, তারটি সাথে সাথেই একদিকে সরে যাবে!</strong>
      </>
    ),
    caption: "চুম্বক ক্ষেত্রের মাঝে তড়িৎবাহী তার রাখলে তারের ওপর একটি বল (F) তৈরি হয়।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "কেন বল তৈরি হয়?",
    title: "দুটি চৌম্বক ক্ষেত্রের মিথস্ক্রিয়া থেকেই তৈরি হয় ধাক্কা!",
    body: (
      <>
        একপাশে রয়েছে স্থায়ী চুম্বকের <strong>N → S</strong> সুষম চৌম্বক ক্ষেত্র,
        আর তারের ভেতরে বিদ্যুৎ চলায় তৈরি হয়েছে নিজস্ব{" "}
        <strong>বৃত্তাকার চৌম্বক ক্ষেত্র</strong>। তারের <strong>এক পাশে</strong>{" "}
        দুটি ক্ষেত্র একই দিকে হয়ে ঘন ও শক্তিশালী হয়, আর{" "}
        <strong>অন্য পাশে</strong> বিপরীত দিকে হয়ে দুর্বল হয়ে পড়ে! ফলে তারটি
        বেশি ঘন দিক থেকে কম ঘন দিকের দিকে <strong>ধাক্কা খেয়ে সরে যায়</strong>!
      </>
    ),
    caption: "একপাশে ক্ষেত্র ঘন, অন্যপাশে পাতলা ⇒ তারটি দুর্বল অঞ্চলের দিকে ঠেলে যায় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "F = B I L sin θ",
    title: "বলের মান কোন কোন বিষয়ের ওপর নির্ভর করে?",
    body: (
      <>
        চৌম্বক ক্ষেত্রে <span className="font-mono text-[0.92em]">L</span>{" "}
        দৈর্ঘ্যের একটি তারে <span className="font-mono text-[0.92em]">I</span>{" "}
        প্রবাহ চললে তার ওপর ক্রিয়াশীল বলের সূত্র হলো:{" "}
        <strong>
          <span className="font-mono text-[0.92em]">F = B · I · L · sin θ</span>
        </strong>
        । এখানে <strong>B</strong> হলো চৌম্বক ক্ষেত্রের প্রাবল্য (একক:{" "}
        <strong>টেসলা, T</strong>) এবং <strong>θ</strong> হলো তার ও ক্ষেত্রের
        মধ্যবর্তী কোণ। তারটি ক্ষেত্রের সাথে <strong>লম্বভাবে (90°)</strong>{" "}
        থাকলে বল সর্বোচ্চ (<span className="font-mono text-[0.92em]">F = BIL</span>),
        আর <strong>সমান্তরালে (0°)</strong> থাকলে বল <strong>শূন্য!</strong>
      </>
    ),
    caption: "F = BIL sin θ — θ = 90° হলে বল সর্বোচ্চ, θ = 0° হলে কোনো বল নেই!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "ফ্লেমিং বাম হস্ত নিয়ম",
    title: "বলের দিক ও বৈদ্যুতিক মোটরের আসল রহস্য!",
    body: (
      <>
        তারটি ঠিক কোন দিকে ছিটকে যাবে তা বলে দেয়{" "}
        <strong>ফ্লেমিংয়ের বাম হস্ত নিয়ম (Fleming&apos;s Left-Hand Rule)</strong>
        । বাম হাতের বুড়ো আঙুল, তর্জনী ও মধ্যমাকে পরস্পর সমকোণে (90°) ছড়ালে:
        তর্জনী যদি হয় <strong>চৌম্বক ক্ষেত্র (B)</strong> এবং মধ্যমা হয়{" "}
        <strong>তড়িৎপ্রবাহ (I)</strong>, তবে বুড়ো আঙুল দেখাবে তারের{" "}
        <strong>বলের বা গতির দিক (F)</strong>! ঠিক এই নীতিতেই ঘোরে আমাদের ঘরের{" "}
        <strong>বৈদ্যুতিক ফ্যান, ওয়াশিং মেশিন ও ইলেকট্রিক গাড়ির মোটর!</strong>
      </>
    ),
    caption: "তর্জনী = B (ক্ষেত্র) · মধ্যমা = I (প্রবাহ) · বুড়ো আঙুল = F (বল/গতি) ✓",
  },
];

export function MagneticForceOnWireScrollStory() {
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
        const wire = root.querySelector<SVGGElement>(".mfw-wire");
        if (wire) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true, repeatDelay: 0.4 })
            .to(wire, { y: -24, duration: 0.9, ease: "power2.inOut" });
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
      data-magnetic-force-wire-story="true"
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
                GSAP অ্যানিমেশন · তড়িৎবাহী তারে বল · {current.badge}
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
              aria-label="চৌম্বক ক্ষেত্রের মাঝে বিদ্যুৎবাহী তার রাখলে তৈরি বল F = BIL sin θ এবং ফ্লেমিংয়ের বাম হস্ত নিয়ম"
            >
              {activeStep <= 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    {activeStep === 0
                      ? "চৌম্বক ক্ষেত্রের (N → S) মাঝে তড়িৎবাহী তার"
                      : "নিচে ক্ষেত্র ঘন, ওপরে পাতলা ⇒ তার ওপরে ছিটকে যায় ↑"}
                  </text>
                  {/* N and S poles */}
                  <rect x="34" y="66" width="54" height="96" rx="6" fill="#e11d48" />
                  <text x="61" y="120" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">N</text>
                  <rect x="382" y="66" width="54" height="96" rx="6" fill="#2563eb" />
                  <text x="409" y="120" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">S</text>

                  {/* Uniform field lines N -> S */}
                  {[82, 114, 146].map((fy) => (
                    <line key={fy} x1="88" y1={fy} x2="382" y2={fy} stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="7 5" />
                  ))}

                  {/* Current-carrying wire cross-section in center */}
                  <g className="mfw-wire">
                    <circle cx="235" cy="114" r="18" fill="#f59e0b" stroke="#fef08a" strokeWidth="2.5" />
                    <circle cx="235" cy="114" r="4.5" fill="#0f172a" />
                    <text x="235" y="154" textAnchor="middle" fill="#fde047" fontSize="9.6" fontWeight="700">
                      প্রবাহ (বাইরের দিকে ⊙)
                    </text>
                    {activeStep === 1 && (
                      <g>
                        <line x1="235" y1="92" x2="235" y2="56" stroke="#4ade80" strokeWidth="4" />
                        <polygon points="235,46 227,60 243,60" fill="#4ade80" />
                        <text x="266" y="66" fill="#86efac" fontSize="11.5" fontWeight="800">বল (F ↑)</text>
                      </g>
                    )}
                  </g>

                  <text x="235" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">
                    {activeStep === 0
                      ? "তারে প্রবাহ দিলেই তৈরি হয় নিজের বৃত্তাকার চৌম্বক ক্ষেত্র"
                      : "ক্ষেত্রের মিথস্ক্রিয়ায় তারের ওপর লম্বভাবে বল (F) কাজ করে ✓"}
                  </text>
                </g>
              )}

              {activeStep === 2 && (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.6" fontWeight="700">
                    তারের ওপর ক্রিয়াশীল চৌম্বক বলের সূত্র
                  </text>
                  <rect x="78" y="56" width="314" height="58" rx="12" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.4" />
                  <text x="235" y="94" textAnchor="middle" fill="#fde047" fontSize="22" fontWeight="800">
                    F = B · I · L · sin θ
                  </text>
                  <rect x="34" y="134" width="190" height="62" rx="10" fill="#064e3b" stroke="#34d399" strokeWidth="1.8" />
                  <text x="129" y="159" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="800">θ = 90° (লম্ব)</text>
                  <text x="129" y="180" textAnchor="middle" fill="#a7f3d0" fontSize="10.2">বল সর্বোচ্চ: F = BIL</text>

                  <rect x="246" y="134" width="190" height="62" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
                  <text x="341" y="159" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="800">θ = 0° (সমান্তরাল)</text>
                  <text x="341" y="180" textAnchor="middle" fill="#cbd5e1" fontSize="10.2">কোনো বল নেই: F = 0</text>
                </g>
              )}

              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.4" fontWeight="700">
                    ফ্লেমিংয়ের বাম হস্ত নিয়ম (তিনটি অক্ষ পরস্পর ৯০° লম্ব)
                  </text>
                  {/* 3 mutually perpendicular axis arrows */}
                  {/* Force (Up) */}
                  <line x1="190" y1="152" x2="190" y2="68" stroke="#4ade80" strokeWidth="4.5" />
                  <polygon points="190,56 181,72 199,72" fill="#4ade80" />
                  <text x="190" y="48" textAnchor="middle" fill="#86efac" fontSize="11" fontWeight="800">বুড়ো আঙুল = বল (F)</text>

                  {/* Magnetic Field B (Right) */}
                  <line x1="190" y1="152" x2="310" y2="152" stroke="#38bdf8" strokeWidth="4.5" />
                  <polygon points="322,152 306,143 306,161" fill="#38bdf8" />
                  <text x="358" y="156" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="800">তর্জনী = ক্ষেত্র (B)</text>

                  {/* Current I (Diagonal forward) */}
                  <line x1="190" y1="152" x2="124" y2="188" stroke="#f59e0b" strokeWidth="4.5" />
                  <polygon points="114,194 130,192 122,178" fill="#f59e0b" />
                  <text x="114" y="210" textAnchor="middle" fill="#fde047" fontSize="10.2" fontWeight="800">মধ্যমা = প্রবাহ (I)</text>

                  <circle cx="190" cy="152" r="5" fill="#fff" />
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
