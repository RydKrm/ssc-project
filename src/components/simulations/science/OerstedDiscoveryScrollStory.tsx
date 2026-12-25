"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface OerstedStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: OerstedStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "১৮২০ সালের পরীক্ষা",
    title: "সুইচ অফ: তারে প্রবাহ নেই, কম্পাসের কাঁটা স্থির",
    body: (
      <>
        বহুদিন ধরে মানুষ ভাবত <strong>বিদ্যুৎ</strong> আর{" "}
        <strong>চুম্বকত্ব</strong> সম্পূর্ণ আলাদা দুটি বিষয়! কিন্তু ১৮২০ সালে
        ডেনমার্কের বিজ্ঞানী <strong>হ্যান্স ক্রিশ্চিয়ান অয়েরস্টেড</strong>{" "}
        ক্লাসে একটি সাধারণ পরীক্ষা করার সময় অবিশ্বাস্য একটি দৃশ্য দেখলেন। একটি
        তামার তারের ঠিক নিচে একটি কম্পাস রাখা ছিল — সুইচ যখন{" "}
        <strong>অফ (I = 0)</strong>, তখন কম্পাসের কাঁটাটি শান্তভাবে পৃথিবীর
        উত্তর-দক্ষিণ দিকেই দাঁড়িয়ে আছে।
      </>
    ),
    caption: "তারে বিদ্যুৎ প্রবাহ না থাকলে (I = 0) কম্পাসের কাঁটা স্বাভাবিক উত্তর-দক্ষিণ দিকে থাকে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চমকে যাওয়ার মুহূর্ত!",
    title: "সুইচ অন করতেই কোনো চুম্বক ছাড়াই কম্পাস ঘুরে গেল!",
    body: (
      <>
        যে মুহূর্তে তিনি সুইচ <strong>অন</strong> করে তারের ভেতর দিয়ে বিদ্যুৎ
        পাঠালেন, কোনো স্থায়ী চুম্বক কাছাকাছি না থাকা সত্ত্বেও নিচের কম্পাসের
        কাঁটাটি হঠাৎ করে <strong>একদিকে বেঁকে ঘুরে গেল</strong>! যেহেতু একটি
        কম্পাস কেবল <strong>চৌম্বক ক্ষেত্রের</strong> প্রভাবেই ঘুরে যেতে পারে,
        তাই এটিই প্রমাণ করল: <strong>বিদ্যুৎ প্রবাহিত হলেই তারের চারপাশে
        একটি চৌম্বক ক্ষেত্র তৈরি হয়!</strong>
      </>
    ),
    caption: "তারে বিদ্যুৎ প্রবাহ (I) ⇒ চারপাশে চৌম্বক ক্ষেত্র ⇒ কম্পাসের কাঁটা ঘুরে যায় ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "দিক উল্টালে!",
    title: "প্রবাহের দিক উল্টালে কম্পাসের কাঁটাও উল্টো দিকে ঘোরে!",
    body: (
      <>
        অয়েরস্টেড আরও পরীক্ষা করে দেখলেন — ব্যাটারির ধনাত্মক (<strong>+</strong>)
        ও ঋণাত্মক (<strong>−</strong>) প্রান্ত উল্টে দিয়ে তারের ভেতর প্রবাহের
        দিক পরিবর্তন করলেই কম্পাসের কাঁটাটি ঠিক <strong>বিপরীত দিকে</strong>{" "}
        বেঁকে যায়! আর বিদ্যুৎ প্রবাহের মান (<strong>I</strong>) যত বাড়ানো হয়,
        চৌম্বক ক্ষেত্রটি তত বেশি শক্তিশালী হয় এবং কাঁটাটিও তত বেশি কোণে ঘুরে যায়।
      </>
    ),
    caption: "প্রবাহের দিক উল্টালে চৌম্বক ক্ষেত্রের দিকও উল্টে যায়!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "মূল সত্য",
    title: "স্থির চার্জ নয় — চলমান চার্জই তৈরি করে চৌম্বক ক্ষেত্র!",
    body: (
      <>
        এখান থেকেই বিদ্যুৎ ও চুম্বকের গভীর সম্পর্কটি পরিষ্কার হয়ে গেল। একটি{" "}
        <strong>স্থির চার্জ</strong> তার চারপাশে কেবল{" "}
        <strong>তড়িৎ ক্ষেত্র (Electric Field)</strong> তৈরি করে — কোনো চৌম্বক
        ক্ষেত্র নয়! কিন্তু সেই চার্জ যখনই <strong>চলতে শুরু করে</strong>{" "}
        (অর্থাৎ তড়িৎপ্রবাহ তৈরি হয়), তখন সেটি একই সাথে{" "}
        <strong>তড়িৎ ক্ষেত্র</strong> ও <strong>চৌম্বক ক্ষেত্র</strong> উভয়ই
        সৃষ্টি করে!
      </>
    ),
    caption: "স্থির চার্জ ⇒ শুধু তড়িৎ ক্ষেত্র · চলমান চার্জ ⇒ তড়িৎ ও চৌম্বক উভয় ক্ষেত্র ✓",
  },
];

