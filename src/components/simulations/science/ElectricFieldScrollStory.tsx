"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface FieldStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: FieldStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মূল ধারণা",
    title: "তড়িৎ ক্ষেত্র (Electric Field) কী?",
    body: (
      <>
        একটি চুম্বক যেমন তার চারপাশের জায়গাটিকে পাল্টে দিয়ে লোহার টুকরোকে দূর
        থেকেই টানে, ঠিক তেমনি একটি আহিত বস্তু (<strong>উৎস চার্জ Q</strong>)
        তার চারপাশের শূন্যস্থানে এক ধরনের অদৃশ্য বৈদ্যুতিক প্রভাব ছড়িয়ে রাখে!
        তাই কোনো আহিত বস্তুর চারপাশের যে অঞ্চলজুড়ে অন্য কোনো চার্জ আনলে সেটি
        সাথে সাথেই <strong>তড়িৎ আকর্ষণ বা বিকর্ষণ বল</strong> অনুভব করে, সেই
        পুরো অঞ্চলটিকেই ওই চার্জের <strong>তড়িৎ ক্ষেত্র (Electric Field)</strong>{" "}
        বলে। সহজ কথায় — স্পর্শ ছাড়াই বল কাজ করার &ldquo;অদৃশ্য মাধ্যমটিই&rdquo;
        হলো তড়িৎ ক্ষেত্র।
      </>
    ),
    caption: "উৎস চার্জ Q-এর চারপাশে প্রভাবিত অঞ্চলটিই হলো তার তড়িৎ ক্ষেত্র।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "তীব্রতা (E = F/q)",
    title: "তড়িৎ ক্ষেত্র প্রাবল্য বা তীব্রতা (E)",
    body: (
      <>
        তড়িৎ ক্ষেত্রের কোনো বিন্দু কতটা শক্তিশালী তা মাপতে সেখানে একটি খুব ছোট{" "}
        <strong>ধনাত্মক পরীক্ষামূলক চার্জ (+q)</strong> রাখা হয় (এটি এত ছোট ধরা
        হয় যেন উৎস চার্জের নিজের ক্ষেত্রটি নষ্ট না হয়)। ওই পরীক্ষামূলক চার্জের
        প্রতি একক মানের ওপর যে বল কাজ করে, তাকেই বলে{" "}
        <strong>তড়িৎ প্রাবল্য বা তীব্রতা (E)</strong> — অর্থাৎ{" "}
        <span className="font-mono text-[0.92em]">E = F / q</span>। ধরো কোনো
        বিন্দুতে প্রাবল্য{" "}
        <span className="font-mono text-[0.92em]">5 N/C</span> — এর মানে হলো
        সেখানে <span className="font-mono text-[0.92em]">1 C</span> চার্জ রাখলে
        সে <span className="font-mono text-[0.92em]">5 N</span> বল অনুভব করবে,
        আর <span className="font-mono text-[0.92em]">2 C</span> রাখলে অনুভব করবে{" "}
        <span className="font-mono text-[0.92em]">10 N</span>! কুলম্বের সূত্র
        বসালে <span className="font-mono text-[0.92em]">Q</span> থেকে{" "}
        <span className="font-mono text-[0.92em]">r</span> দূরত্বে তীব্রতা হয়{" "}
        <span className="font-mono text-[0.92em]">E = k · |Q| / r²</span> (একক:{" "}
        <strong>N/C</strong>, এটি একটি <strong>ভেক্টর রাশি</strong>)।
      </>
    ),
    caption:
      "E = F / q = k · |Q| / r² (একক: N/C) — দিক হলো +q যেদিকে বল অনুভব করে।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "তড়িৎ বলরেখা",
    title: "ধনাত্মক (+) থেকে বের হয়, ঋণাত্মক (−)-এ প্রবেশ করে!",
    body: (
      <>
        তড়িৎ ক্ষেত্র চোখে দেখা যায় না, তাই এর দিক ও শক্তি সহজে বোঝার জন্য আমরা
        কাল্পনিক রেখা আঁকি — এদের বলে{" "}
        <strong>তড়িৎ বলরেখা (Electric Field Lines)</strong>। মনে রেখো, এগুলো
        বাস্তব কোনো তার নয়; বরং ক্ষেত্রের ভেতর একটি মুক্ত ধনাত্মক (+) চার্জ
        ছেড়ে দিলে সেটি যে পথে চলত, সেই পথটাই বলরেখা! তাই{" "}
        <strong>ধনাত্মক চার্জ (+)</strong> থেকে বলরেখাগুলো সবসময়{" "}
        <strong>বাইরের দিকে ছড়িয়ে বের হয়</strong> (বিকর্ষণের কারণে), আর{" "}
        <strong>ঋণাত্মক চার্জ (−)</strong>-এর দিকে বলরেখাগুলো সবসময়{" "}
        <strong>ভেতরের দিকে ছুটে প্রবেশ করে</strong> (আকর্ষণের কারণে)। বাটনে
        ক্লিক করে দুটি চিহ্নেরই দিক পরিবর্তন নিজে দেখে নাও!
      </>
    ),
    caption: "বলরেখা: (+) থেকে বাইরের দিকে নির্গত, (−)-এর ভেতরের দিকে প্রবেশ ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "দুটি চার্জের ক্ষেত্র",
    title: "বিপরীত চার্জে বলরেখা + থেকে − এ যায় (এবং কখনো ছেদ করে না!)",
    body: (
      <>
        যখন একটি <strong>ধনাত্মক (+)</strong> ও একটি{" "}
        <strong>ঋণাত্মক (−)</strong> চার্জকে পাশাপাশি রাখা হয় (একে{" "}
        <strong>তড়িৎ দ্বিমেরু বা ডাইপোল</strong> বলে), তখন বলরেখাগুলো ধনাত্মক
        চার্জ থেকে বের হয়ে সুন্দর বাঁকা পথে ঋণাত্মক চার্জে গিয়ে শেষ হয় — যেন
        দুটি চার্জের মধ্যে এক অদৃশ্য আকর্ষণের সেতু তৈরি হয়েছে! এখানে পরীক্ষার
        জন্য খুব জরুরি একটি নিয়ম হলো:{" "}
        <strong>দুটি তড়িৎ বলরেখা কখনোই একে অপরকে ছেদ করে না</strong>। কারণ
        যদি তারা কোনো এক বিন্দুতে ছেদ করত, তবে ওই একই বিন্দুতে রাখা একটি
        পরীক্ষামূলক চার্জের ওপর তড়িৎ বলের দুটি ভিন্ন দিক থাকতে হতো — যা বাস্তবে
        একেবারেই অসম্ভব!
      </>
    ),
    caption:
      "বলরেখা (+) থেকে (−) এ যায় — এবং দুটি বলরেখা কখনো একে অপরকে ছেদ করে না ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "দূরত্ব ও ঘনত্ব",
    title: "চার্জের কাছে ক্ষেত্র শক্তিশালী, দূরে গেলে দুর্বল!",
    body: (
      <>
        একটি বলরেখার ছবি দেখে শুধু দিকই নয়, ক্ষেত্রের শক্তিও সহজেই বোঝা যায় —
        বলরেখাগুলোর <strong>ঘনত্ব</strong> দেখে! উৎস চার্জের{" "}
        <strong>খুব কাছে</strong> রেখাগুলো একদম <strong>গায়ে গায়ে ঘন</strong>{" "}
        হয়ে থাকে, তাই সেখানে তড়িৎ প্রাবল্য <strong>অত্যন্ত শক্তিশালী</strong>।
        কিন্তু চার্জ থেকে যত <strong>দূরে</strong> যাওয়া যায়, একই সংখ্যক বলরেখা
        বড় জায়গায় ছড়িয়ে গিয়ে বেশ <strong>পাতলা</strong> হয়ে পড়ে — তাই দূরত্ব{" "}
        <strong>২ গুণ</strong> হলে তড়িৎ প্রাবল্য কমে{" "}
        <strong>এক-চতুর্থাংশ (১/৪)</strong> হয়ে যায় এবং{" "}
        <strong>৩ গুণ</strong> হলে কমে <strong>১/৯ অংশ</strong> হয় (
        <span className="font-mono text-[0.92em]">E ∝ 1/r²</span>)।
      </>
    ),
    caption:
      "কাছে বলরেখা ঘন → ক্ষেত্র শক্তিশালী · দূরে বলরেখা পাতলা → ক্ষেত্র দুর্বল ✓",
  },
];

