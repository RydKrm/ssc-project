"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface RainbowStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const STEPS: RainbowStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    tag: "বৃষ্টিকণা ও সূর্য",
    title: "সূর্য থাকবে পেছনে, বৃষ্টিকণা থাকবে সামনে!",
    body: (
      <>
        বৃষ্টি শেষে আকাশে ভাসমান অসংখ্য ক্ষুদ্র <strong>গোলাকার পানির কণা</strong>{" "}
        একটি প্রিজমের মতো কাজ করে। সূর্যের সাদা আলো তোমার <strong>পেছন থেকে</strong>{" "}
        এসে সামনের বৃষ্টিকণায় পড়লেই তৈরি হয় <strong>রংধনু (Rainbow)</strong>!
      </>
    ),
    caption: "সূর্যের সাদা আলো এসে একটি গোলাকার বৃষ্টিকণার ওপরের অংশে পড়ে →",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    tag: "প্রতিসরণ ও বিচ্ছুরণ",
    title: "১ম ধাপ: প্রবেশের সময় প্রতিসরণ ও বিচ্ছুরণ (Dispersion)",
    body: (
      <>
        সূর্যের সাদা আলো আসলে সাতটি রঙের সমষ্টি। বায়ু থেকে পানির ফোঁটায় ঢোকার
        সময় আলো <strong>প্রতিসরিত</strong> হয়। যেহেতু ভিন্ন রঙের আলো পানির
        চার্জের সাথে সামান্য ভিন্ন মাত্রায় মিথস্ক্রিয়া করে (
        <span className="font-mono text-[0.92em]">n_বেগুনি &gt; n_লাল</span>),
        তাই <strong>বেগুনি বেশি বাঁকে</strong> ও <strong>লাল কম বাঁকে</strong> —
        ফলে সাদা আলো রঙগুলোতে ভেঙে যায়!
      </>
    ),
    caption: "প্রতিসরণের সময় ভিন্ন প্রতিসরাঙ্কের কারণে সাদা আলো ৭টি রঙে ভাগ হয়ে যায় (বিচ্ছুরণ)।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    tag: "অভ্যন্তরীণ প্রতিফলন",
    title: "২য় ধাপ: ফোঁটার পেছনের পৃষ্ঠে অভ্যন্তরীণ প্রতিফলন",
    body: (
      <>
        ভাঙা রঙিন রশ্মিগুলো বৃষ্টিকণার <strong>পেছনের ভেতরের পৃষ্ঠে</strong>{" "}
        আঘাত করে <strong>প্রতিফলনের সূত্র</strong> মেনে সামনের দিকে ফিরে আসে।{" "}
        <em>
          (মজার বৈজ্ঞানিক তথ্য: এখানে আপতন কোণ ≈ ৪০°, যা পানির সংকট কোণ ৪৮.৮°-এর
          চেয়ে কম — তাই এটি আংশিক অভ্যন্তরীণ প্রতিফলন, পূর্ণ অভ্যন্তরীণ প্রতিফলন
          নয়!)
        </em>
      </>
    ),
    caption: "বৃষ্টিকণার পেছনের দেওয়ালে আলোর অভ্যন্তরীণ প্রতিফলন ঘটে (∠i = ∠r)।",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    tag: "পুনঃপ্রতিসরণ",
    title: "৩য় ধাপ: বের হওয়ার সময় পুনঃপ্রতিসরণ!",
    body: (
      <>
        প্রতিফলিত রশ্মিগুলো ফোঁটার সামনের তল দিয়ে আবার বায়ুতে বের হওয়ার সময়{" "}
        <strong>দ্বিতীয়বার প্রতিসরিত</strong> হয়ে আরও বেশি ছড়িয়ে পড়ে। ফলে{" "}
        <strong>লাল আলো প্রায় ৪২°</strong> কোণে এবং{" "}
        <strong>বেগুনি আলো প্রায় ৪০°</strong> কোণে দর্শকের দিকে বেরিয়ে আসে!
      </>
    ),
    caption: "দ্বিতীয়বার প্রতিসরণে লাল (≈ ৪২°) ও বেগুনি (≈ ৪০°) আরও স্পষ্টভাবে আলাদা হয় ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    tag: "রঙের ক্রম",
    title: "কেন রংধনুতে লাল ওপরে আর বেগুনি নিচে থাকে?",
    body: (
      <>
        তোমার চোখে কিন্তু <strong>একটি</strong> ফোঁটা থেকে সাতটি রঙ একসাথে আসে
        না! যেহেতু <strong>লাল ৪২°</strong> কোণে নিচে নামে, তাই{" "}
        <strong>ওপরের বৃষ্টিকণা</strong> থেকে তোমার চোখে শুধু{" "}
        <strong>লাল</strong> আলো পৌঁছায়। আর <strong>বেগুনি ৪০°</strong> কোণে
        নামে বলে <strong>নিচের বৃষ্টিকণা</strong> থেকে শুধু{" "}
        <strong>বেগুনি</strong> আলো পৌঁছায়। এভাবে কোটি কোটি কণা মিলেই আকাশে
        তৈরি করে পূর্ণাঙ্গ রংধনু!
      </>
    ),
    caption: "ওপরের কণা → চোখে লাল (৪২°), নিচের কণা → চোখে বেগুনি (৪০°) ✓",
  },
];

