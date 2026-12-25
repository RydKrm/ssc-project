"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface GenWorkStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: GenWorkStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "০° খাড়া অবস্থান",
    title: "০° খাড়া অবস্থানে কুণ্ডলী বলরেখা কাটে না ⇒ ভোল্টেজ ০!",
    body: (
      <>
        কুণ্ডলীটি যখন চুম্বক ক্ষেত্রের সাথে ঠিক <strong>খাড়া (উল্লম্ব)</strong>{" "}
        অবস্থায় থাকে, তখন তার <strong>AB</strong> ও <strong>CD</strong> বাহু
        দুটি বলরেখার সমান্তরালে চলে — অর্থাৎ মুহূর্তের জন্য তারা কোনো বলরেখা
        <strong> কাটে না</strong>। ফলে ফ্লাক্স পরিবর্তনের হার শূন্য এবং উৎপন্ন
        ভোল্টেজও ঠিক <strong>০ V</strong>!
      </>
    ),
    caption: "০° (উল্লম্ব অবস্থান): ফ্লাক্স সর্বোচ্চ, কিন্তু পরিবর্তনের হার ০ ⇒ V = ০।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "৯০° আনুভূমিক অবস্থান",
    title: "৯০° অবস্থানে বলরেখা সরাসরি কাটে ⇒ সর্বোচ্চ +V!",
    body: (
      <>
        কুণ্ডলীটিকে ঘুরিয়ে যখন <strong>৯০° আনুভূমিক অবস্থানে</strong> আনা হয়,
        তখন AB ও CD বাহু দুটি চৌম্বক বলরেখাকে সরাসরি{" "}
        <strong>সমকোণে (৯০°) কাটে</strong>! ফলে ফ্লাক্স পরিবর্তনের হার হয়
        সর্বোচ্চ এবং বাল্বের ভেতর দিয়ে <strong>একদিকে সর্বোচ্চ (+V_max)</strong>{" "}
        বিদ্যুৎ প্রবাহিত হয় (ফ্লেমিংয়ের ডান হস্ত নিয়মে এর দিক পাওয়া যায়)।
      </>
    ),
    caption: "৯০° (আনুভূমিক): বলরেখা কাটার হার সর্বোচ্চ ⇒ +V_max (প্রবাহ একদিকে) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "১৮০° আবার খাড়া",
    title: "১৮০° ঘুরে আবার খাড়া হলে প্রবাহ ফিরে আসে শূন্যে!",
    body: (
      <>
        আরও একটু ঘুরলে কুণ্ডলীটি <strong>১৮০° উল্লম্ব অবস্থানে</strong> পৌঁছায়।
        আবারও বাহু দুটি ক্ষণিকের জন্য বলরেখার সমান্তরালে চলে আসে — ফলে উৎপন্ন
        ভোল্টেজ কমে ঠিক <strong>০ V</strong> হয়ে যায় এবং প্রথম অর্ধ-তরঙ্গটি
        সম্পন্ন হয়!
      </>
    ),
    caption: "১৮০°: আবারও ফ্লাক্স পরিবর্তনের হার ০ ⇒ ভোল্টেজ নেমে আসে ০ V-এ।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "২৭০° বিপরীত প্রবাহ!",
    title: "২৭০°-এ প্রবাহ উল্টে গিয়ে সর্বোচ্চ −V তৈরি হয়!",
    body: (
      <>
        এখন <strong>AB ও CD</strong> বাহু দুটি নিজের জায়গা বদল করেছে (এখন
        একটি নিচের বদলে ওপরে, অন্যটি ওপরের বদলে নিচে যাচ্ছে)! যেহেতু দুটি
        পূর্ণ <strong>স্লিপ-রিং (S₁, S₂)</strong> তাদের নিজ নিজ বাহুর সাথেই
        বাঁধা, তাই ব্রাশের দিক দিয়ে বাইরের বাল্বে এবার বিদ্যুৎ প্রবাহিত হয় ঠিক{" "}
        <strong>বিপরীত দিকে (−V_max)</strong>!
      </>
    ),
    caption: "২৭০°: বাহু দুটি উল্টো দিকে বলরেখা কাটে ⇒ −V_max (বিপরীত প্রবাহ) ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "৩৬০° = AC সাইন তরঙ্গ!",
    title: "এভাবেই প্রতি পূর্ণ ঘূর্ণনে জন্ম নেয় পরিবর্তী প্রবাহ (AC)!",
    body: (
      <>
        <strong>৩৬০°</strong> ঘুরে কুণ্ডলীটি আবার শুরুর অবস্থানে ফিরলে একটি
        সম্পূর্ণ <strong>সাইন তরঙ্গ (Sine Wave)</strong> তৈরি হয় — একবার একদিকে
        বাড়ে-কমে, পরের বার ঠিক উল্টো দিকে বাড়ে-কমে! একেই বলে{" "}
        <strong>পরিবর্তী প্রবাহ বা AC (Alternating Current)</strong>।
        বাংলাদেশের বিদ্যুৎকেন্দ্রগুলোতে এটি প্রতি সেকেন্ডে{" "}
        <strong>৫০ বার</strong> পূর্ণ হয় (<strong>50 Hz</strong>)!
      </>
    ),
    caption: "একটি পূর্ণ ঘূর্ণন (০° → ৩৬০°) = ১টি AC সাইন তরঙ্গ (বাংলাদেশে ৫০ Hz) ✓",
  },
];

