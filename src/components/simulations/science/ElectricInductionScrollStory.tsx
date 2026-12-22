"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface InductionStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: InductionStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "নিরপেক্ষ অবস্থা",
    title: "অন্তরক স্ট্যান্ডের ওপর একটি নিরপেক্ষ ধাতব গোলক",
    body: (
      <>
        ধরো, একটি <strong>অন্তরক (প্লাস্টিক বা কাচের) স্ট্যান্ডের</strong> ওপর
        একটি নিরপেক্ষ ধাতব গোলক রাখা আছে। স্ট্যান্ডটি অন্তরক বলে গোলক থেকে
        চার্জ মাটিতে যেতে পারে না। সাধারণ অবস্থায় গোলকের ভেতরে সমান সংখ্যক
        ধনাত্মক প্রোটন (<strong>+</strong>) ও মুক্ত ঋণাত্মক ইলেকট্রন (
        <strong>−</strong>) সুষমভাবে ছড়ানো থাকে — তাই গোলকের মোট চার্জ{" "}
        <strong>শূন্য</strong>।
      </>
    ),
    caption: "শুরুতে ধাতব গোলকটি নিরপেক্ষ: সমান (+) ও (−) ⇒ মোট চার্জ ০।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "কোনো স্পর্শ নয়!",
    title: "ঋণাত্মক রড কাছে আনলে মুক্ত ইলেকট্রনগুলো দূরে সরে যায়!",
    body: (
      <>
        এবার একটি <strong>ঋণাত্মক (−) চার্জযুক্ত রড</strong> গোলকটিকে{" "}
        <strong>ছোঁয়া ছাড়াই</strong> তার বাম পাশে কাছে আনো। রডের ঋণাত্মক
        চার্জের বিকর্ষণে গোলকের মুক্ত ইলেকট্রনগুলো (<strong>−</strong>) দূরে{" "}
        <strong>ডান প্রান্তে</strong> সরে যায়। ফলে বাম প্রান্তে ইলেকট্রনের
        ঘাটতিতে <strong>ধনাত্মক চার্জ (+)</strong> (যাকে{" "}
        <strong>বদ্ধ চার্জ</strong> বলে) এবং ডান প্রান্তে{" "}
        <strong>ঋণাত্মক চার্জ (−)</strong> (যাকে <strong>মুক্ত চার্জ</strong>{" "}
        বলে) জমা হয়। কোনো স্পর্শ ছাড়াই চার্জের এই পৃথকীকরণকে{" "}
        <strong>বৈদ্যুতিক আবেশ (Electrostatic Induction)</strong> বলে!
        (খেয়াল করো: এ অবস্থায়ও গোলকের মোট চার্জ কিন্তু <strong>০</strong>।)
      </>
    ),
    caption: "রডের স্পর্শ ছাড়াই বাম পাশে (+) বদ্ধ চার্জ, ডান পাশে (−) মুক্ত চার্জ।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "ভূসংযোগ (Earthing)",
    title: "ডান প্রান্ত মাটির সাথে যুক্ত করলে মুক্ত ইলেকট্রন মাটিতে চলে যায়!",
    body: (
      <>
        ঋণাত্মক রডটি কাছে থাকা অবস্থাতেই গোলকের ডান প্রান্তটিকে একটি পরিবাহী
        তার দিয়ে <strong>মাটির সাথে (ভূসংযোগ / Earthing)</strong> যুক্ত করো।
        রডের বিকর্ষণে ডান প্রান্তে জমে থাকা <strong>মুক্ত ইলেকট্রনগুলো (−)</strong>{" "}
        তার বেয়ে <strong>মাটিতে চলে যায়</strong>! কিন্তু বাম প্রান্তের ধনাত্মক
        চার্জগুলো (<strong>+</strong>) রডের আকর্ষণে আটকে থাকে বলে সেগুলো যেতে
        পারে না।
      </>
    ),
    caption: "ভূসংযোগে ডান প্রান্তের মুক্ত ইলেকট্রন (−) মাটিতে চলে যাচ্ছে ↓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "সংযোগ বিচ্ছিন্ন",
    title: "রড সরানোর আগেই ভূসংযোগ তারটি খুলে নাও!",
    body: (
      <>
        এটি সবচেয়ে জরুরি ধাপ! ঋণাত্মক রডটি বাম পাশে ধরে রেখেই{" "}
        <strong>প্রথমে ভূসংযোগ তারটি সরিয়ে নাও</strong>। তারটি খুলে নিলে মাটিতে
        চলে যাওয়া ইলেকট্রনগুলো আর গোলকে ফিরে আসার কোনো পথ পায় না। ফলে গোলকের
        ভেতরে স্থায়ীভাবে ইলেকট্রনের ঘাটতি তৈরি হয়ে গেল!
      </>
    ),
    caption: "আগে তার খোলো — তাহলে মাটির ইলেকট্রন আর ফিরে আসতে পারবে না ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "স্থায়ী চার্জ",
    title: "রড সরিয়ে নিলেই গোলকটি স্থায়ীভাবে ধনাত্মক (+) হয়ে যায়!",
    body: (
      <>
        এবার ঋণাত্মক রডটিও দূরে সরিয়ে নাও। দেখবে, বাম প্রান্তে আটকে থাকা{" "}
        <strong>ধনাত্মক চার্জগুলো (+)</strong> বিকর্ষণের কারণে পুরো ধাতব গোলকের
        পৃষ্ঠে <strong>সমানভাবে ছড়িয়ে পড়েছে</strong>। অর্থাৎ{" "}
        <strong>একটিবারও স্পর্শ না করেই</strong> বৈদ্যুতিক আবেশের মাধ্যমে একটি
        নিরপেক্ষ গোলককে <strong>স্থায়ীভাবে ধনাত্মক (+) চার্জে</strong> আহিত
        করা গেল! (লক্ষ করো: আবেশকারী রডটি ছিল <strong>ঋণাত্মক</strong>, আর
        আবিষ্ট গোলকটি হলো ঠিক তার বিপরীত — <strong>ধনাত্মক</strong>!)
      </>
    ),
    caption: "স্পর্শ ছাড়াই স্থায়ী (+) চার্জ তৈরি! (আবেশকারীর বিপরীত চার্জ পাওয়া যায় ✓)",
  },
];

