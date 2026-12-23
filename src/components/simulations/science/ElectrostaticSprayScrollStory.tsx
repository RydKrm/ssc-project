"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface SprayStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: SprayStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "সাধারণ স্প্রের সমস্যা",
    title: "সাধারণভাবে রং স্প্রে করলে অনেক রং নষ্ট হয়!",
    body: (
      <>
        সাধারণ স্প্রে গান দিয়ে কোনো ধাতব বস্তু রং করার সময় রঙের ফোঁটাগুলোতে
        কোনো চার্জ থাকে না। তাই নজল থেকে বের হয়েই রঙের কণাগুলো চারদিকে এলোমেলোভাবে
        ছড়িয়ে পড়ে। এর ফলে প্রচুর রং বস্তুর গায়ে না লেগে বাতাসে উড়ে নষ্ট হয়,
        রঙের প্রলেপটি কোথাও মোটা আবার কোথাও পাতলা হয়ে যায় এবং বস্তুর পেছনের বা
        আড়ালের কোনাগুলোতে রং ঠিকমতো পৌঁছাতেই পারে না!
      </>
    ),
    caption: "চার্জবিহীন রঙের ফোঁটা চারদিকে ছড়িয়ে পড়ে ⇒ রঙের অপচয় ও অসম প্রলেপ।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "চার্জ ও বিকর্ষণ",
    title: "রঙের প্রতিটি ফোঁটাকে একই (−) চার্জ দেওয়া হয়!",
    body: (
      <>
        <strong>স্থির বৈদ্যুতিক রং স্প্রে (Electrostatic Spray Painting)</strong>{" "}
        পদ্ধতিতে স্প্রে গানের নজলের কাছে একটি উচ্চ-ভোল্টেজ উৎস যুক্ত থাকে। ফলে
        রঙের প্রতিটি সূক্ষ্ম ফোঁটা বের হওয়ার সময় একই ধরনের{" "}
        <strong>ঋণাত্মক (−) চার্জ</strong> পেয়ে যায়। আমরা জানি{" "}
        <strong>সমধর্মী চার্জ একে অপরকে বিকর্ষণ করে</strong> — তাই নজল থেকে
        বের হওয়ার সাথে সাথেই রঙের ফোঁটাগুলো পরস্পরকে ঠেলে দূরে সরে গিয়ে একদম
        সুষম, সূক্ষ্ম <strong>কুয়াশার মতো মেঘ</strong> তৈরি করে। এতে রং দলা
        পাকানোর কোনো সুযোগই থাকে না!
      </>
    ),
    caption: "সমধর্মী (−) চার্জের বিকর্ষণ → রঙের ফোঁটাগুলো সমানভাবে ছড়িয়ে সূক্ষ্ম কুয়াশা তৈরি করে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বিপরীত আকর্ষণ",
    title: "বিপরীত (+) চার্জের আকর্ষণে রং পেছনের অংশেও ঘুরে বসে!",
    body: (
      <>
        যে ধাতব বস্তুটি (যেমন গাড়ির বডি বা সাইকেলের ফ্রেম) রং করা হবে, সেটিকে
        তারের মাধ্যমে <strong>ভূসংযোগ (Ground)</strong> বা{" "}
        <strong>বিপরীত (+) চার্জে</strong> রাখা হয়। ঋণাত্মক (−) রঙের কণাগুলো
        বস্তুর কাছাকাছি এলেই বিপরীত চার্জের প্রবল আকর্ষণে চুম্বকের মতো সোজা
        বস্তুর গায়ে গিয়ে আটকে যায়! সবচেয়ে চমৎকার বিষয় হলো — যে ফোঁটাগুলো
        সামনের পৃষ্ঠ এড়িয়ে পাশ দিয়ে বেরিয়ে যেতে চায়, সেগুলোও আকর্ষণের টানে{" "}
        <strong>ঘুরে গিয়ে বস্তুর পেছনের অংশে (wrap-around effect)</strong>{" "}
        সমানভাবে বসে পড়ে!
      </>
    ),
    caption: "বিপরীত চার্জের আকর্ষণ → রঙের কণাগুলো পেছনের পৃষ্ঠেও ঘুরে গিয়ে আটকে যায় ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বাস্তব সুবিধা",
    title: "রং সাশ্রয়, মসৃণ ফিনিশ ও পরিবেশবান্ধব ব্যবহার!",
    body: (
      <>
        স্থির বিদ্যুতের এই বুদ্ধিমান ব্যবহারের ফলে তিনটি বড় সুবিধা পাওয়া যায়।
        প্রথমত, প্রায় সব রঙের কণাই বস্তুর গায়ে আটকে যাওয়ায়{" "}
        <strong>রঙের অপচয় কমে</strong> যায়। দ্বিতীয়ত, প্রতিটি কোনা ও পৃষ্ঠে
        অত্যন্ত <strong>মসৃণ, সমান ও টেকসই</strong> রঙের প্রলেপ পড়ে (যা পরে
        বেকিং ওভেনে শুকানো হয়)। তৃতীয়ত, বাতাসে ক্ষতিকর রঙের গুঁড়া কম ছড়ানোয়
        পরিবেশও ভালো থাকে। এজন্যই আধুনিক কারখানায়{" "}
        <strong>গাড়ি, সাইকেল, ফ্রিজ ও লোহার ফার্নিচার</strong> রং করতে এই
        পদ্ধতিই সবচেয়ে বেশি ব্যবহৃত হয়!
      </>
    ),
    caption: "কম অপচয় + সমান ও টেকসই প্রলেপ + কম দূষণ → আধুনিক শিল্পের সেরা প্রযুক্তি ✓",
  },
];

