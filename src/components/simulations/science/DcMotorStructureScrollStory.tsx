"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface StructStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: StructStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "স্থায়ী চুম্বক",
    title: "স্থায়ী চুম্বক (বা ফিল্ড ম্যাগনেট): সুষম চৌম্বক ক্ষেত্র তৈরি করে",
    body: (
      <>
        ডিসি মোটরের বাইরের অংশে মুখোমুখি বসানো থাকে একটি শক্তিশালী চুম্বকের{" "}
        <strong>উত্তর (N)</strong> ও <strong>দক্ষিণ (S)</strong> মেরু। এদের কাজ
        হলো মাঝখানের ফাঁকা জায়গাটিতে একটি শক্তিশালী ও সুষম{" "}
        <strong>চৌম্বক ক্ষেত্র (N → S)</strong> তৈরি করে রাখা — যার ভেতর
        দিয়ে কুণ্ডলীটি ঘুরবে।{" "}
        <em>(বড় মোটরে স্থায়ী চুম্বকের বদলে তাড়িতচুম্বকও ব্যবহার করা হয়।)</em>
      </>
    ),
    caption: "শক্তিশালী N ও S মেরু মাঝখানে সুষম চৌম্বক ক্ষেত্র (B) তৈরি করে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "আর্মেচার কুণ্ডলী",
    title: "আর্মেচার কুণ্ডলী (ABCD): আসল ঘূর্ণনশীল অংশ!",
    body: (
      <>
        চুম্বকের মাঝখানে একটি ঘূর্ণায়মান অক্ষের (Shaft) ওপর থাকে একটি আয়তাকার
        তারের কুণ্ডলী <strong>ABCD</strong>, যাকে{" "}
        <strong>আর্মেচার (Armature)</strong> বলে। বাস্তব মোটরে কেবল একটি তার
        নয়, বরং একটি <strong>নরম লোহার মজ্জার</strong> ওপর ইনসুলেটেড তামার তার
        শত শত পাকে পেঁচানো থাকে — যাতে বিদ্যুৎ গেলে অনেক বেশি চৌম্বক বল তৈরি
        হয়!
      </>
    ),
    caption: "আর্মেচার কুণ্ডলী ABCD-ই চৌম্বক বলের প্রভাবে ঘুরতে থাকে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "স্প্লিট-রিং কমিউটেটর",
    title: "স্প্লিট-রিং কমিউটেটর: মোটরের সবচেয়ে বুদ্ধিমান অংশ!",
    body: (
      <>
        আর্মেচার কুণ্ডলীর দুই প্রান্ত যুক্ত থাকে তামার একটি গোল আংটির সাথে,
        যাকে মাঝখান থেকে কেটে <strong>দুটি আলাদা অর্ধবৃত্তে (R₁ ও R₂)</strong>{" "}
        ভাগ করা হয়েছে! একেই বলে{" "}
        <strong>স্প্লিট-রিং কমিউটেটর (Split-Ring Commutator)</strong>। এটি
        কুণ্ডলীর সাথেই একসাথে ঘোরে এবং প্রতি অর্ধ-ঘূর্ণন (১৮০°) পরপর কুণ্ডলীর
        ভেতরের <strong>প্রবাহের দিক উল্টে দেয়</strong>!
      </>
    ),
    caption: "মাঝখান থেকে কাটা দুটি অর্ধবৃত্তাকার তামার রিং (R₁ ও R₂) = কমিউটেটর।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "কার্বন ব্রাশ",
    title: "কার্বন ব্রাশ (B₁ ও B₂): না পেঁচিয়ে বিদ্যুৎ পৌঁছে দেয়!",
    body: (
      <>
        ঘূর্ণায়মান কমিউটেটর রিংয়ের সাথে ব্যাটারির তার সরাসরি ঝালাই করলে কয়েক
        পাক ঘুরলেই তার পেঁচিয়ে ছিঁড়ে যেত! তাই দুটি স্থির{" "}
        <strong>কার্বন ব্রাশ (B₁ ও B₂)</strong> স্প্রিংয়ের হালকা চাপে
        কমিউটেটরের গায়ে আলতো করে <strong>ছুঁয়ে থাকে</strong>। এতে কুণ্ডলী
        ঘুরলেও কোনো তার পেঁচায় না, আবার বিদ্যুৎও নিরবচ্ছিন্নভাবে ভেতরে পৌঁছায়!
      </>
    ),
    caption: "স্থির কার্বন ব্রাশ B₁ ও B₂ ঘূর্ণায়মান কমিউটেটরে বিদ্যুৎ সরবরাহ করে।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "সম্পূর্ণ ডিসি মোটর",
    title: "ব্যাটারি যুক্ত করলেই সম্পূর্ণ হলো ডিসি মোটর!",
    body: (
      <>
        সবশেষে ব্রাশ দুটিকে একটি <strong>ডিসি (DC) ব্যাটারির</strong> সাথে
        যুক্ত করা হয়। এখন সবগুলো অংশ মিলে তৈরি হলো একটি পূর্ণাঙ্গ ডিসি মোটর:
        ব্যাটারি → স্থির কার্বন ব্রাশ → ঘূর্ণায়মান স্প্লিট-রিং কমিউটেটর →
        আর্মেচার কুণ্ডলী (চুম্বক ক্ষেত্রের ভেতর) → মোটরের শ্যাফটে ঘূর্ণন!
      </>
    ),
    caption: "বৈদ্যুতিক শক্তি (DC ব্যাটারি) ⇒ যান্ত্রিক শক্তি (ঘূর্ণন) ✓",
  },
];

