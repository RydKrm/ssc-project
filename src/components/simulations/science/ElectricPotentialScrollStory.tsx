"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface PotentialStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: PotentialStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "মূল সংজ্ঞা",
    title: "তড়িৎ বিভব (Electric Potential, V) কী?",
    body: (
      <>
        মাটি থেকে একটি পাথরকে ওপরে তুলতে যেমন অভিকর্ষের বিরুদ্ধে কাজ করতে হয়,
        ঠিক তেমনি অসীম দূরত্ব (যেখানে কোনো বৈদ্যুতিক প্রভাব নেই) থেকে একটি{" "}
        <strong>একক ধনাত্মক চার্জ (+1 C)</strong>-কে কোনো তড়িৎ ক্ষেত্রের ভেতর
        একটি নির্দিষ্ট বিন্দুতে ঠেলে আনতে যতটুকু <strong>কাজ (W)</strong> করতে
        হয়, তাকেই ওই বিন্দুর <strong>তড়িৎ বিভব (V)</strong> বলে। এর সূত্র{" "}
        <span className="font-mono text-[0.92em]">V = W / q</span> এবং এসআই
        একক <strong>ভোল্ট (V)</strong> — যেখানে{" "}
        <span className="font-mono text-[0.92em]">1 V = 1 J/C</span> মানে হলো{" "}
        <span className="font-mono text-[0.92em]">1 C</span> চার্জকে ওই বিন্দুতে
        আনতে <span className="font-mono text-[0.92em]">1 J</span> কাজ করতে হয়!
        মনে রাখো, প্রাবল্য ভেক্টর হলেও বিভব একটি{" "}
        <strong>স্কেলার রাশি</strong> — অর্থাৎ এর শুধু মান আছে, কোনো দিক নেই।
      </>
    ),
    caption:
      "অসীম থেকে +1 C চার্জ আনতে কৃতকাজই হলো ওই বিন্দুর তড়িৎ বিভব (V = W/q) ✓",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "বিন্দু চার্জের বিভব",
    title: "উৎস চার্জ Q থেকে r দূরত্বে বিভব: V = kQ / r",
    body: (
      <>
        একটি বিন্দু চার্জ <strong>Q</strong> থেকে <strong>r</strong> দূরত্বে
        তড়িৎ বিভব বের করার সূত্র হলো{" "}
        <span className="font-mono text-[0.92em]">V = k · Q / r</span>। এই
        সূত্রটি ব্যবহার করার সময় প্রাবল্যের সাথে দুটি খুব জরুরি পার্থক্য মনে
        রাখতে হয়! প্রথমত, প্রাবল্যের সূত্রে নিচে থাকে{" "}
        <span className="font-mono text-[0.92em]">r²</span>, কিন্তু বিভবের
        সূত্রে নিচে থাকে শুধু <strong>r</strong>। দ্বিতীয়ত, বিভবের হিসাবে{" "}
        <strong>Q-এর চিহ্নসহ (+ বা −)</strong> মান বসাতে হয় — তাই ধনাত্মক চার্জের
        চারপাশে বিভব হয় <strong>ধনাত্মক (+V)</strong> (কারণ +1 C আনতে বিকর্ষণের
        বিরুদ্ধে কাজ করতে হয়), আর ঋণাত্মক চার্জের চারপাশে বিভব হয়{" "}
        <strong>ঋণাত্মক (−V)</strong> (কারণ +1 C চার্জটি নিজেই আকর্ষণে কাছে
        চলে আসে)!
      </>
    ),
    caption: "V = k · Q / r (স্কেলার) — চার্জের চিহ্ন (+/−) সরাসরি সূত্রে বসে ✓",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বিভব পার্থক্য",
    title: "বিভব পার্থক্য (ΔV) থেকেই তৈরি হয় তড়িৎ প্রবাহ!",
    body: (
      <>
        সমতল মাটিতে পানি যেমন নিজে থেকে একদিকে বয়ে যায় না, কেবল উঁচু জায়গা থেকে
        নিচু জায়গায় গড়িয়ে পড়ে — ঠিক তেমনি একটি তারের দুই প্রান্তে{" "}
        <strong>বিভব সমান</strong> থাকলে কোনো বিদ্যুৎ প্রবাহিত হয় না! দুই
        বিন্দুর মাঝে <strong>বিভবের পার্থক্য (ΔV = V_A − V_B = W/q)</strong>{" "}
        থাকলেই (যেমন ব্যাটারির দুই প্রান্তে) চার্জ চলাচল শুরু করে। প্রথাগতভাবে
        ধনাত্মক চার্জ বা তড়িৎ প্রবাহের দিক ধরা হয়{" "}
        <strong>উচ্চ বিভব থেকে নিম্ন বিভবের</strong> দিকে; তবে ধাতব তারের
        ভেতর আসল ঋণাত্মক <strong>ইলেকট্রনগুলো</strong> ঠিক তার উল্টো দিকে —
        অর্থাৎ <strong>নিম্ন বিভব (−) থেকে উচ্চ বিভবের (+)</strong> দিকে ছুটে
        চলে!
      </>
    ),
    caption:
      "উচ্চ বিভব → নিম্ন বিভব (তড়িৎ প্রবাহ); ইলেকট্রন ঠিক উল্টো দিকে (− → +) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "লাইভ স্লাইডার",
    title: "দূরত্ব (r) বদলে বিভব V = kQ/r ও প্রাবল্যের সম্পর্ক দেখো",
    body: (
      <>
        উৎস চার্জ <span className="font-mono text-[0.92em]">Q = +2 µC</span>-এর
        সাপেক্ষে ওপরের স্লাইডার দিয়ে দূরত্ব (<strong>r</strong>) বাড়িয়ে ও
        কমিয়ে খেয়াল করো: যেহেতু{" "}
        <span className="font-mono text-[0.92em]">V ∝ 1/r</span>, তাই দূরত্ব{" "}
        <strong>দ্বিগুণ</strong> করলে বিভব কমে ঠিক <strong>অর্ধেক</strong> হয়ে
        যায় (অথচ প্রাবল্য কমে যেত এক-চতুর্থাংশ!)। আর দুটি সমান্তরাল ধাতব পাতের
        মাঝখানে যদি <span className="font-mono text-[0.92em]">d</span> দূরত্বে
        বিভব পার্থক্য <span className="font-mono text-[0.92em]">V</span> থাকে,
        তবে সেখানকার সুষম তড়িৎ প্রাবল্য হয়{" "}
        <span className="font-mono text-[0.92em]">E = V / d</span> — এজন্যই
        প্রাবল্যের একক N/C-এর পাশাপাশি <strong>V/m</strong>-ও লেখা হয়!
      </>
    ),
    caption: "r দ্বিগুণ ⇒ বিভব V অর্ধেক (V ∝ 1/r); সুষম ক্ষেত্রে E = V/d ✓",
  },
];

