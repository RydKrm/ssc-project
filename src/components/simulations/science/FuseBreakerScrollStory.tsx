"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface FbStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: FbStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "স্বাভাবিক প্রবাহ",
    title: "স্বাভাবিক অবস্থায় নিরাপদ প্রবাহ (যেমন ৫ A) চলে",
    body: (
      <>
        আমাদের বাসাবাড়ির প্রতিটি লাইন একটি নির্দিষ্ট সীমার (যেমন{" "}
        <span className="font-mono text-[0.92em]">10 A</span>) বিদ্যুৎ বহনের
        জন্য তৈরি। স্বাভাবিক অবস্থায় যখন নিরাপদ মাত্রার বিদ্যুৎ (যেমন{" "}
        <span className="font-mono text-[0.92em]">5 A</span>) প্রবাহিত হয়,
        তখন তার ঠান্ডা থাকে এবং ঘরের সব লাইট, ফ্যান ও যন্ত্রপাতি কোনো সমস্যা
        ছাড়াই সুন্দরভাবে চলে।
      </>
    ),
    caption: "নিরাপদ প্রবাহ (৫ A < ১০ A) ⇒ সব যন্ত্র স্বাভাবিকভাবে চালু থাকে ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "ফিউজের কাজ",
    title: "অতিরিক্ত প্রবাহ এলেই ফিউজের সরু তার গলে ছিঁড়ে যায়!",
    body: (
      <>
        <strong>ফিউজ (Fuse)</strong> হলো নির্দিষ্ট নিম্ন গলনাঙ্কের খুব সরু একটি
        ধাতব তার (সাধারণত টিন ও সিসার সংকর), যা সবসময়{" "}
        <strong>লাইভ তারে শ্রেণি সংযোগে</strong> বসানো থাকে। কোনো কারণে
        ওভারলোড বা শর্ট সার্কিটে হঠাৎ অতিরিক্ত প্রবাহ (যেমন{" "}
        <span className="font-mono text-[0.92em]">25 A</span>) শুরু হলে এই সরু
        তারটি সবার আগে প্রচণ্ড গরম হয়ে <strong>গলে ছিঁড়ে যায়</strong> — ফলে
        বর্তনী বিচ্ছিন্ন হয়ে প্রবাহ <span className="font-mono text-[0.92em]">0 A</span>{" "}
        হয়ে যায় এবং ঘরবাড়ি আগুন থেকে বেঁচে যায়!{" "}
        <em>(একবার পুড়ে গেলে নতুন ফিউজ তার লাগাতে হয়।)</em>
      </>
    ),
    caption: "অতিরিক্ত প্রবাহ (২৫ A) ⇒ ফিউজ গলে বিচ্ছিন্ন ⇒ আগুন প্রতিরোধ ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সার্কিট ব্রেকার (MCB)",
    title: "সার্কিট ব্রেকার নিজে থেকেই সুইচ ট্রিপ করে বন্ধ করে দেয়!",
    body: (
      <>
        আজকালকার বাসাবাড়িতে ফিউজের বদলে বেশি ব্যবহৃত হয় আধুনিক{" "}
        <strong>সার্কিট ব্রেকার (MCB)</strong>। এটি একটি স্বয়ংক্রিয় সুইচ!
        ওভারলোড বা শর্ট সার্কিট হলে ভেতরের তড়িৎচুম্বকীয় ব্যবস্থা সুইচটিকে
        মুহূর্তেই <strong>ট্রিপ করে বন্ধ (OFF)</strong> করে দেয়। এতে কোনো তার
        গলে নষ্ট হয় না — তাই ত্রুটি ঠিক করার পর শুধু সুইচটি আবার হাত দিয়ে তুলে
        দিলেই বিদ্যুৎ সংযোগ ফিরে আসে!
      </>
    ),
    caption: "MCB অতিরিক্ত প্রবাহে ট্রিপ করে অফ হয় — পরে আবার অন করা যায় ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "এক নজরে তুলনা",
    title: "দুটিই সবসময় লাইভ তারে শ্রেণিতে লাগাতে হয়!",
    body: (
      <>
        ফিউজ হোক বা সার্কিট ব্রেকার — দুটিকেই সবসময়{" "}
        <strong>লাইভ তারে (Live Wire)</strong> এবং মূল সার্কিটের{" "}
        <strong>শ্রেণিতে (Series)</strong> যুক্ত করতে হয়। ফিউজ দামে সস্তা হলেও
        একবার কাটলে বদলাতে হয়; আর সার্কিট ব্রেকার একটু দামি হলেও অনেক বেশি
        নিরাপদ, দ্রুত কাজ করে এবং বারবার ব্যবহার করা যায়!
      </>
    ),
    caption: "ফিউজ (বদলাতে হয়) বনাম সার্কিট ব্রেকার (রিসেট করা যায়) — দুটিই জীবন বাঁচায় ✓",
  },
];

