"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface IronStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: IronStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "দূরে থাকা লোহা",
    title: "শুরুতে লোহার পেরেকের ভেতরের ডোমেইনগুলো এলোমেলো থাকে",
    body: (
      <>
        চুম্বক দূরে থাকলে একটি সাধারণ লোহার পেরেকের ভেতরে কোটি কোটি{" "}
        <strong>চৌম্বক ডোমেইন</strong> থাকলেও তাদের মুখগুলো থাকে সম্পূর্ণ
        এলোমেলো দিকে। তাই পেরেকটির দুই প্রান্তে তখন কোনো <strong>N</strong> বা{" "}
        <strong>S</strong> মেরু তৈরি হয় না — এটি নিরীহ সাধারণ একটি ধাতব টুকরো
        হিসেবেই পড়ে থাকে।
      </>
    ),
    caption: "চুম্বক দূরে ⇒ লোহার ডোমেইনগুলো এলোমেলো (কোনো মেরু নেই)।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চৌম্বক আবেশ!",
    title: "চুম্বকের N মেরু কাছে এলেই লোহার ডোমেইনগুলো ঘুরে সারিবদ্ধ হয়!",
    body: (
      <>
        যে মুহূর্তে একটি চুম্বকের <strong>উত্তর মেরু (N)</strong> লোহার পেরেকটির
        কাছে আসে, তার শক্তিশালী চৌম্বক ক্ষেত্র পেরেকের ভেতরের এলোমেলো
        ডোমেইনগুলোকে টেনে <strong>একদিকে ঘুরিয়ে সারিবদ্ধ</strong> করে ফেলে!
        এর ফলে পেরেকের কাছের প্রান্তটি নিজেই অস্থায়ী{" "}
        <strong>দক্ষিণ মেরু (S)</strong> এবং দূরের প্রান্তটি{" "}
        <strong>উত্তর মেরু (N)</strong> হয়ে ওঠে। কোনো স্পর্শ ছাড়াই এই ঘটনাকে
        বলে <strong>চৌম্বক আবেশ (Magnetic Induction)</strong>!
      </>
    ),
    caption: "আবেশের ফলে পেরেকের কাছের প্রান্ত S ও দূরের প্রান্ত N মেরু হয়ে যায়!",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "কেন দুই মেরুই টানে?",
    title: "N–S বিপরীত মেরুর আকর্ষণেই লোহা চুম্বকের গায়ে লেগে যায়!",
    body: (
      <>
        যেহেতু চুম্বকের <strong>N</strong> মেরু আর পেরেকের নতুন আবিষ্ট{" "}
        <strong>S</strong> মেরু পরস্পরের বিপরীত, তাই তারা প্রবলভাবে একে অপরকে
        টেনে কাছে আনে এবং লোহাটি চুম্বকের গায়ে ছিটকে আটকে যায়! মজার প্রশ্ন:{" "}
        <strong>চুম্বকের S মেরু কাছে আনলে কী হবে?</strong> তখন পেরেকের
        ডোমেইনগুলো উল্টো দিকে ঘুরে কাছের প্রান্তে <strong>N মেরু</strong> তৈরি
        করবে — ফলে <strong>আবারও আকর্ষণই হবে!</strong> এজন্যই চুম্বকের দুটি
        মেরুই সাধারণ লোহাকে আকর্ষণ করে।
      </>
    ),
    caption: "N আনলে কাছে S তৈরি হয়, S আনলে কাছে N তৈরি হয় — তাই সবসময় আকর্ষণ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "কেন প্লাস্টিক বা তামা নয়?",
    title: "সব ধাতুও কিন্তু চুম্বকে আটকায় না!",
    body: (
      <>
        কাঠ, প্লাস্টিক, রাবার বা কাচের পরমাণুগুলোতে ইলেকট্রনগুলো সাধারণত
        বিপরীত স্পিনে জোড়ায় জোড়ায় থাকে বলে তাদের কোনো নিট চৌম্বক ভ্রামক বা
        ডোমেইনই নেই — তাই চুম্বক কাছে আনলেও কিছুই ঘটে না। এমনকি একটি প্রচলিত
        ভুল ধারণা হলো <strong>&ldquo;চুম্বক সব ধাতুকে আকর্ষণ করে&rdquo;</strong>{" "}
        — আসলে এটি ভুল! <strong>তামা, অ্যালুমিনিয়াম, সোনা বা রুপা</strong>{" "}
        ধাতু হওয়া সত্ত্বেও ফেরোচৌম্বক নয় বলে সাধারণ চুম্বক এদের আকর্ষণ করে না!
      </>
    ),
    caption: "আকর্ষিত হয়: লোহা, নিকেল, কোবাল্ট · হয় না: কাঠ, প্লাস্টিক, তামা, অ্যালুমিনিয়াম ✓",
  },
];

const NAIL_DOMAINS = [
  { cx: 266, cy: 112, rand: -45 },
  { cx: 306, cy: 112, rand: 130 },
  { cx: 346, cy: 112, rand: 72 },
  { cx: 386, cy: 112, rand: -135 },
];

