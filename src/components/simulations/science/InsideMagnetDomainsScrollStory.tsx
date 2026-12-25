"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface DomainStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: DomainStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "জুম-ইন: পরমাণু",
    title: "চুম্বকের ভেতর কী আছে? শুরুটা পরমাণুর ভেতরেই!",
    body: (
      <>
        একটি দণ্ডচুম্বককে লক্ষ কোটি গুণ বড় করে দেখলে ভেতরে কোনো &ldquo;চৌম্বক
        আঠা&rdquo; বা বিশেষ তরল নেই — আছে কেবল সাধারণ <strong>পরমাণু</strong>!
        প্রতিটি পরমাণুর নিউক্লিয়াসের চারপাশে ইলেকট্রনগুলো ঘোরে (কক্ষপথীয় গতি),
        এবং প্রতিটি ইলেকট্রনের নিজেরই একটি মৌলিক কোয়ান্টাম ধর্ম আছে, যাকে{" "}
        <strong>স্পিন (Spin)</strong> বলে।{" "}
        <em>
          (ছবিতে ঘূর্ণায়মান বলের মতো দেখানো হলেও বাস্তবে ইলেকট্রন স্পিন আক্ষরিক
          অর্থে বলের ঘূর্ণন নয় — এটি বোঝার জন্য একটি সরলীকৃত মডেল।)
        </em>
      </>
    ),
    caption: "ইলেকট্রনের স্পিন ও কক্ষপথীয় গতি প্রতিটি পরমাণুকে ক্ষুদ্র চুম্বকের মতো করে তোলে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ক্ষুদ্র চুম্বক",
    title: "প্রতিটি ইলেকট্রন যেন অকল্পনীয় ছোট্ট একটি চুম্বক!",
    body: (
      <>
        আমরা জানি চলমান বৈদ্যুতিক চার্জই চৌম্বক ক্ষেত্র তৈরি করে। তাই
        ইলেকট্রনের এই স্পিন ও কক্ষপথীয় গতির ফলে প্রতিটি পরমাণুর ভেতর তৈরি হয়
        একটি অতিক্ষুদ্র <strong>চৌম্বক ভ্রামক (Magnetic Moment)</strong> — যা
        অনেকটা অণুবীক্ষণিক একটি তীর বা ছোট্ট কম্পাসের কাঁটার মতো কাজ করে! তবে
        বেশিরভাগ পদার্থে জোড়ায় থাকা ইলেকট্রনের বিপরীত স্পিন একে অপরকে{" "}
        <strong>কাটাকাটি করে শূন্য</strong> করে দেয় — কিন্তু লোহা, নিকেল ও
        কোবাল্টে কয়েকটি অযুগ্ম ইলেকট্রন থাকায় সেই প্রভাবটা রয়ে যায়!
      </>
    ),
    caption: "লোহা, নিকেল ও কোবাল্টের পরমাণুতে অযুগ্ম ইলেকট্রন থাকায় নিট চৌম্বক প্রভাব থাকে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "চৌম্বক ডোমেইন",
    title: "কোটি কোটি পরমাণু মিলে তৈরি করে চৌম্বক ডোমেইন",
    body: (
      <>
        লোহা, নিকেল বা কোবাল্টের মতো{" "}
        <strong>ফেরোচৌম্বক (Ferromagnetic)</strong> পদার্থে পাশাপাশি থাকা কোটি
        কোটি পরমাণুর ক্ষুদ্র চুম্বকগুলো কোয়ান্টাম মিথস্ক্রিয়ার কারণে একই দিকে
        মুখ করে দল বেঁধে থাকে। এই একেকটি ছোট্ট দলবদ্ধ অঞ্চলকে বলে{" "}
        <strong>চৌম্বক ডোমেইন (Magnetic Domain)</strong>! প্রতিটি ডোমেইন নিজেই
        একটি অতি শক্তিশালী ক্ষুদ্র চুম্বক — যার নিজস্ব উত্তর ও দক্ষিণ মেরু আছে।
      </>
    ),
    caption: "একই দিকে সাজানো কোটি কোটি পরমাণুর ছোট্ট অঞ্চল = একটি চৌম্বক ডোমেইন।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সাধারণ লোহা",
    title: "সাধারণ লোহার পেরেক চুম্বক নয় কেন?",
    body: (
      <>
        তাহলে লোহার প্রতিটি ডোমেইন যদি নিজেই চুম্বক হয়, তবে একটি সাধারণ লোহার
        পেরেক চুম্বকের মতো আচরণ করে না কেন? কারণ সাধারণ অবস্থায় লোহার ভেতরের
        ডোমেইনগুলো <strong>সম্পূর্ণ এলোমেলো (Random)</strong> দিকে মুখ করে
        থাকে — একটা ডানে তো আরেকটা বামে, একটা ওপরে তো আরেকটা নিচে! ফলে সবার
        চৌম্বক প্রভাব পরস্পরের সাথে <strong>কাটাকাটি করে প্রায় শূন্য</strong> হয়ে
        যায় এবং বাইরে কোনো চৌম্বক ক্ষেত্র প্রকাশ পায় না।
      </>
    ),
    caption: "এলোমেলো ডোমেইন ⇒ সবার প্রভাব পরস্পরকে বাতিল করে (নিট চুম্বকত্ব ≈ ০)।",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "স্থায়ী চুম্বক ✓",
    title: "সব ডোমেইন একই দিকে সারিবদ্ধ হলেই তৈরি হয় চুম্বক!",
    body: (
      <>
        কিন্তু একটি <strong>স্থায়ী চুম্বকের</strong> ভেতরে এই সবগুলো ডোমেইনই
        (বা অধিকাংশই) <strong>একই দিকে সারিবদ্ধ (Aligned)</strong> হয়ে থাকে!
        তখন কোটি কোটি ক্ষুদ্র চুম্বকের শক্তি পরস্পরকে বাতিল না করে বরং{" "}
        <strong>একসাথে যোগ</strong> হয়ে যায় — ফলে পুরো বস্তুটিই বাইরে একটি
        শক্তিশালী <strong>উত্তর (N)</strong> ও <strong>দক্ষিণ (S)</strong>{" "}
        মেরুযুক্ত চুম্বক হিসেবে কাজ করে! ঠিক এই কারণেই চুম্বককে কেটে ফেললেও
        প্রতিটি টুকরোর ভেতরে সারিবদ্ধ ডোমেইনগুলো থেকেই যায় বলে প্রতি টুকরোই
        নতুন চুম্বক হয়ে যায়!
      </>
    ),
    caption: "সারিবদ্ধ ডোমেইন ⇒ সব শক্তি একসাথে যোগ হয়ে শক্তিশালী স্থায়ী চুম্বক ✓",
  },
];

