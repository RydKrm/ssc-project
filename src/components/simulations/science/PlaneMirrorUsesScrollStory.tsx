"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface PlaneUseStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const PLANE_USE_STEPS: PlaneUseStep[] = [
  {
    id: 0,
    badge: "ব্যবহার ১",
    tag: "দৈনন্দিন জীবন",
    title: "মুখ দেখা ও সাজসজ্জায় (ড্রেসিং টেবিল)",
    body: (
      <>
        সাধারণ সমতল আয়না বস্তুর ঠিক <strong>সমান আকারের, সোজা</strong> এবং{" "}
        <strong>সমান দূরত্বে</strong> প্রতিবিম্ব তৈরি করে! তাই বাড়ির ড্রেসিং
        টেবিল, বাথরুম বা শোকেসে নিজের স্বাভাবিক চেহারা দেখার জন্য এটি সবচেয়ে
        সেরা।
      </>
    ),
    caption: "সমতল আয়নায় বস্তু ও প্রতিবিম্বের আকার ও দূরত্ব সবসময় সমান থাকে ✓",
  },
  {
    id: 1,
    badge: "ব্যবহার ২",
    tag: "একাধিক প্রতিফলন",
    title: "সেলুন ও ফ্যাশন হাউসে (মাথার পেছন দেখা)",
    body: (
      <>
        সেলুনে চুল কাটার পর সামনের ও পেছনের দেয়ালে{" "}
        <strong>সমান্তরাল দুটি সমতল আয়না</strong> রাখা হয়! একাধিকবার প্রতিফলনের
        কারণে আমরা খুব সহজেই নিজের <strong>মাথার পেছনের অংশও</strong> পরিষ্কার
        দেখতে পাই!
      </>
    ),
    caption: "দুটি সমান্তরাল আয়নায় আলো বারবার প্রতিফলিত হয়ে অসংখ্য প্রতিবিম্ব বানায়!",
  },
  {
    id: 2,
    badge: "ব্যবহার ৩",
    tag: "৪৫° + ৪৫° = ৯০°",
    title: "পেরিস্কোপ (Periscope) — দেয়ালের ওপাশ দেখা!",
    body: (
      <div className="space-y-1">
        <div>
          একটি লম্বা নলের দুই প্রান্তে পরস্পরের সমান্তরালে এবং ঠিক{" "}
          <strong>৪৫° কোণে দুটি সমতল আয়না</strong> বসালে তৈরি হয়{" "}
          <strong>পেরিস্কোপ</strong>! ওপাশের আলো প্রথম আয়নায় ৯০° ঘুরে নিচের
          আয়নায় আসে এবং দ্বিতীয় আয়নায় আবার ৯০° ঘুরে চোখে ঢোকে।
        </div>
        <div className="text-xs opacity-90">
          <em>ব্যবহার:</em> সাবমেরিন, বাঙ্কার ও দেয়ালের ওপাশে নজরদারি! (ডান
          পাশে <strong>ভুল ৩০° কোণ</strong> দিয়েও পরীক্ষা করে দেখো!)
        </div>
      </div>
    ),
    caption: "৪৫° কোণে বসালেই আলো দুবার ৯০° ঘুরে সরাসরি চোখে পৌঁছে যায় ✓",
  },
  {
    id: 3,
    badge: "ব্যবহার ৪",
    tag: "নকশা ও বিজ্ঞান",
    title: "ক্যালাইডোস্কোপ ও বৈজ্ঞানিক যন্ত্রপাতিতে",
    body: (
      <>
        রঙিন নকশা তৈরির খেলনা <strong>ক্যালাইডোস্কোপে</strong> ত্রিভুজাকারে
        বসানো ৩টি সমতল আয়নায় একাধিক প্রতিফলন হয়ে অসাধারণ প্রতিসম নকশা তৈরি হয়!
        এছাড়া <strong>গ্যালভানোমিটার, সেক্সট্যান্ট</strong> ও সোলার কুকারে আলো
        ঘুরিয়ে দিতেও এটি ব্যবহৃত হয়।
      </>
    ),
    caption: "৩টি আয়নায় বারবার প্রতিফলিত হয়ে রঙিন কাচের টুকরো অসংখ্য সুন্দর নকশা বানায়!",
  },
];