export function MagnetIronAttractionScrollStory() {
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
        const arrows = root.querySelectorAll<SVGGElement>(".mia-arrow");
        if (arrows.length > 0) {
          tlRef.current = gsap.timeline().to(arrows, {
            rotation: 0,
            duration: 0.85,
            stagger: 0.08,
            ease: "power2.out",
          });
        }
      } else if (activeStep === 2) {
        const nail = root.querySelector<SVGGElement>(".mia-nail");
        if (nail) {
          tlRef.current = gsap
            .timeline({ repeat: -1, yoyo: true, repeatDelay: 0.5 })
            .to(nail, { x: -46, duration: 1.0, ease: "power2.inOut" });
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
      data-magnet-iron-attraction-story="true"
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
                GSAP অ্যানিমেশন · লোহাকে আকর্ষণ · {current.badge}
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
              aria-label="চুম্বকের প্রভাবে লোহার ডোমেইন ঘুরে আবেশ তৈরি ও আকর্ষণ এবং অচৌম্বকীয় পদার্থের সাথে তুলনা"
            >
              {activeStep < 3 ? (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    {activeStep === 0 && "দূরে থাকা লোহা: ডোমেইনগুলো এলোমেলো (মেরুহীন)"}
                    {activeStep === 1 && "আবেশ! N মেরুর টানে ডোমেইনগুলো ঘুরে সারিবদ্ধ হচ্ছে"}
                    {activeStep === 2 && "বিপরীত মেরু (N–S) ⇒ লোহা চুম্বকের গায়ে ছিটকে লাগে ✓"}
                  </text>

                  {/* Bar magnet on left (closer on step 1 & 2) */}
                  <g transform={`translate(${activeStep === 0 ? -24 : 26}, 0)`}>
                    <rect x="44" y="88" width="66" height="48" rx="5" fill="#2563eb" />
                    <rect x="110" y="88" width="66" height="48" rx="5" fill="#e11d48" />
                    <text x="77" y="118" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">S</text>
                    <text x="143" y="118" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">N</text>
                    <text x="110" y="74" textAnchor="middle" fill="#fda4af" fontSize="9.8" fontWeight="700">স্থায়ী চুম্বক</text>
                  </g>

                  {/* Iron nail bar on right */}
                  <g className="mia-nail">
                    <rect
                      x="246"
                      y="90"
                      width="160"
                      height="44"
                      rx="6"
                      fill="#334155"
                      stroke={activeStep >= 1 ? "#34d399" : "#94a3b8"}
                      strokeWidth="2.4"
                    />
                    <text x="326" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                      সাধারণ লোহার দণ্ড
                    </text>

                    {/* Domains inside nail */}
                    {NAIL_DOMAINS.map((d, i) => (
                      <g
                        key={i}
                        className="mia-arrow"
                        transform={`translate(${d.cx}, ${d.cy}) rotate(${activeStep === 2 ? 0 : d.rand})`}
                      >
                        <line x1="-11" y1="0" x2="7" y2="0" stroke={activeStep >= 1 ? "#4ade80" : "#94a3b8"} strokeWidth="3.2" strokeLinecap="round" />
                        <polygon points="13,0 4,-6 4,6" fill={activeStep >= 1 ? "#4ade80" : "#94a3b8"} />
                      </g>
                    ))}

                    {/* Induced pole labels on steps 1 & 2 */}
                    {activeStep >= 1 && (
                      <>
                        <text x="256" y="152" textAnchor="middle" fill="#93c5fd" fontSize="11.5" fontWeight="800">
                          S (আবিষ্ট)
                        </text>
                        <text x="396" y="152" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="800">
                          N (আবিষ্ট)
                        </text>
                      </>
                    )}
                  </g>

                  <text x="235" y="192" textAnchor="middle" fill="#fde68a" fontSize="9.8" fontWeight="700">
                    {activeStep === 0 && "কোনো আবেশ নেই → কোনো আকর্ষণ নেই"}
                    {activeStep === 1 && "আবিষ্ট S মেরু ঠিক চুম্বকের N মেরুর মুখোমুখি তৈরি হয়!"}
                    {activeStep === 2 && "S মেরু কাছে আনলে উল্টোভাবে কাছে N মেরু তৈরি হয়ে আবারও আকর্ষণ হবে ✓"}
                  </text>
                </g>
              ) : (
                <g>
                  <text x="235" y="28" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    কোনটি চুম্বকে আটকায়, আর কোনটি আটকায় না?
                  </text>
                  {/* Ferromagnetic card */}
                  <rect x="26" y="54" width="198" height="132" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2.2" />
                  <text x="125" y="80" textAnchor="middle" fill="#6ee7b7" fontSize="11.6" fontWeight="800">
                    আকর্ষণ করে ✓ (ফেরোচৌম্বক)
                  </text>
                  <text x="125" y="110" textAnchor="middle" fill="#ecfdf5" fontSize="11">• লোহা ও ইস্পাত</text>
                  <text x="125" y="134" textAnchor="middle" fill="#ecfdf5" fontSize="11">• নিকেল (Nickel)</text>
                  <text x="125" y="158" textAnchor="middle" fill="#ecfdf5" fontSize="11">• কোবাল্ট (Cobalt)</text>

                  {/* Non-magnetic card */}
                  <rect x="246" y="54" width="198" height="132" rx="12" fill="#1e293b" stroke="#64748b" strokeWidth="2.2" />
                  <text x="345" y="80" textAnchor="middle" fill="#fca5a5" fontSize="11.6" fontWeight="800">
                    আকর্ষণ করে না ✕
                  </text>
                  <text x="345" y="110" textAnchor="middle" fill="#cbd5e1" fontSize="10.6">• কাঠ, প্লাস্টিক, রাবার, কাচ</text>
                  <text x="345" y="134" textAnchor="middle" fill="#cbd5e1" fontSize="10.6">• তামা (Copper)</text>
                  <text x="345" y="158" textAnchor="middle" fill="#cbd5e1" fontSize="10.6">• অ্যালুমিনিয়াম, সোনা, রুপা</text>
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
