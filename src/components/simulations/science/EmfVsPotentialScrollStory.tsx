"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface EmfStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: EmfStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "পাম্পের উপমা",
    title: "বিদ্যুৎ অবিরাম চালাতে কেন ব্যাটারি (পাম্প) দরকার?",
    body: (
      <>
        দুটি পানির ট্যাংকের পানির উচ্চতা সমান হয়ে গেলে পানি যেমন আর প্রবাহিত হয়
        না, ঠিক তেমনি দুটি বস্তুর বিভব সমান হয়ে গেলে বিদ্যুৎও থেমে যায়! পানি
        লাগাতার ঘোরাতে হলে নিচের ট্যাংক থেকে একটি <strong>পাম্প</strong> দিয়ে
        পানি বারবার ওপরের ট্যাংকে তুলতে হয়। ঠিক একইভাবে কোনো বর্তনীতে বিদ্যুৎ
        অবিরাম চালু রাখতে <strong>ব্যাটারি বা জেনারেটর</strong> একটি &ldquo;চার্জের
        পাম্প&rdquo; হিসেবে কাজ করে — যা সবসময় দুই প্রান্তে বিভব পার্থক্য ধরে
        রাখে!
      </>
    ),
    caption: "পানির পাম্প যেমন পানি ওপরে তোলে, ব্যাটারি তেমনি চার্জকে উচ্চ বিভবে তোলে।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "তড়িৎ চালক শক্তি (EMF)",
    title: "তড়িৎ চালক শক্তি (E): পুরো বর্তনীতে ব্যাটারির দেওয়া মোট শক্তি",
    body: (
      <>
        ব্যাটারির ভেতরের রাসায়নিক বিক্রিয়া চার্জগুলোকে নিম্ন বিভবের মেরু (−)
        থেকে ঠেলে উচ্চ বিভবের মেরুতে (+) তুলে দেয়। এভাবে একটি{" "}
        <strong>একক ধনাত্মক চার্জ (+1 C)</strong>-কে ব্যাটারির ভেতরসহ{" "}
        <strong>পুরো বর্তনী একবার ঘুরিয়ে আনতে</strong> ব্যাটারি যে মোট কাজ করে
        (বা শক্তি সরবরাহ করে), তাকেই বলে{" "}
        <strong>তড়িৎ চালক শক্তি বা EMF (E)</strong>! নামে &ldquo;শক্তি&rdquo;
        বা &ldquo;বল&rdquo; থাকলেও এটি আসলে বল নয় — বরং প্রতি কুলম্ব চার্জের
        জন্য সরবরাহকৃত শক্তি, তাই এর একক <strong>ভোল্ট (V = J/C)</strong>।
      </>
    ),
    caption: "E = W_মোট / Q (একক: ভোল্ট, V) — পুরো বর্তনীতে ব্যাটারির দেওয়া মোট শক্তি।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বিভব পার্থক্য (V)",
    title: "বিভব পার্থক্য (V): বাইরের যন্ত্রে যতটুকু শক্তি কাজে লাগে!",
    body: (
      <>
        এবার ব্যাটারির সাথে একটি বাল্ব বা ফ্যান জুড়ে দাও। ব্যাটারির বাইরে দিয়ে
        একক চার্জ (<strong>1 C</strong>) বাল্বের এক প্রান্ত থেকে অন্য প্রান্তে
        যাওয়ার সময় যে শক্তি আলো ও তাপ হিসেবে <strong>ব্যয় করে</strong>, তাকেই
        বলে ওই দুই বিন্দুর <strong>বিভব পার্থক্য (V)</strong> বা ভোল্টেজ!
        মজার ব্যাপার হলো — ব্যাটারির নিজের ভেতরেও সামান্য{" "}
        <strong>অভ্যন্তরীণ রোধ (r)</strong> থাকে, তাই কিছু ভোল্টেজ ব্যাটারির
        ভেতরেই নষ্ট হয়ে যায়। ফলে চালু অবস্থায় বাল্বের প্রান্তে পাওয়া বিভব
        পার্থক্য <span className="font-mono text-[0.92em]">V = E − Ir</span>{" "}
        হওয়ায় তা <strong>EMF (E) থেকে একটু কম</strong> হয়!
      </>
    ),
    caption: "চলমান বর্তনীতে V = E − Ir — কারণ কিছু শক্তি ব্যাটারির ভেতরেই ব্যয় হয়।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "খোলা বনাম বন্ধ",
    title: "কখন E ও V সমান, আর কখন V ছোট হয়?",
    body: (
      <>
        একটি নতুন ব্যাটারির গায়ে যদি লেখা থাকে{" "}
        <span className="font-mono text-[0.92em]">1.5 V</span>, সেটি হলো তার{" "}
        <strong>তড়িৎ চালক শক্তি (E)</strong>। যখন সুইচ <strong>বন্ধ</strong>{" "}
        থাকে (কোনো প্রবাহ নেই,{" "}
        <span className="font-mono text-[0.92em]">I = 0</span>), তখন ভোল্টমিটার
        দিয়ে মাপলে ঠিক <span className="font-mono text-[0.92em]">1.5 V</span>-ই
        দেখাবে (অর্থাৎ <span className="font-mono text-[0.92em]">V = E</span>)।
        কিন্তু সুইচ <strong>চালু</strong> করলেই প্রবাহ শুরু হয় এবং ব্যাটারির
        ভেতরের রোধে সামান্য ভোল্টেজ (যেমন{" "}
        <span className="font-mono text-[0.92em]">0.1 V</span>) হারিয়ে যায় —
        ফলে বাল্বটি আসলে পায়{" "}
        <span className="font-mono text-[0.92em]">1.4 V</span>! সহজ কথায়:{" "}
        <strong>E হলো উৎস বা কারণ</strong>, আর{" "}
        <strong>V হলো বাইরের বর্তনীতে তার ফল</strong>।
      </>
    ),
    caption: "সুইচ অফ (I = 0) ⇒ V = E · সুইচ অন (I > 0) ⇒ V < E ✓",
  },
];

