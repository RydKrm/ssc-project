"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface SphericalStep {
  id: number;
  badge: string;
  stageLabel: string;
  title: string;
  body: React.ReactNode;
  caption: string;
}

const SPHERICAL_STEPS: SphericalStep[] = [
  {
    id: 0,
    badge: "ধাপ ১",
    stageLabel: "গোলীয় দর্পণ কী?",
    title: "সমতল আয়না নয় — গোলকের অংশবিশেষ!",
    body: (
      <>
        যে প্রতিফলক পৃষ্ঠ সমতল না হয়ে একটি <strong>গোলকের (Sphere) অংশবিশেষ</strong>,
        সেই বাঁকা আয়নাকে <strong>গোলীয় দর্পণ (Spherical Mirror)</strong> বলে —
        যেমন একটি নতুন চকচকে <strong>স্টিলের চামচের</strong> ভেতরের ও বাইরের
        পৃষ্ঠ!
      </>
    ),
    caption: "সমতল দর্পণের তল সোজা, কিন্তু গোলীয় দর্পণের তল গোলকের মতো বাঁকা।",
  },
  {
    id: 1,
    badge: "ধাপ ২",
    stageLabel: "ফাঁপা কাচের গোলক",
    title: "মনে করো হাতে একটি ফাঁপা কাচের গোলক আছে",
    body: (
      <>
        গোলীয় দর্পণ কীভাবে তৈরি হয় তা ভাবতে হলে ফুটবলের মতো একটি{" "}
        <strong>ফাঁপা কাচের গোলক (Hollow Glass Sphere)</strong> কল্পনা করো, যার
        ঠিক মাঝখানে একটি নির্দিষ্ট <strong>কেন্দ্র (C)</strong> রয়েছে!
      </>
    ),
    caption: "প্রতিটি গোলীয় দর্পণ আসলে এ রকম একটি বড় ফাঁপা কাচের গোলকেরই অংশ।",
  },
  {
    id: 2,
    badge: "ধাপ ৩",
    stageLabel: "কাচের অংশ কাটা",
    title: "গোলকের এক পাশ থেকে বাঁকা অংশ কেটে নেওয়া",
    body: (
      <>
        এবার গোলকটির এক পাশ থেকে বাটির মতো ছোট্ট একটি{" "}
        <strong>বাঁকা কাচের অংশ</strong> কেটে আলাদা করে নেওয়া হলো! এবার শুধু
        এর <strong>যেকোনো এক পৃষ্ঠে</strong> রুপালি প্রলেপ (সিলভারিং) ও সুরক্ষা
        রঙ দিলেই তৈরি হবে গোলীয় দর্পণ।
      </>
    ),
    caption: "কেটে নেওয়া বাঁকা কাচের পাতটির কোন পাশে প্রলেপ দেওয়া হবে, তা-ই ঠিক করবে দর্পণের ধরন!",
  },
  {
    id: 3,
    badge: "ধাপ ৪",
    stageLabel: "অবতল দর্পণ",
    title: "বাইরের পৃষ্ঠে পারা লাগালে: অবতল দর্পণ (Concave)",
    body: (
      <>
        বাঁকা অংশটির <strong>বাইরের (ফোলা) পৃষ্ঠে</strong> রুপালি প্রলেপ ও
        সুরক্ষা রঙ লাগালে <strong>ভেতরের নিচু পৃষ্ঠটি</strong> প্রতিফলক হয়ে যায়!
        এটাই <strong>অবতল দর্পণ</strong> — সমান্তরাল আলো এতে পড়ে প্রতিফলনের পর{" "}
        <strong>এক বিন্দুতে (F) মিলিত হয় (অভিসারী)</strong>!
      </>
    ),
    caption: "বাইরে প্রলেপ, ভেতরে প্রতিফলন → অবতল দর্পণ আলোকে এক বিন্দুতে (F) জড়ো করে ✓",
  },
  {
    id: 4,
    badge: "ধাপ ৫",
    stageLabel: "উত্তল দর্পণ",
    title: "ভেতরের পৃষ্ঠে পারা লাগালে: উত্তল দর্পণ (Convex)",
    body: (
      <>
        আর যদি বাঁকা অংশটির <strong>ভেতরের (নিচু) পৃষ্ঠে</strong> রুপালি প্রলেপ
        ও সুরক্ষা রঙ লাগানো হয়, তবে <strong>বাইরের ফোলা পৃষ্ঠটি</strong> প্রতিফলক
        হয়ে যায়! এটাই <strong>উত্তল দর্পণ</strong> — সমান্তরাল আলো এতে পড়ে{" "}
        <strong>চারদিকে ছড়িয়ে পড়ে (অপসারী)</strong>!
      </>
    ),
    caption: "ভেতরে প্রলেপ, বাইরে প্রতিফলন → উত্তল দর্পণ আলোকে চারদিকে ছড়িয়ে দেয় ✓",
  },
];

function buildArcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  steps = 32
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
  count = 13
): { x1: number; y1: number; x2: number; y2: number }[] {
  const marks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const dir = side === "outer" ? 1 : -1;
  for (let i = 0; i < count; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / (count - 1);
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    const x2 = x1 + dir * 7 * Math.cos(a + 0.4);
    const y2 = y1 + dir * 7 * Math.sin(a + 0.4);
    marks.push({ x1, y1, x2, y2 });
  }
  return marks;
}

export function SphericalMirrorMakingScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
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

      setActiveStep((prev) => (prev === closestIdx ? prev : closestIdx));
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

  // Exact sphere/mirror geometry for steps 4 & 5
  const cy = 110;
  const r = 116;

  // Concave mirror (center left, pole right)
  const conCenterX = 240;
  const conPoleX = conCenterX + r; // 356
  const conFocusX = conCenterX + r / 2; // 298
  const conHalfAngle = 0.56;
  const conArcD = buildArcPath(conCenterX, cy, r, -conHalfAngle, conHalfAngle);
  const conHatches = buildHatchMarks(
    conCenterX,
    cy,
    r,
    -conHalfAngle,
    conHalfAngle,
    "outer",
    13
  );

  // Convex mirror (mirror faces left, center & focus behind mirror on right)
  const cvxCenterX = 334;
  const cvxPoleX = cvxCenterX - r; // 218
  const cvxFocusX = cvxCenterX - r / 2; // 276
  const cvxHalfAngle = 0.56;
  const cvxStart = Math.PI - cvxHalfAngle;
  const cvxEnd = Math.PI + cvxHalfAngle;
  const cvxArcD = buildArcPath(cvxCenterX, cy, r, cvxStart, cvxEnd);
  const cvxHatches = buildHatchMarks(
    cvxCenterX,
    cy,
    r,
    cvxStart,
    cvxEnd,
    "inner",
    13
  );

  const rayOffsets = [-38, -18, 18, 38];

  const concaveRays = rayOffsets.map((dy) => {
    const ry = cy + dy;
    const hitX = conCenterX + Math.sqrt(r * r - dy * dy);
    const vx = conFocusX - hitX;
    const vy = cy - ry;
    return {
      startX: 54,
      hitX,
      ry,
      endX: hitX + vx * 1.45,
      endY: ry + vy * 1.45,
    };
  });

  const convexRays = rayOffsets.map((dy) => {
    const ry = cy + dy;
    const hitX = cvxCenterX - Math.sqrt(r * r - dy * dy);
    // Diverges away along the line from virtual focus (cvxFocusX, cy) through (hitX, ry)
    const vx = hitX - cvxFocusX;
    const vy = ry - cy;
    return {
      startX: 48,
      hitX,
      ry,
      endX: hitX + vx * 1.2,
      endY: ry + vy * 1.2,
    };
  });

  useGSAP(
    () => {
      if (!stageRef.current) return;

      if (activeStep === 1 || activeStep === 2) {
        gsap.fromTo(
          ".sphere-cut-glow",
          { opacity: 0.45 },
          {
            opacity: 1,
            duration: 0.85,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }
        );
      }

      if (activeStep === 3) {
        const sim = { t: 0 };
        const dots = gsap.utils.toArray<SVGCircleElement>(".con-photon");
        const render = () => {
          dots.forEach((el, idx) => {
            const ray = concaveRays[idx];
            if (!ray) return;
            const p = (sim.t * 0.48 + idx * 0.08) % 1;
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
              el.setAttribute("fill", "#38bdf8");
            }
          });
        };
        render();
        gsap.to(sim, {
          t: 5,
          duration: 5,
          repeat: -1,
          ease: "none",
          onUpdate: render,
        });
      }

      if (activeStep === 4) {
        const sim = { t: 0 };
        const dots = gsap.utils.toArray<SVGCircleElement>(".cvx-photon");
        const render = () => {
          dots.forEach((el, idx) => {
            const ray = convexRays[idx];
            if (!ray) return;
            const p = (sim.t * 0.48 + idx * 0.08) % 1;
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
              el.setAttribute("fill", "#c084fc");
            }
          });
        };
        render();
        gsap.to(sim, {
          t: 5,
          duration: 5,
          repeat: -1,
          ease: "none",
          onUpdate: render,
        });
      }
    },
    { scope: stageRef, dependencies: [activeStep], revertOnUpdate: true }
  );

  const current = SPHERICAL_STEPS[activeStep] ?? SPHERICAL_STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  return (
    <div
      data-spherical-making-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 5 scrolling steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {SPHERICAL_STEPS.map((step, idx) => {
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
                  {step.badge} / {toBanglaDigits(SPHERICAL_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "text-[11px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.stageLabel}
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

      {/* Right column: sticky GSAP animation stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-3 py-2 sm:px-4 sm:py-3 dark:border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                GSAP অ্যানিমেশন · গোলীয় দর্পণ তৈরি · {current.badge}
              </div>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অ্যানিমেশন ধাপ">
              {SPHERICAL_STEPS.map((s, idx) => (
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

          {/* Dark SVG stage */}
          <div className="bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 220"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {/* STEP 1: Plane mirror vs Spherical curved mirror */}
              {activeStep === 0 && (
                <g>
                  {/* Plane mirror */}
                  <rect x="44" y="34" width="170" height="142" rx="12" fill="#0f172a" stroke="#334155" />
                  <rect x="124" y="56" width="8" height="84" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
                  <text x="129" y="160" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
                    সমতল দর্পণ (সোজা তল)
                  </text>

                  {/* Spherical mirror */}
                  <rect x="256" y="34" width="170" height="142" rx="12" fill="#0f172a" stroke="#6366f1" strokeWidth="1.8" />
                  <path
                    d={buildArcPath(286, 98, 66, -0.68, 0.68)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d={buildArcPath(396, 98, 66, Math.PI - 0.68, Math.PI + 0.68)}
                    fill="none"
                    stroke="#c084fc"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <text x="341" y="160" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#a5b4fc">
                    গোলীয় দর্পণ (বাঁকা তল)
                  </text>

                  <text x="235" y="202" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fde047">
                    চামচের ভেতরের (অবতল) ও বাইরের (উত্তল) পিঠই গোলীয় দর্পণের বাস্তব উদাহরণ!
                  </text>
                </g>
              )}

              {/* STEP 2 & STEP 3: Hollow glass sphere & slicing a curved cap */}
              {(activeStep === 1 || activeStep === 2) && (
                <g>
                  <circle
                    cx="235"
                    cy="104"
                    r="74"
                    fill="#38bdf8"
                    fillOpacity={activeStep === 1 ? "0.14" : "0.05"}
                    stroke="#7dd3fc"
                    strokeWidth="2"
                    strokeDasharray={activeStep === 2 ? "5 5" : undefined}
                  />
                  {/* Center C */}
                  <circle cx="235" cy="104" r="4.5" fill="#facc15" />
                  <text x="235" y="92" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fde047">
                    কেন্দ্র (C)
                  </text>
                  <line
                    x1="235"
                    y1="104"
                    x2="309"
                    y2="104"
                    stroke="#fde047"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                    opacity="0.7"
                  />
                  <text x="272" y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde68a">
                    ব্যাসার্ধ R
                  </text>

                  {activeStep === 1 ? (
                    <g>
                      <text x="235" y="202" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                        ফাঁপা কাচের গোলক — এর একটি বাঁকা অংশ কেটেই গোলীয় দর্পণ বানানো হয়!
                      </text>
                    </g>
                  ) : (
                    <g className="sphere-cut-glow">
                      {/* Cut curved glass cap highlighted & separated slightly to the right */}
                      <path
                        d={buildArcPath(252, 104, 74, -0.68, 0.68)}
                        fill="none"
                        stroke="#fde047"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                      <text x="394" y="98" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
                        কেটে নেওয়া
                      </text>
                      <text x="394" y="114" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
                        বাঁকা কাচের অংশ
                      </text>
                      <line x1="329" y1="104" x2="348" y2="104" stroke="#fde047" strokeWidth="1.6" strokeDasharray="3 2" />

                      <text x="235" y="202" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#4ade80">
                        এবার এই বাঁকা অংশটির এক পৃষ্ঠে রুপালি প্রলেপ (পারা) দিলেই দর্পণ তৈরি!
                      </text>
                    </g>
                  )}
                </g>
              )}

              {/* STEP 4: Concave mirror (silvering on outer back surface, converges at F) */}
              {activeStep === 3 && (
                <g>
                  {/* Principal axis */}
                  <line x1="32" y1={cy} x2="410" y2={cy} stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />

                  {/* Faint full sphere hint */}
                  <circle cx={conCenterX} cy={cy} r={r} fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />

                  {/* Hatching / protective coating on OUTER surface */}
                  {conHatches.map((m, i) => (
                    <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#f87171" strokeWidth="2" />
                  ))}
                  {/* Mirror arc */}
                  <path d={conArcD} fill="none" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Labels */}
                  <text x="398" y="68" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fca5a5">
                    বাইরের পৃষ্ঠে
                  </text>
                  <text x="398" y="81" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fca5a5">
                    পারা ও রঙ
                  </text>

                  {/* Parallel rays converging to Focus F */}
                  {concaveRays.map((ray, i) => (
                    <g key={i}>
                      <line x1={ray.startX} y1={ray.ry} x2={ray.hitX} y2={ray.ry} stroke="#fde047" strokeWidth="1.8" opacity="0.78" />
                      <line x1={ray.hitX} y1={ray.ry} x2={ray.endX} y2={ray.endY} stroke="#38bdf8" strokeWidth="1.8" opacity="0.88" />
                      <circle className="con-photon" cx={ray.startX} cy={ray.ry} r="4" fill="#facc15" stroke="#ffffff" strokeWidth="1" />
                    </g>
                  ))}

                  {/* C, F, P points */}
                  <circle cx={conCenterX} cy={cy} r="4" fill="#a855f7" />
                  <text x={conCenterX} y={cy + 16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#d8b4fe">C</text>
                  <circle cx={conFocusX} cy={cy} r="5.2" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.2" />
                  <text x={conFocusX} y={cy + 18} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fda4af">F (ফোকাস)</text>
                  <circle cx={conPoleX} cy={cy} r="3.5" fill="#7dd3fc" />
                  <text x={conPoleX + 10} y={cy + 4} textAnchor="start" fontSize="9.5" fontWeight="700" fill="#7dd3fc">P</text>

                  <text x="235" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    অবতল (অভিসারী) দর্পণ: সমান্তরাল রশ্মিগুলো বাস্তব ফোকাস F-এ মিলিত হয় ✓
                  </text>
                </g>
              )}

              {/* STEP 5: Convex mirror (silvering on inner surface, diverges from virtual F) */}
              {activeStep === 4 && (
                <g>
                  {/* Principal axis */}
                  <line x1="32" y1={cy} x2="416" y2={cy} stroke="#475569" strokeWidth="1.2" strokeDasharray="4 4" />

                  {/* Faint full sphere hint */}
                  <circle cx={cvxCenterX} cy={cy} r={r} fill="none" stroke="#334155" strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />

                  {/* Hatching / protective coating on INNER surface */}
                  {cvxHatches.map((m, i) => (
                    <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#f87171" strokeWidth="2" />
                  ))}
                  {/* Mirror arc */}
                  <path d={cvxArcD} fill="none" stroke="#c084fc" strokeWidth="4.5" strokeLinecap="round" />

                  <text x="278" y="58" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fca5a5">
                    ভেতরের পৃষ্ঠে পারা ও রঙ
                  </text>

                  {/* Parallel rays diverging away */}
                  {convexRays.map((ray, i) => (
                    <g key={i}>
                      <line x1={ray.startX} y1={ray.ry} x2={ray.hitX} y2={ray.ry} stroke="#fde047" strokeWidth="1.8" opacity="0.78" />
                      <line x1={ray.hitX} y1={ray.ry} x2={ray.endX} y2={ray.endY} stroke="#c084fc" strokeWidth="1.8" opacity="0.9" />
                      {/* Virtual backward extension to F */}
                      <line x1={ray.hitX} y1={ray.ry} x2={cvxFocusX} y2={cy} stroke="#d8b4fe" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.65" />
                      <circle className="cvx-photon" cx={ray.startX} cy={ray.ry} r="4" fill="#facc15" stroke="#ffffff" strokeWidth="1" />
                    </g>
                  ))}

                  {/* P, F, C points */}
                  <circle cx={cvxPoleX} cy={cy} r="3.5" fill="#d8b4fe" />
                  <text x={cvxPoleX - 10} y={cy + 4} textAnchor="end" fontSize="9.5" fontWeight="700" fill="#d8b4fe">P</text>
                  <circle cx={cvxFocusX} cy={cy} r="5.2" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.2" />
                  <text x={cvxFocusX} y={cy + 18} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">F (অবাস্তব)</text>
                  <circle cx={cvxCenterX} cy={cy} r="4" fill="#a855f7" />
                  <text x={cvxCenterX} y={cy + 16} textAnchor="middle" fontSize="10" fontWeight="700" fill="#d8b4fe">C</text>

                  <text x="235" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e9d5ff">
                    উত্তল (অপসারী) দর্পণ: রশ্মিগুলো চারদিকে ছড়িয়ে পড়ে (মনে হয় F থেকে আসছে) ✓
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Caption */}
          <div className="hidden border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs sm:block font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
