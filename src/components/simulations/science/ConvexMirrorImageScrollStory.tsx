"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface ImageCaseStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  note: string;
  presetMode: "infinity" | "finite";
  presetDistPx?: number;
}

const IMAGE_STEPS: ImageCaseStep[] = [
  {
    id: 0,
    badge: "অবস্থান ১",
    tag: "অসীম (∞)",
    title: "বস্তু যখন অসীম দূরত্বে (∞)",
    body: (
      <div className="space-y-1">
        <div>
          সূর্য বা বহু দূরের গাছ থেকে আসা <strong>সমান্তরাল রশ্মিগুলো</strong>{" "}
          প্রতিফলনের পর ছড়িয়ে যায়, কিন্তু পেছনের দিকে ডটেড রেখায় বাড়ালে সবগুলোই
          আয়নার পেছনে <strong>প্রধান ফোকাস (F)</strong>-এ মেলে!
        </div>
        <div className="text-xs opacity-90">
          অবস্থান: <strong>F-এ</strong> · প্রকৃতি:{" "}
          <strong>অবাস্তব ও সোজা</strong> · আকার:{" "}
          <strong>অত্যন্ত খর্বিত (বিন্দুবৎ)</strong>
        </div>
      </div>
    ),
    note: "অসীম দূরত্ব (∞): প্রতিবিম্ব ঠিক প্রধান ফোকাস F-এ বিন্দুবৎ, সোজা ও অবাস্তব হয়।",
    presetMode: "infinity",
  },
  {
    id: 1,
    badge: "অবস্থান ২",
    tag: "দূরে (u = 34 cm)",
    title: "বস্তু যখন অসীম ও মেরুর মাঝে (দূরে)",
    body: (
      <div className="space-y-1">
        <div>
          একটি সমান্তরাল রশ্মি (নিয়ম ১) ও একটি <strong>C-মুখী রশ্মি</strong>{" "}
          (নিয়ম ২) পেছনের দিকে বাড়ালে আয়নার পেছনে{" "}
          <strong>মেরু (P) ও ফোকাস (F)-এর মাঝে</strong> (F-এর কাছাকাছি) মিলিত
          হয়!
        </div>
        <div className="text-xs opacity-90">
          অবস্থান: <strong>P ও F-এর মাঝে</strong> · প্রকৃতি:{" "}
          <strong>অবাস্তব ও সোজা</strong> · আকার:{" "}
          <strong>খর্বিত (বস্তুর চেয়ে ছোট)</strong>
        </div>
      </div>
    ),
    note: "দূরের বস্তু: প্রতিবিম্ব F-এর কাছে তৈরি হয় এবং আকারে অনেক ছোট থাকে।",
    presetMode: "finite",
    presetDistPx: 170,
  },
  {
    id: 2,
    badge: "পর্যবেক্ষণ",
    tag: "কাছে (u = 14 cm)",
    title: "বস্তুকে আয়নার কাছে আনলে কী হয়?",
    body: (
      <>
        বস্তু যতই <strong>দর্পণের কাছে</strong> আসে, প্রতিবিম্বটি{" "}
        <strong>F থেকে মেরু P-এর দিকে</strong> এগোতে থাকে এবং আকারে ধীরে ধীরে
        একটু বড় হয় — তবে প্রতিবিম্ব{" "}
        <strong>কখনোই মূল বস্তুর সমান বা বড় হয় না</strong>, আর{" "}
        <strong>কখনোই F-এর পেছনে যায় না!</strong>
      </>
    ),
    note: "কাছের বস্তু: প্রতিবিম্ব P-এর দিকে এগিয়ে আসে ও একটু বড় হয় — তবুও মূল বস্তুর চেয়ে ছোটই থাকে!",
    presetMode: "finite",
    presetDistPx: 70,
  },
  {
    id: 3,
    badge: "পরীক্ষা",
    tag: "স্লাইডার মোড",
    title: "নিজেই স্লাইডার সরিয়ে পরীক্ষা করো!",
    body: (
      <>
        ডান পাশের <strong>স্লাইডারটি</strong> সামনে-পেছনে সরিয়ে যেকোনো দূরত্ব
        (u) পরীক্ষা করে দেখো — উত্তল দর্পণে প্রতিবিম্ব{" "}
        <strong>সবসময় P ও F-এর মাঝেই</strong>, এবং সর্বদা{" "}
        <strong>অবাস্তব, সোজা ও ছোট</strong> থাকে!
      </>
    ),
    note: "স্লাইডার সরিয়ে দেখো: যেকোনো দূরত্ব u-এর জন্য প্রতিবিম্ব সর্বদা P ও F-এর ভেতরেই থাকবে ✓",
    presetMode: "finite",
    presetDistPx: 120,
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

export function ConvexMirrorImageScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [objMode, setObjMode] = useState<"infinity" | "finite">("infinity");
  const [objDistPx, setObjDistPx] = useState<number>(120);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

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
          const next = IMAGE_STEPS[closestIdx];
          if (next) {
            setObjMode(next.presetMode);
            if (next.presetDistPx !== undefined && closestIdx !== 3) {
              setObjDistPx(next.presetDistPx);
            }
          }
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
  const rPx = 140; // 28 cm (5 px = 1 cm)
  const fPx = rPx / 2; // 70 px (14 cm)
  const focusX = poleX + fPx; // 342
  const centerX = poleX + rPx; // 412
  const arcHalfA = 0.46;
  const arcStart = Math.PI - arcHalfA;
  const arcEnd = Math.PI + arcHalfA;
  const mirrorArcD = buildArcPath(centerX, cy, rPx, arcStart, arcEnd);

  const imgObjX = poleX - objDistPx;
  const imgObjTopY = cy - 46;
  const iRay1HitX =
    centerX - Math.sqrt(rPx * rPx - (imgObjTopY - cy) * (imgObjTopY - cy));
  const iRay1HitY = imgObjTopY;
  const iRay1Vx = iRay1HitX - focusX;
  const iRay1Vy = iRay1HitY - cy;
  const iRay1K = Math.min(
    (iRay1HitX - 30) / Math.max(1, -iRay1Vx),
    (iRay1HitY - 18) / Math.max(1, -iRay1Vy),
    1.35
  );
  const iRay1EndX = iRay1HitX + iRay1Vx * iRay1K;
  const iRay1EndY = iRay1HitY + iRay1Vy * iRay1K;

  const iRay2Hit = intersectRayWithLeftCircle(
    imgObjX,
    imgObjTopY,
    centerX,
    cy,
    centerX,
    cy,
    rPx
  );
  const virtualTip = intersectLines(
    iRay1HitX,
    iRay1HitY,
    focusX,
    cy,
    imgObjX,
    imgObjTopY,
    centerX,
    cy
  );

  const uCm = Math.round(objDistPx / 5);
  const fCm = Math.round(fPx / 5); // 14 cm
  const vCm = (uCm * fCm) / (uCm + fCm);
  const mag = vCm / uCm;

  const infOffsets = [-42, -21, 21, 42];
  const infBeams = infOffsets.map((dy) => {
    const ry = cy + dy;
    const hx = centerX - Math.sqrt(rPx * rPx - dy * dy);
    const vx = hx - focusX;
    const vy = ry - cy;
    const k = Math.min(
      (hx - 28) / Math.max(1, -vx),
      vy < 0 ? (ry - 18) / -vy : (214 - ry) / Math.max(1, vy),
      1.3
    );
    return { ry, hx, endX: hx + vx * k, endY: ry + vy * k };
  });

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;
        if (objMode === "infinity") {
          const dots =
            stageRef.current?.querySelectorAll<SVGCircleElement>(
              ".cvx-img-inf-photon"
            ) ?? [];
          dots.forEach((el, idx) => {
            const b = infBeams[idx];
            if (!b) return;
            const p = (t * 0.45 + idx * 0.1) % 1;
            if (p < 0.5) {
              const q = p / 0.5;
              el.setAttribute("cx", (28 + (b.hx - 28) * q).toFixed(1));
              el.setAttribute("cy", b.ry.toFixed(1));
              el.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              el.setAttribute("cx", (b.hx + (b.endX - b.hx) * q).toFixed(1));
              el.setAttribute("cy", (b.ry + (b.endY - b.ry) * q).toFixed(1));
              el.setAttribute("fill", "#34d399");
            }
          });
        } else {
          const p = (t * 0.45) % 1;
          const p1 =
            stageRef.current?.querySelector<SVGCircleElement>(".cvx-img-p1");
          const p2 =
            stageRef.current?.querySelector<SVGCircleElement>(".cvx-img-p2");

          if (p1) {
            if (p < 0.5) {
              const q = p / 0.5;
              p1.setAttribute(
                "cx",
                (imgObjX + (iRay1HitX - imgObjX) * q).toFixed(1)
              );
              p1.setAttribute("cy", iRay1HitY.toFixed(1));
              p1.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p1.setAttribute(
                "cx",
                (iRay1HitX + (iRay1EndX - iRay1HitX) * q).toFixed(1)
              );
              p1.setAttribute(
                "cy",
                (iRay1HitY + (iRay1EndY - iRay1HitY) * q).toFixed(1)
              );
              p1.setAttribute("fill", "#34d399");
            }
          }
          if (p2) {
            if (p < 0.5) {
              const q = p / 0.5;
              p2.setAttribute(
                "cx",
                (imgObjX + (iRay2Hit.x - imgObjX) * q).toFixed(1)
              );
              p2.setAttribute(
                "cy",
                (imgObjTopY + (iRay2Hit.y - imgObjTopY) * q).toFixed(1)
              );
              p2.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p2.setAttribute(
                "cx",
                (iRay2Hit.x + (imgObjX - iRay2Hit.x) * q).toFixed(1)
              );
              p2.setAttribute(
                "cy",
                (iRay2Hit.y + (imgObjTopY - iRay2Hit.y) * q).toFixed(1)
              );
              p2.setAttribute("fill", "#38bdf8");
            }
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
    { scope: stageRef, dependencies: [objMode, objDistPx], revertOnUpdate: true }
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
    setActiveStep(idx);
    const next = IMAGE_STEPS[idx];
    if (next) {
      setObjMode(next.presetMode);
      if (next.presetDistPx !== undefined && idx !== 3) {
        setObjDistPx(next.presetDistPx);
      }
    }
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  const current = IMAGE_STEPS[activeStep] ?? IMAGE_STEPS[0];

  return (
    <div
      data-convex-image-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 4 scrolling steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {IMAGE_STEPS.map((step, idx) => {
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
                    "rounded bg-surface-muted px-1.5 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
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

      {/* Right column: sticky GSAP convex mirror image lab */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                GSAP অ্যানিমেশন · উত্তল দর্পণে প্রতিবিম্ব গঠন
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অ্যানিমেশন ধাপ">
              {IMAGE_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`${s.badge}: ${s.title}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/50"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mb-2 hidden rounded-xl sm:mb-3 sm:block bg-cyan-50 px-3.5 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {current.note}
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 500 228"
              className="w-full"
              role="img"
              aria-label="উত্তল দর্পণে প্রতিবিম্বের অবস্থান, আকৃতি ও প্রকৃতি"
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
                    strokeWidth="1.3"
                    opacity="0.85"
                  />
                )
              )}

              {/* Key Points P, F, C */}
              <circle cx={poleX} cy={cy} r="3.6" fill="#22d3ee" />
              <text
                x={poleX - 10}
                y={cy + 15}
                textAnchor="middle"
                fontSize="10"
                fontWeight="800"
                fill="#67e8f9"
              >
                P
              </text>
              <circle cx={focusX} cy={cy} r="4" fill="#f43f5e" />
              <text
                x={focusX}
                y={cy + 16}
                textAnchor="middle"
                fontSize="10"
                fontWeight="800"
                fill="#fda4af"
              >
                F
              </text>
              <circle cx={centerX} cy={cy} r="3.6" fill="#f59e0b" />
              <text
                x={centerX}
                y={cy + 15}
                textAnchor="middle"
                fontSize="10"
                fontWeight="800"
                fill="#fde047"
              >
                C
              </text>

              {objMode === "finite" ? (
                <>
                  {/* Real Object Arrow */}
                  <line
                    x1={imgObjX}
                    y1={cy}
                    x2={imgObjX}
                    y2={imgObjTopY + 5}
                    stroke="#f59e0b"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${imgObjX},${imgObjTopY} ${imgObjX - 5.5},${imgObjTopY + 10} ${imgObjX + 5.5},${imgObjTopY + 10}`}
                    fill="#fde047"
                  />
                  <text
                    x={imgObjX}
                    y={cy + 16}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#fde047"
                  >
                    বস্তু (u = {toBanglaDigits(uCm)} cm)
                  </text>

                  {/* Ray 1: Parallel -> diverges as if from F */}
                  <line
                    x1={imgObjX}
                    y1={iRay1HitY}
                    x2={iRay1HitX}
                    y2={iRay1HitY}
                    stroke="#fde047"
                    strokeWidth="1.6"
                    opacity="0.72"
                  />
                  <line
                    x1={iRay1HitX}
                    y1={iRay1HitY}
                    x2={iRay1EndX}
                    y2={iRay1EndY}
                    stroke="#34d399"
                    strokeWidth="1.8"
                    opacity="0.82"
                  />
                  <line
                    x1={iRay1HitX}
                    y1={iRay1HitY}
                    x2={focusX}
                    y2={cy}
                    stroke="#6ee7b7"
                    strokeWidth="1.3"
                    strokeDasharray="4 4"
                    opacity="0.75"
                  />

                  {/* Ray 2: Aimed at C -> bounces straight back */}
                  <line
                    x1={Math.max(24, imgObjX - 40)}
                    y1={imgObjTopY - (iRay2Hit.y - imgObjTopY) * 0.35}
                    x2={iRay2Hit.x}
                    y2={iRay2Hit.y}
                    stroke="#38bdf8"
                    strokeWidth="1.6"
                    opacity="0.78"
                  />
                  <line
                    x1={iRay2Hit.x}
                    y1={iRay2Hit.y}
                    x2={centerX}
                    y2={cy}
                    stroke="#7dd3fc"
                    strokeWidth="1.3"
                    strokeDasharray="4 4"
                    opacity="0.75"
                  />

                  {/* Virtual Upright Diminished Image strictly at intersection between P and F */}
                  <line
                    x1={virtualTip.x}
                    y1={cy}
                    x2={virtualTip.x}
                    y2={virtualTip.y + 3}
                    stroke="#38bdf8"
                    strokeWidth="2.8"
                    strokeDasharray="3 2"
                  />
                  <polygon
                    points={`${virtualTip.x},${virtualTip.y} ${virtualTip.x - 4},${virtualTip.y + 7} ${virtualTip.x + 4},${virtualTip.y + 7}`}
                    fill="#bae6fd"
                  />
                  <circle cx={virtualTip.x} cy={virtualTip.y} r="2.2" fill="#fde047" />
                  <text
                    x={virtualTip.x}
                    y={virtualTip.y - 8}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="#bae6fd"
                  >
                    প্রতিবিম্ব
                  </text>

                  {/* Animated Photons */}
                  <circle
                    className="cvx-img-p1"
                    cx={imgObjX}
                    cy={iRay1HitY}
                    r="4"
                    fill="#facc15"
                  />
                  <circle
                    className="cvx-img-p2"
                    cx={imgObjX}
                    cy={imgObjTopY}
                    r="4"
                    fill="#fb923c"
                  />

                  <text
                    x="250"
                    y="216"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#34d399"
                  >
                    P ও F-এর মাঝে (v = {toBanglaDigits(vCm.toFixed(1))} cm) · সোজা · অবাস্তব · ছোট (m = {toBanglaDigits(mag.toFixed(2))})
                  </text>
                </>
              ) : (
                <>
                  {infBeams.map((b, i) => (
                    <g key={i}>
                      <line
                        x1="28"
                        y1={b.ry}
                        x2={b.hx}
                        y2={b.ry}
                        stroke="#fde047"
                        strokeWidth="1.5"
                        opacity="0.65"
                      />
                      <line
                        x1={b.hx}
                        y1={b.ry}
                        x2={b.endX}
                        y2={b.endY}
                        stroke="#34d399"
                        strokeWidth="1.6"
                        opacity="0.78"
                      />
                      <line
                        x1={b.hx}
                        y1={b.ry}
                        x2={focusX}
                        y2={cy}
                        stroke="#6ee7b7"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                        opacity="0.65"
                      />
                    </g>
                  ))}
                  <circle
                    cx={focusX}
                    cy={cy}
                    r="5.5"
                    fill="#bae6fd"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                  />
                  <text
                    x={focusX}
                    y={cy - 12}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fill="#bae6fd"
                  >
                    বিন্দুবৎ প্রতিবিম্ব (F-এ)
                  </text>
                  {infBeams.map((_, i) => (
                    <circle
                      key={i}
                      className="cvx-img-inf-photon"
                      cx="28"
                      cy={cy}
                      r="3.8"
                      fill="#facc15"
                    />
                  ))}
                  <text
                    x="250"
                    y="216"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#fbbf24"
                  >
                    অসীম থেকে আসা আলো F-এ অত্যন্ত খর্বিত (বিন্দুবৎ), সোজা ও অবাস্তব প্রতিবিম্ব বানায়
                  </text>
                </>
              )}
            </svg>
          </div>

          {/* Interactive u Slider */}
          <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50/50 px-2.5 py-1.5 sm:mt-3 sm:px-3 sm:py-2 dark:border-amber-900/40 dark:bg-amber-950/20">
            <div className="mb-1 flex flex-wrap justify-between gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
              <span>বস্তুর দূরত্ব (u) সরাও (f = {toBanglaDigits(fCm)} cm)</span>
              <span>
                {objMode === "infinity"
                  ? `u = অসীম (∞) → v = F (${toBanglaDigits(fCm)} cm)`
                  : `u = ${toBanglaDigits(uCm)} cm → v = ${toBanglaDigits(vCm.toFixed(1))} cm`}
              </span>
            </div>
            <input
              type="range"
              min={45}
              max={205}
              step={5}
              value={objDistPx}
              onChange={(e) => {
                setObjMode("finite");
                setObjDistPx(Number(e.target.value));
              }}
              aria-label="দর্পণ থেকে বস্তুর দূরত্ব পরিবর্তন"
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
