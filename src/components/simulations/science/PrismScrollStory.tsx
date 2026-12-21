"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface PrismStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: PrismStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "গঠন",
    title: "প্রিজম: দুটি হেলানো সমতল পৃষ্ঠে ঘেরা স্বচ্ছ মাধ্যম",
    body: (
      <>
        দুটি হেলানো সমতল প্রতিসারক পৃষ্ঠের মধ্যবর্তী স্বচ্ছ মাধ্যমকে{" "}
        <strong>প্রিজম (Prism)</strong> বলে। প্রিজমের ওপরের কোণটিকে{" "}
        <strong>প্রতিসারক কোণ (A)</strong> এবং নিচের তলটিকে{" "}
        <strong>ভূমি (Base)</strong> বলে। (সাধারণ সমবাহু প্রিজমে{" "}
        <span className="font-mono text-[0.92em]">A = 60°</span>।)
      </>
    ),
    caption: "সমবাহু প্রিজম: প্রতিসারক কোণ A = ৬০°, দুটি হেলানো প্রতিসারক তল ও একটি ভূমি।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "আলোর বিচ্যুতি",
    title: "দুইবার প্রতিসরণে আলো সবসময় ভূমির দিকে বেঁকে যায়!",
    body: (
      <>
        একবর্ণী আলোকরশ্মি বায়ু থেকে প্রিজমে ঢুকলে{" "}
        <strong>অভিলম্বের দিকে</strong> বাঁকে, এবং বের হওয়ার সময়{" "}
        <strong>অভিলম্ব থেকে দূরে</strong> সরে যায়। দুটি বাঁকই একই দিকে হওয়ায়
        আলো সর্বদা প্রিজমের <strong>ভূমির দিকে</strong> বিচ্যুত হয়! বিচ্যুতি কোণ:{" "}
        <span className="font-mono text-[0.92em]">δ = i₁ + i₂ − A</span>।
      </>
    ),
    caption: "বায়ু → কাচ → বায়ু: দুইবার প্রতিসরণেই রশ্মি প্রিজমের ভূমির দিকে বেঁকে যায় (δ = i₁ + i₂ − A)।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "বিচ্ছুরণ ও বর্ণালি",
    title: "সাদা আলো প্রিজমে ঢুকলে সাত রঙের বর্ণালিতে ভেঙে যায়!",
    body: (
      <>
        সাদা আলো সাতটি রঙের সমষ্টি। কাচের মধ্যে{" "}
        <span className="font-mono text-[0.92em]">n_বেগুনি &gt; n_লাল</span>{" "}
        হওয়ায় প্রতিটি রঙ ভিন্ন কোণে প্রতিসরিত হয়: <strong>লাল সবচেয়ে কম</strong>{" "}
        এবং <strong>বেগুনি সবচেয়ে বেশি</strong> বেঁকে যায়। ফলে পর্দায়{" "}
        <strong>বেনীআসহকলা (VIBGYOR)</strong> বর্ণালি ফুটে ওঠে!
      </>
    ),
    caption: "ভিন্ন প্রতিসরাঙ্কের কারণে সাদা আলো ৭টি রঙে ভাগ হয়ে বর্ণালি তৈরি করে (বিচ্ছুরণ) ✓",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "নিজে পরীক্ষা করো",
    title: "আপতন কোণ (i₁) বদলে ন্যূনতম বিচ্যুতি (δₘ) খুঁজে দেখো!",
    body: (
      <>
        ওপরের স্লাইডারটি টেনে আপতন কোণ{" "}
        <span className="font-mono text-[0.92em]">i₁</span> বদলে দেখো: যখন{" "}
        <span className="font-mono text-[0.92em]">i₁ ≈ 48.6°</span> হয় (রশ্মি
        ভেতরে ভূমির সমান্তরাল থাকে), তখন বিচ্যুতি কোণ{" "}
        <strong>সবচেয়ে কম</strong> (
        <span className="font-mono text-[0.92em]">δₘ ≈ 37.2°</span>) হয়!
      </>
    ),
    caption: "প্রতিসম পথে (i₁ = i₂) বিচ্যুতি কোণ সর্বনিম্ন হয় (δₘ ≈ ৩৭.২°, n = ১.৫০) ✓",
  },
];

// Equilateral prism geometry (A = 60°)
const APEX = { x: 235, y: 38 };
const LEFT_B = { x: 147, y: 190 };
const RIGHT_B = { x: 323, y: 190 };
const A_DEG = 60;

function degToRad(d: number) {
  return (d * Math.PI) / 180;
}

function radToDeg(r: number) {
  return (r * 180) / Math.PI;
}

