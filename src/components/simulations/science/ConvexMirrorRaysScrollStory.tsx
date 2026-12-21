"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type RuleId = "all" | "parallel" | "center" | "focus" | "pole" | "image";

interface RuleStep {
  id: number;
  rule: Exclude<RuleId, "all">;
  badge: string;
  symbol: string;
  title: string;
  body: React.ReactNode;
  note: string;
}

const RULE_STEPS: RuleStep[] = [
  {
    id: 0,
    rule: "parallel",
    badge: "নিয়ম ১",
    symbol: "∥ → F",
    title: "প্রধান অক্ষের সমান্তরাল রশ্মি",
    body: (
      <>
        প্রধান অক্ষের <strong>সমান্তরাল</strong> হয়ে আসা কোনো আলোকরশ্মি উত্তল
        দর্পণে প্রতিফলিত হওয়ার পর চারদিকে ছড়িয়ে পড়ে — এবং পেছনের দিকে ডটেড রেখায়
        বাড়ালে মনে হয় রশ্মিটি <strong>প্রধান ফোকাস (F)</strong> থেকেই আসছে!
      </>
    ),
    note: "নিয়ম ১: সমান্তরাল রশ্মি প্রতিফলিত হয়ে এমনভাবে ছড়ায় যেন পেছনের F থেকে আসছে।",
  },
  {
    id: 1,
    rule: "center",
    badge: "নিয়ম ২",
    symbol: "C → C",
    title: "বক্রতার কেন্দ্র (C)-মুখী রশ্মি",
    body: (
      <>
        আয়নার পেছনের <strong>বক্রতার কেন্দ্র (C)</strong>-এর দিকে লক্ষ্য করে
        আসা কোনো আলোকরশ্মি দর্পণে ঠিক <strong>লম্বভাবে (৯০° কোণে)</strong> আপতিত
        হয়! তাই প্রতিফলনের পর রশ্মিটি{" "}
        <strong>ঠিক একই পথে সোজা উল্টো দিকে ফিরে যায়!</strong>
      </>
    ),
    note: "নিয়ম ২: C-মুখী রশ্মি দর্পণে ৯০° কোণে পড়ে একই পথে সোজা উল্টো দিকে ফিরে যায়।",
  },
  {
    id: 2,
    rule: "focus",
    badge: "নিয়ম ৩",
    symbol: "F → ∥",
    title: "প্রধান ফোকাস (F)-মুখী রশ্মি",
    body: (
      <>
        আয়নার পেছনের <strong>প্রধান ফোকাস (F)</strong>-এর দিকে লক্ষ্য করে আসা
        কোনো আলোকরশ্মি উত্তল দর্পণে প্রতিফলিত হওয়ার পর{" "}
        <strong>প্রধান অক্ষের সমান্তরাল</strong> হয়ে ফিরে যায়!
      </>
    ),
    note: "নিয়ম ৩: F-মুখী রশ্মি প্রতিফলিত হয়ে প্রধান অক্ষের সমান্তরাল হয়ে ফিরে যায়।",
  },
  {
    id: 3,
    rule: "pole",
    badge: "টিপস",
    symbol: "∠i = ∠r",
    title: "মেরু (P)-মুখী রশ্মি (অতিরিক্ত নিয়ম)",
    body: (
      <>
        মেরু <strong>P</strong> বিন্দুতে কোনো আলোকরশ্মি তির্যকভাবে পড়লে সমতল
        আয়নার মতোই প্রধান অক্ষের সাথে <strong>সমান কোণে</strong> প্রতিফলিত হয়ে
        ফিরে যায় — অর্থাৎ <strong>∠i = ∠r</strong>!
      </>
    ),
    note: "অতিরিক্ত নিয়ম: মেরু P-তে আপতিত রশ্মি প্রধান অক্ষের সাথে সমান কোণে (∠i = ∠r) প্রতিফলিত হয়।",
  },
  {
    id: 4,
    rule: "image",
    badge: "ফলাফল",
    symbol: "প্রতিবিম্ব",
    title: "এই নিয়মগুলো দিয়ে প্রতিবিম্ব তৈরি হয় কীভাবে?",
    body: (
      <>
        বস্তুর মাথা থেকে বের হওয়া যেকোনো <strong>২টি রশ্মি</strong> (যেমন{" "}
        <strong>নিয়ম ১: সমান্তরাল রশ্মি</strong> ও{" "}
        <strong>নিয়ম ২: C-মুখী রশ্মি</strong>) প্রতিফলিত হওয়ার পর পেছনের দিকে
        ডটেড রেখায় বাড়ালে <strong>P ও F-এর মাঝে</strong> যে বিন্দুতে মিলিত হয় —
        ঠিক সেখানেই তৈরি হয় বস্তুটির <strong>সোজা, ছোট ও অবাস্তব প্রতিবিম্ব!</strong>
      </>
    ),
    note: "নিয়ম ১ ও নিয়ম ২-এর পেছনে বাড়ানো ডটেড রেখার মিলন বিন্দুতেই অবাস্তব ও সোজা প্রতিবিম্ব গঠিত হয় ✓",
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

function buildInnerHatch(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  count = 13
) {
  const marks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < count; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / (count - 1);
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    const x2 = x1 - 7 * Math.cos(a + 0.45);
    const y2 = y1 - 7 * Math.sin(a + 0.45);
    marks.push({ x1, y1, x2, y2 });
  }
  return marks;
}

function intersectRayWithLeftCircle(
  x0: number,
  y0: number,
  tx: number,
  ty: number,
  cx: number,
  cy: number,
  r: number
): { x: number; y: number } {
  const dx = tx - x0;
  const dy = ty - y0;
  const a = dx * dx + dy * dy;
  const b = 2 * (dx * (x0 - cx) + dy * (y0 - cy));
  const c = (x0 - cx) * (x0 - cx) + (y0 - cy) * (y0 - cy) - r * r;
  const disc = Math.max(0, b * b - 4 * a * c);
  const s = (-b - Math.sqrt(disc)) / (2 * a);
  return { x: x0 + dx * s, y: y0 + dy * s };
}

function intersectLines(
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  p3x: number,
  p3y: number,
  p4x: number,
  p4y: number
): { x: number; y: number } {
  const denom = (p1x - p2x) * (p3y - p4y) - (p1y - p2y) * (p3x - p4x);
  if (Math.abs(denom) < 1e-6) return { x: p1x, y: p1y };
  const t =
    ((p1x - p3x) * (p3y - p4y) - (p1y - p3y) * (p3x - p4x)) / denom;
  return {
    x: p1x + t * (p2x - p1x),
    y: p1y + t * (p2y - p1y),
  };
}

export function ConvexMirrorRaysScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const activeRule: RuleId = showAll
    ? "all"
    : (RULE_STEPS[activeStep]?.rule ?? "parallel");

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

  // Exact convex mirror geometry matching ConvexMirrorImageLab
  const cy = 122;
  const poleX = 272;
  const rPx = 140;
  const fPx = rPx / 2; // 70
  const focusX = poleX + fPx; // 342
  const centerX = poleX + rPx; // 412
  const arcHalfA = 0.46;
  const arcStart = Math.PI - arcHalfA;
  const arcEnd = Math.PI + arcHalfA;
  const mirrorArcD = buildArcPath(centerX, cy, rPx, arcStart, arcEnd);

  const rayObjX = 148;
  const rayObjTopY = cy - 44; // 78

  // Rule 1: parallel -> diverges as if from F
  const r1HitX =
    centerX - Math.sqrt(rPx * rPx - (rayObjTopY - cy) * (rayObjTopY - cy));
  const r1HitY = rayObjTopY;
  const r1Vx = r1HitX - focusX;
  const r1Vy = r1HitY - cy;
  const r1K = Math.min(
    (r1HitX - 38) / Math.max(1, -r1Vx),
    (r1HitY - 18) / Math.max(1, -r1Vy),
    1.4
  );
  const r1EndX = r1HitX + r1Vx * r1K;
  const r1EndY = r1HitY + r1Vy * r1K;

  // Rule 2: aimed at C -> reflects back along exact same path
  const r2Hit = intersectRayWithLeftCircle(
    rayObjX,
    rayObjTopY,
    centerX,
    cy,
    centerX,
    cy,
    rPx
  );

  // Rule 3: aimed at F -> reflects parallel to principal axis
  const r3Hit = intersectRayWithLeftCircle(
    rayObjX,
    rayObjTopY,
    focusX,
    cy,
    centerX,
    cy,
    rPx
  );

  // Rule 4 (Bonus): hits Pole P -> reflects symmetrically below principal axis (∠i = ∠r)
  const r4Dy = cy - rayObjTopY; // +44
  const r4EndX = rayObjX;
  const r4EndY = cy + r4Dy; // 166

  // Exact virtual image intersection of Rule 1 and Rule 2
  const imageTip = intersectLines(
    r1HitX,
    r1HitY,
    focusX,
    cy,
    rayObjX,
    rayObjTopY,
    centerX,
    cy
  );

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const render = () => {
        const p = (sim.t * 0.42) % 1;
        const p1 = stageRef.current?.querySelector<SVGCircleElement>(".cvx-r-p1");
        const p2 = stageRef.current?.querySelector<SVGCircleElement>(".cvx-r-p2");
        const p3 = stageRef.current?.querySelector<SVGCircleElement>(".cvx-r-p3");
        const p4 = stageRef.current?.querySelector<SVGCircleElement>(".cvx-r-p4");

        if (p1) {
          if (p < 0.5) {
            const q = p / 0.5;
            p1.setAttribute("cx", (rayObjX + (r1HitX - rayObjX) * q).toFixed(1));
            p1.setAttribute("cy", r1HitY.toFixed(1));
            p1.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            p1.setAttribute("cx", (r1HitX + (r1EndX - r1HitX) * q).toFixed(1));
            p1.setAttribute("cy", (r1HitY + (r1EndY - r1HitY) * q).toFixed(1));
            p1.setAttribute("fill", "#34d399");
          }
        }
        if (p2) {
          if (p < 0.5) {
            const q = p / 0.5;
            p2.setAttribute("cx", (rayObjX + (r2Hit.x - rayObjX) * q).toFixed(1));
            p2.setAttribute("cy", (rayObjTopY + (r2Hit.y - rayObjTopY) * q).toFixed(1));
            p2.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            p2.setAttribute("cx", (r2Hit.x + (rayObjX - r2Hit.x) * q).toFixed(1));
            p2.setAttribute("cy", (r2Hit.y + (rayObjTopY - r2Hit.y) * q).toFixed(1));
            p2.setAttribute("fill", "#c084fc");
          }
        }
        if (p3) {
          if (p < 0.5) {
            const q = p / 0.5;
            p3.setAttribute("cx", (rayObjX + (r3Hit.x - rayObjX) * q).toFixed(1));
            p3.setAttribute("cy", (rayObjTopY + (r3Hit.y - rayObjTopY) * q).toFixed(1));
            p3.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            p3.setAttribute("cx", (r3Hit.x + (56 - r3Hit.x) * q).toFixed(1));
            p3.setAttribute("cy", r3Hit.y.toFixed(1));
            p3.setAttribute("fill", "#38bdf8");
          }
        }
        if (p4) {
          if (p < 0.5) {
            const q = p / 0.5;
            p4.setAttribute("cx", (rayObjX + (poleX - rayObjX) * q).toFixed(1));
            p4.setAttribute("cy", (rayObjTopY + (cy - rayObjTopY) * q).toFixed(1));
            p4.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            p4.setAttribute("cx", (poleX + (r4EndX - poleX) * q).toFixed(1));
            p4.setAttribute("cy", (cy + (r4EndY - cy) * q).toFixed(1));
            p4.setAttribute("fill", "#fb7185");
          }
        }
      };

      render();
      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, { t: 5, duration: 5, ease: "none", onUpdate: render });
      tl.timeScale(speed);
      if (!isPlaying) tl.pause();
      tlRef.current = tl;
    },
    { scope: stageRef, dependencies: [], revertOnUpdate: true }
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

  const op = (rule: RuleId) => {
    if (activeRule === "all") {
      return rule === "pole" ? 0.25 : 1;
    }
    if (activeRule === "image") {
      return rule === "parallel" || rule === "center" ? 1 : 0.14;
    }
    return activeRule === rule ? 1 : 0.14;
  };

  const activeNote =
    activeRule === "all"
      ? "৩টি মূল রশ্মির পেছনে বাড়ানো ডটেড রেখা যে বিন্দুতে মেলে, ঠিক সেখানেই সোজা ও ছোট অবাস্তব প্রতিবিম্ব তৈরি হয়!"
      : (RULE_STEPS[activeStep]?.note ?? "");

  return (
    <div
      data-convex-rays-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 4 scrolling rule steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {RULE_STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-4 transition-all duration-300",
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
                  {step.badge}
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

      {/* Right column: sticky GSAP convex mirror rays lab */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                GSAP অ্যানিমেশন · উত্তল দর্পণের রশ্মি-নিয়ম
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {showAll
                  ? "৩টি প্রধান রশ্মি-নিয়ম একসাথে"
                  : `${RULE_STEPS[activeStep].badge}: ${RULE_STEPS[activeStep].title}`}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className={cn(
                "shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition",
                showAll
                  ? "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              {showAll ? "স্ক্রল মোডে ফেরো" : "সবগুলো দেখাও"}
            </button>
          </div>

          <div className="mb-2 hidden rounded-xl sm:mb-3 sm:block bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-200">
            {activeNote}
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 500 228"
              className="w-full"
              role="img"
              aria-label="উত্তল দর্পণে প্রতিবিম্ব গঠনের আলোকরশ্মির নিয়মসমূহ"
            >
              {/* Principal Axis */}
              <line
                x1="22"
                y1={cy}
                x2="476"
                y2={cy}
                stroke="#475569"
                strokeWidth="1.4"
                strokeDasharray="6 4"
              />

              {/* Convex Mirror Arc + Inner Silvering */}
              <path
                d={mirrorArcD}
                fill="none"
                stroke="#a7f3d0"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {buildInnerHatch(centerX, cy, rPx, arcStart, arcEnd, 13).map(
                (m, i) => (
                  <line
                    key={i}
                    x1={m.x1}
                    y1={m.y1}
                    x2={m.x2}
                    y2={m.y2}
                    stroke="#ef4444"
                    strokeWidth="1.5"
                    opacity="0.85"
                  />
                )
              )}

              {/* Object arrow */}
              <line
                x1={rayObjX}
                y1={cy}
                x2={rayObjX}
                y2={rayObjTopY + 5}
                stroke="#fde047"
                strokeWidth="3"
              />
              <polygon
                points={`${rayObjX},${rayObjTopY} ${rayObjX - 5},${rayObjTopY + 9} ${rayObjX + 5},${rayObjTopY + 9}`}
                fill="#fde047"
              />
              <text
                x={rayObjX}
                y={cy + 17}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#fde047"
              >
                বস্তু
              </text>

              {/* Rule 1: Parallel -> diverges as if from F */}
              <g opacity={op("parallel")} style={{ transition: "opacity 240ms ease" }}>
                <line x1={rayObjX} y1={r1HitY} x2={r1HitX} y2={r1HitY} stroke="#fde047" strokeWidth="2.1" />
                <line x1={r1HitX} y1={r1HitY} x2={r1EndX} y2={r1EndY} stroke="#34d399" strokeWidth="2.3" />
                <line x1={r1HitX} y1={r1HitY} x2={focusX} y2={cy} stroke="#6ee7b7" strokeWidth="1.4" strokeDasharray="4 4" />
                <circle className="cvx-r-p1" cx={rayObjX} cy={r1HitY} r="4.2" fill="#facc15" />
              </g>

              {/* Rule 2: Aimed at C -> bounces straight back */}
              <g opacity={op("center")} style={{ transition: "opacity 240ms ease" }}>
                <line x1={rayObjX} y1={rayObjTopY} x2={r2Hit.x} y2={r2Hit.y} stroke="#c084fc" strokeWidth="2.2" />
                <line x1={r2Hit.x} y1={r2Hit.y} x2={centerX} y2={cy} stroke="#d8b4fe" strokeWidth="1.4" strokeDasharray="4 4" />
                <circle className="cvx-r-p2" cx={rayObjX} cy={rayObjTopY} r="4.2" fill="#facc15" />
              </g>

              {/* Rule 3: Aimed at F -> reflects parallel */}
              <g opacity={op("focus")} style={{ transition: "opacity 240ms ease" }}>
                <line x1={rayObjX} y1={rayObjTopY} x2={r3Hit.x} y2={r3Hit.y} stroke="#fde047" strokeWidth="2.1" />
                <line x1={r3Hit.x} y1={r3Hit.y} x2={56} y2={r3Hit.y} stroke="#38bdf8" strokeWidth="2.3" />
                <line x1={r3Hit.x} y1={r3Hit.y} x2={focusX} y2={cy} stroke="#7dd3fc" strokeWidth="1.4" strokeDasharray="4 4" />
                <circle className="cvx-r-p3" cx={rayObjX} cy={rayObjTopY} r="4.2" fill="#facc15" />
              </g>

              {/* Rule 4 (Bonus): Pole P -> ∠i = ∠r */}
              <g opacity={op("pole")} style={{ transition: "opacity 240ms ease" }}>
                <line x1={rayObjX} y1={rayObjTopY} x2={poleX} y2={cy} stroke="#fde047" strokeWidth="2.1" />
                <line x1={poleX} y1={cy} x2={r4EndX} y2={r4EndY} stroke="#fb7185" strokeWidth="2.3" />
                {activeRule === "pole" && (
                  <>
                    <text x={poleX - 30} y={cy - 10} fontSize="10" fontWeight="700" fill="#fde047">
                      i
                    </text>
                    <text x={poleX - 30} y={cy + 16} fontSize="10" fontWeight="700" fill="#fda4af">
                      r (∠i = ∠r)
                    </text>
                  </>
                )}
                <circle className="cvx-r-p4" cx={rayObjX} cy={rayObjTopY} r="4.2" fill="#facc15" />
              </g>

              {/* Virtual Upright Image strictly at intersection of Rule 1 & Rule 2 */}
              {(activeRule === "image" || activeRule === "all") && (
                <g>
                  <line
                    x1={imageTip.x}
                    y1={cy}
                    x2={imageTip.x}
                    y2={imageTip.y + 4}
                    stroke="#38bdf8"
                    strokeWidth="2.8"
                    strokeDasharray="3 2"
                  />
                  <polygon
                    points={`${imageTip.x},${imageTip.y} ${imageTip.x - 4},${imageTip.y + 7} ${imageTip.x + 4},${imageTip.y + 7}`}
                    fill="#bae6fd"
                  />
                  <circle
                    cx={imageTip.x}
                    cy={imageTip.y}
                    r="3.2"
                    fill="#fde047"
                    stroke="#0284c7"
                    strokeWidth="1.1"
                  />
                  <text
                    x={imageTip.x}
                    y={imageTip.y - 9}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="800"
                    fill="#bae6fd"
                  >
                    প্রতিবিম্ব
                  </text>
                </g>
              )}

              {/* Key points P, F, C */}
              <circle cx={poleX} cy={cy} r={activeRule === "pole" ? 6 : 4} fill="#22d3ee" stroke="#ecfeff" strokeWidth="1.2" />
              <text x={poleX - 10} y={cy + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill="#67e8f9">
                P
              </text>

              <circle
                cx={focusX}
                cy={cy}
                r={activeRule === "parallel" || activeRule === "focus" ? 6 : 4}
                fill="#f43f5e"
                stroke="#ffe4e6"
                strokeWidth="1.2"
              />
              <text x={focusX} y={cy + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">
                F
              </text>

              <circle cx={centerX} cy={cy} r={activeRule === "center" ? 6 : 4} fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.2" />
              <text x={centerX} y={cy + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
                C
              </text>

              <text x="250" y="216" textAnchor="middle" fontSize="9.6" fontWeight="700" fill="#94a3b8">
                উত্তল দর্পণে F ও C দর্পণের পেছনে থাকে — তাই ডটেড রেখা পেছনে বাড়িয়ে মিলন বিন্দু পাওয়া যায়
              </text>
            </svg>
          </div>

          {/* Playback & Speed Controls */}
          <div className="mt-3 hidden flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 sm:flex dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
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
                      ? "bg-emerald-600 text-white"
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
