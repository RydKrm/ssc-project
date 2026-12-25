"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface NucStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: NucStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ভেতরের দুই বলের লড়াই",
    title: "নিউক্লিয়াসের ভেতরে দুটি প্রবল বলের টানাটানি!",
    body: (
      <>
        প্রতিটি পরমাণুর কেন্দ্রে থাকা <strong>নিউক্লিয়াসে</strong> গাদাগাদি করে
        থাকে ধনাত্মক <strong>প্রোটন (+)</strong> ও চার্জহীন{" "}
        <strong>নিউট্রন (0)</strong>। যেহেতু সব প্রোটনই ধনাত্মক (+), তাই
        কুলম্বের সূত্র অনুযায়ী তারা পরস্পরকে প্রবলভাবে{" "}
        <strong>বিকর্ষণ</strong> করে দূরে ঠেলতে চায়! তাহলে নিউক্লিয়াসটি ফেটে
        যায় না কেন? কারণ সেখানে আরেকটি অতি শক্তিশালী বল কাজ করে —{" "}
        <strong>সবল নিউক্লীয় বল (Strong Nuclear Force)</strong>, যা খুব
        কাছে থাকা প্রোটন ও নিউট্রনকে আঠার মতো শক্তভাবে আটকে রাখে!
      </>
    ),
    caption: "বৈদ্যুতিক বিকর্ষণ (দূরপাল্লা) বনাম সবল নিউক্লীয় আকর্ষণ (অল্পপাল্লা)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "স্থিতিশীল নিউক্লিয়াস",
    title: "হালকা নিউক্লিয়াসে ভারসাম্য নিখুঁত → সম্পূর্ণ স্থিতিশীল ✓",
    body: (
      <>
        কার্বন-১২ (<span className="font-mono text-[0.92em]">¹²C</span>) বা
        অক্সিজেন-১৬ (<span className="font-mono text-[0.92em]">¹⁶O</span>)-এর
        মতো হালকা পরমাণুতে প্রোটন ও নিউট্রনের অনুপাত প্রায়{" "}
        <strong>১:১</strong>। নিউক্লিয়াসটি ছোট হওয়ায় সবল নিউক্লীয় বল প্রতিটি
        প্রোটন ও নিউট্রনের কাছে অনায়াসে পৌঁছে যায় এবং বিকর্ষণকে সম্পূর্ণ হারিয়ে
        দেয় — ফলে এমন পরমাণু <strong>স্থিতিশীল (Stable)</strong> থাকে এবং
        কখনো নিজে থেকে ভাঙে না!
      </>
    ),
    caption: "ছোট ও ভারসাম্যপূর্ণ নিউক্লিয়াস ⇒ সবল বল জয়ী ⇒ স্থিতিশীল পরমাণু ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "অস্থিতিশীল নিউক্লিয়াস!",
    title: "ভারী বা নিউট্রন-বেশি হলেই ভারসাম্য ভেঙে যায়!",
    body: (
      <>
        একটি খুব জরুরি পার্থক্য হলো: <strong>সবল নিউক্লীয় বল</strong> কেবল{" "}
        <strong>খুব কাছাকাছি</strong> (প্রায় ১–২ ফেমটোমিটার) কাজ করে, কিন্তু{" "}
        <strong>বৈদ্যুতিক বিকর্ষণ</strong> পুরো নিউক্লিয়াস জুড়েই কাজ করে! তাই
        ইউরেনিয়াম (<span className="font-mono text-[0.92em]">Z = 92</span>) বা
        রেডিয়ামের (<span className="font-mono text-[0.92em]">Z = 88</span>) মতো
        ভারী নিউক্লিয়াসে — অথবা নিউট্রন অতিরিক্ত বেশি হলে (যেমন{" "}
        <span className="font-mono text-[0.92em]">¹⁴C</span>) — ভেতরে প্রচণ্ড
        অস্থিরতা তৈরি হয়। এমন নিউক্লিয়াসকে বলে{" "}
        <strong>অস্থিতিশীল (Unstable)</strong>!
      </>
    ),
    caption: "বেশি প্রোটন (Z > ৮২) বা অতিরিক্ত নিউট্রন ⇒ ভারসাম্যহীন, অস্থিতিশীল নিউক্লিয়াস!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "তেজস্ক্রিয়তার জন্ম",
    title: "স্থিতিশীল হতে নিজে থেকেই কণা ও শক্তি ছুড়ে ফেলে!",
    body: (
      <>
        ঠিক যেমন পাহাড়ের চূড়ার একটি নড়বড়ে পাথর নিচে গড়িয়ে স্থির হতে চায়,
        তেমনি একটি অস্থিতিশীল নিউক্লিয়াসও স্থিতিশীল অবস্থায় পৌঁছানোর জন্য
        বাইরের কোনো তাপ, চাপ বা রাসায়নিক বিক্রিয়ার তোয়াক্কা না করেই{" "}
        <strong>স্বতঃস্ফূর্তভাবে</strong> নিজের ভেতর থেকে বিশেষ কণা বা শক্তি
        নির্গত করে! এই অদ্ভুত ঘটনাকেই বলে{" "}
        <strong>তেজস্ক্রিয়তা (Radioactivity)</strong> — যা ১৮৯৬ সালে বিজ্ঞানী{" "}
        <strong>হেনরি বেকরেল</strong> প্রথম আবিষ্কার করেন!
      </>
    ),
    caption: "অস্থিতিশীল নিউক্লিয়াস ⇒ স্বতঃস্ফূর্ত ক্ষয় (α, β বা γ) ⇒ স্থিতিশীল অবস্থা ✓",
  },
];