function tracePrismRay(i1Deg: number, n: number) {
  const i1 = degToRad(i1Deg);
  const sinR1 = Math.sin(i1) / n;
  const r1 = Math.asin(Math.min(0.999, sinR1));
  const A = degToRad(A_DEG);
  const r2 = A - r1;
  const sinI2 = n * Math.sin(r2);
  const isTIR = Math.abs(sinI2) >= 1;
  const i2 = isTIR ? r2 : Math.asin(Math.min(0.999, sinI2));
  const deltaDeg = i1Deg + radToDeg(i2) - A_DEG;

  // Entry point on left face at 52% from apex to LEFT_B
  const t1 = 0.52;
  const p1 = {
    x: APEX.x + (LEFT_B.x - APEX.x) * t1,
    y: APEX.y + (LEFT_B.y - APEX.y) * t1,
  };

  // Left face outward normal angle (y-down): face goes down-left at 120°, outward normal is 210° (-150°)
  const n1Out = degToRad(210);
  const n1In = degToRad(30);

  // Incoming ray starts outside along n1Out shifted by i1 (below normal = toward base)
  const inDirAngle = n1Out - i1; // counter-clockwise from 210° tilts downward toward 180°/150°!
  const p0 = {
    x: p1.x + 88 * Math.cos(inDirAngle),
    y: p1.y + 88 * Math.sin(inDirAngle),
  };

  // Refracted ray inside goes along n1In shifted by -r1 (toward horizontal/base)
  const insideAngle = n1In - r1;
  // Intersect ray p1 + s*u with right face (APEX -> RIGHT_B)
  const ux = Math.cos(insideAngle);
  const uy = Math.sin(insideAngle);
  const fx = RIGHT_B.x - APEX.x;
  const fy = RIGHT_B.y - APEX.y;
  const denom = ux * fy - uy * fx;
  const wx = APEX.x - p1.x;
  const wy = APEX.y - p1.y;
  const s = denom !== 0 ? (wx * fy - wy * fx) / denom : 90;
  const p2 = { x: p1.x + s * ux, y: p1.y + s * uy };

  // Right face outward normal angle (y-down): -30° (330°)
  const n2Out = degToRad(-30);
  const exitAngle = n2Out + i2; // clockwise from -30° tilts downward toward base!
  const p3 = {
    x: p2.x + 112 * Math.cos(exitAngle),
    y: p2.y + 112 * Math.sin(exitAngle),
  };

  return {
    p0,
    p1,
    p2,
    p3,
    r1Deg: radToDeg(r1),
    r2Deg: radToDeg(r2),
    i2Deg: radToDeg(i2),
    deltaDeg,
    isTIR,
  };
}

