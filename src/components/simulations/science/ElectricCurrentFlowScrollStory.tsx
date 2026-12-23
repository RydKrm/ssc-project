"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface CurrentStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: CurrentStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "বিপরীত চার্জের বস্তু",
    title: "দুটি বিপরীতধর্মী চার্জযুক্ত বস্তু: এখনো কোনো প্রবাহ নেই",
    body: (
      <>
        ধরো আমাদের কাছে দুটি ধাতব গোলক আছে। বাম পাশের <strong>গোলক A</strong>-তে
        প্রচুর অতিরিক্ত ইলেকট্রন জমে থাকায় এটি <strong>ঋণাত্মক (−) চার্জযুক্ত</strong>{" "}
        (নিম্ন বিভব), আর ডান পাশের <strong>গোলক B</strong>-তে ইলেকট্রনের ঘাটতি
        থাকায় এটি <strong>ধনাত্মক (+) চার্জযুক্ত</strong> (উচ্চ বিভব)। কিন্তু
        মাঝখানে কোনো তার না থাকায় ফাঁকা বাতাস অন্তরক হিসেবে কাজ করে — তাই
        ইলেকট্রনগুলো চাইলেও A থেকে B-তে যেতে পারে না এবং কোনো বিদ্যুৎ প্রবাহ
        ঘটে না।
      </>
    ),
    caption: "মাঝখানে পরিবাহী পথ না থাকায় চার্জের আদান-প্রদান বন্ধ থাকে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "পরিবাহী তার সংযোগ",
    title: "তামার তার দিয়ে জুড়ে দিলেই চার্জ চলাচল শুরু হয়!",
    body: (
      <>
        এবার গোলক A ও B-এর মাঝে একটি <strong>ধাতব পরিবাহী তার</strong> (যেমন
        তামার তার) যুক্ত করে দেওয়া হলো। ধাতুর ভেতরে প্রচুর{" "}
        <strong>মুক্ত ইলেকট্রন</strong> থাকে। তার যুক্ত হওয়ার সাথে সাথেই গোলক
        A-এর অতিরিক্ত ইলেকট্রনগুলো একে অপরের বিকর্ষণ এবং গোলক B-এর ধনাত্মক (+)
        চার্জের আকর্ষণে তারের ভেতর দিয়ে <strong>A থেকে B-এর দিকে</strong> ছুটে
        চলতে শুরু করে!
      </>
    ),
    caption: "পরিবাহী তার পেলেই অতিরিক্ত ইলেকট্রন (−) থেকে (+) গোলকের দিকে ছোটে →",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বিদ্যুৎ প্রবাহ (I)",
    title: "চার্জের এই একমুখী প্রবাহই হলো বিদ্যুৎ প্রবাহ!",
    body: (
      <>
        কোনো পরিবাহীর মধ্য দিয়ে চার্জের এই ধারাবাহিক চলাচলকেই আমরা{" "}
        <strong>বিদ্যুৎ প্রবাহ বা তড়িৎ প্রবাহ (Electric Current)</strong> বলি।
        বিজ্ঞানে এর মান মাপা হয় এক সেকেন্ডে পরিবাহীর কোনো প্রস্থচ্ছেদের ভেতর
        দিয়ে কতটা চার্জ (<span className="font-mono text-[0.92em]">Q</span>) পার
        হয়ে গেল তা দিয়ে — অর্থাৎ{" "}
        <span className="font-mono text-[0.92em]">I = Q / t</span>। এর এসআই একক{" "}
        <strong>অ্যাম্পিয়ার (A)</strong>, যেখানে{" "}
        <span className="font-mono text-[0.92em]">1 A = 1 C/s</span> (প্রতি
        সেকেন্ডে ১ কুলম্ব চার্জ প্রবাহিত হওয়া)!
      </>
    ),
    caption: "I = Q / t — প্রতি সেকেন্ডে ১ C চার্জ প্রবাহিত হলে প্রবাহমাত্রা ১ অ্যাম্পিয়ার (1 A) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "প্রবাহ থেমে যাওয়া",
    title: "বিভব সমান হয়ে গেলে চার্জ প্রবাহ থেমে যায়!",
    body: (
      <>
        A থেকে B-তে ইলেকট্রন যেতে যেতে একসময় দুটি গোলকের চার্জ ও{" "}
        <strong>বিভব সমান</strong> হয়ে যায় (উভয়ই নিরপেক্ষ)। তখন তাদের মধ্যে আর
        কোনো বিভব পার্থক্য থাকে না — তাই আকর্ষণ বা বিকর্ষণের ঠেলাও শেষ হয়ে যায়
        এবং <strong>বিদ্যুৎ প্রবাহ মুহূর্তেই থেমে যায়!</strong> ঠিক এই কারণেই
        একটি বাল্ব বা ফ্যানকে লাগাতার চালাতে শুধু দুটি চার্জিত গোলক যথেষ্ট নয়;
        আমাদের এমন একটি উৎস দরকার, যা এই বিভব পার্থক্যটি সবসময় ধরে রাখবে!
      </>
    ),
    caption: "বিভব সমান (ΔV = 0) ⇒ ইলেকট্রন চলাচল বন্ধ ⇒ প্রবাহ থেমে যায়!",
  },
];