// Exact Descartes primary rainbow ray tracing inside a circle centered at (DCX, DCY) with radius R
function traceDropletRay(cx: number, cy: number, R: number, n: number) {
  // Primary rainbow maximum deviation condition: cos(i) = sqrt((n^2 - 1)/3)
  const cosI = Math.sqrt((n * n - 1) / 3);
  const i = Math.acos(cosI);
  const r = Math.asin(Math.sin(i) / n);

  // Incoming horizontal ray from the left hits upper half of sphere at angle phi1 = PI - i
  const p1 = { x: cx - R * Math.cos(i), y: cy - R * Math.sin(i) };
  // Internal chord length and y-down direction angle (i - r) toward back wall:
  const d = 2 * R * Math.cos(r);
  const dir1Angle = i - r; // y-down angle
  const p2 = {
    x: p1.x + d * Math.cos(dir1Angle),
    y: p1.y + d * Math.sin(dir1Angle),
  };

  // Reflection at P2: outward normal angle at P2 is atan2(p2.y - cy, p2.x - cx).
  // Using law of reflection: reflect dir1 across normal vector!
  const nx = (p2.x - cx) / R;
  const ny = (p2.y - cy) / R;
  const d1x = Math.cos(dir1Angle);
  const d1y = Math.sin(dir1Angle);
  const dot1 = d1x * nx + d1y * ny;
  const d2x = d1x - 2 * dot1 * nx;
  const d2y = d1y - 2 * dot1 * ny;
  const p3 = {
    x: p2.x + d * d2x,
    y: p2.y + d * d2y,
  };

  // Exit refraction at P3 (water -> air): bends away from outward normal,
  // total rainbow viewing angle relative to backward (-x) direction is alpha = 4r - 2i!
  const alpha = 4 * r - 2 * i;
  const exitAngle = Math.PI - alpha; // pointing left-downward (back toward sun/observer)
  const exitLen = 76;
  const p4 = {
    x: p3.x + exitLen * Math.cos(exitAngle),
    y: p3.y + exitLen * Math.sin(exitAngle),
  };

  return {
    p0: { x: 24, y: p1.y },
    p1,
    p2,
    p3,
    p4,
    alphaDeg: (alpha * 180) / Math.PI,
  };
}

const DCX = 258;
const DCY = 104;
const DR = 60;

const RED_RAY = traceDropletRay(DCX, DCY, DR, 1.331);
const YELLOW_RAY = traceDropletRay(DCX, DCY, DR, 1.335);
const VIOLET_RAY = traceDropletRay(DCX, DCY, DR, 1.344);