export function OerstedDiscoveryScrollStory() {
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

      const needle = root.querySelector<SVGGElement>(".oe-needle");
      const dots = root.querySelectorAll<SVGGElement>(".oe-dot");
      const tl = gsap.timeline();

      if (needle) {
        const targetRot = activeStep === 1 ? 42 : activeStep === 2 ? -42 : 0;
        tl.to(needle, {
          rotation: targetRot,
          svgOrigin: "235 144",
          duration: 0.75,
          ease: "power2.out",
        }, 0);
      }

      if ((activeStep === 1 || activeStep === 2) && dots.length > 0) {
        const sim = { t: 0 };
        const dir = activeStep === 1 ? 1 : -1;
        gsap.to(sim, {
          t: 1,
          duration: 1.9,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = dir === 1 ? 68 + p * 334 : 402 - p * 334;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, 78)`);
            });
          },
        });
      }

      tlRef.current = tl;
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
      data-oersted-discovery-story="true"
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
                GSAP অ্যানিমেশন · অয়েরস্টেডের পরীক্ষা · {current.badge}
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
              aria-label="অয়েরস্টেডের পরীক্ষা: তামার তারে বিদ্যুৎ পাঠালে নিচের কম্পাসের কাঁটা ঘুরে যাওয়া এবং দিক উল্টালে উল্টো দিকে ঘোরা"
            >
              {activeStep < 3 ? (
                <g>
                  <text
                    x="235"
                    y="26"
                    textAnchor="middle"
                    fill={activeStep === 0 ? "#cbd5e1" : "#fde68a"}
                    fontSize="11.2"
                    fontWeight="700"
                  >
                    {activeStep === 0 && "সুইচ অফ (I = ০): কম্পাসের কাঁটা শান্ত ও সোজা"}
                    {activeStep === 1 && "প্রবাহ ডানদিকে (I →): কম্পাসের কাঁটা ডানদিকে বেঁকে গেছে!"}
                    {activeStep === 2 && "প্রবাহ উল্টো (← I): কম্পাসের কাঁটা উল্টো দিকে বেঁকেছে!"}
                  </text>

                  {/* Overhead copper wire */}
                  <rect
                    x="56"
                    y="68"
                    width="358"
                    height="20"
                    rx="10"
                    fill="#1e293b"
                    stroke={activeStep === 0 ? "#64748b" : "#f59e0b"}
                    strokeWidth="2.4"
                  />
                  <text x="235" y="57" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                    {activeStep === 0 ? "তামার তার (প্রবাহ বন্ধ)" : activeStep === 1 ? "প্রথাগত প্রবাহ (I): বাম → ডান" : "প্রথাগত প্রবাহ (I): ডান → বাম"}
                  </text>

                  {/* Moving current dots */}
                  {(activeStep === 1 || activeStep === 2) &&
                    [0, 1, 2, 3].map((i) => (
                      <g key={i} className="oe-dot">
                        <circle r="5.5" fill="#38bdf8" />
                        <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">+</text>
                      </g>
                    ))}

                  {/* Compass directly beneath wire */}
                  <circle cx="235" cy="144" r="46" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
                  <text x="235" y="111" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="700">N</text>
                  <text x="235" y="183" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="700">S</text>
                  <g className="oe-needle">
                    <polygon points="235,112 227,144 243,144" fill="#fb7185" />
                    <polygon points="235,176 227,144 243,144" fill="#38bdf8" />
                    <circle cx="235" cy="144" r="4.5" fill="#fde047" />
                  </g>

                  <text x="235" y="208" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontWeight="700">
                    {activeStep === 0 ? "কোনো চৌম্বক ক্ষেত্র নেই" : "তারের চারপাশে সৃষ্ট চৌম্বক ক্ষেত্র কাঁটাটিকে ঘোরাচ্ছে ✓"}
                  </text>
                </g>
              ) : (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#a7f3d0" fontSize="11.2" fontWeight="700">
                    স্থির চার্জ বনাম চলমান চার্জ
                  </text>
                  <rect x="26" y="54" width="198" height="134" rx="12" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />
                  <text x="125" y="82" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="800">স্থির চার্জ (I = 0)</text>
                  <circle cx="125" cy="122" r="14" fill="#fb7185" />
                  <text x="125" y="127" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">+</text>
                  <text x="125" y="160" textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="700">শুধু তড়িৎ ক্ষেত্র (E)</text>
                  <text x="125" y="177" textAnchor="middle" fill="#94a3b8" fontSize="9.2">চৌম্বক ক্ষেত্র নেই</text>

                  <rect x="246" y="54" width="198" height="134" rx="12" fill="#064e3b" stroke="#34d399" strokeWidth="2.4" />
                  <text x="345" y="82" textAnchor="middle" fill="#6ee7b7" fontSize="12" fontWeight="800">চলমান চার্জ (I &gt; 0)</text>
                  <circle cx="345" cy="122" r="14" fill="#38bdf8" />
                  <text x="345" y="127" textAnchor="middle" fill="#082f49" fontSize="13" fontWeight="800">e⁻</text>
                  <text x="345" y="160" textAnchor="middle" fill="#fde047" fontSize="10.2" fontWeight="700">তড়িৎ ক্ষেত্র (E) +</text>
                  <text x="345" y="177" textAnchor="middle" fill="#a7f3d0" fontSize="10.2" fontWeight="700">চৌম্বক ক্ষেত্র (B) ✓</text>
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
