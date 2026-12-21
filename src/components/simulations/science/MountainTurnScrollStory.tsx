"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TurnMirrorMode = "none" | "plane" | "convex";

interface TurnStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetMirror: TurnMirrorMode;
}

const TURN_STEPS: TurnStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "সমস্যা · অদৃশ্য বাঁক",
    title: "অদৃশ্য বাঁক (Blind Turn) কী ও কেন বিপজ্জনক?",
    body: (
      <>
        পাহাড়ি এলাকায় রাস্তা প্রায় <strong>৯০° কোণে</strong> তীক্ষ্ণভাবে বেঁকে
        যায়! বাঁকের ভেতরে উঁচু পাহাড় থাকায় গাড়ি <strong>B</strong>-এর আলো গাড়ি{" "}
        <strong>A</strong>-এর চালকের চোখে পৌঁছাতে পারে না — তাই ওপার থেকে গাড়ি
        ছুটে এলেও আগে থেকে দেখা যায় না!
      </>
    ),
    caption: "আয়না না থাকলে পাহাড়ের আড়ালের গাড়ি (B) দেখা যায় না — দুর্ঘটনার ঝুঁকি ✗",
    presetMirror: "none",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "৪৫° + ৪৫° = ৯০°",
    title: "৪৫° কোণে সমতল আয়না বসালে কী হয়?",
    body: (
      <>
        ৯০° বাঁকের বাইরের কোণায় ঠিক <strong>৪৫° কোণে</strong> একটি বড়{" "}
        <strong>সমতল আয়না</strong> বসালে, গাড়ি <strong>B</strong>-এর আলো আয়নায়{" "}
        <strong>৪৫° আপতন কোণে</strong> পড়ে এবং প্রতিফলনের নিয়ম মেনে আরও ৪৫°
        ঘুরে (মোট <strong>৯০° দিক বদলে</strong>) গাড়ি <strong>A</strong>-এর
        চালকের চোখে এসে পৌঁছায়!
      </>
    ),
    caption: "৪৫° কোণে সমতল আয়না ওপারের গাড়ি B-এর আলো সোজা গাড়ি A-তে পৌঁছে দেয় ✓",
    presetMirror: "plane",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সবচেয়ে নিরাপদ",
    title: "বাস্তব পাহাড়ি বাঁকে বড় উত্তল আয়না সেরা কেন?",
    body: (
      <>
        রাস্তা যদি ঠিক ৯০° না হয়ে অন্য কোনো কোণেও বাঁকা থাকে কিংবা রাস্তায়
        পাশাপাশি <strong>বাইক বা পথচারীও</strong> থাকে — তবুও{" "}
        <strong>বড় উত্তল আয়নার</strong> বিশাল দৃষ্টিক্ষেত্রের (
        <em>Wide Field of View</em>) কারণে অনেক বড় এলাকাজুড়ে সবকিছু পরিষ্কার
        দেখা যায়!
      </>
    ),
    caption: "বড় উত্তল আয়না শুধু গাড়ি B নয়, পাশের বাইক ও পথচারীকেও একসাথে দেখায় ✓",
    presetMirror: "convex",
  },
  {
    id: 3,
    badge: "তুলনা",
    tag: "নিজেই পরীক্ষা করো",
    title: "৩টি অবস্থাই নিজে বদলে তুলনা করে দেখো!",
    body: (
      <>
        ডান পাশের বাটনগুলোতে ক্লিক করে <strong>আয়না ছাড়া</strong>,{" "}
        <strong>সমতল আয়না (৪৫°)</strong> এবং <strong>বড় উত্তল আয়না</strong>{" "}
        তুলনা করে দেখো — কেন পাহাড়ি বাঁকে বড় উত্তল আয়না জীবন বাঁচায়!
      </>
    ),
    caption: "ওপরের বাটনে ক্লিক করে ৩টি পরিস্থিতির পার্থক্য সরাসরি দেখে নাও!",
    presetMirror: "convex",
  },
];