export function RainbowScrollStory() {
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
      const sim = { t: 0 };

      if (activeStep === 4) {
        // Animate pulse traveling from upper droplet (red) and lower droplet (violet) to eye
        const rDot = root.querySelector<SVGCircleElement>(".rb-eye-red");
        const vDot = root.querySelector<SVGCircleElement>(".rb-eye-violet");
        const eye = { x: 86, y: 158 };
        const topDrop = { x: 356, y: 58 };
        const botDrop = { x: 356, y: 122 };

        const render = () => {
          const p = (sim.t % 2.4) / 2.4;
          rDot?.setAttribute("cx", (topDrop.x + (eye.x - topDrop.x) * p).toFixed(1));
          rDot?.setAttribute("cy", (topDrop.y + (eye.y - topDrop.y) * p).toFixed(1));
          vDot?.setAttribute("cx", (botDrop.x + (eye.x - botDrop.x) * p).toFixed(1));
          vDot?.setAttribute("cy", (botDrop.y + (eye.y - botDrop.y) * p).toFixed(1));
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 2.4,
          duration: 2.4,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      // Steps 0-3: pulse along droplet ray path up to the active stage
      const whiteDot = root.querySelector<SVGCircleElement>(".rb-white-dot");
      const redDot = root.querySelector<SVGCircleElement>(".rb-red-dot");
      const violetDot = root.querySelector<SVGCircleElement>(".rb-violet-dot");

      const lerpPt = (
        a: { x: number; y: number },
        b: { x: number; y: number },
        t: number
      ) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

      const sampleRay = (ray: typeof RED_RAY, p: number) => {
        if (activeStep === 0) return lerpPt(ray.p0, ray.p1, p);
        if (activeStep === 1) {
          return p < 0.45
            ? lerpPt(ray.p0, ray.p1, p / 0.45)
            : lerpPt(ray.p1, ray.p2, (p - 0.45) / 0.55);
        }
        if (activeStep === 2) {
          if (p < 0.3) return lerpPt(ray.p0, ray.p1, p / 0.3);
          if (p < 0.65) return lerpPt(ray.p1, ray.p2, (p - 0.3) / 0.35);
          return lerpPt(ray.p2, ray.p3, (p - 0.65) / 0.35);
        }
        // Step 3: full path
        if (p < 0.25) return lerpPt(ray.p0, ray.p1, p / 0.25);
        if (p < 0.5) return lerpPt(ray.p1, ray.p2, (p - 0.25) / 0.25);
        if (p < 0.75) return lerpPt(ray.p2, ray.p3, (p - 0.5) / 0.25);
        return lerpPt(ray.p3, ray.p4, (p - 0.75) / 0.25);
      };

      const render = () => {
        const p = (sim.t % 3.4) / 3.4;
        const rPt = sampleRay(RED_RAY, p);
        const vPt = sampleRay(VIOLET_RAY, p);
        const inWhite =
          (activeStep === 0 && p <= 1) ||
          (activeStep === 1 && p < 0.45) ||
          (activeStep === 2 && p < 0.3) ||
          (activeStep === 3 && p < 0.25);

        if (whiteDot) {
          whiteDot.setAttribute("opacity", inWhite ? "1" : "0");
          whiteDot.setAttribute("cx", rPt.x.toFixed(1));
          whiteDot.setAttribute("cy", rPt.y.toFixed(1));
        }
        if (redDot) {
          redDot.setAttribute("opacity", inWhite ? "0" : "1");
          redDot.setAttribute("cx", rPt.x.toFixed(1));
          redDot.setAttribute("cy", rPt.y.toFixed(1));
        }
        if (violetDot) {
          violetDot.setAttribute("opacity", inWhite ? "0" : "1");
          violetDot.setAttribute("cx", vPt.x.toFixed(1));
          violetDot.setAttribute("cy", vPt.y.toFixed(1));
        }
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 3.4,
        duration: 3.4,
        ease: "none",
        onUpdate: render,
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
      data-rainbow-story="true"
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
                অ্যানিমেশন · বৃষ্টিকণায় রংধনু তৈরি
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
              aria-label="গোলাকার বৃষ্টিকণার ভেতর প্রতিসরণ, বিচ্ছুরণ ও অভ্যন্তরীণ প্রতিফলনের মাধ্যমে রংধনু তৈরি"
            >
              <defs>
                <radialGradient id="rbDropGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.14" />
                </radialGradient>
                <filter id="rbGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {activeStep < 4 ? (
                <g>
                  {/* Raindrop sphere */}
                  <circle
                    cx={DCX}
                    cy={DCY}
                    r={DR}
                    fill="url(#rbDropGrad)"
                    stroke="#7dd3fc"
                    strokeWidth="2"
                  />
                  <text
                    x={DCX}
                    y={DCY + DR + 18}
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    গোলাকার বৃষ্টিকণা (পানি, n ≈ 1.33)
                  </text>

                  {/* Incoming white sunlight */}
                  <line
                    x1={RED_RAY.p0.x}
                    y1={RED_RAY.p0.y}
                    x2={RED_RAY.p1.x}
                    y2={RED_RAY.p1.y}
                    stroke="#fef9c3"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <text
                    x="30"
                    y={RED_RAY.p0.y - 9}
                    fill="#fef08a"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    সূর্যের সাদা আলো →
                  </text>

                  {/* Step >= 1: First refraction + dispersion inside drop (P1 -> P2) */}
                  {activeStep >= 1 && (
                    <g>
                      <line
                        x1={RED_RAY.p1.x}
                        y1={RED_RAY.p1.y}
                        x2={RED_RAY.p2.x}
                        y2={RED_RAY.p2.y}
                        stroke="#ef4444"
                        strokeWidth="2.4"
                      />
                      <line
                        x1={YELLOW_RAY.p1.x}
                        y1={YELLOW_RAY.p1.y}
                        x2={YELLOW_RAY.p2.x}
                        y2={YELLOW_RAY.p2.y}
                        stroke="#facc15"
                        strokeWidth="2"
                      />
                      <line
                        x1={VIOLET_RAY.p1.x}
                        y1={VIOLET_RAY.p1.y}
                        x2={VIOLET_RAY.p2.x}
                        y2={VIOLET_RAY.p2.y}
                        stroke="#a855f7"
                        strokeWidth="2.4"
                      />
                      <text x="150" y="34" fill="#e2e8f0" fontSize="9.8" fontWeight="700">
                        ১. প্রতিসরণ ও বিচ্ছুরণ
                      </text>
                    </g>
                  )}

                  {/* Step >= 2: Internal reflection off back wall (P2 -> P3) */}
                  {activeStep >= 2 && (
                    <g>
                      <line
                        x1={RED_RAY.p2.x}
                        y1={RED_RAY.p2.y}
                        x2={RED_RAY.p3.x}
                        y2={RED_RAY.p3.y}
                        stroke="#ef4444"
                        strokeWidth="2.4"
                      />
                      <line
                        x1={YELLOW_RAY.p2.x}
                        y1={YELLOW_RAY.p2.y}
                        x2={YELLOW_RAY.p3.x}
                        y2={YELLOW_RAY.p3.y}
                        stroke="#facc15"
                        strokeWidth="2"
                      />
                      <line
                        x1={VIOLET_RAY.p2.x}
                        y1={VIOLET_RAY.p2.y}
                        x2={VIOLET_RAY.p3.x}
                        y2={VIOLET_RAY.p3.y}
                        stroke="#a855f7"
                        strokeWidth="2.4"
                      />
                      <circle
                        cx={RED_RAY.p2.x}
                        cy={RED_RAY.p2.y}
                        r="6"
                        fill="none"
                        stroke="#fb923c"
                        strokeWidth="1.5"
                      />
                      <text x="342" y="114" fill="#fdba74" fontSize="9.8" fontWeight="700">
                        ২. অভ্যন্তরীণ
                      </text>
                      <text x="342" y="128" fill="#fdba74" fontSize="9.8" fontWeight="700">
                        প্রতিফলন
                      </text>
                    </g>
                  )}

                  {/* Step >= 3: Second refraction exiting droplet (P3 -> P4) */}
                  {activeStep >= 3 && (
                    <g>
                      <line
                        x1={RED_RAY.p3.x}
                        y1={RED_RAY.p3.y}
                        x2={RED_RAY.p4.x}
                        y2={RED_RAY.p4.y}
                        stroke="#ef4444"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <line
                        x1={YELLOW_RAY.p3.x}
                        y1={YELLOW_RAY.p3.y}
                        x2={YELLOW_RAY.p4.x}
                        y2={YELLOW_RAY.p4.y}
                        stroke="#facc15"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <line
                        x1={VIOLET_RAY.p3.x}
                        y1={VIOLET_RAY.p3.y}
                        x2={VIOLET_RAY.p4.x}
                        y2={VIOLET_RAY.p4.y}
                        stroke="#a855f7"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                      <text
                        x={RED_RAY.p4.x - 10}
                        y={RED_RAY.p4.y + 12}
                        textAnchor="end"
                        fill="#fca5a5"
                        fontSize="10"
                        fontWeight="700"
                      >
                        লাল (≈ ৪২°)
                      </text>
                      <text
                        x={VIOLET_RAY.p4.x - 8}
                        y={VIOLET_RAY.p4.y - 6}
                        textAnchor="end"
                        fill="#d8b4fe"
                        fontSize="10"
                        fontWeight="700"
                      >
                        বেগুনি (≈ ৪০°)
                      </text>
                      <text x="12" y="218" fill="#7dd3fc" fontSize="9.8" fontWeight="700">
                        ৩. পুনঃপ্রতিসরণ (বায়ুতে নির্গমন)
                      </text>
                    </g>
                  )}

                  {/* Animated pulse dots */}
                  <circle className="rb-white-dot" r="4.5" fill="#fef08a" filter="url(#rbGlow)" />
                  <circle className="rb-red-dot" r="4" fill="#ef4444" filter="url(#rbGlow)" opacity="0" />
                  <circle className="rb-violet-dot" r="4" fill="#a855f7" filter="url(#rbGlow)" opacity="0" />
                </g>
              ) : (
                /* Step 4: Two droplets showing why RED is on top & VIOLET on bottom */
                <g>
                  <text x="235" y="24" textAnchor="middle" fill="#e2e8f0" fontSize="11.5" fontWeight="700">
                    দুটি বৃষ্টিকণা → চোখে লাল ওপরে, বেগুনি নিচে!
                  </text>

                  {/* Incoming parallel sun rays */}
                  <line x1="16" y1="58" x2="342" y2="58" stroke="#fef08a" strokeOpacity="0.45" strokeDasharray="5 4" strokeWidth="1.5" />
                  <line x1="16" y1="122" x2="342" y2="122" stroke="#fef08a" strokeOpacity="0.45" strokeDasharray="5 4" strokeWidth="1.5" />
                  <text x="20" y="49" fill="#fef08a" fontSize="9.5">সূর্যালোক (পেছন থেকে) →</text>

                  {/* Upper droplet -> sends RED to eye */}
                  <circle cx="356" cy="58" r="16" fill="url(#rbDropGrad)" stroke="#7dd3fc" strokeWidth="1.6" />
                  <text x="380" y="56" fill="#fca5a5" fontSize="9.5" fontWeight="700">ওপরের কণা</text>
                  <text x="380" y="69" fill="#fca5a5" fontSize="8.8">(৪২° → লাল)</text>

                  {/* Lower droplet -> sends VIOLET to eye */}
                  <circle cx="356" cy="122" r="16" fill="url(#rbDropGrad)" stroke="#7dd3fc" strokeWidth="1.6" />
                  <text x="380" y="120" fill="#d8b4fe" fontSize="9.5" fontWeight="700">নিচের কণা</text>
                  <text x="380" y="133" fill="#d8b4fe" fontSize="8.8">(৪০° → বেগুনি)</text>

                  {/* Rays to observer eye */}
                  <line x1="342" y1="62" x2="86" y2="158" stroke="#ef4444" strokeWidth="3" />
                  <line x1="342" y1="124" x2="86" y2="158" stroke="#a855f7" strokeWidth="3" />

                  {/* Faint violet missing eye from top drop, red missing from bottom drop */}
                  <line x1="342" y1="62" x2="112" y2="128" stroke="#a855f7" strokeOpacity="0.28" strokeDasharray="3 3" strokeWidth="1.5" />
                  <line x1="342" y1="124" x2="122" y2="196" stroke="#ef4444" strokeOpacity="0.28" strokeDasharray="3 3" strokeWidth="1.5" />

                  {/* Observer eye */}
                  <ellipse cx="76" cy="158" rx="14" ry="9" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.8" />
                  <circle cx="80" cy="158" r="4" fill="#38bdf8" />
                  <text x="76" y="182" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="600">
                    দর্শকের চোখ
                  </text>

                  {/* Rainbow arc hint on the right */}
                  <path d="M 426 206 A 90 90 0 0 1 446 42" fill="none" stroke="#ef4444" strokeWidth="4" strokeOpacity="0.85" />
                  <path d="M 432 206 A 84 84 0 0 1 452 46" fill="none" stroke="#facc15" strokeWidth="3.5" strokeOpacity="0.85" />
                  <path d="M 438 206 A 78 78 0 0 1 458 50" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeOpacity="0.85" />
                  <path d="M 444 206 A 72 72 0 0 1 464 54" fill="none" stroke="#a855f7" strokeWidth="4" strokeOpacity="0.85" />

                  {/* Pulse dots */}
                  <circle className="rb-eye-red" r="4.2" fill="#ef4444" filter="url(#rbGlow)" />
                  <circle className="rb-eye-violet" r="4.2" fill="#a855f7" filter="url(#rbGlow)" />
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
