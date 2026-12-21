"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface RelStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: RelStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "দুটি মাধ্যম",
    title: "আপেক্ষিক প্রতিসরাঙ্ক: কার সাপেক্ষে কার তুলনা?",
    body: (
      <>
        আলো যখন একটি স্বচ্ছ মাধ্যম (<strong>১ম মাধ্যম</strong>) থেকে আরেকটি
        স্বচ্ছ মাধ্যমে (<strong>২য় মাধ্যম</strong>) প্রবেশ করে, তখন তাদের{" "}
        <strong>ফেজ বেগের অনুপাতকেই</strong> প্রথম মাধ্যমের সাপেক্ষে দ্বিতীয়
        মাধ্যমের <strong>আপেক্ষিক প্রতিসরাঙ্ক</strong> (
        <span className="font-mono text-[0.92em]">₁η₂</span>) বলে। এটি{" "}
        <strong>আলোর প্রতিসরণের</strong> ফলেই ঘটে (প্রতিফলনের নয়)।
      </>
    ),
    caption: "১ম মাধ্যম → ২য় মাধ্যম: দুটি মাধ্যমের আলোকীয় ঘনত্বের তুলনাই আপেক্ষিক প্রতিসরাঙ্ক।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "পরম বনাম আপেক্ষিক",
    title: "শূন্যস্থানের সাপেক্ষে মাপলে পরম প্রতিসরাঙ্ক (n = c/v)",
    body: (
      <>
        শূন্যস্থানের সাপেক্ষে কোনো মাধ্যমের প্রতিসরাঙ্ক হলো{" "}
        <strong>পরম প্রতিসরাঙ্ক</strong>। যেমন বায়ু থেকে পানিতে গেলে{" "}
        <span className="font-mono text-[0.92em]">n_w = 1.33</span>, আর বায়ু
        থেকে কাচে গেলে{" "}
        <span className="font-mono text-[0.92em]">n_g = 1.50</span>। কাচে
        আলোর ফেজ বেগ পানির চেয়ে কম, তাই কাচের পরম প্রতিসরাঙ্ক বেশি।
      </>
    ),
    caption: "শূন্যস্থানে c = 3.00, পানিতে v ≈ 2.25, কাচে v = 2.00 (×10⁸ m/s)।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "পানি → কাচ",
    title: "পানি থেকে কাচে গেলে কতটা বেঁকে যায়?",
    body: (
      <>
        এবার বায়ু নয় — সরাসরি <strong>পানি থেকে কাচে</strong> আলো পাঠাও!
        তাহলে পানির সাপেক্ষে কাচের আপেক্ষিক প্রতিসরাঙ্ক হবে:{" "}
        <span className="font-mono text-[0.92em]">
          _wη_g = n_g / n_w = 1.50 / 1.33 ≈ 1.125
        </span>
        । বায়ু → কাচের (১.৫০) তুলনায় এই অনুপাতটি ছোট, তাই পানি থেকে কাচে আলো{" "}
        <strong>তুলনামূলক কম বেঁকে</strong> অভিলম্বের দিকে যায়!
      </>
    ),
    caption: "পানি (n=1.33) → কাচ (n=1.50): আপেক্ষিক প্রতিসরাঙ্ক কম বলে বাঁকও কম (i=45° → r≈38.9°)।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "বায়ু → কাচ তুলনা",
    title: "একই আপতন কোণে বায়ু → কাচ বনাম পানি → কাচ",
    body: (
      <>
        পাশাপাশি দেখো: একই <span className="font-mono text-[0.92em]">45°</span>{" "}
        আপতন কোণে আলো <strong>বায়ু থেকে কাচে</strong> ঢুকলে{" "}
        <span className="font-mono text-[0.92em]">r ≈ 28.1°</span> (অনেক বেশি
        বাঁক, <span className="font-mono text-[0.92em]">η = 1.50</span>)। কিন্তু{" "}
        <strong>পানি থেকে কাচে</strong> ঢুকলে{" "}
        <span className="font-mono text-[0.92em]">r ≈ 38.9°</span> (কম বাঁক,{" "}
        <span className="font-mono text-[0.92em]">η = 1.125</span>)!
      </>
    ),
    caption: "আপেক্ষিক প্রতিসরাঙ্ক যত বেশি, বিভেদতলে আলোর বাঁক তত বেশি ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "উল্টো পথ",
    title: "মাধ্যম উল্টে দিলে আপেক্ষিক প্রতিসরাঙ্কও উল্টে যায়!",
    body: (
      <>
        আলো যদি <strong>কাচ থেকে পানিতে</strong> যায় (উল্টো পথে), তবে কাচের
        সাপেক্ষে পানির প্রতিসরাঙ্ক হবে{" "}
        <span className="font-mono text-[0.92em]">
          _gη_w = 1 / _wη_g = 1.33 / 1.50 ≈ 0.89
        </span>
        । মানটি ১-এর চেয়ে ছোট হওয়ায় আলো এবার অভিলম্ব থেকে{" "}
        <strong>দূরে সরে যায়</strong>!
      </>
    ),
    caption: "মূল সূত্র: ₁η₂ × ₂η₁ = 1 — দিক উল্টে দিলে অনুপাতটি ব্যস্তানুপাতিক হয় ✓",
  },
];