export function MountainTurnScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [turnMirror, setTurnMirror] = useState<TurnMirrorMode>("none");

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

      setActiveStep((prev) => {
        if (prev !== closestIdx) {
          const next = TURN_STEPS[closestIdx];
          if (next && closestIdx !== 3) {
            setTurnMirror(next.presetMirror);
          }
          return closestIdx;
        }
        return prev;
      });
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

      const sim = { t: 0 };
      const render = () => {
        const p = (sim.t * 0.45) % 1;
        const ph1 =
          stageRef.current?.querySelector<SVGCircleElement>(".mt-s-p1");
        if (!ph1) return;

        if (turnMirror === "none") {
          if (p < 0.7) {
            const q = p / 0.7;
            ph1.setAttribute("cx", (92 + (192 - 92) * q).toFixed(1));
            ph1.setAttribute("cy", (74 + (134 - 74) * q).toFixed(1));
            ph1.setAttribute("fill", "#f87171");
            ph1.setAttribute("opacity", "1");
          } else {
            ph1.setAttribute("opacity", "0");
          }
        } else {
          // Car B (92, 74) -> Corner mirror (344, 48) -> Car A (326, 178)
          if (p < 0.55) {
            const q = p / 0.55;
            ph1.setAttribute("cx", (92 + (344 - 92) * q).toFixed(1));
            ph1.setAttribute("cy", (74 + (48 - 74) * q).toFixed(1));
            ph1.setAttribute("fill", "#facc15");
            ph1.setAttribute("opacity", "1");
          } else {
            const q = (p - 0.55) / 0.45;
            ph1.setAttribute("cx", (344 + (326 - 344) * q).toFixed(1));
            ph1.setAttribute("cy", (48 + (178 - 48) * q).toFixed(1));
            ph1.setAttribute("fill", "#34d399");
            ph1.setAttribute("opacity", "1");
          }
        }
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 5,
        duration: 5,
        ease: "none",
        onUpdate: render,
      });
    },
    { scope: stageRef, dependencies: [turnMirror], revertOnUpdate: true }
  );

  const current = TURN_STEPS[activeStep] ?? TURN_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = TURN_STEPS[idx];
    if (next && idx !== 3) setTurnMirror(next.presetMirror);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-mountain-turn-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 4 scrolling cards (text stays crisp foreground) */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {TURN_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-4 transition-all duration-300",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge} / {toBanglaDigits(TURN_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "rounded bg-surface-muted px-1.5 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>

              <div className="text-base font-bold leading-snug text-foreground">
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP mountain blind turn lab */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                GSAP অ্যানিমেশন · পাহাড়ি রাস্তার অদৃশ্য বাঁক
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "none", label: "আয়না ছাড়া" },
                  { id: "plane", label: "সমতল ৪৫°" },
                  { id: "convex", label: "উত্তল আয়না" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setTurnMirror(m.id)}
                  className={cn(
                    "rounded-lg px-2 py-1 text-xs font-semibold transition",
                    turnMirror === m.id
                      ? m.id === "none"
                        ? "bg-rose-600 text-white"
                        : m.id === "plane"
                          ? "bg-sky-600 text-white"
                          : "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 470 218"
              className="w-full"
              role="img"
              aria-label="পাহাড়ি রাস্তার ৯০° অদৃশ্য বাঁকে আয়নার ব্যবহার"
            >
              {/* 90-degree L-shaped mountain road */}
              <path d="M24,42 L372,42 L372,198 L278,198 L278,108 L24,108 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
              <line x1="28" y1="75" x2="325" y2="75" stroke="#64748b" strokeWidth="1.5" strokeDasharray="8 6" />
              <line x1="325" y1="75" x2="325" y2="196" stroke="#64748b" strokeWidth="1.5" strokeDasharray="8 6" />

              {/* High mountain obstacle blocking direct line of sight */}
              <path d="M126,120 Q190,104 252,130 L264,196 L112,196 Z" fill="#3f6212" stroke="#84cc16" strokeWidth="1.6" />
              <text x="190" y="164" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#d9f99d">
                উঁচু পাহাড়
              </text>
              <text x="190" y="179" textAnchor="middle" fontSize="9" fill="#ecfccb">
                সরাসরি দেখা যায় না!
              </text>

              {/* Car B (around corner) */}
              <rect x="64" y="62" width="38" height="22" rx="5" fill="#f59e0b" stroke="#fde68a" strokeWidth="1.5" />
              <text x="83" y="77" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#1e1b4b">
                গাড়ি B
              </text>

              {/* Extra biker visible only with convex mirror */}
              {turnMirror === "convex" && (
                <>
                  <circle cx="152" cy="56" r="8" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1.2" />
                  <text x="152" y="38" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#d8b4fe">
                    বাইক/পথচারী ✓
                  </text>
                </>
              )}

              {/* Car A (approaching from bottom) */}
              <rect x="308" y="156" width="34" height="36" rx="5" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.5" />
              <text x="325" y="178" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#082f49">
                গাড়ি A
              </text>

              {/* Mirror at outer 45° corner */}
              {turnMirror === "plane" && (
                <g>
                  <line x1="322" y1="26" x2="366" y2="70" stroke="#7dd3fc" strokeWidth="5" strokeLinecap="round" />
                  <text x="394" y="36" textAnchor="start" fontSize="9" fontWeight="700" fill="#7dd3fc">
                    সমতল (৪৫°)
                  </text>
                </g>
              )}
              {turnMirror === "convex" && (
                <g>
                  <path d="M318,30 Q356,34 364,74" fill="none" stroke="#34d399" strokeWidth="5.5" strokeLinecap="round" />
                  <polygon points="344,48 92,48 92,98" fill="#10b981" opacity="0.16" />
                  <text x="390" y="36" textAnchor="start" fontSize="9" fontWeight="800" fill="#6ee7b7">
                    বড় উত্তল আয়না
                  </text>
                </g>
              )}

              {/* Sight / reflection rays */}
              {turnMirror === "none" ? (
                <line x1="92" y1="74" x2="192" y2="134" stroke="#f87171" strokeWidth="2.2" strokeDasharray="5 4" />
              ) : (
                <>
                  <polyline
                    points="92,74 344,48 326,178"
                    fill="none"
                    stroke={turnMirror === "convex" ? "#34d399" : "#38bdf8"}
                    strokeWidth="2.2"
                    strokeDasharray="5 4"
                  />
                  {turnMirror === "plane" && (
                    <text x="308" y="64" fontSize="8.8" fontWeight="700" fill="#fde047">
                      ৪৫°+৪৫°=৯০°
                    </text>
                  )}
                </>
              )}

              <circle className="mt-s-p1" cx="92" cy="74" r="5" fill="#facc15" stroke="#ffffff" strokeWidth="1" />

              <text x="235" y="211" textAnchor="middle" fontSize="9.8" fontWeight="700" fill={turnMirror === "none" ? "#f87171" : "#4ade80"}>
                {turnMirror === "none"
                  ? "আয়না ছাড়া পাহাড় আলো আটকে দেয় — গাড়ি B দেখা যায় না ✗"
                  : turnMirror === "plane"
                    ? "সমতল আয়না (৪৫°) ৯০° ঘুরিয়ে গাড়ি B-কে দেখাচ্ছে ✓"
                    : "বড় উত্তল আয়নায় গাড়ি B ও পাশের বাইক/পথচারী সবই স্পষ্ট দেখা যায় ✓"}
              </text>
            </svg>
          </div>

          <div className="mt-3 hidden rounded-lg bg-slate-50 px-3 py-2 text-xs sm:block font-medium text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
