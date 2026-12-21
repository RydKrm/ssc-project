"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type MirrorType = "concave" | "convex";
type TermId =
  | "all"
  | "pole"
  | "center"
  | "radius"
  | "principalAxis"
  | "secondaryAxis"
  | "aperture"
  | "focus"
  | "focalLength";

interface TermStep {
  id: number;
  term: Exclude<TermId, "all">;
  badge: string;
  symbol: string;
  title: string;
  body: React.ReactNode;
  note: string;
}

const TERM_STEPS: TermStep[] = [
  {
    id: 0,
    term: "pole",
    badge: "ধাপ ১",
    symbol: "P",
    title: "মেরু (Pole, P)",
    body: (
      <>
        গোলীয় দর্পণের প্রতিফলক পৃষ্ঠের <strong>ঠিক মধ্যবিন্দুকে মেরু</strong> বলে।
        একে বড় হাতের <strong>P</strong> দিয়ে প্রকাশ করা হয় — গোলীয় দর্পণের সব
        দূরত্ব এই <strong>P</strong> বিন্দু থেকেই মাপা শুরু হয়!
      </>
    ),
    note: "মেরু (P): দর্পণের বাঁকা প্রতিফলক তলের ঠিক মাঝের বিন্দু।",
  },
  {
    id: 1,
    term: "center",
    badge: "ধাপ ২",
    symbol: "C",
    title: "বক্রতার কেন্দ্র (Centre of Curvature, C)",
    body: (
      <div className="space-y-1">
        <div>
          গোলীয় দর্পণটি যে বড় ফাঁপা গোলকের অংশ,{" "}
          <strong>সেই গোলকের কেন্দ্রকেই বক্রতার কেন্দ্র (C)</strong> বলে।
        </div>
        <div className="text-xs opacity-90">
          অবতল দর্পণে C থাকে <strong>সামনে</strong>; উত্তল দর্পণে C থাকে{" "}
          <strong>পেছনে</strong>।
        </div>
      </div>
    ),
    note: "বক্রতার কেন্দ্র (C): অবতল দর্পণে সামনে ও উত্তল দর্পণে পেছনে থাকে।",
  },
  {
    id: 2,
    term: "radius",
    badge: "ধাপ ৩",
    symbol: "R",
    title: "বক্রতার ব্যাসার্ধ (Radius of Curvature, R)",
    body: (
      <div className="space-y-1">
        <div>
          মেরু (<strong>P</strong>) থেকে বক্রতার কেন্দ্র (<strong>C</strong>)
          পর্যন্ত সরলরৈখিক দূরত্বই (<strong>PC = R</strong>) বক্রতার ব্যাসার্ধ।
        </div>
        <div className="text-xs opacity-90">
          <em>
            দারুণ কৌশল: বক্রতার কেন্দ্র C থেকে দর্পণের যেকোনো বিন্দুতে রেখা টানলে
            সেটাই ওই বিন্দুতে অভিলম্ব (Normal)!
          </em>
        </div>
      </div>
    ),
    note: "বক্রতার ব্যাসার্ধ (R = PC): C থেকে দর্পণের যেকোনো বিন্দুতে টানা রেখাই অভিলম্ব!",
  },
  {
    id: 3,
    term: "principalAxis",
    badge: "ধাপ ৪",
    symbol: "PC",
    title: "প্রধান অক্ষ (Principal Axis)",
    body: (
      <>
        দর্পণের <strong>মেরু (P) এবং বক্রতার কেন্দ্র (C)</strong>-এর মধ্য দিয়ে
        অতিক্রমকারী অসীম পর্যন্ত বিস্তৃত সরলরেখাকে{" "}
        <strong>প্রধান অক্ষ</strong> বলে। এটি মেরুতে ঠিক{" "}
        <strong>৯০° কোণে (লম্বভাবে)</strong> ছেদ করে।
      </>
    ),
    note: "প্রধান অক্ষ: P ও C-এর মধ্য দিয়ে যাওয়া একক প্রধান সরলরেখা।",
  },
  {
    id: 4,
    term: "secondaryAxis",
    badge: "ধাপ ৫",
    symbol: "গৌণ",
    title: "গৌণ অক্ষ (Secondary Axis)",
    body: (
      <>
        বক্রতার কেন্দ্র (<strong>C</strong>) এবং মেরু (<strong>P</strong>){" "}
        <strong>ছাড়া</strong> দর্পণের ওপরের অন্য যেকোনো বিন্দু দিয়ে অতিক্রমকারী
        সরলরেখাকে <strong>গৌণ অক্ষ</strong> বলে। একটি দর্পণের প্রধান অক্ষ একটিই,
        কিন্তু <strong>অসংখ্য গৌণ অক্ষ</strong> থাকতে পারে!
      </>
    ),
    note: "গৌণ অক্ষ: C ও দর্পণের অন্য যেকোনো বিন্দু যুক্তকারী রেখা (অসংখ্য হতে পারে)।",
  },
  {
    id: 5,
    term: "aperture",
    badge: "ধাপ ৬",
    symbol: "M₁M₂",
    title: "উন্মেষ বা দ্বার (Aperture, M₁M₂)",
    body: (
      <div className="space-y-1">
        <div>
          প্রতিফলক পৃষ্ঠের দুই প্রান্তের (<strong>M₁ থেকে M₂</strong>) মধ্যবর্তী{" "}
          <strong>সরাসরি ব্যাস বা প্রস্থকে</strong> দর্পণের{" "}
          <strong>উন্মেষ বা দ্বার</strong> বলে।
        </div>
        <div className="text-xs opacity-90">
          স্কুলে ক্ষুদ্র উন্মেষের দর্পণ ধরা হয় (উন্মেষ ব্যাসার্ধ R-এর চেয়ে অনেক
          ছোট)।
        </div>
      </div>
    ),
    note: "উন্মেষ (M₁M₂): দর্পণের দুই প্রান্তের মধ্যবর্তী সরলরৈখিক প্রস্থ।",
  },
  {
    id: 6,
    term: "focus",
    badge: "ধাপ ৭",
    symbol: "F",
    title: "প্রধান ফোকাস বা ফোকাস বিন্দু (F)",
    body: (
      <div className="space-y-1">
        <div>
          প্রধান অক্ষের সমান্তরাল রশ্মি প্রতিফলনের পর{" "}
          <strong>অবতল দর্পণে</strong> যে বিন্দুতে <strong>প্রকৃতপক্ষে মেলে</strong>{" "}
          (বাস্তব ফোকাস), অথবা <strong>উত্তল দর্পণে</strong> যে বিন্দু থেকে{" "}
          <strong>ছড়িয়ে আসছে মনে হয়</strong> (অবাস্তব ফোকাস) — তাকেই{" "}
          <strong>প্রধান ফোকাস (F)</strong> বলে!
        </div>
      </div>
    ),
    note: "প্রধান ফোকাস (F): অবতল দর্পণে বাস্তব ফোকাস, উত্তল দর্পণে অবাস্তব ফোকাস।",
  },
  {
    id: 7,
    term: "focalLength",
    badge: "ধাপ ৮",
    symbol: "f = R/2",
    title: "ফোকাস দূরত্ব (f) ও ফোকাস তল",
    body: (
      <div className="space-y-1">
        <div>
          মেরু (<strong>P</strong>) থেকে প্রধান ফোকাস (<strong>F</strong>){" "}
          পর্যন্ত দূরত্বকে <strong>ফোকাস দূরত্ব (PF = f)</strong> বলে — যা
          সবসময় <strong>f = R / ২</strong>!
        </div>
        <div className="text-xs opacity-90">
          আর <strong>F</strong> বিন্দু দিয়ে প্রধান অক্ষের সাথে লম্বভাবে কল্পিত
          সমতলটিই হলো <strong>ফোকাস তল (Focal Plane)</strong>।
        </div>
      </div>
    ),
    note: "ফোকাস দূরত্ব (f = PF = R / ২) এবং F-এ লম্ব কল্পিত তল = ফোকাস তল।",
  },
];

function buildArcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  steps = 28
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function buildHatchMarks(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  side: "outer" | "inner",
  count = 15
): { x1: number; y1: number; x2: number; y2: number }[] {
  const marks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const dir = side === "outer" ? 1 : -1;
  for (let i = 0; i < count; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / (count - 1);
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    const x2 = x1 + dir * 7 * Math.cos(a + 0.45);
    const y2 = y1 + dir * 7 * Math.sin(a + 0.45);
    marks.push({ x1, y1, x2, y2 });
  }
  return marks;
}

export function SphericalMirrorTermsScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [mirrorType, setMirrorType] = useState<MirrorType>("concave");
  const [activeStep, setActiveStep] = useState<number>(0);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [radiusPx, setRadiusPx] = useState<number>(130); // 100..160 -> 20..32 cm
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const activeTerm: TermId = showAll
    ? "all"
    : (TERM_STEPS[activeStep]?.term ?? "pole");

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
          setShowAll(false);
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

  const termsCy = 115;
  const isConcave = mirrorType === "concave";
  const poleX = isConcave ? 368 : 186;
  const centerX = isConcave ? poleX - radiusPx : poleX + radiusPx;
  const focusX = isConcave ? poleX - radiusPx / 2 : poleX + radiusPx / 2;
  const halfHeight = 62;
  const halfAngle = Math.asin(Math.min(0.62, halfHeight / radiusPx));
  const arcStart = isConcave ? -halfAngle : Math.PI - halfAngle;
  const arcEnd = isConcave ? halfAngle : Math.PI + halfAngle;
  const mirrorArcD = buildArcPath(centerX, termsCy, radiusPx, arcStart, arcEnd);
  const m1x = centerX + radiusPx * Math.cos(arcStart);
  const m1y = termsCy + radiusPx * Math.sin(arcStart);
  const m2x = centerX + radiusPx * Math.cos(arcEnd);
  const m2y = termsCy + radiusPx * Math.sin(arcEnd);

  const radiusCm = Math.round(radiusPx / 5);
  const focusCm = (radiusCm / 2).toFixed(radiusCm % 2 === 0 ? 0 : 1);

  const rayOffsets = [-38, -19, 19, 38];
  const termsRays = rayOffsets.map((dy) => {
    const ry = termsCy + dy;
    const dxOnCircle = Math.sqrt(Math.max(0, radiusPx * radiusPx - dy * dy));
    const hitX = isConcave ? centerX + dxOnCircle : centerX - dxOnCircle;
    if (isConcave) {
      const vx = focusX - hitX;
      const vy = termsCy - ry;
      return {
        startX: 44,
        hitX,
        ry,
        endX: hitX + vx * 1.38,
        endY: ry + vy * 1.38,
      };
    }
    const vx = hitX - focusX;
    const vy = ry - termsCy;
    return {
      startX: 44,
      hitX,
      ry,
      endX: hitX + vx * 1.25,
      endY: ry + vy * 1.25,
    };
  });

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const dots = gsap.utils.toArray<SVGCircleElement>(".terms-story-photon");

      const render = () => {
        dots.forEach((el, idx) => {
          const ray = termsRays[idx];
          if (!ray) return;
          const p = (sim.t * 0.45 + idx * 0.08) % 1;
          if (p < 0.5) {
            const q = p / 0.5;
            el.setAttribute(
              "cx",
              (ray.startX + (ray.hitX - ray.startX) * q).toFixed(1)
            );
            el.setAttribute("cy", ray.ry.toFixed(1));
            el.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            el.setAttribute(
              "cx",
              (ray.hitX + (ray.endX - ray.hitX) * q).toFixed(1)
            );
            el.setAttribute(
              "cy",
              (ray.ry + (ray.endY - ray.ry) * q).toFixed(1)
            );
            el.setAttribute("fill", isConcave ? "#38bdf8" : "#34d399");
          }
        });
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, { t: 5, duration: 5, ease: "none", onUpdate: render });
      tl.timeScale(speed);
      if (!isPlaying) tl.pause();
      tlRef.current = tl;
    },
    {
      scope: stageRef,
      dependencies: [mirrorType, radiusPx, isConcave],
      revertOnUpdate: true,
    }
  );

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (tlRef.current) tlRef.current.timeScale(nextSpeed);
  };

  const handlePlayToggle = () => {
    if (!tlRef.current) return;
    if (isPlaying) {
      tlRef.current.pause();
      setIsPlaying(false);
    } else {
      tlRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    if (!tlRef.current) return;
    tlRef.current.restart();
    tlRef.current.timeScale(speed);
    setIsPlaying(true);
  };

  function scrollToStep(idx: number) {
    setShowAll(false);
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  const isHl = (id: TermId) => activeTerm === "all" || activeTerm === id;

  const activeNote =
    activeTerm === "all"
      ? "সমান্তরাল রশ্মি দর্পণে প্রতিফলিত হয়ে ফোকাস (F)-এ মিলিত হয় (অবতল) বা F থেকে ছড়িয়ে আসছে মনে হয় (উত্তল)!"
      : (TERM_STEPS[activeStep]?.note ?? "");

  // Secondary axis coordinates
  const secAngle = isConcave ? -0.44 : Math.PI + 0.44;
  const secBx = centerX + radiusPx * Math.cos(secAngle);
  const secBy = termsCy + radiusPx * Math.sin(secAngle);
  const secDx = secBx - centerX;
  const secDy = secBy - termsCy;

  return (
    <div
      data-spherical-terms-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 8 scrolling terminology cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {TERM_STEPS.map((step, idx) => {
          const isActive = !showAll && idx === activeStep;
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-4 text-left transition-all duration-300",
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
                  {step.badge} / {toBanglaDigits(TERM_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "rounded bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.symbol}
                </span>
              </div>

              <div
                className={cn(
                  "text-base font-bold leading-snug transition-colors duration-300",
                  "text-foreground"
                )}
              >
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

      {/* Right column: sticky GSAP interactive spherical mirror terms lab */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                GSAP অ্যানিমেশন · গোলীয় দর্পণের রাশিমালা
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {showAll
                  ? "সবগুলো রাশি ও f = R / ২ সম্পর্ক"
                  : `${TERM_STEPS[activeStep].badge}: ${TERM_STEPS[activeStep].title}`}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setMirrorType("concave")}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
                  mirrorType === "concave"
                    ? "bg-sky-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                অবতল
              </button>
              <button
                type="button"
                onClick={() => setMirrorType("convex")}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
                  mirrorType === "convex"
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                উত্তল
              </button>
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-xs font-semibold transition",
                  showAll
                    ? "border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                )}
              >
                {showAll ? "স্ক্রল মোড" : "সব দেখাও"}
              </button>
            </div>
          </div>

          <div className="mb-2 hidden rounded-xl sm:mb-3 sm:block bg-cyan-50 px-3.5 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {activeNote}
          </div>

          {/* Dark SVG stage */}
          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 500 236"
              className="w-full"
              role="img"
              aria-label="গোলীয় দর্পণের বিভিন্ন রাশি: মেরু, বক্রতার কেন্দ্র, ব্যাসার্ধ, প্রধান ও গৌণ অক্ষ, ফোকাস ও উন্মেষ"
            >
              {/* Principal Axis */}
              <g style={{ transition: "opacity 240ms ease" }}>
                <line
                  x1="20"
                  y1={termsCy}
                  x2="480"
                  y2={termsCy}
                  stroke={
                    activeTerm === "principalAxis"
                      ? "#fde047"
                      : isHl("principalAxis")
                        ? "#94a3b8"
                        : "#334155"
                  }
                  strokeWidth={activeTerm === "principalAxis" ? 2.8 : 1.5}
                  strokeDasharray="6 4"
                />
                {isHl("principalAxis") && (
                  <text
                    x={isConcave ? "72" : "428"}
                    y={termsCy - 8}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill={
                      activeTerm === "principalAxis" ? "#fde047" : "#94a3b8"
                    }
                  >
                    প্রধান অক্ষ
                  </text>
                )}
              </g>

              {/* Secondary Axis */}
              {isHl("secondaryAxis") && (
                <g style={{ transition: "opacity 240ms ease" }}>
                  <line
                    x1={centerX - secDx * 0.45}
                    y1={termsCy - secDy * 0.45}
                    x2={secBx + secDx * 0.35}
                    y2={secBy + secDy * 0.35}
                    stroke="#c084fc"
                    strokeWidth={activeTerm === "secondaryAxis" ? 2.6 : 1.3}
                    strokeDasharray="4 4"
                    opacity={activeTerm === "secondaryAxis" ? 1 : 0.7}
                  />
                  <text
                    x={secBx + secDx * 0.16}
                    y={secBy + secDy * 0.16 - 8}
                    textAnchor={isConcave ? "start" : "end"}
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#d8b4fe"
                  >
                    গৌণ অক্ষ
                  </text>
                </g>
              )}

              {/* Spherical Mirror Arc + Silvering Hatching */}
              <path
                d={mirrorArcD}
                fill="none"
                stroke={isConcave ? "#bae6fd" : "#a7f3d0"}
                strokeWidth="5"
                strokeLinecap="round"
              />
              {buildHatchMarks(
                centerX,
                termsCy,
                radiusPx,
                arcStart,
                arcEnd,
                isConcave ? "outer" : "inner",
                15
              ).map((m, i) => (
                <line
                  key={i}
                  x1={m.x1}
                  y1={m.y1}
                  x2={m.x2}
                  y2={m.y2}
                  stroke="#ef4444"
                  strokeWidth="1.4"
                  opacity="0.85"
                />
              ))}

              {/* Aperture (M1M2) */}
              <line
                x1={m1x}
                y1={m1y}
                x2={m2x}
                y2={m2y}
                stroke={activeTerm === "aperture" ? "#f472b6" : "#475569"}
                strokeWidth={activeTerm === "aperture" ? 2.8 : 1.2}
                strokeDasharray="3 3"
                opacity={isHl("aperture") ? 0.95 : 0.25}
              />
              {isHl("aperture") && (
                <>
                  <circle cx={m1x} cy={m1y} r="3.5" fill="#f472b6" />
                  <circle cx={m2x} cy={m2y} r="3.5" fill="#f472b6" />
                  <text
                    x={m1x + (isConcave ? 8 : -8)}
                    y={m1y - 4}
                    textAnchor={isConcave ? "start" : "end"}
                    fontSize="9.8"
                    fontWeight="700"
                    fill="#f9a8d4"
                  >
                    M₁
                  </text>
                  <text
                    x={m2x + (isConcave ? 8 : -8)}
                    y={m2y + 10}
                    textAnchor={isConcave ? "start" : "end"}
                    fontSize="9.8"
                    fontWeight="700"
                    fill="#f9a8d4"
                  >
                    M₂ (উন্মেষ)
                  </text>
                </>
              )}

              {/* Radius of Curvature R */}
              {isHl("radius") && (
                <g>
                  <line
                    x1={centerX}
                    y1={termsCy}
                    x2={centerX}
                    y2="195"
                    stroke="#fbbf24"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    opacity="0.6"
                  />
                  <line
                    x1={poleX}
                    y1={termsCy}
                    x2={poleX}
                    y2="195"
                    stroke="#fbbf24"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    opacity="0.6"
                  />
                  <line
                    x1={centerX}
                    y1="191"
                    x2={poleX}
                    y2="191"
                    stroke="#fbbf24"
                    strokeWidth="2.4"
                  />
                  <text
                    x={(centerX + poleX) / 2}
                    y="205"
                    textAnchor="middle"
                    fontSize="9.8"
                    fontWeight="700"
                    fill="#fde047"
                  >
                    বক্রতার ব্যাসার্ধ (R) = {toBanglaDigits(radiusCm)} cm
                  </text>
                </g>
              )}

              {/* Focal Length f & Focal Plane */}
              {isHl("focalLength") && (
                <g>
                  {/* Vertical focal plane line */}
                  <line
                    x1={focusX}
                    y1="38"
                    x2={focusX}
                    y2="173"
                    stroke="#38bdf8"
                    strokeWidth={activeTerm === "focalLength" ? 2 : 1.1}
                    strokeDasharray="4 3"
                    opacity={activeTerm === "focalLength" ? 0.9 : 0.45}
                  />
                  {activeTerm === "focalLength" && (
                    <text
                      x={focusX}
                      y="32"
                      textAnchor="middle"
                      fontSize="9.2"
                      fontWeight="700"
                      fill="#7dd3fc"
                    >
                      ফোকাস তল
                    </text>
                  )}
                  <line
                    x1={poleX}
                    y1={termsCy}
                    x2={poleX}
                    y2="173"
                    stroke="#38bdf8"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                    opacity="0.65"
                  />
                  <line
                    x1={focusX}
                    y1="168"
                    x2={poleX}
                    y2="168"
                    stroke="#38bdf8"
                    strokeWidth="2.4"
                  />
                  <text
                    x={(focusX + poleX) / 2}
                    y="162"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#7dd3fc"
                  >
                    f = R/২ = {toBanglaDigits(focusCm)} cm
                  </text>
                </g>
              )}

              {/* Parallel Incident & Reflected Rays */}
              {termsRays.map((ray, i) => (
                <g
                  key={i}
                  opacity={
                    activeTerm === "all" ||
                    activeTerm === "focus" ||
                    activeTerm === "focalLength"
                      ? 1
                      : 0.25
                  }
                  style={{ transition: "opacity 240ms ease" }}
                >
                  <line
                    x1={ray.startX}
                    y1={ray.ry}
                    x2={ray.hitX}
                    y2={ray.ry}
                    stroke="#fde047"
                    strokeWidth="1.6"
                    opacity="0.65"
                  />
                  <line
                    x1={ray.hitX}
                    y1={ray.ry}
                    x2={ray.endX}
                    y2={ray.endY}
                    stroke={isConcave ? "#38bdf8" : "#34d399"}
                    strokeWidth="1.7"
                    opacity="0.8"
                  />
                  {!isConcave && (
                    <line
                      x1={ray.hitX}
                      y1={ray.ry}
                      x2={focusX}
                      y2={termsCy}
                      stroke="#6ee7b7"
                      strokeWidth="1.3"
                      strokeDasharray="4 4"
                      opacity="0.7"
                    />
                  )}
                </g>
              ))}

              {/* Key Points: C, F, P */}
              <g
                opacity={
                  isHl("center") ||
                  activeTerm === "radius" ||
                  activeTerm === "principalAxis" ||
                  activeTerm === "secondaryAxis"
                    ? 1
                    : 0.3
                }
                style={{ transition: "opacity 240ms ease" }}
              >
                <circle
                  cx={centerX}
                  cy={termsCy}
                  r={activeTerm === "center" ? 6.5 : 4}
                  fill="#f59e0b"
                  stroke="#fef3c7"
                  strokeWidth="1.4"
                />
                <text
                  x={centerX}
                  y={termsCy + 16}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#fde047"
                >
                  C
                </text>
                {activeTerm === "center" && (
                  <text
                    x={centerX}
                    y={termsCy - 12}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#fde047"
                  >
                    বক্রতার কেন্দ্র
                  </text>
                )}
              </g>

              <g
                opacity={
                  activeTerm === "all" ||
                  activeTerm === "focus" ||
                  activeTerm === "focalLength"
                    ? 1
                    : 0.3
                }
                style={{ transition: "opacity 240ms ease" }}
              >
                <circle
                  cx={focusX}
                  cy={termsCy}
                  r={
                    activeTerm === "focus" || activeTerm === "focalLength"
                      ? 6.5
                      : 4
                  }
                  fill="#f43f5e"
                  stroke="#ffe4e6"
                  strokeWidth="1.4"
                />
                <text
                  x={focusX}
                  y={termsCy + 16}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#fda4af"
                >
                  F
                </text>
                {activeTerm === "focus" && (
                  <text
                    x={focusX}
                    y={termsCy - 12}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#fda4af"
                  >
                    প্রধান ফোকাস
                  </text>
                )}
              </g>

              <g
                opacity={
                  activeTerm === "all" ||
                  activeTerm === "pole" ||
                  activeTerm === "radius" ||
                  activeTerm === "principalAxis" ||
                  activeTerm === "focalLength"
                    ? 1
                    : 0.3
                }
                style={{ transition: "opacity 240ms ease" }}
              >
                <circle
                  cx={poleX}
                  cy={termsCy}
                  r={activeTerm === "pole" ? 6.5 : 4}
                  fill="#22d3ee"
                  stroke="#ecfeff"
                  strokeWidth="1.4"
                />
                <text
                  x={isConcave ? poleX + 12 : poleX - 12}
                  y={termsCy + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#67e8f9"
                >
                  P
                </text>
                {activeTerm === "pole" && (
                  <text
                    x={poleX}
                    y={termsCy - 12}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#67e8f9"
                  >
                    মেরু
                  </text>
                )}
              </g>

              {/* Animated Photons */}
              {termsRays.map((_, i) => (
                <circle
                  key={i}
                  className="terms-story-photon"
                  cx="44"
                  cy={termsCy}
                  r="3.8"
                  fill="#facc15"
                  opacity={
                    activeTerm === "all" ||
                    activeTerm === "focus" ||
                    activeTerm === "focalLength"
                      ? 1
                      : 0.25
                  }
                />
              ))}

              <text
                x="250"
                y="224"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#94a3b8"
              >
                {isConcave
                  ? `অবতল দর্পণ: C ও F দর্পণের সামনে (বাস্তব ফোকাস) · f = R / ২ = ${toBanglaDigits(focusCm)} cm`
                  : `উত্তল দর্পণ: C ও F দর্পণের পেছনে (অবাস্তব ফোকাস) · f = R / ২ = ${toBanglaDigits(focusCm)} cm`}
              </text>
            </svg>
          </div>

          {/* Radius Slider */}
          <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50/50 px-2.5 py-1.5 sm:mt-3 sm:px-3 sm:py-2 dark:border-amber-900/40 dark:bg-amber-950/20">
            <div className="mb-1 flex flex-wrap justify-between gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
              <span>বক্রতার ব্যাসার্ধ (R) পরিবর্তন করো</span>
              <span>
                R = {toBanglaDigits(radiusCm)} cm → f = R/২ ={" "}
                {toBanglaDigits(focusCm)} cm
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={160}
              step={5}
              value={radiusPx}
              onChange={(e) => setRadiusPx(Number(e.target.value))}
              aria-label="বক্রতার ব্যাসার্ধ পরিবর্তন"
              className="w-full accent-amber-600"
            />
          </div>

          {/* Playback & Speed Controls */}
          <div className="mt-3 hidden flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 sm:flex dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-cyan-700"
              >
                {isPlaying ? "বিরতি (Pause)" : "চালু (Play)"}
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                আবার শুরু
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                গতি:
              </span>
              {[0.25, 0.5, 1, 1.5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSpeedChange(s)}
                  className={cn(
                    "rounded-md px-2 py-1 text-xs font-semibold transition",
                    speed === s
                      ? "bg-cyan-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {toBanglaDigits(s)}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