const SX = 266;
const SY = 104;
const SR = 52;

export function ElectricInductionScrollStory() {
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
        const dots = root.querySelectorAll<SVGGElement>(".ei-ground-e");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 3.6,
          duration: 3.6,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, idx) => {
              const p = (sim.t * 0.45 + idx * 0.33) % 1;
              let x = 318;
              let y = 104;
              if (p < 0.38) {
                x = 318 + (p / 0.38) * 66;
                y = 104;
              } else {
                x = 384;
                y = 104 + ((p - 0.38) / 0.62) * 86;
              }
              const op = p > 0.9 ? (1 - p) / 0.1 : 1;
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
              g.setAttribute("opacity", Math.max(0, op).toFixed(2));
            });
          },
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = STEPS[activeStep] ?? STEPS[0];
  const showRod = activeStep >= 1 && activeStep <= 3;

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-electric-induction-story="true"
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
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · বৈদ্যুতিক আবেশ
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
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="বৈদ্যুতিক আবেশ ও ভূসংযোগের মাধ্যমে নিরপেক্ষ গোলককে স্থায়ীভাবে আহিত করা"
            >
              <defs>
                <filter id="eiGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                {current.title}
              </text>

              {/* Insulating stand */}
              <rect x={SX - 7} y={SY + SR} width="14" height="44" fill="#92400e" stroke="#f59e0b" strokeWidth="1" />
              <rect x={SX - 34} y={SY + SR + 44} width="68" height="10" rx="3" fill="#78350f" />
              <text x={SX} y={SY + SR + 70} textAnchor="middle" fill="#fcd34d" fontSize="9.2" fontWeight="600">
                অন্তরক স্ট্যান্ড
              </text>

              {/* Metal sphere */}
              <circle
                cx={SX}
                cy={SY}
                r={SR}
                fill={activeStep === 4 ? "#4c0519" : "#1e293b"}
                fillOpacity="0.85"
                stroke={activeStep === 4 ? "#fb7185" : "#94a3b8"}
                strokeWidth="2.4"
              />

              {/* Step 0: Evenly distributed + and - */}
              {activeStep === 0 && (
                <g fontSize="14" fontWeight="800" textAnchor="middle">
                  <text x={SX - 20} y={SY - 12} fill="#fda4af">+</text>
                  <text x={SX + 20} y={SY - 12} fill="#7dd3fc">−</text>
                  <text x={SX - 20} y={SY + 20} fill="#7dd3fc">−</text>
                  <text x={SX + 20} y={SY + 20} fill="#fda4af">+</text>
                  <text x={SX} y={SY + 4} fill="#fda4af">+</text>
                  <text x={SX} y={SY + 30} fill="#7dd3fc">−</text>
                </g>
              )}

              {/* Step 1 & 2: Induced separation (left + bound, right - free on step 1) */}
              {(activeStep === 1 || activeStep === 2) && (
                <g fontSize="15" fontWeight="800" textAnchor="middle">
                  <text x={SX - 34} y={SY - 16} fill="#fda4af">+</text>
                  <text x={SX - 38} y={SY + 5} fill="#fda4af">+</text>
                  <text x={SX - 34} y={SY + 26} fill="#fda4af">+</text>
                  <text x={SX - 22} y={SY - 32} fill="#fda4af">+</text>
                  {activeStep === 1 && (
                    <>
                      <text x={SX + 34} y={SY - 16} fill="#7dd3fc">−</text>
                      <text x={SX + 38} y={SY + 5} fill="#7dd3fc">−</text>
                      <text x={SX + 34} y={SY + 26} fill="#7dd3fc">−</text>
                      <text x={SX + 22} y={SY - 32} fill="#7dd3fc">−</text>
                      <text x={SX - 26} y={SY - 56} fill="#fda4af" fontSize="8.8">বদ্ধ (+)</text>
                      <text x={SX + 28} y={SY - 56} fill="#7dd3fc" fontSize="8.8">মুক্ত (−)</text>
                    </>
                  )}
                </g>
              )}

              {/* Step 3: Ground removed, + still held on left */}
              {activeStep === 3 && (
                <g fontSize="15" fontWeight="800" textAnchor="middle">
                  <text x={SX - 34} y={SY - 16} fill="#fda4af">+</text>
                  <text x={SX - 38} y={SY + 5} fill="#fda4af">+</text>
                  <text x={SX - 34} y={SY + 26} fill="#fda4af">+</text>
                  <text x={SX - 22} y={SY - 32} fill="#fda4af">+</text>
                  <text x={392} y={108} fill="#86efac" fontSize="9.5" fontWeight="700">
                    তার খোলা ✓
                  </text>
                </g>
              )}

              {/* Step 4: Rod removed, + spreads evenly over entire sphere */}
              {activeStep === 4 && (
                <g fontSize="15" fontWeight="800" textAnchor="middle">
                  <text x={SX} y={SY - 36} fill="#fda4af">+</text>
                  <text x={SX + 32} y={SY - 20} fill="#fda4af">+</text>
                  <text x={SX + 36} y={SY + 12} fill="#fda4af">+</text>
                  <text x={SX} y={SY + 44} fill="#fda4af">+</text>
                  <text x={SX - 36} y={SY + 12} fill="#fda4af">+</text>
                  <text x={SX - 32} y={SY - 20} fill="#fda4af">+</text>
                  <rect x="64" y="88" width="114" height="32" rx="8" fill="#14532d" stroke="#4ade80" strokeWidth="1.2" />
                  <text x="121" y="108" fill="#bbf7d0" fontSize="10" fontWeight="700">
                    রড সরানো হলো
                  </text>
                </g>
              )}

              {/* Negative inducing rod on Steps 1, 2, 3 (no touch gap!) */}
              {showRod && (
                <g>
                  <rect x="34" y="86" width="128" height="36" rx="8" fill="#3b0764" stroke="#c084fc" strokeWidth="2" />
                  <text x="98" y="109" textAnchor="middle" fill="#e9d5ff" fontSize="15" fontWeight="800">
                    −  −  −  −
                  </text>
                  <text x="98" y="138" textAnchor="middle" fill="#ddd6fe" fontSize="9.2" fontWeight="600">
                    ঋণাত্মক রড (স্পর্শ নেই)
                  </text>
                  {/* Gap indicator */}
                  <line x1="168" y1="104" x2="208" y2="104" stroke="#fbbf24" strokeDasharray="3 3" strokeWidth="1.3" />
                  <text x="188" y="96" textAnchor="middle" fill="#fcd34d" fontSize="8.5" fontWeight="700">ফাঁকা</text>
                </g>
              )}

              {/* Grounding wire & electrons flowing to earth on Step 2 */}
              {activeStep === 2 && (
                <g>
                  <path d="M 318 104 L 384 104 L 384 190" fill="none" stroke="#94a3b8" strokeWidth="2.8" />
                  {/* Earth symbol */}
                  <line x1="364" y1="190" x2="404" y2="190" stroke="#4ade80" strokeWidth="2.6" />
                  <line x1="371" y1="197" x2="397" y2="197" stroke="#4ade80" strokeWidth="2.2" />
                  <line x1="378" y1="204" x2="390" y2="204" stroke="#4ade80" strokeWidth="1.8" />
                  <text x="384" y="220" textAnchor="middle" fill="#86efac" fontSize="9.2" fontWeight="700">
                    ভূসংযোগ (মাটি)
                  </text>
                  {[0, 1, 2].map((i) => (
                    <g key={i} className="ei-ground-e">
                      <circle r="6" fill="#38bdf8" filter="url(#eiGlow)" />
                      <text y="3.2" textAnchor="middle" fill="#082f49" fontSize="9" fontWeight="800">−</text>
                    </g>
                  ))}
                </g>
              )}

              {/* Bottom summary badge */}
              <text x="114" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                {activeStep === 0
                  ? "গোলকের মোট চার্জ = ০"
                  : activeStep === 1
                    ? "মোট চার্জ তখনও ০ (শুধু পৃথকীকরণ)"
                    : activeStep === 2
                      ? "মুক্ত (−) চার্জ মাটিতে যাচ্ছে ↓"
                      : activeStep === 3
                        ? "গোলকে এখন শুধু (+) চার্জ বাকি"
                        : "স্থায়ী ধনাত্মক (+) চার্জযুক্ত গোলক ✓"}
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