const CX = 235;
const CY = 114;
const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function ElectricFieldScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [chargeSign, setChargeSign] = useState<"pos" | "neg">("pos");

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

      if (activeStep === 0 || activeStep === 4) {
        const rings = root.querySelectorAll<SVGCircleElement>(".ef-zone-ring");
        if (rings.length) {
          tlRef.current = gsap.timeline({ repeat: -1, yoyo: true }).fromTo(
            rings,
            { opacity: 0.25 },
            { opacity: 0.72, duration: 1.4, stagger: 0.15, ease: "sine.inOut" }
          );
        }
      } else if (activeStep === 2) {
        const dots = root.querySelectorAll<SVGCircleElement>(".ef-line-dot");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 2.2,
          duration: 2.2,
          ease: "none",
          onUpdate: () => {
            const p = (sim.t % 2.2) / 2.2;
            const r = chargeSign === "pos" ? 28 + p * 66 : 94 - p * 66;
            dots.forEach((dot, i) => {
              const rad = (ANGLES[i % ANGLES.length] * Math.PI) / 180;
              dot.setAttribute("cx", (CX + r * Math.cos(rad)).toFixed(1));
              dot.setAttribute("cy", (CY + r * Math.sin(rad)).toFixed(1));
              dot.setAttribute("opacity", (1 - Math.abs(p - 0.5) * 1.4).toFixed(2));
            });
          },
        });
      } else if (activeStep === 3) {
        const curves = root.querySelectorAll<SVGPathElement>(".ef-dip-curve");
        const dots = root.querySelectorAll<SVGCircleElement>(".ef-dip-dot");
        const sim = { p: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          p: 1,
          duration: 2.4,
          ease: "none",
          onUpdate: () => {
            curves.forEach((curve, i) => {
              const dot = dots[i];
              if (!dot) return;
              const len = curve.getTotalLength();
              const pt = curve.getPointAtLength(len * sim.p);
              dot.setAttribute("cx", pt.x.toFixed(1));
              dot.setAttribute("cy", pt.y.toFixed(1));
            });
          },
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep, chargeSign], revertOnUpdate: true }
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
      data-electric-field-story="true"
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
                    "font-mono text-[10px] font-semibold transition-colors duration-300",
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
                অ্যানিমেশন · তড়িৎ ক্ষেত্র ও বলরেখা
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

          {activeStep === 2 && (
            <div className="mb-2 flex items-center gap-1.5 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-1.5 sm:mb-3 sm:px-3">
              <button
                type="button"
                onClick={() => setChargeSign("pos")}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition-colors",
                  chargeSign === "pos"
                    ? "bg-rose-500 text-white"
                    : "bg-surface text-muted hover:text-foreground"
                )}
              >
                ধনাত্মক চার্জ (+)
              </button>
              <button
                type="button"
                onClick={() => setChargeSign("neg")}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition-colors",
                  chargeSign === "neg"
                    ? "bg-purple-600 text-white"
                    : "bg-surface text-muted hover:text-foreground"
                )}
              >
                ঋণাত্মক চার্জ (−)
              </button>
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 228"
              className="h-auto w-full"
              role="img"
              aria-label="তড়িৎ ক্ষেত্র, প্রাবল্য এবং তড়িৎ বলরেখার অ্যানিমেশন"
            >
              <defs>
                <filter id="efGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 0: Field region around source charge */}
              {activeStep === 0 && (
                <g>
                  <circle className="ef-zone-ring" cx={CX} cy={CY} r="94" fill="#f43f5e" fillOpacity="0.06" stroke="#fda4af" strokeDasharray="5 4" strokeWidth="1.2" />
                  <circle className="ef-zone-ring" cx={CX} cy={CY} r="68" fill="#f43f5e" fillOpacity="0.1" stroke="#fb7185" strokeDasharray="4 4" strokeWidth="1.2" />
                  <circle className="ef-zone-ring" cx={CX} cy={CY} r="42" fill="#f43f5e" fillOpacity="0.16" stroke="#f43f5e" strokeWidth="1.4" />
                  <circle cx={CX} cy={CY} r="20" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.8" />
                  <text x={CX} y={CY + 5} textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">+Q</text>
                  <text x={CX} y="24" textAnchor="middle" fill="#fecdd3" fontSize="11.2" fontWeight="700">
                    উৎস চার্জের চারপাশের প্রভাবিত অঞ্চল = তড়িৎ ক্ষেত্র
                  </text>
                  <text x="358" y={CY - 4} fill="#fde047" fontSize="9.5" fontWeight="700">← প্রভাবিত অঞ্চল</text>
                </g>
              )}

              {/* Step 1: Test charge +q experiencing force F */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    তড়িৎ প্রাবল্য: E = F / q = k · |Q| / r² (একক: N/C)
                  </text>
                  <line x1="120" y1={CY} x2="318" y2={CY} stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.3" />
                  <circle cx="120" cy={CY} r="24" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.8" />
                  <text x="120" y={CY + 6} textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">+Q</text>
                  <text x="120" y={CY + 40} textAnchor="middle" fill="#fecdd3" fontSize="9.4" fontWeight="700">উৎস চার্জ</text>

                  {/* Test charge +q */}
                  <circle cx="292" cy={CY} r="13" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.6" />
                  <text x="292" y={CY + 4} textAnchor="middle" fill="#082f49" fontSize="10.5" fontWeight="800">+q</text>
                  <text x="292" y={CY + 28} textAnchor="middle" fill="#7dd3fc" fontSize="9.2" fontWeight="700">পরীক্ষামূলক চার্জ</text>

                  {/* Force vector F */}
                  <line x1="308" y1={CY} x2="388" y2={CY} stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
                  <polygon points="394,114 384,108 384,120" fill="#4ade80" />
                  <text x="352" y={CY - 12} textAnchor="middle" fill="#86efac" fontSize="10.5" fontWeight="700">বল F →</text>

                  <text x="206" y={CY - 12} textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">দূরত্ব r</text>
                  <rect x="86" y="182" width="298" height="28" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                  <text x="235" y="200" textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="700">
                    একক ধনাত্মক চার্জে (+1 C) ক্রিয়াশীল বলই প্রাবল্য E ✓
                  </text>
                </g>
              )}

              {/* Step 2: Radial field lines for + or - charge */}
              {activeStep === 2 && (
                <g>
                  <text x="235" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    {chargeSign === "pos"
                      ? "ধনাত্মক (+) চার্জ: বলরেখা বাইরের দিকে বের হয় →"
                      : "ঋণাত্মক (−) চার্জ: বলরেখা ভেতরের দিকে প্রবেশ করে ←"}
                  </text>

                  {ANGLES.map((deg, idx) => {
                    const rad = (deg * Math.PI) / 180;
                    const x1 = CX + 25 * Math.cos(rad);
                    const y1 = CY + 25 * Math.sin(rad);
                    const x2 = CX + 94 * Math.cos(rad);
                    const y2 = CY + 94 * Math.sin(rad);
                    const tipX = chargeSign === "pos" ? x2 : x1;
                    const tipY = chargeSign === "pos" ? y2 : y1;
                    const dir = chargeSign === "pos" ? 1 : -1;
                    const ux = Math.cos(rad) * dir;
                    const uy = Math.sin(rad) * dir;
                    const px = -uy;
                    const py = ux;
                    return (
                      <g key={idx}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={chargeSign === "pos" ? "#fb7185" : "#c084fc"} strokeWidth="1.9" />
                        <polygon
                          points={`${tipX.toFixed(1)},${tipY.toFixed(1)} ${(tipX - ux * 8 + px * 4).toFixed(1)},${(tipY - uy * 8 + py * 4).toFixed(1)} ${(tipX - ux * 8 - px * 4).toFixed(1)},${(tipY - uy * 8 - py * 4).toFixed(1)}`}
                          fill={chargeSign === "pos" ? "#fb7185" : "#c084fc"}
                        />
                        <circle className="ef-line-dot" r="3.4" fill="#fde047" filter="url(#efGlow)" />
                      </g>
                    );
                  })}

                  <circle cx={CX} cy={CY} r="22" fill={chargeSign === "pos" ? "#e11d48" : "#7e22ce"} stroke="#f8fafc" strokeWidth="1.8" />
                  <text x={CX} y={CY + 7} textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">
                    {chargeSign === "pos" ? "+" : "−"}
                  </text>
                </g>
              )}

              {/* Step 3: Dipole field lines (+ to -) */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    তড়িৎ দ্বিমেরু: বলরেখা (+) থেকে বের হয়ে (−)-এ প্রবেশ করে
                  </text>

                  {/* Non-crossing curved field lines */}
                  {[
                    "M 146 114 L 324 114",
                    "M 134 94 Q 235 28 336 94",
                    "M 134 134 Q 235 200 336 134",
                    "M 142 102 Q 235 66 328 102",
                    "M 142 126 Q 235 162 328 126",
                  ].map((d, i) => (
                    <g key={i}>
                      <path className="ef-dip-curve" d={d} fill="none" stroke="#38bdf8" strokeWidth="2" />
                      <circle className="ef-dip-dot" r="3.4" fill="#fde047" filter="url(#efGlow)" />
                    </g>
                  ))}

                  <circle cx="126" cy={CY} r="22" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.8" />
                  <text x="126" y={CY + 7} textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">+</text>
                  <circle cx="344" cy={CY} r="22" fill="#7e22ce" stroke="#f3e8ff" strokeWidth="1.8" />
                  <text x="344" y={CY + 7} textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="800">−</text>

                  <text x="235" y="210" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                    দুটি তড়িৎ বলরেখা কখনোই একে অপরকে ছেদ করে না ✓
                  </text>
                </g>
              )}

              {/* Step 4: Field line density (near strong vs far weak) */}
              {activeStep === 4 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    বলরেখার ঘনত্ব বনাম দূরত্ব (E ∝ 1 / r²)
                  </text>

                  {/* Spreading radial lines to the right */}
                  {[-38, -22, -8, 8, 22, 38].map((deg, idx) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <line
                        key={idx}
                        x1="82"
                        y1={CY}
                        x2={(82 + 340 * Math.cos(rad)).toFixed(1)}
                        y2={(CY + 340 * Math.sin(rad)).toFixed(1)}
                        stroke="#fb7185"
                        strokeWidth="1.8"
                        strokeOpacity="0.85"
                      />
                    );
                  })}

                  {/* Near window box (dense) */}
                  <rect x="132" y="84" width="36" height="60" rx="6" fill="none" stroke="#4ade80" strokeWidth="2.2" />
                  <text x="150" y="76" textAnchor="middle" fill="#86efac" fontSize="9.4" fontWeight="700">কাছে: ঘন!</text>
                  <text x="150" y="160" textAnchor="middle" fill="#86efac" fontSize="9">E শক্তিশালী</text>

                  {/* Far window box (sparse) */}
                  <rect x="330" y="84" width="36" height="60" rx="6" fill="none" stroke="#fde047" strokeWidth="2.2" />
                  <text x="348" y="76" textAnchor="middle" fill="#fef08a" fontSize="9.4" fontWeight="700">দূরে: পাতলা</text>
                  <text x="348" y="160" textAnchor="middle" fill="#fef08a" fontSize="9">E দুর্বল</text>

                  <circle cx="82" cy={CY} r="22" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.8" />
                  <text x="82" y={CY + 7} textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">+Q</text>

                  <text x="235" y="210" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="600">
                    দূরত্ব ২ গুণ হলে ক্ষেত্র প্রাবল্য কমে ১/৪ ভাগ হয়ে যায় ✓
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
