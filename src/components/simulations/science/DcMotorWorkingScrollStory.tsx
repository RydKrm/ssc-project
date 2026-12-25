"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface WorkStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: WorkStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "০° আনুভূমিক অবস্থান",
    title: "AB বাহু নিচে নামে, CD বাহু ওপরে ওঠে!",
    body: (
      <>
        ব্যাটারি চালু করলে কুণ্ডলীর <strong>বাম বাহু AB</strong>-তে প্রবাহ যায়
        স্ক্রিনের <strong>ভেতরের দিকে (⊗)</strong> এবং <strong>ডান বাহু CD</strong>
        -তে প্রবাহ আসে <strong>বাইরের দিকে (⊙)</strong>। ফ্লেমিংয়ের বাম হস্ত
        নিয়ম মিলিয়ে দেখো — <strong>AB</strong>-এর ওপর বল কাজ করে{" "}
        <strong>নিচের দিকে (↓)</strong> এবং <strong>CD</strong>-এর ওপর বল কাজ
        করে <strong>ওপরের দিকে (↑)</strong>! দুটি বিপরীতমুখী সমান বল মিলে
        একটি ঘূর্ণন বল (<strong>টর্ক</strong>) তৈরি করে এবং কুণ্ডলীটি{" "}
        <strong>ঘড়ির কাঁটার বিপরীতে</strong> ঘুরতে শুরু করে!
      </>
    ),
    caption: "০°: বামে AB-এ বল নিচে (↓), ডানে CD-এ বল ওপরে (↑) ⇒ ঘূর্ণন শুরু!",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "৯০° উল্লম্ব অবস্থান",
    title: "৯০°-এ টর্ক শূন্য — কিন্তু জড়তা কুণ্ডলীকে পার করে নেয়!",
    body: (
      <>
        কুণ্ডলীটি ঘুরতে ঘুরতে ঠিক খাড়া <strong>৯০° উল্লম্ব অবস্থানে</strong>{" "}
        পৌঁছালে স্প্লিট-রিংয়ের ফাঁকা জায়গাটি কার্বন ব্রাশের সামনে আসে — তাই
        মুহূর্তের জন্য প্রবাহ বন্ধ হয়ে যায় এবং টর্কও <strong>শূন্য</strong> হয়ে
        পড়ে! কিন্তু তখন কুণ্ডলীটি থেমে যায় না — বরং আগের গতির কারণে তার ভেতরের{" "}
        <strong>গতি জড়তা (Inertia)</strong> তাকে অনায়াসে ৯০°-এর সীমা পার করে
        আরেকটু এগিয়ে নিয়ে যায়!
      </>
    ),
    caption: "৯০°: মুহূর্তের জন্য প্রবাহ বন্ধ হলেও গতি জড়তা কুণ্ডলীকে সামনে ঠেলে নেয় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "১৮০° কমিউটেটরের জাদু!",
    title: "অর্ধ-ঘূর্ণনে কমিউটেটর প্রবাহের দিক উল্টে দেয়!",
    body: (
      <>
        এবার <strong>CD</strong> বাহুটি ঘুরে বামে (N-এর কাছে) এবং{" "}
        <strong>AB</strong> বাহুটি ডানে (S-এর কাছে) চলে এসেছে! কিন্তু
        স্প্লিট-রিং কমিউটেটরটিও কুণ্ডলীর সাথে ঘুরে যাওয়ায় এখন{" "}
        <strong>R₂ ব্রাশ B₁-এ</strong> এবং <strong>R₁ ব্রাশ B₂-এ</strong> ছুঁয়ে
        আছে। ফলে <strong>CD</strong> বাহুতে প্রবাহ উল্টে গিয়ে আবার{" "}
        <strong>ভেতরের দিকে (⊗)</strong> এবং <strong>AB</strong> বাহুতে{" "}
        <strong>বাইরের দিকে (⊙)</strong> হয়ে যায়!
      </>
    ),
    caption: "১৮০°: R₁ ও R₂ ব্রাশ বদল করায় কুণ্ডলীর প্রবাহ ঠিক উল্টে যায়!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "একই দিকে অবিরাম!",
    title: "ফলে কুণ্ডলী উল্টে না ঘুরে একই দিকেই ঘুরতে থাকে!",
    body: (
      <>
        যেহেতু বাম পাশের (এখন <strong>CD</strong>) বাহুতে প্রবাহ এখনো ভেতরের
        দিকে (⊗), তাই তার ওপর বল কাজ করবে <strong>আবারও নিচের দিকে (↓)</strong>!
        আর ডান পাশের (<strong>AB</strong>) বাহুর ওপর বল কাজ করবে{" "}
        <strong>আবারও ওপরের দিকে (↑)</strong>! অর্থাৎ প্রতি ১৮০° পরপর প্রবাহ
        উল্টে যাওয়ার কারণে ঘূর্ণনের দিক একবিন্দুও বদলায় না — কুণ্ডলীটি{" "}
        <strong>একই দিকে অবিরাম ঘুরতে থাকে!</strong>
      </>
    ),
    caption: "প্রতি অর্ধ-ঘূর্ণনে প্রবাহ উল্টে যায় ⇒ বলের দিক একই থাকে ⇒ অবিরাম ঘূর্ণন ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "পূর্ণ স্পিন!",
    title: "বিদ্যুৎ শক্তি রূপান্তরিত হলো নিরবচ্ছিন্ন যান্ত্রিক শক্তিতে!",
    body: (
      <>
        ঠিক এইভাবেই প্রতি সেকেন্ডে দশ-বিশ বা শত শত বার এই ১৮০°-এর চক্রটি
        ঘটতে থাকে! আর আর্মেচারের অক্ষ (Shaft)-এর সাথে ফ্যানের পাখা, চাকা বা
        মিক্সারের ব্লেড জুড়ে দিলেই ডিসি ব্যাটারির বিদ্যুৎ শক্তি রূপান্তরিত হয়ে
        যায় আমাদের দৈনন্দিন জীবনের দরকারি <strong>যান্ত্রিক শক্তিতে</strong>!
      </>
    ),
    caption: "DC মোটর: নিরবচ্ছিন্নভাবে বিদ্যুৎ শক্তি ⇒ ঘূর্ণন গতি (যান্ত্রিক শক্তি) ✓",
  },
];