export function PrismScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [angleI1, setAngleI1] = useState<number>(50);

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

  const monoRay = tracePrismRay(angleI1, 1.5);
  // Dispersion rays slightly exaggerated n range (1.50 - 1.58) so colors clearly separate on SVG
  const specRays = [
    { color: "#ef4444", ray: tracePrismRay(50, 1.5) },
    { color: "#facc15", ray: tracePrismRay(50, 1.525) },
    { color: "#22c55e", ray: tracePrismRay(50, 1.55) },
    { color: "#a855f7", ray: tracePrismRay(50, 1.58) },
  ];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const root = stageRef.current;
      if (!root) return;
      const dot = root.querySelector<SVGCircleElement>(".pr-mono-dot");
      if (!dot || (activeStep !== 1 && activeStep !== 3)) return;

      const pts = [monoRay.p0, monoRay.p1, monoRay.p2, monoRay.p3];
      const sim = { p: 0 };

      const render = () => {
        const seg = sim.p * 3;
        const idx = Math.min(2, Math.floor(seg));
        const t = seg - idx;
        const a = pts[idx];
        const b = pts[idx + 1];
        dot.setAttribute("cx", (a.x + (b.x - a.x) * t).toFixed(1));
        dot.setAttribute("cy", (a.y + (b.y - a.y) * t).toFixed(1));
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        p: 1,
        duration: 2.8,
        ease: "none",
        onUpdate: render,
      });
    },
    { scope: stageRef, dependencies: [activeStep, angleI1], revertOnUpdate: true }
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
      data-prism-story="true"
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
                অ্যানিমেশন · প্রিজম ও বর্ণালি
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
                htmlFor="pr-angle-slider"
                className="shrink-0 text-[10.5px] font-semibold text-foreground sm:text-[11.5px]"
              >
                আপতন কোণ (i₁):{" "}
                <span className="font-mono text-accent">
                  {toBanglaDigits(angleI1)}°
                </span>
              </label>
              <input
                id="pr-angle-slider"
                type="range"
                min={35}
                max={70}
                step={1}
                value={angleI1}
                onChange={(e) => setAngleI1(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-accent"
              />
            </div>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 232"
              className="h-auto w-full"
              role="img"
              aria-label="প্রিজমের মধ্য দিয়ে আলোর বিচ্যুতি ও সাদা আলোর বিচ্ছুরণ"
            >
              <defs>
                <filter id="prGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Equilateral glass prism */}
              <polygon
                points={`${APEX.x},${APEX.y} ${LEFT_B.x},${LEFT_B.y} ${RIGHT_B.x},${RIGHT_B.y}`}
                fill="#0284c7"
                fillOpacity="0.22"
                stroke="#7dd3fc"
                strokeWidth="2.2"
              />
              <text x={APEX.x} y={APEX.y - 10} textAnchor="middle" fill="#bae6fd" fontSize="10.2" fontWeight="700">
                A = ৬০° (প্রতিসারক কোণ)
              </text>
              <text x={APEX.x} y={LEFT_B.y + 18} textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">
                প্রিজমের ভূমি (Base)
              </text>

              {/* Step 0: Structure labels */}
              {activeStep === 0 && (
                <g>
                  <text x="148" y="108" textAnchor="end" fill="#7dd3fc" fontSize="9.8" fontWeight="600">
                    ১ম প্রতিসারক তল →
                  </text>
                  <text x="322" y="108" textAnchor="start" fill="#7dd3fc" fontSize="9.8" fontWeight="600">
                    ← ২য় প্রতিসারক তল
                  </text>
                  <text x={APEX.x} y="138" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="700">
                    কাচের প্রিজম
                  </text>
                  <text x={APEX.x} y="154" textAnchor="middle" fill="#bae6fd" fontSize="9.5">
                    (n ≈ ১.৫০)
                  </text>
                </g>
              )}

              {/* Step 1 or Step 3: Monochromatic ray & live deviation */}
              {(activeStep === 1 || activeStep === 3) && (
                <g>
                  <line
                    x1={monoRay.p0.x}
                    y1={monoRay.p0.y}
                    x2={monoRay.p1.x}
                    y2={monoRay.p1.y}
                    stroke="#fde047"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1={monoRay.p1.x}
                    y1={monoRay.p1.y}
                    x2={monoRay.p2.x}
                    y2={monoRay.p2.y}
                    stroke="#38bdf8"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <line
                    x1={monoRay.p2.x}
                    y1={monoRay.p2.y}
                    x2={monoRay.p3.x}
                    y2={monoRay.p3.y}
                    stroke="#4ade80"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle className="pr-mono-dot" r="4.3" fill="#fde047" filter="url(#prGlow)" />

                  <rect x="330" y="16" width="128" height="44" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                  <text x="394" y="34" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700">
                    i₁ = {toBanglaDigits(angleI1)}°, i₂ ≈ {toBanglaDigits(monoRay.i2Deg.toFixed(1))}°
                  </text>
                  <text x="394" y="50" textAnchor="middle" fill="#4ade80" fontSize="10" fontWeight="700">
                    বিচ্যুতি δ ≈ {toBanglaDigits(monoRay.deltaDeg.toFixed(1))}°
                  </text>
                </g>
              )}

              {/* Step 2: White light dispersion into spectrum */}
              {activeStep === 2 && (
                <g>
                  <line
                    x1={specRays[0].ray.p0.x}
                    y1={specRays[0].ray.p0.y}
                    x2={specRays[0].ray.p1.x}
                    y2={specRays[0].ray.p1.y}
                    stroke="#fef9c3"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <text x="72" y={specRays[0].ray.p0.y - 6} textAnchor="middle" fill="#fef08a" fontSize="9.8" fontWeight="700">
                    সাদা আলো
                  </text>
                  {specRays.map(({ color, ray }, i) => (
                    <g key={i}>
                      <line x1={ray.p1.x} y1={ray.p1.y} x2={ray.p2.x} y2={ray.p2.y} stroke={color} strokeWidth="2.1" />
                      <line x1={ray.p2.x} y1={ray.p2.y} x2={ray.p3.x} y2={ray.p3.y} stroke={color} strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                  ))}
                  <text x="412" y={specRays[0].ray.p3.y + 2} fill="#fca5a5" fontSize="9.6" fontWeight="700">
                    লাল (কম বাঁক)
                  </text>
                  <text x="412" y={specRays[3].ray.p3.y + 10} fill="#d8b4fe" fontSize="9.6" fontWeight="700">
                    বেগুনি (বেশি বাঁক)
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