export function NucleusStabilityScrollStory() {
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
        const wobble = root.querySelector<SVGGElement>(".ns-unstable");
        if (wobble) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            wobble,
            { x: -3, y: -2 },
            { x: 3, y: 2, duration: 0.14, ease: "sine.inOut" }
          );
        }
      } else if (activeStep === 3) {
        const ray = root.querySelector<SVGGElement>(".ns-emit");
        if (ray) {
          tlRef.current = gsap.timeline({ repeat: -1 }).fromTo(
            ray,
            { x: 0, y: 0, opacity: 1 },
            { x: 135, y: -50, opacity: 0, duration: 1.5, ease: "power2.out" }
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
      data-nucleus-stability-story="true"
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
                GSAP অ্যানিমেশন · কেন তেজস্ক্রিয়তা ঘটে · {current.badge}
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
              aria-label="নিউক্লিয়াসের ভেতরের সবল নিউক্লীয় বল ও বৈদ্যুতিক বিকর্ষণ, ভারসাম্যহীনতা এবং স্বতঃস্ফূর্ত তেজস্ক্রিয় ক্ষয়"
            >
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    বৈদ্যুতিক বিকর্ষণ (← →) বনাম সবল নিউক্লীয় আকর্ষণ (→ ←)
                  </text>
                  <circle cx="194" cy="114" r="24" fill="#e11d48" />
                  <text x="194" y="120" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">p+</text>
                  <circle cx="276" cy="114" r="24" fill="#e11d48" />
                  <text x="276" y="120" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">p+</text>
                  {/* Repulsion outward */}
                  <line x1="164" y1="114" x2="112" y2="114" stroke="#fb7185" strokeWidth="4" />
                  <polygon points="104,114 118,106 118,122" fill="#fb7185" />
                  <line x1="306" y1="114" x2="358" y2="114" stroke="#fb7185" strokeWidth="4" />
                  <polygon points="366,114 352,106 352,122" fill="#fb7185" />
                  {/* Strong force inward */}
                  <line x1="216" y1="114" x2="254" y2="114" stroke="#4ade80" strokeWidth="5" />
                  <text x="235" y="72" textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700">সবল বল (খুব কাছেই কাজ করে!)</text>
                  <text x="235" y="176" textAnchor="middle" fill="#fda4af" fontSize="10.2" fontWeight="700">বৈদ্যুতিক বিকর্ষণ (দূরেও কাজ করে!)</text>
                </g>
              )}

              {activeStep === 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#86efac" fontSize="11.2" fontWeight="700">
                    স্থিতিশীল নিউক্লিয়াস (যেমন কার্বন-১২): বলের নিখুঁত ভারসাম্য ✓
                  </text>
                  <circle cx="235" cy="116" r="56" fill="#064e3b" fillOpacity="0.4" stroke="#34d399" strokeWidth="2.4" />
                  {[
                    [218, 102, true], [252, 102, false],
                    [218, 132, false], [252, 132, true],
                    [235, 116, true], [235, 86, false],
                  ].map(([cx, cy, isP], i) => (
                    <circle key={i} cx={Number(cx)} cy={Number(cy)} r="12" fill={isP ? "#e11d48" : "#64748b"} />
                  ))}
                  <text x="235" y="198" textAnchor="middle" fill="#a7f3d0" fontSize="9.8" fontWeight="700">
                    লাল = প্রোটন (+) · ধূসর = নিউট্রন (0) · নিজে থেকে কখনো ভাঙে না
                  </text>
                </g>
              )}

              {(activeStep === 2 || activeStep === 3) && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fca5a5" fontSize="11.2" fontWeight="700">
                    {activeStep === 2
                      ? "ভারী অস্থিতিশীল নিউক্লিয়াস (Z > ৮২): প্রচণ্ড চাপ ও কম্পন!"
                      : "স্থিতিশীল হতে স্বতঃস্ফূর্তভাবে কণা/শক্তি নির্গত করে = তেজস্ক্রিয়তা!"}
                  </text>
                  <g className={activeStep === 2 ? "ns-unstable" : undefined}>
                    <circle cx="210" cy="120" r="62" fill="#450a0a" fillOpacity="0.6" stroke="#fb7185" strokeWidth="2.6" strokeDasharray={activeStep === 2 ? "6 4" : undefined} />
                    {[
                      [184, 96, true], [210, 92, false], [238, 98, true],
                      [174, 122, false], [202, 118, true], [228, 122, false],
                      [250, 126, true], [186, 146, true], [214, 148, false],
                      [240, 148, true],
                    ].map(([cx, cy, isP], i) => (
                      <circle key={i} cx={Number(cx)} cy={Number(cy)} r="11.5" fill={isP ? "#e11d48" : "#64748b"} />
                    ))}
                  </g>
                  {activeStep === 3 && (
                    <g className="ns-emit">
                      <circle cx="268" cy="100" r="10" fill="#fde047" />
                      <text x="268" y="104" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">α</text>
                    </g>
                  )}
                  <text x="235" y="204" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                    {activeStep === 2
                      ? "সবল বল পুরো নিউক্লিয়াস জুড়ে পৌঁছাতে পারে না → ভেঙে পড়তে চায়!"
                      : "তাপ, চাপ বা রাসায়নিক বিক্রিয়া ছাড়াই এই ক্ষয় নিজে থেকে ঘটে ✓"}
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
