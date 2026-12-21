"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TirMediumId = "water" | "glass" | "diamond";

interface TirMedium {
  id: TirMediumId;
  label: string;
  n: number;
  fill: string;
  labelColor: string;
  rayColor: string;
}

const TIR_MEDIA: TirMedium[] = [
  {
    id: "water",
    label: "পানি → বায়ু",
    n: 1.33,
    fill: "#042f2e",
    labelColor: "#5eead4",
    rayColor: "#38bdf8",
  },
  {
    id: "glass",
    label: "কাচ → বায়ু",
    n: 1.5,
    fill: "#1e1b4b",
    labelColor: "#c4b5fd",
    rayColor: "#a78bfa",
  },
  {
    id: "diamond",
    label: "হীরা → বায়ু",
    n: 2.42,
    fill: "#1e293b",
    labelColor: "#e2e8f0",
    rayColor: "#e0f2fe",
  },
];

interface TirStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetMedium?: TirMediumId;
  presetAngle?: number;
}

const STEPS: TirStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "ঘন → হালকা",
    title: "সাধারণ প্রতিসরণ: আলো অভিলম্ব থেকে দূরে সরে যায়",
    body: (
      <>
        আলো যখন <strong>ঘন মাধ্যম (পানি)</strong> থেকে{" "}
        <strong>হালকা মাধ্যমে (বায়ু)</strong> তির্যকভাবে যায়, তখন বায়ুতে আলোর
        ফেজ বেগ বেড়ে যায় বলে <strong>প্রতিসরিত রশ্মি অভিলম্ব থেকে দূরে</strong>{" "}
        সরে যায় (অর্থাৎ <span className="font-mono text-[0.92em]">r &gt; i</span>
        )। যেমন <span className="font-mono text-[0.92em]">i = 30°</span> হলে{" "}
        <span className="font-mono text-[0.92em]">r ≈ 41.7°</span>। *(এর একটি
        ক্ষুদ্র অংশ আংশিক প্রতিফলিত হয়ে পানিতেই ফিরে আসে।)*
      </>
    ),
    caption: "ঘন থেকে হালকা মাধ্যমে যাওয়ায় প্রতিসরিত রশ্মি অভিলম্ব থেকে দূরে সরে গেছে (r > i)।",
    presetMedium: "water",
    presetAngle: 30,
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "কোণ বৃদ্ধি",
    title: "আপতন কোণ বাড়ালে প্রতিসরণ কোণ আরও দ্রুত বাড়ে!",
    body: (
      <>
        এবার পানির ভেতর থেকে আপতন কোণ বাড়িয়ে{" "}
        <span className="font-mono text-[0.92em]">i = 42°</span> করো। দেখো,
        বায়ুতে প্রতিসরণ কোণ বেড়ে প্রায়{" "}
        <span className="font-mono text-[0.92em]">r ≈ 62.9°</span> হয়ে গেছে —
        অর্থাৎ রশ্মিটি পানির উপরিভাগের আরও কাছাকাছি হেলে যাচ্ছে!
      </>
    ),
    caption: "i যত বাড়ে, r তার চেয়ে দ্রুত ৯০°-এর দিকে ছুটতে থাকে →",
    presetMedium: "water",
    presetAngle: 42,
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "সংকট কোণ (θc)",
    title: "সংকট কোণে (θc) প্রতিসরিত রশ্মি বিভেদতল ঘেঁষে চলে!",
    body: (
      <>
        একটি নির্দিষ্ট আপতন কোণে (পানি → বায়ুর ক্ষেত্রে প্রায়{" "}
        <span className="font-mono text-[0.92em]">θc ≈ 48.8°</span>) প্রতিসরণ
        কোণের মান ঠিক <strong>৯০°</strong> হয়ে যায়! তখন প্রতিসরিত রশ্মিটি
        বায়ুতে না উঠে একেবারে <strong>পানির উপরিভাগ ঘেঁষে</strong> চলে। এই
        বিশেষ আপতন কোণটিকেই বলে <strong>সংকট কোণ (Critical Angle, θc)</strong>।
      </>
    ),
    caption: "sin θc = n₂ / n₁ → পানি থেকে বায়ুতে θc ≈ 48.8° হলে r = 90° ✓",
    presetMedium: "water",
    presetAngle: 49,
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "পূর্ণ প্রতিফলন",
    title: "i > θc হলেই ঘটে পূর্ণ অভ্যন্তরীণ প্রতিফলন!",
    body: (
      <>
        আপতন কোণ সংকট কোণের চেয়ে সামান্য বড় হলেই (যেমন{" "}
        <span className="font-mono text-[0.92em]">i = 60° &gt; 48.8°</span>)
        বায়ুতে আর কোনো প্রতিসরণ সম্ভব হয় না! তখন{" "}
        <strong>সম্পূর্ণ আলোকরশ্মিই</strong> পানির ভেতরেই{" "}
        <strong>প্রতিফলনের সূত্র</strong> মেনে (
        <span className="font-mono text-[0.92em]">∠i = ∠r = 60°</span>) ফিরে
        আসে। একেই বলে{" "}
        <strong>পূর্ণ অভ্যন্তরীণ প্রতিফলন (Total Internal Reflection)</strong>!
      </>
    ),
    caption: "কোনো আলো বায়ুতে বের হয় না — শতভাগ আলো পানির ভেতরেই প্রতিফলিত হয় ✓",
    presetMedium: "water",
    presetAngle: 60,
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "নিজে পরীক্ষা করো",
    title: "মাধ্যম ও আপতন কোণ বদলে সংকট কোণ নিজেই যাচাই করো",
    body: (
      <>
        উপরের বাটন থেকে <strong>পানি</strong> (
        <span className="font-mono text-[0.92em]">θc ≈ 48.8°</span>),{" "}
        <strong>কাচ</strong> (
        <span className="font-mono text-[0.92em]">θc ≈ 41.8°</span>) বা{" "}
        <strong>হীরা</strong> (
        <span className="font-mono text-[0.92em]">θc ≈ 24.4°</span>) বেছে নাও
        এবং স্লাইডার ঘোরো! দেখো — হীরার সংকট কোণ খুব ছোট বলে আলো ভেতরে বারবার
        প্রতিফলিত হয়ে হীরা এত ঝলমল করে!
      </>
    ),
    caption: "হীরার θc মাত্র ২৪.৪° — তাই এতে সহজেই পূর্ণ অভ্যন্তরীণ প্রতিফলন ঘটে ✓",
    presetMedium: "diamond",
    presetAngle: 40,
  },
];