export function DcMotorWorkingScrollStory() {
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

      const rotor = root.querySelector<SVGGElement>(".dmw-rotor");
      if (!rotor) return;

      if (activeStep === 0) {
        gsap.set(rotor, { rotation: 0, svgOrigin: "235 118" });
      } else if (activeStep === 1) {
        tlRef.current = gsap.timeline().to(rotor, {
          rotation: -90,
          svgOrigin: "235 118",
          duration: 0.9,
          ease: "power2.out",
        });
      } else if (activeStep === 2 || activeStep === 3) {
        tlRef.current = gsap.timeline().to(rotor, {
          rotation: -180,
          svgOrigin: "235 118",
          duration: 0.9,
          ease: "power2.out",
        });
      } else if (activeStep === 4) {
        tlRef.current = gsap.timeline({ repeat: -1 }).fromTo(
          rotor,
          { rotation: 0, svgOrigin: "235 118" },
          { rotation: -360, svgOrigin: "235 118", duration: 2.2, ease: "none" }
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
      data-dc-motor-working-story="true"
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
                GSAP অ্যানিমেশন · ডিসি মোটরের কার্যপ্রণালী · {current.badge}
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
              aria-label="ডিসি মোটরের প্রস্থচ্ছেদ: ০°, ৯০°, ১৮০° অবস্থানে বলের দিক, কমিউটেটর পরিবর্তন ও নিরবচ্ছিন্ন ঘূর্ণন"
            >
              <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                {activeStep === 0 && "০°: AB নিচে (↓), CD ওপরে (↑) ⇒ ঘড়ির বিপরীতে ঘূর্ণন"}
                {activeStep === 1 && "৯০°: টর্ক ০ — গতি জড়তা কুণ্ডলীকে পার করে নেয়!"}
                {activeStep === 2 && "১৮০°: কমিউটেটর প্রবাহ উল্টে দেয় (বামে এখন ⊗)!"}
                {activeStep === 3 && "বামের CD-ও নিচে (↓), ডানের AB-ও ওপরে (↑) ✓"}
                {activeStep === 4 && "অবিরাম একই দিকে ঘূর্ণন! (DC ⇒ যান্ত্রিক শক্তি)"}
              </text>

              {/* Permanent Magnets */}
              <rect x="28" y="64" width="54" height="108" rx="6" fill="#e11d48" />
              <text x="55" y="124" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">N</text>
              <rect x="388" y="64" width="54" height="108" rx="6" fill="#2563eb" />
              <text x="415" y="124" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="800">S</text>

              {/* Uniform Field lines */}
              {[86, 118, 150].map((fy) => (
                <line key={fy} x1="82" y1={fy} x2="388" y2={fy} stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="6 6" />
              ))}

              {/* Fixed Force arrows on Steps 0, 2, 3 showing consistent CCW torque */}
              {(activeStep === 0 || activeStep === 3) && (
                <g>
                  <line x1="150" y1="138" x2="150" y2="180" stroke="#4ade80" strokeWidth="4" />
                  <polygon points="150,188 142,174 158,174" fill="#4ade80" />
                  <text x="122" y="182" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="800">F ↓</text>

                  <line x1="320" y1="98" x2="320" y2="56" stroke="#4ade80" strokeWidth="4" />
                  <polygon points="320,48 312,62 328,62" fill="#4ade80" />
                  <text x="348" y="58" textAnchor="middle" fill="#86efac" fontSize="9.8" fontWeight="800">F ↑</text>
                </g>
              )}

              {/* Rotating Coil Bar (Cross-section) */}
              <g className="dmw-rotor">
                <line x1="150" y1="118" x2="320" y2="118" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
                <circle cx="235" cy="118" r="8" fill="#fde047" stroke="#0f172a" strokeWidth="2" />
                {/* Side AB (amber) */}
                <circle cx="150" cy="118" r="18" fill="#f59e0b" stroke="#fef08a" strokeWidth="2.5" />
                <text x="150" y="122" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">AB</text>
                {/* Side CD (sky) */}
                <circle cx="320" cy="118" r="18" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="2.5" />
                <text x="320" y="122" textAnchor="middle" fill="#082f49" fontSize="11" fontWeight="800">CD</text>
              </g>

              {/* Current direction symbols fixed relative to N/S side after commutation */}
              {activeStep !== 1 && activeStep !== 4 && (
                <g fontSize="11" fontWeight="800" textAnchor="middle">
                  <text x="150" y="152" fill="#fda4af">⊗ (ভেতরে)</text>
                  <text x="320" y="152" fill="#7dd3fc">⊙ (বাইরে)</text>
                </g>
              )}

              <text x="235" y="210" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontWeight="700">
                {activeStep === 1
                  ? "৯০° খাড়া অবস্থানে প্রবাহ ক্ষণিকের জন্য বন্ধ → জড়তা পার করে দেয়"
                  : activeStep === 2
                    ? "কমিউটেটর R₁/R₂ ব্রাশ অদলবদল করে ⇒ বামের বাহুতে সর্বদা ⊗"
                    : "বামে সর্বদা ⊗ (বল ↓) ও ডানে সর্বদা ⊙ (বল ↑) ⇒ একমুখী ঘূর্ণন ✓"}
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