export function ElectrostaticSprayScrollStory() {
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

      const drops = root.querySelectorAll<SVGGElement>(".esp-drop");
      if (drops.length === 0) return;

      const sim = { t: 0 };
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 1,
        duration: 2.6,
        ease: "none",
        onUpdate: () => {
          drops.forEach((g, i) => {
            const p = (sim.t + i / drops.length) % 1;
            const lane = (i % 5) - 2; // -2, -1, 0, 1, 2
            let x = 112;
            let y = 113;
            let opacity = 1;

            if (activeStep === 0) {
              // Uncharged: scatter wildly, many miss target
              x = 112 + p * 320;
              y = 113 + lane * p * 44;
              opacity = p > 0.9 ? (1 - p) * 10 : 1;
            } else if (activeStep === 1) {
              // Charged droplets repel & fan into an even mist
              x = 112 + p * 180;
              y = 113 + lane * Math.pow(p, 0.78) * 32;
              opacity = p > 0.85 ? (1 - p) * 6.6 : 1;
            } else {
              // Attracted to (+) object, including wrapping around the back!
              if (Math.abs(lane) === 2) {
                const sign = lane > 0 ? 1 : -1;
                if (p < 0.62) {
                  const k = p / 0.62;
                  x = 112 + k * 242;
                  y = 113 + sign * Math.sin(k * Math.PI * 0.65) * 58;
                } else {
                  const k = (p - 0.62) / 0.38;
                  x = 354 - k * 26;
                  y = 113 + sign * (52 - k * 28);
                }
              } else {
                x = 112 + p * 176;
                y = 113 + lane * Math.sin(p * Math.PI * 0.65) * 24;
              }
              opacity = p > 0.92 ? (1 - p) * 12 : 1;
            }

            g.setAttribute(
              "transform",
              `translate(${x.toFixed(1)}, ${y.toFixed(1)})`
            );
            g.setAttribute("opacity", opacity.toFixed(2));
          });
        },
      });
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
      data-electrostatic-spray-story="true"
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
                অ্যানিমেশন · স্থির বৈদ্যুতিক রং স্প্রে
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
              aria-label="স্থির বৈদ্যুতিক রং স্প্রে কীভাবে সমধর্মী চার্জের বিকর্ষণ ও বিপরীত চার্জের আকর্ষণে সমান ও অপচয়হীন রঙের প্রলেপ দেয়"
            >
              {/* Title banner */}
              <text x="235" y="24" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                {activeStep === 0 && "সাধারণ স্প্রে: চার্জবিহীন রং চারদিকে ছড়িয়ে নষ্ট হয়"}
                {activeStep === 1 && "নজল থেকে (−) চার্জিত ফোঁটা পরস্পরকে বিকর্ষণ করে ছড়ায়"}
                {activeStep === 2 && "বিপরীত (+) আকর্ষণে রং পেছনেও ঘুরে গিয়ে বসে!"}
                {activeStep === 3 && "সুষম, টেকসই ও অপচয়হীন রঙের প্রলেপ ✓"}
              </text>

              {/* Spray gun */}
              <rect x="24" y="96" width="66" height="34" rx="6" fill="#475569" stroke="#94a3b8" strokeWidth="2" />
              <rect x="34" y="130" width="18" height="36" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.8" />
              <polygon points="90,104 110,98 110,128 90,122" fill="#64748b" stroke={activeStep > 0 ? "#38bdf8" : "#94a3b8"} strokeWidth="2" />
              <text x="58" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                স্প্রে গান
              </text>
              {activeStep > 0 && (
                <text x="102" y="146" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="800">
                  (−) চার্জ
                </text>
              )}

              {/* Target metal object */}
              <rect
                x="288"
                y="78"
                width="40"
                height="70"
                rx="10"
                fill={activeStep === 3 ? "#0284c7" : "#334155"}
                stroke={activeStep >= 2 ? "#fb7185" : "#94a3b8"}
                strokeWidth={activeStep === 3 ? "5" : "2.6"}
              />
              {activeStep >= 2 && (
                <g fill="#fb7185" fontSize="13" fontWeight="800" textAnchor="middle">
                  <text x="308" y="96">+</text>
                  <text x="308" y="118">+</text>
                  <text x="308" y="139">+</text>
                </g>
              )}
              <text x="308" y="68" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="700">
                ধাতব বস্তু
              </text>

              {/* Grounding wire on target for steps 2 & 3 */}
              {activeStep >= 2 && (
                <g>
                  <path d="M 308 148 L 308 184" stroke="#4ade80" strokeWidth="2.5" />
                  <line x1="290" y1="184" x2="326" y2="184" stroke="#4ade80" strokeWidth="2.5" />
                  <line x1="297" y1="191" x2="319" y2="191" stroke="#4ade80" strokeWidth="2" />
                  <line x1="303" y1="198" x2="313" y2="198" stroke="#4ade80" strokeWidth="1.6" />
                  <text x="308" y="214" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="700">
                    ভূসংযোগ (+)
                  </text>
                </g>
              )}

              {/* Paint droplets */}
              {Array.from({ length: 10 }).map((_, i) => (
                <g key={i} className="esp-drop">
                  <circle
                    r={activeStep === 0 ? "4.5" : "5.5"}
                    fill={activeStep === 0 ? "#94a3b8" : "#38bdf8"}
                  />
                  {activeStep > 0 && (
                    <text
                      y="3"
                      textAnchor="middle"
                      fill="#082f49"
                      fontSize="8.2"
                      fontWeight="800"
                    >
                      −
                    </text>
                  )}
                </g>
              ))}

              {/* Right-side benefit badge */}
              {activeStep === 2 && (
                <text x="404" y="114" textAnchor="middle" fill="#bae6fd" fontSize="9.6" fontWeight="700">
                  পেছনেও
                </text>
              )}
              {activeStep === 2 && (
                <text x="404" y="128" textAnchor="middle" fill="#bae6fd" fontSize="9.6" fontWeight="700">
                  রং বসে ✓
                </text>
              )}
              {activeStep === 3 && (
                <g>
                  <rect x="358" y="78" width="96" height="72" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.6" />
                  <text x="406" y="100" textAnchor="middle" fill="#e0f2fe" fontSize="9.4" fontWeight="700">কম অপচয় ✓</text>
                  <text x="406" y="118" textAnchor="middle" fill="#e0f2fe" fontSize="9.4" fontWeight="700">সমান প্রলেপ ✓</text>
                  <text x="406" y="136" textAnchor="middle" fill="#e0f2fe" fontSize="9.4" fontWeight="700">কম দূষণ ✓</text>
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