const CX = 235;
const CY = 114;
const RAY_LEN = 96;

function degToRad(d: number) {
  return (d * Math.PI) / 180;
}

function radToDeg(r: number) {
  return (r * 180) / Math.PI;
}

export function TotalInternalReflectionScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [medId, setMedId] = useState<TirMediumId>("water");
  const [angleI, setAngleI] = useState<number>(30);

  const med = TIR_MEDIA.find((m) => m.id === medId) ?? TIR_MEDIA[0];
  const criticalDeg = radToDeg(Math.asin(1 / med.n));
  const sinR = med.n * Math.sin(degToRad(angleI));
  const isAtCritical = Math.abs(angleI - criticalDeg) <= 0.7;
  const isTIR = !isAtCritical && sinR > 1;
  const angleR = isAtCritical
    ? 90
    : isTIR
      ? angleI
      : radToDeg(Math.asin(Math.min(1, sinR)));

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
          const next = STEPS[closestIdx];
          if (next?.presetMedium) setMedId(next.presetMedium);
          if (typeof next?.presetAngle === "number") setAngleI(next.presetAngle);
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

  const iRad = degToRad(angleI);
  const rRad = degToRad(angleR);

  // Ray enters from bottom-left (denser medium) upward to O(CX, CY)
  const inStart = {
    x: CX - RAY_LEN * Math.sin(iRad),
    y: CY + RAY_LEN * Math.cos(iRad),
  };

  // Refracted ray exits into top-right (air), or grazes surface at r=90°
  const refrEnd = {
    x: CX + RAY_LEN * Math.sin(rRad),
    y: CY - RAY_LEN * Math.cos(rRad),
  };

  // Reflected ray goes into bottom-right (denser medium)
  const reflEnd = {
    x: CX + RAY_LEN * Math.sin(iRad),
    y: CY + RAY_LEN * Math.cos(iRad),
  };

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const root = stageRef.current;
      if (!root) return;
      const dots = root.querySelectorAll<SVGCircleElement>(".tir-ray-dot");
      if (!dots.length) return;

      const sim = { t: 0 };
      const outTarget = isTIR ? reflEnd : refrEnd;
      const outColor = isTIR ? "#fb923c" : isAtCritical ? "#4ade80" : "#fde047";

      const render = () => {
        dots.forEach((dot, idx) => {
          const p = (sim.t * 0.28 + idx * 0.25) % 1;
          let x: number;
          let y: number;
          let fill: string;
          if (p <= 0.5) {
            const q = p / 0.5;
            x = inStart.x + (CX - inStart.x) * q;
            y = inStart.y + (CY - inStart.y) * q;
            fill = med.rayColor;
          } else {
            const q = (p - 0.5) / 0.5;
            x = CX + (outTarget.x - CX) * q;
            y = CY + (outTarget.y - CY) * q;
            fill = outColor;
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
    },
    {
      scope: stageRef,
      dependencies: [medId, angleI, isTIR, isAtCritical, activeStep],
      revertOnUpdate: true,
    }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = STEPS[idx];
    if (next?.presetMedium) setMedId(next.presetMedium);
    if (typeof next?.presetAngle === "number") setAngleI(next.presetAngle);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-tir-story="true"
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

      {/* Right column: sticky interactive stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                লাইভ ল্যাব · পূর্ণ অভ্যন্তরীণ প্রতিফলন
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

          {/* Interactive medium & angle controls */}
          <div className="mb-2 space-y-1.5 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2 sm:mb-3 sm:space-y-2 sm:px-3">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap gap-1">
                {TIR_MEDIA.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMedId(m.id)}
                    className={cn(
                      "cursor-pointer rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors sm:text-[11px]",
                      medId === m.id
                        ? "bg-accent text-white"
                        : "bg-surface text-muted hover:text-foreground"
                    )}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setAngleI(Math.round(criticalDeg))}
                className="cursor-pointer rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300"
              >
                θc ≈ {toBanglaDigits(criticalDeg.toFixed(1))}°
              </button>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="tir-angle-slider"
                className="shrink-0 text-[10.5px] font-semibold text-foreground sm:text-[11.5px]"
              >
                আপতন কোণ (i):{" "}
                <span className="font-mono text-accent">
                  {toBanglaDigits(angleI)}°
                </span>
              </label>
              <input
                id="tir-angle-slider"
                type="range"
                min={0}
                max={80}
                step={1}
                value={angleI}
                onChange={(e) => setAngleI(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-accent"
              />
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="সংকট কোণ ও পূর্ণ অভ্যন্তরীণ প্রতিফলনের অ্যানিমেশন চিত্র"
            >
              <defs>
                <filter id="tirGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Top: Air (rarer), Bottom: Denser medium */}
              <rect x="0" y="0" width="470" height={CY} fill="#0c2238" />
              <rect x="0" y={CY} width="470" height={232 - CY} fill={med.fill} />

              <text x="14" y="22" fill="#7dd3fc" fontSize="10.5" fontWeight="700">
                হালকা মাধ্যম: বায়ু (n₂ = 1.00)
              </text>
              <text x="14" y="218" fill={med.labelColor} fontSize="10.5" fontWeight="700">
                ঘন মাধ্যম: {med.label.split(" ")[0]} (n₁ = {med.n.toFixed(2)})
              </text>

              {/* Boundary & normal */}
              <line x1="16" y1={CY} x2="454" y2={CY} stroke="#cbd5e1" strokeWidth="1.8" />
              <line x1={CX} y1="12" x2={CX} y2="220" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth="1.3" />

              {/* Incident ray from bottom-left */}
              <line
                x1={inStart.x}
                y1={inStart.y}
                x2={CX}
                y2={CY}
                stroke={med.rayColor}
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Faint partial reflection when NOT TIR, bold bright orange when TIR */}
              {angleI > 0 && (
                <line
                  x1={CX}
                  y1={CY}
                  x2={reflEnd.x}
                  y2={reflEnd.y}
                  stroke="#fb923c"
                  strokeWidth={isTIR ? "3.4" : "1.4"}
                  strokeOpacity={isTIR ? "1" : "0.3"}
                  strokeDasharray={isTIR ? undefined : "4 3"}
                  strokeLinecap="round"
                />
              )}

              {/* Refracted ray when i <= critical angle */}
              {!isTIR && (
                <line
                  x1={CX}
                  y1={CY}
                  x2={refrEnd.x}
                  y2={refrEnd.y}
                  stroke={isAtCritical ? "#4ade80" : "#fde047"}
                  strokeWidth={isAtCritical ? "3.6" : "2.9"}
                  strokeLinecap="round"
                />
              )}

              {/* Moving pulses */}
              {[0, 1, 2, 3].map((i) => (
                <circle key={i} className="tir-ray-dot" r="3.8" filter="url(#tirGlow)" />
              ))}

              <circle cx={CX} cy={CY} r="4.2" fill="#ffffff" />

              {/* Status pill */}
              <g>
                <rect
                  x="252"
                  y="14"
                  width="204"
                  height="38"
                  rx="9"
                  fill={isTIR ? "#7c2d12" : isAtCritical ? "#14532d" : "#0f172a"}
                  fillOpacity="0.92"
                  stroke={isTIR ? "#fb923c" : isAtCritical ? "#4ade80" : "#38bdf8"}
                  strokeWidth="1.1"
                />
                <text
                  x="354"
                  y="30"
                  textAnchor="middle"
                  fill={isTIR ? "#ffedd5" : isAtCritical ? "#bbf7d0" : "#e0f2fe"}
                  fontSize="10.2"
                  fontWeight="700"
                >
                  {isTIR
                    ? "পূর্ণ অভ্যন্তরীণ প্রতিফলন!"
                    : isAtCritical
                      ? "সংকট কোণ (r = ৯০°)"
                      : "সাধারণ প্রতিসরণ (r > i)"}
                </text>
                <text
                  x="354"
                  y="44"
                  textAnchor="middle"
                  fill={isTIR ? "#fed7aa" : isAtCritical ? "#86efac" : "#7dd3fc"}
                  fontSize="9.3"
                >
                  {isTIR
                    ? `∠i = ∠r = ${toBanglaDigits(angleI)}° (১০০% প্রতিফলিত)`
                    : `i = ${toBanglaDigits(angleI)}° → r = ${toBanglaDigits(angleR.toFixed(1))}°`}
                </text>
              </g>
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