export function DcMotorStructureScrollStory() {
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

      const hl = root.querySelector<SVGElement>(".dms-hl");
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
  const hlComm = activeStep === 2 || activeStep === 4;
  const hlBrush = activeStep === 3 || activeStep === 4;

  return (
    <div
      data-dc-motor-structure-story="true"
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
                GSAP অ্যানিমেশন · ডিসি মোটরের গঠন · {current.badge}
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
              aria-label="ডিসি মোটরের গঠন: স্থায়ী চুম্বক, আর্মেচার কুণ্ডলী ABCD, স্প্লিট-রিং কমিউটেটর, কার্বন ব্রাশ এবং ডিসি ব্যাটারি"
            >
              {/* N & S permanent magnets */}
              <g opacity={hlMagnet ? 1 : 0.25} className={activeStep === 0 ? "dms-hl" : undefined}>
                <rect x="34" y="42" width="54" height="100" rx="6" fill="#e11d48" />
                <text x="61" y="98" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">N</text>
                <rect x="382" y="42" width="54" height="100" rx="6" fill="#2563eb" />
                <text x="409" y="98" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">S</text>
                {[66, 92, 118].map((fy) => (
                  <line key={fy} x1="88" y1={fy} x2="382" y2={fy} stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="6 6" />
                ))}
              </g>

              {/* Armature coil ABCD */}
              <g opacity={hlCoil ? 1 : 0.25} className={activeStep === 1 ? "dms-hl" : undefined}>
                <path
                  d="M 218 148 L 218 130 L 146 130 L 146 56 L 324 56 L 324 130 L 252 130 L 252 148"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                <text x="136" y="132" textAnchor="end" fill="#fde047" fontSize="11" fontWeight="800">A</text>
                <text x="136" y="54" textAnchor="end" fill="#fde047" fontSize="11" fontWeight="800">B</text>
                <text x="334" y="54" textAnchor="start" fill="#fde047" fontSize="11" fontWeight="800">C</text>
                <text x="334" y="132" textAnchor="start" fill="#fde047" fontSize="11" fontWeight="800">D</text>
                <text x="235" y="44" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
                  আর্মেচার কুণ্ডলী (ABCD)
                </text>
              </g>

              {/* Split-ring commutator R1 & R2 */}
              <g opacity={hlComm ? 1 : 0.25} className={activeStep === 2 ? "dms-hl" : undefined}>
                <path d="M 206 164 A 30 16 0 0 1 232 148" fill="none" stroke="#34d399" strokeWidth="6" />
                <path d="M 238 148 A 30 16 0 0 1 264 164" fill="none" stroke="#38bdf8" strokeWidth="6" />
                <path d="M 206 164 A 30 16 0 0 0 232 180" fill="none" stroke="#34d399" strokeWidth="6" />
                <path d="M 238 180 A 30 16 0 0 0 264 164" fill="none" stroke="#38bdf8" strokeWidth="6" />
                <text x="218" y="196" textAnchor="middle" fill="#6ee7b7" fontSize="8.8" fontWeight="700">R₁</text>
                <text x="252" y="196" textAnchor="middle" fill="#7dd3fc" fontSize="8.8" fontWeight="700">R₂</text>
              </g>

              {/* Carbon brushes B1 & B2 */}
              <g opacity={hlBrush ? 1 : 0.25} className={activeStep === 3 ? "dms-hl" : undefined}>
                <rect x="184" y="156" width="18" height="16" rx="2" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.2" />
                <rect x="268" y="156" width="18" height="16" rx="2" fill="#94a3b8" stroke="#e2e8f0" strokeWidth="1.2" />
                <text x="174" y="168" textAnchor="end" fill="#e2e8f0" fontSize="9.4" fontWeight="700">ব্রাশ B₁</text>
                <text x="296" y="168" textAnchor="start" fill="#e2e8f0" fontSize="9.4" fontWeight="700">ব্রাশ B₂</text>
              </g>

              {/* DC Battery (highlighted on Step 4) */}
              <g opacity={activeStep === 4 ? 1 : 0.25}>
                <path d="M 184 164 L 116 164 L 116 208 L 354 208 L 354 164 L 286 164" fill="none" stroke="#64748b" strokeWidth="2.8" />
                <rect x="188" y="196" width="94" height="22" rx="6" fill="#1e293b" stroke="#fb7185" strokeWidth="2" />
                <text x="235" y="211" textAnchor="middle" fill="#fda4af" fontSize="9.6" fontWeight="800">
                  DC ব্যাটারি (+ / −)
                </text>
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