const CX = 235;
const CY = 116;
const RAY_LEN = 96;

function degToRad(d: number) {
  return (d * Math.PI) / 180;
}

function radToDeg(r: number) {
  return (r * 180) / Math.PI;
}

export function RelativeRefractiveIndexScrollStory() {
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

  // Compute exact rays for steps 2, 3, 4
  const i45 = degToRad(45);
  const rWaterGlass = radToDeg(Math.asin((1.3333 / 1.5) * Math.sin(i45))); // ~38.94°
  const rAirGlass = radToDeg(Math.asin((1.0 / 1.5) * Math.sin(i45))); // ~28.13°
  const rGlassWater = radToDeg(Math.asin((1.5 / 1.3333) * Math.sin(degToRad(38.94)))); // 45.0°

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const root = stageRef.current;
      if (!root) return;
      const sim = { t: 0 };

      if (activeStep === 1) {
        // Animate wave/crest markers comparing phase velocities c, c/1.33, c/1.50
        const dots = root.querySelectorAll<SVGCircleElement>(".rr-vel-dot");
        const bars = root.querySelectorAll<SVGRectElement>(".rr-vel-bar");
        const speeds = [1.0, 0.75, 0.667];
        const x0 = 96;
        const maxLen = 304;

        const render = () => {
          const cycle = (sim.t % 4.2) / 3.0;
          speeds.forEach((sp, i) => {
            const p = Math.min(1, cycle * sp);
            const x = x0 + p * maxLen;
            dots[i]?.setAttribute("cx", x.toFixed(1));
            bars[i]?.setAttribute("width", (p * maxLen).toFixed(1));
          });
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 4.2,
          duration: 4.2,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      if (activeStep === 0 || activeStep === 2 || activeStep === 4) {
        const dots = root.querySelectorAll<SVGCircleElement>(".rr-ray-dot");
        const isStep4 = activeStep === 4;
        const inDeg = isStep4 ? 38.94 : 45;
        const outDeg = isStep4 ? rGlassWater : rWaterGlass;
        const n1 = isStep4 ? 1.5 : 1.3333;
        const n2 = isStep4 ? 1.3333 : 1.5;

        const pIn = {
          x: CX - RAY_LEN * Math.sin(degToRad(inDeg)),
          y: CY - RAY_LEN * Math.cos(degToRad(inDeg)),
        };
        const pOut = {
          x: CX + RAY_LEN * Math.sin(degToRad(outDeg)),
          y: CY + RAY_LEN * Math.cos(degToRad(outDeg)),
        };

        const t1 = n1;
        const t2 = n2;
        const tTot = t1 + t2;

        const render = () => {
          dots.forEach((dot, i) => {
            const p = (sim.t * 0.25 + i * 0.25) % 1;
            const cur = p * tTot;
            let x: number;
            let y: number;
            let fill: string;
            if (cur <= t1) {
              const q = cur / t1;
              x = pIn.x + (CX - pIn.x) * q;
              y = pIn.y + (CY - pIn.y) * q;
              fill = isStep4 ? "#c4b5fd" : "#38bdf8";
            } else {
              const q = (cur - t1) / t2;
              x = CX + (pOut.x - CX) * q;
              y = CY + (pOut.y - CY) * q;
              fill = isStep4 ? "#38bdf8" : "#c4b5fd";
            }
            const op = p < 0.06 ? p / 0.06 : p > 0.94 ? (1 - p) / 0.06 : 1;
            dot.setAttribute("cx", x.toFixed(1));
            dot.setAttribute("cy", y.toFixed(1));
            dot.setAttribute("fill", fill);
            dot.setAttribute("opacity", Math.max(0, op).toFixed(2));
          });
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 6,
          duration: 6,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      if (activeStep === 3) {
        const leftDots = root.querySelectorAll<SVGCircleElement>(".rr-cmp-l");
        const rightDots = root.querySelectorAll<SVGCircleElement>(".rr-cmp-r");
        const cL = 122;
        const cR = 348;
        const len = 76;

        const inL = { x: cL - len * Math.sin(i45), y: CY - len * Math.cos(i45) };
        const outL = {
          x: cL + len * Math.sin(degToRad(rAirGlass)),
          y: CY + len * Math.cos(degToRad(rAirGlass)),
        };
        const inR = { x: cR - len * Math.sin(i45), y: CY - len * Math.cos(i45) };
        const outR = {
          x: cR + len * Math.sin(degToRad(rWaterGlass)),
          y: CY + len * Math.cos(degToRad(rWaterGlass)),
        };

        const render = () => {
          leftDots.forEach((d, idx) => {
            const p = (sim.t * 0.28 + idx * 0.33) % 1;
            const cur = p * (1.0 + 1.5);
            if (cur <= 1.0) {
              const q = cur / 1.0;
              d.setAttribute("cx", (inL.x + (cL - inL.x) * q).toFixed(1));
              d.setAttribute("cy", (inL.y + (CY - inL.y) * q).toFixed(1));
              d.setAttribute("fill", "#fde047");
            } else {
              const q = (cur - 1.0) / 1.5;
              d.setAttribute("cx", (cL + (outL.x - cL) * q).toFixed(1));
              d.setAttribute("cy", (CY + (outL.y - CY) * q).toFixed(1));
              d.setAttribute("fill", "#c4b5fd");
            }
          });
          rightDots.forEach((d, idx) => {
            const p = (sim.t * 0.28 + idx * 0.33) % 1;
            const cur = p * (1.33 + 1.5);
            if (cur <= 1.33) {
              const q = cur / 1.33;
              d.setAttribute("cx", (inR.x + (cR - inR.x) * q).toFixed(1));
              d.setAttribute("cy", (inR.y + (CY - inR.y) * q).toFixed(1));
              d.setAttribute("fill", "#38bdf8");
            } else {
              const q = (cur - 1.33) / 1.5;
              d.setAttribute("cx", (cR + (outR.x - cR) * q).toFixed(1));
              d.setAttribute("cy", (CY + (outR.y - CY) * q).toFixed(1));
              d.setAttribute("fill", "#c4b5fd");
            }
          });
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 6,
          duration: 6,
          ease: "none",
          onUpdate: render,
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
      data-relative-refractive-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: step cards */}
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

      {/* Right column: sticky stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · আপেক্ষিক প্রতিসরাঙ্ক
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
              aria-label="দুটি স্বচ্ছ মাধ্যমের আপেক্ষিক প্রতিসরাঙ্ক ও আলোর বেঁকে যাওয়ার তুলনা"
            >
              <defs>
                <filter id="rrGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Step 1: Phase velocity comparison bars */}
              {activeStep === 1 && (
                <g>
                  <text
                    x="235"
                    y="28"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="12"
                    fontWeight="600"
                  >
                    শূন্যস্থানের সাপেক্ষে আলোর ফেজ বেগ (পরম প্রতিসরাঙ্ক n = c/v)
                  </text>

                  {[
                    { label: "শূন্যস্থান", n: "n = 1.00", v: "3.00×10⁸", y: 66, color: "#fde047" },
                    { label: "পানি", n: "n = 1.33", v: "2.25×10⁸", y: 122, color: "#38bdf8" },
                    { label: "কাচ", n: "n = 1.50", v: "2.00×10⁸", y: 178, color: "#a78bfa" },
                  ].map((row, idx) => (
                    <g key={idx}>
                      <text x="86" y={row.y + 4} textAnchor="end" fill={row.color} fontSize="11" fontWeight="700">
                        {row.label}
                      </text>
                      <rect x="96" y={row.y - 10} width="304" height="20" rx="10" fill="#1e293b" />
                      <rect
                        className="rr-vel-bar"
                        x="96"
                        y={row.y - 10}
                        width="0"
                        height="20"
                        rx="10"
                        fill={row.color}
                        fillOpacity="0.28"
                      />
                      <circle
                        className="rr-vel-dot"
                        cx="96"
                        cy={row.y}
                        r="6.5"
                        fill={row.color}
                        filter="url(#rrGlow)"
                      />
                      <text x="412" y={row.y - 2} fill={row.color} fontSize="9.5" fontWeight="700">
                        {row.n}
                      </text>
                      <text x="412" y={row.y + 10} fill="#94a3b8" fontSize="8.5">
                        {row.v}
                      </text>
                    </g>
                  ))}
                </g>
              )}

              {/* Steps 0, 2, 4: Single interface diagram */}
              {(activeStep === 0 || activeStep === 2 || activeStep === 4) && (() => {
                const isStep4 = activeStep === 4;
                const inDeg = isStep4 ? 38.94 : 45;
                const outDeg = isStep4 ? rGlassWater : rWaterGlass;
                const pIn = {
                  x: CX - RAY_LEN * Math.sin(degToRad(inDeg)),
                  y: CY - RAY_LEN * Math.cos(degToRad(inDeg)),
                };
                const pOut = {
                  x: CX + RAY_LEN * Math.sin(degToRad(outDeg)),
                  y: CY + RAY_LEN * Math.cos(degToRad(outDeg)),
                };
                const straight = {
                  x: CX + RAY_LEN * Math.sin(degToRad(inDeg)),
                  y: CY + RAY_LEN * Math.cos(degToRad(inDeg)),
                };
                return (
                  <g>
                    <rect x="0" y="0" width="470" height={CY} fill={isStep4 ? "#1e1b4b" : "#042f2e"} />
                    <rect x="0" y={CY} width="470" height={232 - CY} fill={isStep4 ? "#042f2e" : "#1e1b4b"} />

                    <line x1="16" y1={CY} x2="454" y2={CY} stroke="#cbd5e1" strokeWidth="1.8" />
                    <line x1={CX} y1="14" x2={CX} y2="218" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth="1.3" />
                    <line x1={CX} y1={CY} x2={straight.x} y2={straight.y} stroke="#94a3b8" strokeDasharray="3 4" strokeWidth="1.2" strokeOpacity="0.45" />

                    <text x="16" y="24" fill={isStep4 ? "#c4b5fd" : "#5eead4"} fontSize="11" fontWeight="700">
                      {isStep4 ? "১ম মাধ্যম: কাচ (n₁ = 1.50)" : "১ম মাধ্যম: পানি (n₁ = 1.33)"}
                    </text>
                    <text x="16" y="214" fill={isStep4 ? "#5eead4" : "#c4b5fd"} fontSize="11" fontWeight="700">
                      {isStep4 ? "২য় মাধ্যম: পানি (n₂ = 1.33)" : "২য় মাধ্যম: কাচ (n₂ = 1.50)"}
                    </text>

                    {/* Rays */}
                    <line x1={pIn.x} y1={pIn.y} x2={CX} y2={CY} stroke={isStep4 ? "#c4b5fd" : "#38bdf8"} strokeWidth="3" strokeLinecap="round" />
                    <line x1={CX} y1={CY} x2={pOut.x} y2={pOut.y} stroke={isStep4 ? "#38bdf8" : "#c4b5fd"} strokeWidth="3" strokeLinecap="round" />

                    {[0, 1, 2, 3].map((i) => (
                      <circle key={i} className="rr-ray-dot" r="3.8" filter="url(#rrGlow)" />
                    ))}
                    <circle cx={CX} cy={CY} r="4" fill="#ffffff" />

                    {/* Angle labels */}
                    <text x={CX - 34} y={CY - 32} fill={isStep4 ? "#c4b5fd" : "#7dd3fc"} fontSize="10.5" fontWeight="700">
                      i={toBanglaDigits(isStep4 ? "38.9" : "45")}°
                    </text>
                    <text x={CX + 18} y={CY + 44} fill={isStep4 ? "#7dd3fc" : "#ddd6fe"} fontSize="10.5" fontWeight="700">
                      r={toBanglaDigits(isStep4 ? "45.0" : rWaterGlass.toFixed(1))}°
                    </text>

                    {/* Formula pill */}
                    <rect x="278" y="18" width="176" height="44" rx="9" fill="#0f172a" fillOpacity="0.88" stroke="#475569" />
                    <text x="366" y="36" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontWeight="700">
                      {isStep4 ? "কাচ → পানি (উল্টো পথ)" : "পানি → কাচ (প্রতিসরাঙ্ক)"}
                    </text>
                    <text x="366" y="52" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="700">
                      {isStep4 ? "n₂/n₁ = 1.33/1.50 ≈ 0.89" : "n₂/n₁ = 1.50/1.33 ≈ 1.125"}
                    </text>
                  </g>
                );
              })()}

              {/* Step 3: Side-by-side comparison Air->Glass vs Water->Glass */}
              {activeStep === 3 && (() => {
                const cL = 122;
                const cR = 348;
                const len = 76;
                const inL = { x: cL - len * Math.sin(i45), y: CY - len * Math.cos(i45) };
                const outL = { x: cL + len * Math.sin(degToRad(rAirGlass)), y: CY + len * Math.cos(degToRad(rAirGlass)) };
                const stL = { x: cL + len * Math.sin(i45), y: CY + len * Math.cos(i45) };
                const inR = { x: cR - len * Math.sin(i45), y: CY - len * Math.cos(i45) };
                const outR = { x: cR + len * Math.sin(degToRad(rWaterGlass)), y: CY + len * Math.cos(degToRad(rWaterGlass)) };
                const stR = { x: cR + len * Math.sin(i45), y: CY + len * Math.cos(i45) };

                return (
                  <g>
                    {/* Left: Air -> Glass */}
                    <rect x="10" y="10" width="218" height={CY - 10} fill="#0c2238" rx="6" />
                    <rect x="10" y={CY} width="218" height={222 - CY} fill="#1e1b4b" rx="6" />
                    <line x1="14" y1={CY} x2="224" y2={CY} stroke="#cbd5e1" strokeWidth="1.5" />
                    <line x1={cL} y1="24" x2={cL} y2="206" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.1" />
                    <line x1={cL} y1={CY} x2={stL.x} y2={stL.y} stroke="#94a3b8" strokeDasharray="3 3" strokeOpacity="0.4" />
                    <line x1={inL.x} y1={inL.y} x2={cL} y2={CY} stroke="#fde047" strokeWidth="2.6" />
                    <line x1={cL} y1={CY} x2={outL.x} y2={outL.y} stroke="#c4b5fd" strokeWidth="2.6" />
                    {[0, 1, 2].map((i) => (
                      <circle key={i} className="rr-cmp-l" r="3.2" filter="url(#rrGlow)" />
                    ))}
                    <text x="119" y="28" textAnchor="middle" fill="#fde047" fontSize="10.5" fontWeight="700">
                      বায়ু → কাচ (η = 1.50)
                    </text>
                    <text x="119" y="212" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">
                      বেশি বাঁক (r ≈ {toBanglaDigits(rAirGlass.toFixed(1))}°)
                    </text>

                    {/* Right: Water -> Glass */}
                    <rect x="242" y="10" width="218" height={CY - 10} fill="#042f2e" rx="6" />
                    <rect x="242" y={CY} width="218" height={222 - CY} fill="#1e1b4b" rx="6" />
                    <line x1="246" y1={CY} x2="456" y2={CY} stroke="#cbd5e1" strokeWidth="1.5" />
                    <line x1={cR} y1="24" x2={cR} y2="206" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1.1" />
                    <line x1={cR} y1={CY} x2={stR.x} y2={stR.y} stroke="#94a3b8" strokeDasharray="3 3" strokeOpacity="0.4" />
                    <line x1={inR.x} y1={inR.y} x2={cR} y2={CY} stroke="#38bdf8" strokeWidth="2.6" />
                    <line x1={cR} y1={CY} x2={outR.x} y2={outR.y} stroke="#c4b5fd" strokeWidth="2.6" />
                    {[0, 1, 2].map((i) => (
                      <circle key={i} className="rr-cmp-r" r="3.2" filter="url(#rrGlow)" />
                    ))}
                    <text x="351" y="28" textAnchor="middle" fill="#7dd3fc" fontSize="10.5" fontWeight="700">
                      পানি → কাচ (η = 1.125)
                    </text>
                    <text x="351" y="212" textAnchor="middle" fill="#ddd6fe" fontSize="10" fontWeight="700">
                      কম বাঁক (r ≈ {toBanglaDigits(rWaterGlass.toFixed(1))}°)
                    </text>
                  </g>
                );
              })()}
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