export function ElectricCurrentFlowScrollStory() {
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

      if (activeStep === 1 || activeStep === 2) {
        const dots = root.querySelectorAll<SVGGElement>(".ecf-electron");
        const sim = { t: 0 };
        const dur = activeStep === 2 ? 1.8 : 2.5;
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: dur,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const x = 136 + p * 198;
              const y = 114;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y})`);
            });
          },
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
      data-electric-current-flow-story="true"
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
                অ্যানিমেশন · বিদ্যুৎ প্রবাহ কীভাবে হয়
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
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="দুটি বিপরীতধর্মী চার্জযুক্ত গোলকের মাঝে পরিবাহী তার জুড়ে দিলে কীভাবে বিদ্যুৎ প্রবাহ হয় এবং বিভব সমান হলে থেমে যায়"
            >
              {/* Top headline */}
              <text
                x="235"
                y="26"
                textAnchor="middle"
                fill={activeStep === 3 ? "#fde68a" : "#bae6fd"}
                fontSize="11.4"
                fontWeight="700"
              >
                {activeStep === 0 && "কোনো তার নেই → ইলেকট্রন পার হতে পারে না"}
                {activeStep === 1 && "তার যুক্ত → ইলেকট্রন (−) থেকে (+) গোলকে ছুটে চলছে"}
                {activeStep === 2 && "I = Q / t (১ সেকেন্ডে ১ C প্রবাহিত = ১ A)"}
                {activeStep === 3 && "বিভব সমান (ΔV = 0) → বিদ্যুৎ প্রবাহ থেমে গেছে!"}
              </text>

              {/* Connecting copper wire (steps 1, 2, 3) */}
              {activeStep >= 1 && (
                <g>
                  <rect
                    x="130"
                    y="102"
                    width="210"
                    height="24"
                    rx="12"
                    fill="#1e293b"
                    stroke={activeStep === 2 ? "#38bdf8" : "#f59e0b"}
                    strokeWidth="2.5"
                  />
                  <text
                    x="235"
                    y="150"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="10"
                    fontWeight="600"
                  >
                    তামার পরিবাহী তার
                  </text>
                </g>
              )}

              {/* Air gap label on step 0 */}
              {activeStep === 0 && (
                <g>
                  <line
                    x1="146"
                    y1="114"
                    x2="324"
                    y2="114"
                    stroke="#475569"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <text
                    x="235"
                    y="104"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="10"
                    fontWeight="700"
                  >
                    অন্তরক বাতাস (কোনো পথ নেই)
                  </text>
                </g>
              )}

              {/* Sphere A (Negative -> Neutral) */}
              <circle
                cx="96"
                cy="114"
                r="42"
                fill={activeStep === 3 ? "#334155" : "#0c4a6e"}
                stroke={activeStep === 3 ? "#94a3b8" : "#38bdf8"}
                strokeWidth="3"
              />
              <text x="96" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="800">
                গোলক A
              </text>
              <text
                x="96"
                y="128"
                textAnchor="middle"
                fill={activeStep === 3 ? "#cbd5e1" : "#38bdf8"}
                fontSize={activeStep === 3 ? "10.5" : "13"}
                fontWeight="800"
              >
                {activeStep === 3 ? "নিরপেক্ষ (0)" : "− − − −"}
              </text>
              <text x="96" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontWeight="700">
                {activeStep === 3 ? "বিভব: V" : "নিম্ন বিভব (বেশি e⁻)"}
              </text>

              {/* Sphere B (Positive -> Neutral) */}
              <circle
                cx="374"
                cy="114"
                r="42"
                fill={activeStep === 3 ? "#334155" : "#4c0519"}
                stroke={activeStep === 3 ? "#94a3b8" : "#fb7185"}
                strokeWidth="3"
              />
              <text x="374" y="108" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="800">
                গোলক B
              </text>
              <text
                x="374"
                y="128"
                textAnchor="middle"
                fill={activeStep === 3 ? "#cbd5e1" : "#fb7185"}
                fontSize={activeStep === 3 ? "10.5" : "13"}
                fontWeight="800"
              >
                {activeStep === 3 ? "নিরপেক্ষ (0)" : "+ + + +"}
              </text>
              <text x="374" y="176" textAnchor="middle" fill="#94a3b8" fontSize="9.8" fontWeight="700">
                {activeStep === 3 ? "বিভব: V (সমান!)" : "উচ্চ বিভব (কম e⁻)"}
              </text>

              {/* Cross-section marker on Step 2 */}
              {activeStep === 2 && (
                <g>
                  <line
                    x1="235"
                    y1="80"
                    x2="235"
                    y2="132"
                    stroke="#fde047"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                  <text
                    x="235"
                    y="72"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="10"
                    fontWeight="700"
                  >
                    প্রস্থচ্ছেদ (Q চার্জ / t সেকেন্ড)
                  </text>
                </g>
              )}

              {/* Moving electrons inside wire (steps 1 & 2) */}
              {(activeStep === 1 || activeStep === 2) &&
                [0, 1, 2, 3, 4].map((i) => (
                  <g key={i} className="ecf-electron">
                    <circle r="7" fill="#38bdf8" />
                    <text
                      y="3.5"
                      textAnchor="middle"
                      fill="#082f49"
                      fontSize="10"
                      fontWeight="800"
                    >
                      −
                    </text>
                  </g>
                ))}

              {/* Bottom summary badge on step 3 */}
              {activeStep === 3 && (
                <text
                  x="235"
                  y="206"
                  textAnchor="middle"
                  fill="#fde047"
                  fontSize="10.4"
                  fontWeight="700"
                >
                  প্রবাহ চালিয়ে যেতে একটি ব্যাটারি (EMF উৎস) দরকার!
                </text>
              )}
              {(activeStep === 1 || activeStep === 2) && (
                <text
                  x="235"
                  y="206"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="10"
                  fontWeight="700"
                >
                  ইলেকট্রনের প্রবাহের দিক: গোলক A (−) → গোলক B (+)
                </text>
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