// 6 domain tiles arranged in a 3x2 grid inside the material bar
const DOMAINS: Array<{ x: number; y: number; w: number; h: number; randAngle: number }> = [
  { x: 96, y: 74, w: 92, h: 48, randAngle: -35 },
  { x: 188, y: 74, w: 94, h: 48, randAngle: 145 },
  { x: 282, y: 74, w: 92, h: 48, randAngle: 68 },
  { x: 96, y: 122, w: 92, h: 48, randAngle: 205 },
  { x: 188, y: 122, w: 94, h: 48, randAngle: -108 },
  { x: 282, y: 122, w: 92, h: 48, randAngle: 12 },
];

export function InsideMagnetDomainsScrollStory() {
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

      if (activeStep === 0) {
        const electron = root.querySelector<SVGGElement>(".imd-electron");
        if (electron) {
          const sim = { a: 0 };
          tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
            a: Math.PI * 2,
            duration: 3.0,
            ease: "none",
            onUpdate: () => {
              const x = 235 + Math.cos(sim.a) * 70;
              const y = 114 + Math.sin(sim.a) * 34;
              electron.setAttribute(
                "transform",
                `translate(${x.toFixed(1)}, ${y.toFixed(1)})`
              );
            },
          });
        }
      } else if (activeStep === 4) {
        const arrows = root.querySelectorAll<SVGGElement>(".imd-dom-arrow");
        if (arrows.length > 0) {
          tlRef.current = gsap.timeline().to(arrows, {
            rotation: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: "power2.out",
          });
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
      data-inside-magnet-domains-story="true"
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
                GSAP অ্যানিমেশন · চুম্বকের ভেতর · {current.badge}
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
              aria-label="পরমাণুর ভেতরে ইলেকট্রন, চৌম্বক ডোমেইন এবং এলোমেলো বনাম সারিবদ্ধ ডোমেইনের তুলনা"
            >
              {/* Step 0: Atom with orbiting electron */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fde68a" fontSize="11.2" fontWeight="700">
                    পরমাণুর ভেতরে ইলেকট্রনের কক্ষপথীয় গতি ও স্পিন
                  </text>
                  <ellipse cx="235" cy="114" rx="70" ry="34" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 4" />
                  <circle cx="235" cy="114" r="16" fill="#e11d48" />
                  <text x="235" y="118" textAnchor="middle" fill="#fff" fontSize="9.6" fontWeight="800">নিউক্লিয়াস</text>
                  <g className="imd-electron" transform="translate(305, 114)">
                    <circle r="9" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.5" />
                    <text y="3.5" textAnchor="middle" fill="#082f49" fontSize="9" fontWeight="800">e⁻</text>
                  </g>
                  <text x="235" y="182" textAnchor="middle" fill="#cbd5e1" fontSize="9.6">
                    ইলেকট্রন স্পিন একটি কোয়ান্টাম ধর্ম (বলের ঘূর্ণন নয় — সরলীকৃত চিত্র)
                  </text>
                </g>
              )}

              {/* Step 1: Tiny atomic magnetic moments */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    অযুগ্ম ইলেকট্রন থাকায় প্রতিটি পরমাণুই ক্ষুদ্র চুম্বক!
                  </text>
                  {[125, 235, 345].map((cx, i) => (
                    <g key={i} transform={`translate(${cx}, 112)`}>
                      <circle r="38" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                      <line x1="-22" y1="0" x2="18" y2="0" stroke="#fb7185" strokeWidth="5" strokeLinecap="round" />
                      <polygon points="24,0 12,-9 12,9" fill="#fb7185" />
                      <text x="-18" y="24" fill="#93c5fd" fontSize="10" fontWeight="800">S</text>
                      <text x="12" y="24" fill="#fda4af" fontSize="10" fontWeight="800">N</text>
                    </g>
                  ))}
                  <text x="235" y="182" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">
                    লোহা, নিকেল ও কোবাল্টের পরমাণুতে নিট চৌম্বক ভ্রামক থাকে ✓
                  </text>
                </g>
              )}

              {/* Step 2, 3, 4: Domains view */}
              {activeStep >= 2 && (
                <g>
                  <text
                    x="235"
                    y="28"
                    textAnchor="middle"
                    fill={activeStep === 4 ? "#86efac" : activeStep === 3 ? "#fca5a5" : "#fde68a"}
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    {activeStep === 2 && "চৌম্বক ডোমেইন: কোটি কোটি পরমাণুর দলবদ্ধ অঞ্চল"}
                    {activeStep === 3 && "সাধারণ লোহা: এলোমেলো ডোমেইন → নিট প্রভাব ≈ ০!"}
                    {activeStep === 4 && "স্থায়ী চুম্বক: সব ডোমেইন একদিকে সারিবদ্ধ ✓"}
                  </text>

                  {/* Outer material bar */}
                  <rect
                    x="92"
                    y="70"
                    width="286"
                    height="104"
                    rx="8"
                    fill="#0f172a"
                    stroke={activeStep === 4 ? "#4ade80" : "#94a3b8"}
                    strokeWidth="2.8"
                  />

                  {/* Domain boxes & arrows */}
                  {DOMAINS.map((d, i) => {
                    const cx = d.x + d.w / 2;
                    const cy = d.y + d.h / 2;
                    const angle = activeStep === 4 ? 0 : activeStep === 2 ? (i % 2 === 0 ? 0 : 12) : d.randAngle;
                    return (
                      <g key={i}>
                        <rect
                          x={d.x}
                          y={d.y}
                          width={d.w}
                          height={d.h}
                          fill={activeStep === 4 ? "#064e3b" : "#1e293b"}
                          stroke="#475569"
                          strokeWidth="1.5"
                        />
                        <g
                          className="imd-dom-arrow"
                          transform={`translate(${cx}, ${cy}) rotate(${angle})`}
                        >
                          <line x1="-22" y1="0" x2="14" y2="0" stroke={activeStep === 4 ? "#4ade80" : "#fb7185"} strokeWidth="4.5" strokeLinecap="round" />
                          <polygon points="24,0 10,-9 10,9" fill={activeStep === 4 ? "#4ade80" : "#fb7185"} />
                        </g>
                      </g>
                    );
                  })}

                  {/* End Pole labels when aligned */}
                  {activeStep === 4 && (
                    <>
                      <rect x="44" y="96" width="44" height="52" rx="6" fill="#2563eb" />
                      <text x="66" y="128" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">S</text>
                      <rect x="382" y="96" width="44" height="52" rx="6" fill="#e11d48" />
                      <text x="404" y="128" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="800">N</text>
                    </>
                  )}

                  <text x="235" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                    {activeStep === 2 && "প্রতিটি বাক্স একেকটি ডোমেইন (ভেতরে সব পরমাণু একই দিকে)"}
                    {activeStep === 3 && "সবার দিক আলাদা ⇒ পরস্পরকে বাতিল করে (সাধারণ লোহা)"}
                    {activeStep === 4 && "সব ডোমেইনের শক্তি একসাথে যোগ হয়ে শক্তিশালী চুম্বক ক্ষেত্র গড়ে ✓"}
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
