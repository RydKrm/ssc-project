"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface SolStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: SolStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "সোজা তারের ক্ষেত্র",
    title: "সোজা তারের চারপাশে বৃত্তাকার চৌম্বক ক্ষেত্র তৈরি হয়",
    body: (
      <>
        একটি লম্বা সোজা তারের ভেতর দিয়ে বিদ্যুৎ প্রবাহিত হলে তার চারপাশে{" "}
        <strong>সমকেন্দ্রিক বৃত্তাকার চৌম্বক বলরেখা</strong> তৈরি হয় — যেন পুকুরে
        পাথর ফেললে ঢেউ ছড়িয়ে পড়ে! তারের খুব <strong>কাছে</strong> বৃত্তগুলো
        ঘন থাকায় চৌম্বক ক্ষেত্র শক্তিশালী, আর দূরে গেলে পাতলা ও দুর্বল হয়ে পড়ে।
      </>
    ),
    caption: "সোজা তারে প্রবাহ ⇒ চারপাশে সমকেন্দ্রিক বৃত্তাকার চৌম্বক বলরেখা।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ডান হাতের নিয়ম",
    title: "ডান হাতের বুড়ো আঙুলের নিয়ম (Right-Hand Grip Rule)",
    body: (
      <>
        বলরেখাগুলো ঘড়ির কাঁটার দিকে ঘুরবে নাকি বিপরীত দিকে — তা বের করার খুব সহজ
        উপায়! তোমার <strong>ডান হাত</strong> দিয়ে তারটি এমনভাবে মুঠো করে ধরার
        কল্পনা করো যেন <strong>বুড়ো আঙুল</strong> প্রথাগত তড়িৎপ্রবাহ (
        <strong>I</strong>)-এর দিকে নির্দেশ করে। তবে বাকি{" "}
        <strong>চারটি বাঁকানো আঙুল</strong> যেদিকে ঘুরবে, সেটিই হবে{" "}
        <strong>চৌম্বক বলরেখার (B)</strong> দিক!
      </>
    ),
    caption: "ডান হাতের বুড়ো আঙুল = প্রবাহ (I) · বাঁকানো আঙুল = চৌম্বক বলরেখা (B) ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সলিনয়েড (Solenoid)",
    title: "তারটিকে স্প্রিংয়ের মতো পেঁচালেই তৈরি হয় শক্তিশালী দণ্ডচুম্বক!",
    body: (
      <>
        একটি সোজা তারের চৌম্বক ক্ষেত্র বেশ দুর্বল হয়। কিন্তু সেই তারটিকে যদি
        অনেকগুলো পাকে স্প্রিংয়ের মতো পেঁচিয়ে <strong>সলিনয়েড (Solenoid)</strong>{" "}
        বানিয়ে বিদ্যুৎ পাঠানো হয়, তবে প্রতিটি পাকের চৌম্বক ক্ষেত্র{" "}
        <strong>একই দিকে যোগ হয়ে</strong> সলিনয়েডের ভেতরে অত্যন্ত সুষম ও
        শক্তিশালী ক্ষেত্র তৈরি করে! বাইরে থেকে এটি হুবহু একটি{" "}
        <strong>N–S দণ্ডচুম্বকের</strong> মতো আচরণ করে।
      </>
    ),
    caption: "সলিনয়েড: তারের পাক বাড়ালে ও প্রবাহ বাড়ালে ভেতরের ক্ষেত্র বহুগুণ বাড়ে ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "চুম্বক/লোহার ভেতর ক্ষেত্র!",
    title: "বিদ্যুৎ নয় — চৌম্বক ক্ষেত্রই লোহা বা চুম্বকের ভেতর দিয়ে যায়!",
    body: (
      <>
        এখানে একটি খুব গুরুত্বপূর্ণ বিষয় স্পষ্ট করে নাও: সাধারণত{" "}
        <strong>&ldquo;বিদ্যুৎ ক্ষেত্র চুম্বকের ভেতর দিয়ে প্রবাহিত হয়&rdquo;</strong>{" "}
        বলে মনে করা হয়, কিন্তু আসলে ঘটনাটি অন্যরকম! সলিনয়েডের তারে বয়ে যাওয়া
        বিদ্যুৎ প্রবাহ তৈরি করে <strong>চৌম্বক বলরেখা (Magnetic Flux)</strong>{" "}
        — আর সেই চৌম্বক বলরেখাই সলিনয়েডের ভেতরে রাখা{" "}
        <strong>নরম লোহার দণ্ডের</strong> মধ্য দিয়ে খুব সহজেই প্রবেশ করে!
        লোহার ভেতরের ডোমেইনগুলো সাথে সাথে সারিবদ্ধ হয়ে বলরেখাগুলোকে শত শত গুণ
        ঘন করে তোলে, আর তাতেই তৈরি হয় শক্তিশালী <strong>তড়িৎচুম্বক</strong>!
      </>
    ),
    caption: "তারে প্রবাহ (I) ⇒ চৌম্বক বলরেখা লোহার ভেতর দিয়ে প্রবাহিত হয়ে ক্ষেত্রকে বহুগুণ বাড়ায় ✓",
  },
];