export function PlaneMirrorUsesScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [angleOk, setAngleOk] = useState<boolean>(true);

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

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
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

      if (activeStep === 1) {
        const dot =
          stageRef.current?.querySelector<SVGCircleElement>(".salon-bounce");
        const render = () => {
          const p = (sim.t * 0.45) % 1;
          if (!dot) return;
          if (p < 0.33) {
            const q = p / 0.33;
            dot.setAttribute("cx", (235 + (396 - 235) * q).toFixed(1));
            dot.setAttribute("cy", (112 + (88 - 112) * q).toFixed(1));
            dot.setAttribute("fill", "#facc15");
          } else if (p < 0.66) {
            const q = (p - 0.33) / 0.33;
            dot.setAttribute("cx", (396 + (74 - 396) * q).toFixed(1));
            dot.setAttribute("cy", (88 + (108 - 88) * q).toFixed(1));
            dot.setAttribute("fill", "#38bdf8");
          } else {
            const q = (p - 0.66) / 0.34;
            dot.setAttribute("cx", (74 + (212 - 74) * q).toFixed(1));
            dot.setAttribute("cy", (108 + (104 - 108) * q).toFixed(1));
            dot.setAttribute("fill", "#34d399");
          }
        };
        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 4,
          duration: 4,
          ease: "none",
          onUpdate: render,
        });
      }

      if (activeStep === 2) {
        const ph =
          stageRef.current?.querySelector<SVGCircleElement>(".peri-story-photon");
        const render = () => {
          if (!ph) return;
          const p = (sim.t * 0.42) % 1;
          if (angleOk) {
            if (p < 0.4) {
              const q = p / 0.4;
              ph.setAttribute("cx", (388 + (180 - 388) * q).toFixed(1));
              ph.setAttribute("cy", "56");
              ph.setAttribute("fill", "#facc15");
            } else if (p < 0.72) {
              const q = (p - 0.4) / 0.32;
              ph.setAttribute("cx", "180");
              ph.setAttribute("cy", (56 + (172 - 56) * q).toFixed(1));
              ph.setAttribute("fill", "#38bdf8");
            } else {
              const q = (p - 0.72) / 0.28;
              ph.setAttribute("cx", (180 + (86 - 180) * q).toFixed(1));
              ph.setAttribute("cy", "172");
              ph.setAttribute("fill", "#34d399");
            }
          } else {
            if (p < 0.5) {
              const q = p / 0.5;
              ph.setAttribute("cx", (388 + (180 - 388) * q).toFixed(1));
              ph.setAttribute("cy", "56");
              ph.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              ph.setAttribute("cx", (180 + (128 - 180) * q).toFixed(1));
              ph.setAttribute("cy", (56 + (146 - 56) * q).toFixed(1));
              ph.setAttribute("fill", "#f87171");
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
      }

      if (activeStep === 3) {
        gsap.to(".kaleido-spin", {
          rotation: 360,
          duration: 12,
          repeat: -1,
          ease: "none",
          svgOrigin: "235 106",
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep, angleOk], revertOnUpdate: true }
  );

  const current = PLANE_USE_STEPS[activeStep] ?? PLANE_USE_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-plane-uses-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 4 scrolling use cards (text stays crisp foreground) */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {PLANE_USE_STEPS.map((step, idx) => {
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
                  {step.badge} / {toBanglaDigits(PLANE_USE_STEPS.length)}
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

      {/* Right column: sticky GSAP stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                GSAP অ্যানিমেশন · সাধারণ (সমতল) আয়নার ব্যবহার
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            {activeStep === 2 ? (
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setAngleOk(true)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
                    angleOk
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  সঠিক ৪৫°
                </button>
                <button
                  type="button"
                  onClick={() => setAngleOk(false)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
                    !angleOk
                      ? "bg-rose-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  ভুল ৩০°
                </button>
              </div>
            ) : (
              <div className="flex shrink-0 items-center gap-1" aria-label="ব্যবহার সূচক">
                {PLANE_USE_STEPS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => scrollToStep(idx)}
                    aria-label={`${s.badge}: ${s.title}`}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      idx === activeStep
                        ? "w-5 bg-accent"
                        : idx < activeStep
                          ? "w-2 bg-accent/50"
                          : "w-2 bg-slate-300 dark:bg-slate-700"
                    )}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 470 214"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1: Dressing Table / Plane Mirror */}
              {activeStep === 0 && (
                <g>
                  <rect x="232" y="28" width="6" height="142" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
                  <text x="235" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                    সমতল আয়না
                  </text>
                  {/* Person */}
                  <circle cx="136" cy="78" r="16" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
                  <rect x="122" y="96" width="28" height="44" rx="10" fill="#f59e0b" />
                  <text x="136" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    তুমি (সমান আকার)
                  </text>
                  {/* Upright equal-size virtual image */}
                  <circle cx="334" cy="78" r="16" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 2" />
                  <rect x="320" y="96" width="28" height="44" rx="10" fill="#0ea5e9" fillOpacity="0.65" stroke="#bae6fd" strokeDasharray="3 2" />
                  <text x="334" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    সোজা প্রতিবিম্ব
                  </text>
                  {/* Equal distance arrows */}
                  <line x1="136" y1="176" x2="230" y2="176" stroke="#fde047" strokeWidth="1.6" strokeDasharray="3 2" />
                  <line x1="240" y1="176" x2="334" y2="176" stroke="#7dd3fc" strokeWidth="1.6" strokeDasharray="3 2" />
                  <text x="235" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                    বস্তুর দূরত্ব = প্রতিবিম্বের দূরত্ব · আকার = অবিকল সমান ✓
                  </text>
                </g>
              )}

              {/* STEP 2: Salon Parallel Mirrors */}
              {activeStep === 1 && (
                <g>
                  {/* Front mirror */}
                  <rect x="68" y="34" width="6" height="140" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
                  <text x="71" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                    সামনের আয়না
                  </text>
                  {/* Back mirror */}
                  <rect x="396" y="34" width="6" height="140" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
                  <text x="399" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                    পেছনের আয়না
                  </text>

                  {/* Customer sitting in middle */}
                  <circle cx="228" cy="100" r="18" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
                  <text x="228" y="138" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#fde047">
                    তুমি (মাঝখানে)
                  </text>

                  {/* Light path bouncing from back of head -> back mirror -> front mirror -> eye */}
                  <polyline
                    points="235,112 396,88 74,108 212,104"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  <circle className="salon-bounce" cx="235" cy="112" r="5" fill="#facc15" stroke="#ffffff" strokeWidth="1" />

                  <text x="235" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="#4ade80">
                    পেছনের আয়না → সামনের আয়না → চোখে: মাথার পেছনও দেখা যায় ✓
                  </text>
                </g>
              )}

              {/* STEP 3: Periscope */}
              {activeStep === 2 && (
                <g>
                  {/* Brick wall obstacle */}
                  <rect x="242" y="76" width="52" height="118" rx="4" fill="#7c2d12" stroke="#ea580c" strokeWidth="1.5" />
                  <text x="268" y="140" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#fed7aa">
                    দেয়াল
                  </text>

                  {/* Periscope tube */}
                  <path
                    d="M152,32 L226,32 L226,76 L206,76 L206,192 L126,192 L126,152 L152,152 Z"
                    fill="#0f172a"
                    stroke="#475569"
                    strokeWidth="2"
                  />

                  {/* Top mirror (45° vs wrong 30°) */}
                  <line
                    x1={angleOk ? "160" : "154"}
                    y1={angleOk ? "36" : "46"}
                    x2={angleOk ? "200" : "206"}
                    y2={angleOk ? "76" : "70"}
                    stroke={angleOk ? "#38bdf8" : "#f87171"}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <text x="190" y="24" textAnchor="middle" fontSize="9.2" fontWeight="700" fill={angleOk ? "#7dd3fc" : "#fca5a5"}>
                    উপরের আয়না ({angleOk ? "৪৫°" : "৩০° ভুল"})
                  </text>

                  {/* Bottom mirror (45°) */}
                  <line x1="160" y1="152" x2="200" y2="192" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Object across the wall */}
                  <rect x="378" y="38" width="24" height="36" rx="6" fill="#22c55e" stroke="#86efac" strokeWidth="1.6" />
                  <text x="390" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#86efac">
                    ওপাশের বস্তু
                  </text>

                  {/* Observer Eye */}
                  <ellipse cx="76" cy="172" rx="16" ry="10" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.6" />
                  <circle cx="80" cy="172" r="4.5" fill="#0284c7" />
                  <text x="76" y="198" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#cbd5e1">
                    চোখ
                  </text>

                  {/* Light path */}
                  {angleOk ? (
                    <polyline
                      points="388,56 180,56 180,172 86,172"
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                  ) : (
                    <>
                      <line x1="388" y1="56" x2="180" y2="56" stroke="#fde047" strokeWidth="2" strokeDasharray="4 3" />
                      <line x1="180" y1="56" x2="128" y2="146" stroke="#f87171" strokeWidth="2" strokeDasharray="4 3" />
                    </>
                  )}
                  <circle className="peri-story-photon" cx="388" cy="56" r="4.8" fill="#facc15" />

                  <text x="290" y="206" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={angleOk ? "#4ade80" : "#f87171"}>
                    {angleOk
                      ? "৪৫° কোণে আলো দুবার ৯০° ঘুরে চোখে ঢুকছে ✓"
                      : "ভুল ৩০° কোণে আলো দেয়ালে আটকে যাচ্ছে, চোখে পৌঁছাচ্ছে না ✗"}
                  </text>
                </g>
              )}

              {/* STEP 4: Kaleidoscope triangular mirrors */}
              {activeStep === 3 && (
                <g>
                  <circle cx="235" cy="106" r="68" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
                  <g className="kaleido-spin">
                    {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                      <g key={deg} transform={`rotate(${deg} 235 106)`}>
                        <polygon
                          points="235,106 218,52 252,52"
                          fill={i % 2 === 0 ? "#38bdf8" : "#c084fc"}
                          fillOpacity="0.45"
                          stroke="#e2e8f0"
                          strokeWidth="1.2"
                        />
                        <circle cx="235" cy="68" r="5" fill={i % 2 === 0 ? "#fde047" : "#fb7185"} />
                      </g>
                    ))}
                  </g>
                  <circle cx="235" cy="106" r="8" fill="#0f172a" stroke="#fde047" strokeWidth="1.5" />
                  <text x="235" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="#a5b4fc">
                    ক্যালাইডোস্কোপ: একাধিক সমতল আয়নায় রঙিন প্রতিসম নকশা তৈরি হয়!
                  </text>
                </g>
              )}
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