export function ElectricPotentialScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [distR, setDistR] = useState<number>(0.5);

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
        const dot = root.querySelector<SVGGElement>(".ep-push-q");
        if (!dot) return;
        const sim = { p: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          p: 1,
          duration: 2.8,
          ease: "power1.inOut",
          onUpdate: () => {
            const x = 404 - sim.p * 184;
            dot.setAttribute("transform", `translate(${x.toFixed(1)}, 114)`);
          },
        });
      } else if (activeStep === 2) {
        const eDots = root.querySelectorAll<SVGCircleElement>(".ep-flow-e");
        const sim = { t: 0 };
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 3,
          duration: 3,
          ease: "none",
          onUpdate: () => {
            eDots.forEach((d, i) => {
              const p = (sim.t * 0.45 + i * 0.33) % 1;
              d.setAttribute("cx", (366 - p * 262).toFixed(1));
            });
          },
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  // Exact potential V = k * (2 µC) / r = 18000 / r (Volts)
  const voltVal = 18000 / distR;
  const pointX = 112 + ((distR - 0.3) / 1.7) * 290;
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
      data-electric-potential-story="true"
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
                অ্যানিমেশন · তড়িৎ বিভব (V)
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

          {activeStep === 3 && (
            <div className="mb-2 flex items-center gap-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-1.5 sm:mb-3 sm:px-3">
              <label
                htmlFor="ep-r-slider"
                className="shrink-0 text-[10.5px] font-semibold text-foreground sm:text-[11.5px]"
              >
                দূরত্ব (r):{" "}
                <span className="font-mono text-accent">
                  {toBanglaDigits(distR.toFixed(1))} m
                </span>{" "}
                <span className="text-muted">(Q = +2 µC)</span>
              </label>
              <input
                id="ep-r-slider"
                type="range"
                min={0.3}
                max={2.0}
                step={0.1}
                value={distR}
                onChange={(e) => setDistR(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-accent"
              />
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 226"
              className="h-auto w-full"
              role="img"
              aria-label="তড়িৎ বিভব, বিভব পার্থক্য এবং দূরত্বের সাথে বিভবের পরিবর্তনের চিত্র"
            >
              <defs>
                <filter id="epGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 0: Bringing +1 C from infinity to point A */}
              {activeStep === 0 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    অসীম থেকে +1 C চার্জ A বিন্দুতে আনতে কৃতকাজ = V = W / q
                  </text>
                  <line x1="210" y1="114" x2="416" y2="114" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.4" />

                  <circle cx="96" cy="114" r="32" fill="#f43f5e" fillOpacity="0.16" stroke="#fb7185" strokeDasharray="4 3" strokeWidth="1.2" />
                  <circle cx="96" cy="114" r="22" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.8" />
                  <text x="96" y="120" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">+Q</text>

                  {/* Target point A */}
                  <circle cx="220" cy="114" r="6" fill="#4ade80" />
                  <text x="220" y="140" textAnchor="middle" fill="#86efac" fontSize="10" fontWeight="700">বিন্দু A</text>

                  {/* Infinity label */}
                  <text x="412" y="140" textAnchor="middle" fill="#94a3b8" fontSize="11" fontWeight="700">∞ (অসীম)</text>
                  <text x="312" y="84" textAnchor="middle" fill="#fde047" fontSize="10" fontWeight="700">← কাজ W করে আনতে হয়</text>

                  {/* Animated +1 C charge */}
                  <g className="ep-push-q">
                    <circle r="12" fill="#38bdf8" filter="url(#epGlow)" />
                    <text y="4" textAnchor="middle" fill="#082f49" fontSize="9.5" fontWeight="800">+1C</text>
                  </g>

                  <rect x="96" y="180" width="278" height="28" rx="9" fill="#0f172a" stroke="#4ade80" strokeWidth="1" />
                  <text x="235" y="198" textAnchor="middle" fill="#bbf7d0" fontSize="10.2" fontWeight="700">
                    এসআই একক: ভোল্ট (1 V = 1 J/C) · স্কেলার রাশি ✓
                  </text>
                </g>
              )}

              {/* Step 1: +Q gives +V, -Q gives -V */}
              {activeStep === 1 && (
                <g>
                  <text x="235" y="26" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    বিন্দু চার্জের বিভব: V = k · Q / r (চিহ্নসহ বসে!)
                  </text>
                  <rect x="20" y="46" width="206" height="160" rx="12" fill="#4c0519" fillOpacity="0.45" stroke="#fb7185" strokeWidth="1.5" />
                  <circle cx="123" cy="108" r="22" fill="#e11d48" />
                  <text x="123" y="114" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">+Q</text>
                  <text x="123" y="156" textAnchor="middle" fill="#fda4af" fontSize="11" fontWeight="700">ধনাত্মক বিভব (+V)</text>
                  <text x="123" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">বিকর্ষণের বিরুদ্ধে কাজ করতে হয়</text>

                  <rect x="244" y="46" width="206" height="160" rx="12" fill="#3b0764" fillOpacity="0.48" stroke="#c084fc" strokeWidth="1.5" />
                  <circle cx="347" cy="108" r="22" fill="#7e22ce" />
                  <text x="347" y="114" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">−Q</text>
                  <text x="347" y="156" textAnchor="middle" fill="#e9d5ff" fontSize="11" fontWeight="700">ঋণাত্মক বিভব (−V)</text>
                  <text x="347" y="176" textAnchor="middle" fill="#cbd5e1" fontSize="9.2">আকর্ষণের কারণে ক্ষেত্রই কাজ করে</text>
                </g>
              )}

              {/* Step 2: Potential difference & flow direction */}
              {activeStep === 2 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    বিভব পার্থক্য: ΔV = V_A − V_B = W / q
                  </text>

                  {/* High potential terminal */}
                  <rect x="34" y="64" width="76" height="96" rx="12" fill="#881337" stroke="#fb7185" strokeWidth="2" />
                  <text x="72" y="102" textAnchor="middle" fill="#ffe4e6" fontSize="11" fontWeight="700">উচ্চ বিভব</text>
                  <text x="72" y="124" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="800">(+12 V)</text>

                  {/* Low potential terminal */}
                  <rect x="360" y="64" width="76" height="96" rx="12" fill="#3b0764" stroke="#c084fc" strokeWidth="2" />
                  <text x="398" y="102" textAnchor="middle" fill="#f3e8ff" fontSize="11" fontWeight="700">নিম্ন বিভব</text>
                  <text x="398" y="124" textAnchor="middle" fill="#d8b4fe" fontSize="13" fontWeight="800">(0 V)</text>

                  {/* Connecting wire */}
                  <line x1="110" y1="112" x2="360" y2="112" stroke="#64748b" strokeWidth="10" strokeLinecap="round" />

                  {/* Conventional current arrow (top) */}
                  <text x="235" y="76" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="700">
                    প্রচলিত তড়িৎ প্রবাহ (+) →
                  </text>

                  {/* Electrons flowing right to left */}
                  {[0, 1, 2].map((i) => (
                    <circle key={i} className="ep-flow-e" cy="112" r="5" fill="#38bdf8" filter="url(#epGlow)" />
                  ))}
                  <text x="235" y="150" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700">
                    ← মুক্ত ইলেকট্রন প্রবাহ (−)
                  </text>

                  <rect x="88" y="182" width="294" height="26" rx="8" fill="#14532d" stroke="#4ade80" strokeWidth="1" />
                  <text x="235" y="199" textAnchor="middle" fill="#bbf7d0" fontSize="9.8" fontWeight="700">
                    ΔV = 12 V − 0 V = 12 V → এই পার্থক্যই চার্জকে চালায় ✓
                  </text>
                </g>
              )}

              {/* Step 3: Interactive distance vs potential readout */}
              {activeStep === 3 && (
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.2" fontWeight="700">
                    দূরত্ব বাড়লে বিভব V = kQ / r কীভাবে কমে?
                  </text>
                  <line x1="88" y1="116" x2="424" y2="116" stroke="#64748b" strokeDasharray="4 4" strokeWidth="1.4" />
                  <circle cx="88" cy="116" r="24" fill="#e11d48" stroke="#ffe4e6" strokeWidth="1.8" />
                  <text x="88" y="121" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800">+2µC</text>

                  {/* Equipotential hint arc */}
                  <circle cx="88" cy="116" r={Math.max(30, pointX - 88)} fill="none" stroke="#4ade80" strokeOpacity="0.28" strokeDasharray="4 4" strokeWidth="1.2" />

                  <circle cx={pointX} cy="116" r="8" fill="#4ade80" filter="url(#epGlow)" />
                  <text x={pointX} y="96" textAnchor="middle" fill="#bbf7d0" fontSize="10" fontWeight="700">
                    r = {toBanglaDigits(distR.toFixed(1))} m
                  </text>
                  <text x={pointX} y="142" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="700">
                    V = {(voltVal / 1000).toFixed(1)} kV
                  </text>

                  <rect x="64" y="180" width="342" height="28" rx="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.1" />
                  <text x="235" y="198" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700">
                    {`V = (9×10⁹ · 2×10⁻⁶) / ${distR.toFixed(1)} = ${Math.round(voltVal).toLocaleString("en-US")} V · (E = V/d)`}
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