export function FuseBreakerScrollStory() {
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
        const dots = root.querySelectorAll<SVGGElement>(".fbs-dot");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 2.3,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = 66 + p * 338;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, 112)`);
            });
          },
        });
      } else if (activeStep === 1 || activeStep === 2) {
        const alert = root.querySelector<SVGElement>(".fbs-alert");
        if (alert) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            alert,
            { opacity: 0.3 },
            { opacity: 1, duration: 0.5, ease: "sine.inOut" }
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
      data-fuse-breaker-story="true"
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
                অ্যানিমেশন · ফিউজ ও সার্কিট ব্রেকার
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

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 220"
              className="h-auto w-full"
              role="img"
              aria-label="ফিউজ ও সার্কিট ব্রেকার কীভাবে অতিরিক্ত প্রবাহে বর্তনী বিচ্ছিন্ন করে আগুন ঠেকায়"
            >
              <text
                x="235"
                y="26"
                textAnchor="middle"
                fill={activeStep === 0 ? "#86efac" : activeStep === 3 ? "#bae6fd" : "#fca5a5"}
                fontSize="11.2"
                fontWeight="700"
              >
                {activeStep === 0 && "স্বাভাবিক প্রবাহ (৫ A): নিরাপদে বিদ্যুৎ চলছে ✓"}
                {activeStep === 1 && "অতিরিক্ত প্রবাহ (২৫ A) ⇒ ফিউজ তার গলে ছিঁড়ে যায়!"}
                {activeStep === 2 && "অতিরিক্ত প্রবাহ (২৫ A) ⇒ সার্কিট ব্রেকার ট্রিপ করে অফ!"}
                {activeStep === 3 && "ফিউজ বনাম সার্কিট ব্রেকার (MCB)"}
              </text>

              {activeStep < 3 ? (
                <g>
                  <line x1="36" y1="112" x2="176" y2="112" stroke="#64748b" strokeWidth="4" />
                  <line x1="294" y1="112" x2="434" y2="112" stroke="#64748b" strokeWidth="4" />

                  <rect x="18" y="92" width="46" height="40" rx="8" fill="#1e293b" stroke="#fb7185" strokeWidth="2" />
                  <text x="41" y="110" textAnchor="middle" fill="#fda4af" fontSize="9.2" fontWeight="700">লাইভ</text>
                  <text x="41" y="123" textAnchor="middle" fill="#fecdd3" fontSize="8.2">২২০ V</text>

                  <rect x="406" y="92" width="46" height="40" rx="8" fill="#1e293b" stroke={activeStep === 0 ? "#34d399" : "#64748b"} strokeWidth="2" />
                  <text x="429" y="110" textAnchor="middle" fill={activeStep === 0 ? "#6ee7b7" : "#94a3b8"} fontSize="9.2" fontWeight="700">যন্ত্র</text>
                  <text x="429" y="123" textAnchor="middle" fill={activeStep === 0 ? "#a7f3d0" : "#64748b"} fontSize="8">
                    {activeStep === 0 ? "চালু" : "নিরাপদ"}
                  </text>

                  <rect
                    x="176"
                    y="70"
                    width="118"
                    height="84"
                    rx="12"
                    fill="#1e293b"
                    stroke={activeStep === 0 ? "#34d399" : "#fb7185"}
                    strokeWidth="2.6"
                  />

                  {activeStep === 0 && (
                    <g>
                      <path d="M 186 112 Q 210 98 235 112 Q 260 126 284 112" fill="none" stroke="#fde047" strokeWidth="3.2" />
                      {[0, 1, 2, 3, 4].map((i) => (
                        <g key={i} className="fbs-dot">
                          <circle r="5.5" fill="#38bdf8" />
                          <text y="3" textAnchor="middle" fill="#082f49" fontSize="8.5" fontWeight="800">+</text>
                        </g>
                      ))}
                      <text x="235" y="182" textAnchor="middle" fill="#86efac" fontSize="10.2" fontWeight="700">
                        প্রবাহ ৫ A &lt; সীমা ১০ A → ফিউজ অক্ষত ✓
                      </text>
                    </g>
                  )}

                  {activeStep === 1 && (
                    <g>
                      <path d="M 186 112 Q 204 100 214 118" fill="none" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
                      <path d="M 284 112 Q 266 124 256 106" fill="none" stroke="#ef4444" strokeWidth="3.4" strokeLinecap="round" />
                      <circle cx="235" cy="112" r="11" fill="#ef4444" fillOpacity="0.4" className="fbs-alert" />
                      <text x="235" y="140" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontWeight="800">
                        তার গলে বিচ্ছিন্ন!
                      </text>
                      <text x="235" y="182" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
                        প্রবাহ ০ A → আগুন প্রতিরোধ ✓ (নতুন ফিউজ লাগাতে হবে)
                      </text>
                    </g>
                  )}

                  {activeStep === 2 && (
                    <g>
                      <circle cx="196" cy="112" r="5" fill="#cbd5e1" />
                      <circle cx="274" cy="112" r="5" fill="#cbd5e1" />
                      <line x1="196" y1="112" x2="256" y2="80" stroke="#fb7185" strokeWidth="4.6" strokeLinecap="round" />
                      <text x="235" y="140" textAnchor="middle" fill="#fca5a5" fontSize="9.8" fontWeight="800" className="fbs-alert">
                        সুইচ ট্রিপ করে অফ!
                      </text>
                      <text x="235" y="182" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
                        প্রবাহ ০ A → সমস্যা ঠিক করে পুনরায় অন করা যাবে ✓
                      </text>
                    </g>
                  )}
                </g>
              ) : (
                <g>
                  <rect x="26" y="54" width="198" height="136" rx="12" fill="#1e293b" stroke="#fde047" strokeWidth="2.2" />
                  <text x="125" y="80" textAnchor="middle" fill="#fde047" fontSize="12" fontWeight="800">ফিউজ (Fuse)</text>
                  <text x="125" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10">• দামে সস্তা ও সহজ</text>
                  <text x="125" y="132" textAnchor="middle" fill="#fca5a5" fontSize="10">• একবার গললে বদলাতে হয়</text>
                  <text x="125" y="156" textAnchor="middle" fill="#86efac" fontSize="10">• লাইভ তারে শ্রেণিতে থাকে</text>

                  <rect x="246" y="54" width="198" height="136" rx="12" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="345" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="12" fontWeight="800">সার্কিট ব্রেকার (MCB)</text>
                  <text x="345" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="10">• স্বয়ংক্রিয় ও খুব দ্রুত</text>
                  <text x="345" y="132" textAnchor="middle" fill="#86efac" fontSize="10">• বারবার রিসেট করে চালু হয়</text>
                  <text x="345" y="156" textAnchor="middle" fill="#86efac" fontSize="10">• লাইভ তারে শ্রেণিতে থাকে</text>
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