export function EmfVsPotentialScrollStory() {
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
        const dots = root.querySelectorAll<SVGGElement>(".emf-charge-dot");
        const sim = { t: 0 };
        // Rectangular loop path: Battery(bottom-left) -> up -> right through bulb -> down -> left through battery
        const loop = (p: number) => {
          if (p < 0.25) {
            const k = p / 0.25;
            return { x: 100, y: 158 - k * 92 }; // up left
          } else if (p < 0.6) {
            const k = (p - 0.25) / 0.35;
            return { x: 100 + k * 256, y: 66 }; // right top (through bulb)
          } else if (p < 0.8) {
            const k = (p - 0.6) / 0.2;
            return { x: 356, y: 66 + k * 92 }; // down right
          } else {
            const k = (p - 0.8) / 0.2;
            return { x: 356 - k * 256, y: 158 }; // left bottom (back through battery)
          }
        };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 1,
          duration: 3.4,
          ease: "none",
          onUpdate: () => {
            dots.forEach((g, i) => {
              const p = (sim.t + i / dots.length) % 1;
              const { x, y } = loop(p);
              g.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)})`);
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
      data-emf-vs-potential-story="true"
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
                অ্যানিমেশন · তড়িৎ চালক শক্তি (E) ও বিভব পার্থক্য (V)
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
              aria-label="পানির পাম্পের উপমা ও বর্তনীর ভেতর তড়িৎ চালক শক্তি (EMF) এবং বিভব পার্থক্যের (V) কাজ"
            >
              {/* Step 0: Water pump analogy */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#fde68a" fontSize="11.4" fontWeight="700">
                    পানির পাম্প = ব্যাটারি (উচ্চতার পার্থক্য বজায় রাখে!)
                  </text>
                  {/* Low tank */}
                  <rect x="64" y="138" width="90" height="48" rx="6" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="109" y="166" textAnchor="middle" fill="#e0f2fe" fontSize="10" fontWeight="700">নিচু ট্যাংক (−)</text>
                  {/* High tank */}
                  <rect x="316" y="72" width="90" height="48" rx="6" fill="#0284c7" stroke="#7dd3fc" strokeWidth="2.2" />
                  <text x="361" y="100" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">উঁচু ট্যাংক (+)</text>
                  {/* Pump pipe going up */}
                  <path d="M 154 152 L 235 152 L 235 96 L 316 96" fill="none" stroke="#f59e0b" strokeWidth="4" />
                  <circle cx="235" cy="124" r="22" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.5" />
                  <text x="235" y="122" textAnchor="middle" fill="#fde047" fontSize="9.4" fontWeight="800">পাম্প</text>
                  <text x="235" y="133" textAnchor="middle" fill="#fde68a" fontSize="7.8" fontWeight="700">(ব্যাটারি)</text>
                  {/* Falling pipe return */}
                  <path d="M 361 120 L 361 182 L 154 182" fill="none" stroke="#38bdf8" strokeWidth="3" strokeDasharray="5 4" />
                  <text x="256" y="198" textAnchor="middle" fill="#7dd3fc" fontSize="9.6" fontWeight="700">
                    পানি (চার্জ) উঁচু থেকে নিচে গড়িয়ে কাজ করে ↓
                  </text>
                </g>
              )}

              {/* Steps 1 & 2: Circuit loop with Battery (EMF) & Bulb (V) */}
              {(activeStep === 1 || activeStep === 2) && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bae6fd" fontSize="11.2" fontWeight="700">
                    {activeStep === 1
                      ? "EMF (E): পুরো বর্তনী ঘোরানোর জন্য ব্যাটারির মোট কাজ"
                      : "বিভব পার্থক্য (V): বাল্বে ব্যবহৃত ভোল্টেজ (V = E − Ir)"}
                  </text>
                  {/* Wire rectangle */}
                  <rect
                    x="100"
                    y="66"
                    width="256"
                    height="92"
                    rx="8"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="4"
                  />
                  {/* Battery at bottom */}
                  <rect
                    x="170"
                    y="138"
                    width="116"
                    height="40"
                    rx="8"
                    fill="#1e293b"
                    stroke={activeStep === 1 ? "#f59e0b" : "#94a3b8"}
                    strokeWidth="2.5"
                  />
                  <text x="228" y="156" textAnchor="middle" fill="#fde047" fontSize="10.4" fontWeight="800">
                    ব্যাটারি (EMF = E)
                  </text>
                  <text x="228" y="170" textAnchor="middle" fill="#fdba74" fontSize="8.6" fontWeight="700">
                    অভ্যন্তরীণ রোধ (r)
                  </text>
                  <text x="158" y="162" textAnchor="middle" fill="#fb7185" fontSize="14" fontWeight="800">+</text>
                  <text x="298" y="162" textAnchor="middle" fill="#38bdf8" fontSize="16" fontWeight="800">−</text>

                  {/* Bulb at top */}
                  <circle
                    cx="228"
                    cy="66"
                    r="24"
                    fill={activeStep === 2 ? "#fef08a" : "#334155"}
                    fillOpacity={activeStep === 2 ? "0.28" : "1"}
                    stroke={activeStep === 2 ? "#fde047" : "#94a3b8"}
                    strokeWidth="2.5"
                  />
                  <text x="228" y="70" textAnchor="middle" fill="#fef08a" fontSize="10.2" fontWeight="800">
                    বাল্ব
                  </text>
                  <text x="228" y="99" textAnchor="middle" fill="#7dd3fc" fontSize="9.4" fontWeight="700">
                    {activeStep === 2 ? "বাল্বের দুই প্রান্তে V = E − Ir" : "বাইরের বর্তনী"}
                  </text>

                  {/* Moving positive test charges showing conventional loop */}
                  {[0, 1, 2, 3].map((i) => (
                    <g key={i} className="emf-charge-dot">
                      <circle r="6.5" fill="#fb7185" />
                      <text y="3" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">
                        +
                      </text>
                    </g>
                  ))}

                  <text x="235" y="206" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
                    {activeStep === 1
                      ? "একক +1 C চার্জ পুরো লুপ ঘুরাতে ব্যাটারির মোট কাজ = E (ভোল্ট)"
                      : "ব্যাটারির ভেতরে Ir ভোল্টেজ নষ্ট হয় → তাই V < E"}
                  </text>
                </g>
              )}

              {/* Step 3: Side-by-side Open vs Closed comparison */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#bbf7d0" fontSize="11.4" fontWeight="700">
                    এক নজরে পার্থক্য: খোলা বর্তনী বনাম বন্ধ (চালু) বর্তনী
                  </text>
                  {/* Open card */}
                  <rect x="28" y="54" width="194" height="142" rx="14" fill="#1e293b" stroke="#38bdf8" strokeWidth="2.2" />
                  <text x="125" y="80" textAnchor="middle" fill="#7dd3fc" fontSize="11.6" fontWeight="800">
                    সুইচ অফ (I = 0)
                  </text>
                  <text x="125" y="114" textAnchor="middle" fill="#fde047" fontSize="22" fontWeight="800">
                    V = E
                  </text>
                  <text x="125" y="142" textAnchor="middle" fill="#e2e8f0" fontSize="10.2">
                    E = 1.5 V, মাপা V = 1.5 V
                  </text>
                  <text x="125" y="168" textAnchor="middle" fill="#94a3b8" fontSize="9.4">
                    অভ্যন্তরীণ রোধে কোনো ক্ষয় নেই ✓
                  </text>

                  {/* Closed card */}
                  <rect x="248" y="54" width="194" height="142" rx="14" fill="#1e293b" stroke="#f59e0b" strokeWidth="2.2" />
                  <text x="345" y="80" textAnchor="middle" fill="#fdba74" fontSize="11.6" fontWeight="800">
                    সুইচ অন (I &gt; 0)
                  </text>
                  <text x="345" y="114" textAnchor="middle" fill="#fb7185" fontSize="22" fontWeight="800">
                    V = E − Ir
                  </text>
                  <text x="345" y="142" textAnchor="middle" fill="#e2e8f0" fontSize="10.2">
                    E = 1.5 V, বাল্বে V = 1.4 V
                  </text>
                  <text x="345" y="168" textAnchor="middle" fill="#fca5a5" fontSize="9.4">
                    ০.১ V ব্যাটারির ভেতরে ব্যয় হয়!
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