// Sine wave path from x=230..440 (width 210), center y=116, amp=52
const SINE_POINTS = Array.from({ length: 49 }).map((_, i) => {
  const frac = i / 48;
  const x = 232 + frac * 204;
  const y = 116 - Math.sin(frac * Math.PI * 2) * 52;
  return { x, y, frac };
});
const SINE_PATH = SINE_POINTS.map(
  (p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
).join(" ");

export function GeneratorWorkingScrollStory() {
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

      const rotor = root.querySelector<SVGGElement>(".gw-rotor");
      if (!rotor) return;

      if (activeStep === 0) {
        gsap.set(rotor, { rotation: 90, svgOrigin: "118 116" }); // vertical
      } else if (activeStep === 1) {
        tlRef.current = gsap.timeline().to(rotor, {
          rotation: 0,
          svgOrigin: "118 116",
          duration: 0.8,
          ease: "power2.out",
        });
      } else if (activeStep === 2) {
        tlRef.current = gsap.timeline().to(rotor, {
          rotation: -90,
          svgOrigin: "118 116",
          duration: 0.8,
          ease: "power2.out",
        });
      } else if (activeStep === 3) {
        tlRef.current = gsap.timeline().to(rotor, {
          rotation: -180,
          svgOrigin: "118 116",
          duration: 0.8,
          ease: "power2.out",
        });
      } else {
        tlRef.current = gsap.timeline({ repeat: -1 }).fromTo(
          rotor,
          { rotation: 90, svgOrigin: "118 116" },
          { rotation: -270, svgOrigin: "118 116", duration: 2.6, ease: "none" }
        );
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const dotFrac = activeStep === 0 ? 0 : activeStep === 1 ? 0.25 : activeStep === 2 ? 0.5 : activeStep === 3 ? 0.75 : 1;
  const dotPt = {
    x: 232 + dotFrac * 204,
    y: 116 - Math.sin(dotFrac * Math.PI * 2) * 52,
  };

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-generator-working-story="true"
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
                GSAP অ্যানিমেশন · AC তরঙ্গ তৈরি · {current.badge}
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
              aria-label="জেনারেটরের কুণ্ডলী ০° থেকে ৩৬০° ঘোরার সাথে সাথে কীভাবে AC সাইন তরঙ্গ উৎপন্ন হয়"
            >
              <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                {activeStep === 0 && "০° খাড়া: ফ্লাক্স সর্বোচ্চ, কিন্তু কাটা ০ ⇒ V = ০"}
                {activeStep === 1 && "৯০° আনুভূমিক: দ্রুততম কাটা ⇒ সর্বোচ্চ +V_max ✓"}
                {activeStep === 2 && "১৮০° খাড়া: আবারও V = ০"}
                {activeStep === 3 && "২৭০° আনুভূমিক: বিপরীত দিকে কাটা ⇒ −V_max ✓"}
                {activeStep === 4 && "৩৬০° পূর্ণ চক্র = ১টি AC সাইন তরঙ্গ (৫০ Hz) ✓"}
              </text>

              {/* Left side: Generator cross-section */}
              <rect x="20" y="72" width="28" height="88" rx="4" fill="#e11d48" />
              <text x="34" y="121" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
              <rect x="188" y="72" width="28" height="88" rx="4" fill="#2563eb" />
              <text x="202" y="121" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
              {[88, 116, 144].map((fy) => (
                <line key={fy} x1="48" y1={fy} x2="188" y2={fy} stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="4 5" />
              ))}
              <g className="gw-rotor">
                <line x1="68" y1="116" x2="168" y2="116" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
                <circle cx="118" cy="116" r="6" fill="#fde047" />
                <circle cx="68" cy="116" r="12" fill="#f59e0b" />
                <text x="68" y="120" textAnchor="middle" fill="#0f172a" fontSize="8.5" fontWeight="800">AB</text>
                <circle cx="168" cy="116" r="12" fill="#38bdf8" />
                <text x="168" y="120" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">CD</text>
              </g>

              {/* Right side: AC Sine Wave Graph */}
              <line x1="232" y1="116" x2="442" y2="116" stroke="#64748b" strokeWidth="1.8" />
              <line x1="232" y1="54" x2="232" y2="178" stroke="#64748b" strokeWidth="1.8" />
              <path d={SINE_PATH} fill="none" stroke="#34d399" strokeWidth="2.8" />
              <circle cx={dotPt.x} cy={dotPt.y} r="6.5" fill="#fde047" stroke="#0f172a" strokeWidth="1.8" />
              <text x="232" y="190" textAnchor="middle" fill="#94a3b8" fontSize="8.2">০°</text>
              <text x="283" y="190" textAnchor="middle" fill="#86efac" fontSize="8.2">৯০°</text>
              <text x="334" y="190" textAnchor="middle" fill="#94a3b8" fontSize="8.2">১৮০°</text>
              <text x="385" y="190" textAnchor="middle" fill="#fca5a5" fontSize="8.2">২৭০°</text>
              <text x="436" y="190" textAnchor="middle" fill="#94a3b8" fontSize="8.2">৩৬০°</text>
              <text x="337" y="48" textAnchor="middle" fill="#a7f3d0" fontSize="9.6" fontWeight="700">
                উৎপন্ন ভোল্টেজ (AC সাইন তরঙ্গ)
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