export function WireSolenoidFieldScrollStory() {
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

      const rings = root.querySelectorAll<SVGElement>(".wsf-flow");
      if (rings.length > 0) {
        tlRef.current = gsap.timeline({ repeat: -1 }).to(rings, {
          strokeDashoffset: -30,
          duration: 1.5,
          ease: "none",
        });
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
      data-wire-solenoid-field-story="true"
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
                GSAP অ্যানিমেশন · তার ও সলিনয়েডের ক্ষেত্র · {current.badge}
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
              aria-label="সোজা তারের বৃত্তাকার চৌম্বক ক্ষেত্র, ডান হাতের বুড়ো আঙুল নিয়ম এবং সলিনয়েড ও নরম লোহার মজ্জা"
            >
              {/* Steps 0 & 1: Straight vertical wire with concentric circular field lines */}
              {activeStep <= 1 ? (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    {activeStep === 0
                      ? "সোজা তারের চারপাশে সমকেন্দ্রিক বৃত্তাকার চৌম্বক বলরেখা"
                      : "ডান হাতের বুড়ো আঙুল ↑ (I) ⇒ বাঁকানো আঙুল ঘোরার দিক = B"}
                  </text>

                  {/* Concentric ellipses around vertical wire */}
                  <ellipse cx="235" cy="118" rx="52" ry="18" fill="none" stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="9 5" className="wsf-flow" />
                  <ellipse cx="235" cy="118" rx="96" ry="30" fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="9 5" className="wsf-flow" />
                  <ellipse cx="235" cy="118" rx="140" ry="42" fill="none" stroke="#0369a1" strokeWidth="1.5" strokeDasharray="8 6" className="wsf-flow" />

                  {/* Vertical current-carrying wire */}
                  <line x1="235" y1="42" x2="235" y2="188" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
                  {/* Upward arrow for I */}
                  <polygon points="235,38 227,54 243,54" fill="#fde047" />
                  <text x="262" y="54" fill="#fde047" fontSize="11.5" fontWeight="800">I ↑</text>

                  <text x="235" y="196" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">
                    {activeStep === 0
                      ? "তারের কাছে রেখা ঘন (শক্তিশালী) · দূরে পাতলা (দুর্বল)"
                      : "ডান হাতে ধরলে বলরেখা ওপর থেকে ঘড়ির কাঁটার বিপরীতে ঘোরে ✓"}
                  </text>
                </g>
              ) : (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    {activeStep === 2
                      ? "সলিনয়েড: তারের প্রতিটি পাকের ক্ষেত্র একত্রে যোগ হয়!"
                      : "নরম লোহার মজ্জা চৌম্বক বলরেখাকে শত শত গুণ ঘন করে!"}
                  </text>

                  {/* Outer closed field loops through solenoid */}
                  <ellipse cx="235" cy="114" rx="176" ry="62" fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="9 5" className="wsf-flow" />
                  <ellipse cx="235" cy="114" rx="148" ry="44" fill="none" stroke="#0284c7" strokeWidth="1.6" strokeDasharray="9 5" className="wsf-flow" />

                  {/* Soft iron core on Step 3 */}
                  {activeStep === 3 && (
                    <rect x="114" y="96" width="242" height="36" rx="6" fill="#334155" stroke="#4ade80" strokeWidth="2.4" />
                  )}

                  {/* Dense straight magnetic field lines inside solenoid */}
                  {[104, 114, 124].map((ly) => (
                    <line
                      key={ly}
                      x1="100"
                      y1={ly}
                      x2="370"
                      y2={ly}
                      stroke={activeStep === 3 ? "#4ade80" : "#7dd3fc"}
                      strokeWidth={activeStep === 3 ? "2.6" : "1.8"}
                      strokeDasharray="10 5"
                      className="wsf-flow"
                    />
                  ))}

                  {/* Solenoid copper coils */}
                  {[140, 170, 200, 230, 260, 290, 320].map((cx, i) => (
                    <ellipse key={i} cx={cx} cy="114" rx="11" ry="30" fill="none" stroke="#f59e0b" strokeWidth="3.4" />
                  ))}

                  {/* N & S labels */}
                  <text x="86" y="119" textAnchor="middle" fill="#93c5fd" fontSize="15" fontWeight="800">S</text>
                  <text x="384" y="119" textAnchor="middle" fill="#fda4af" fontSize="15" fontWeight="800">N</text>

                  <text x="235" y="198" textAnchor="middle" fill="#fde68a" fontSize="9.6" fontWeight="700">
                    {activeStep === 2
                      ? "সলিনয়েডের ভেতরে প্রায় সুষম ও শক্তিশালী চৌম্বক ক্ষেত্র (S → N)"
                      : "লোহার ভেতর দিয়ে চৌম্বক বলরেখা যায় → অত্যন্ত প্রবল তড়িৎচুম্বক ✓"}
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
