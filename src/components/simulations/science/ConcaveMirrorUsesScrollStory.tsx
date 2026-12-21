"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type UseCase = "torch" | "dentist" | "solar";

interface UseStep {
  id: number;
  useCase: UseCase;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  note: string;
}

const USE_STEPS: UseStep[] = [
  {
    id: 0,
    useCase: "torch",
    badge: "ব্যবহার ১",
    tag: "অবস্থান ৫ (F-এ)",
    title: "টর্চলাইট, সার্চলাইট ও গাড়ির হেডলাইট",
    body: (
      <div className="space-y-1.5">
        <div>
          টর্চ বা হেডলাইটের ছোট্ট বাল্বটি অবতল প্রতিফলকের ঠিক{" "}
          <strong>প্রধান ফোকাস (F)</strong> বিন্দুতে বসানো থাকে!
        </div>
        <div className="text-xs opacity-90">
          বাল্ব থেকে চারদিকে ছড়িয়ে পড়া আলো অবতল দর্পণে ধাক্কা খেয়ে{" "}
          <strong>সমান্তরাল শক্তিশালী রশ্মিগুচ্ছ</strong> হয়ে অনেক দূর পর্যন্ত
          অন্ধকার ভেদ করে চলে যায়!
        </div>
      </div>
    ),
    note: "বাল্ব ঠিক F-এ থাকলে প্রতিফলিত আলো সমান্তরাল হয়ে বহু দূর পর্যন্ত ছড়িয়ে যায় ✓",
  },
  {
    id: 1,
    useCase: "dentist",
    badge: "ব্যবহার ২",
    tag: "অবস্থান ৬ (F ও P-এর মাঝে)",
    title: "দাঁতের ডাক্তার (Dentist) ও শেভিং/মেকআপ মিরর",
    body: (
      <div className="space-y-1.5">
        <div>
          দাঁতের ডাক্তার ছোট একটি অবতল আয়না দাঁতের একদম কাছে (
          <strong>F ও P-এর মাঝে</strong>) ধরেন!
        </div>
        <div className="text-xs opacity-90">
          এতে আয়নার ভেতরে দাঁতের <strong>অবাস্তব, সোজা ও অনেক বড়</strong>{" "}
          প্রতিবিম্ব দেখা যায় — ফলে ছোট্ট গর্ত বা ক্যাভিটিও সহজে ধরা পড়ে! একই
          কারণে শেভিং বা মেকআপ মিররেও অবতল আয়না ব্যবহার হয়।
        </div>
      </div>
    ),
    note: "দাঁত বা মুখ F ও P-এর মাঝে রাখলে আয়নায় সোজা ও অনেক বড় (বিবর্ধিত) দেখায় ✓",
  },
  {
    id: 2,
    useCase: "solar",
    badge: "ব্যবহার ৩",
    tag: "অবস্থান ১ (অসীম ∞)",
    title: "সৌরচুল্লি (Solar Cooker) ও ডিশ অ্যান্টেনা",
    body: (
      <div className="space-y-1.5">
        <div>
          অসীম দূর থেকে আসা সূর্যের সমান্তরাল আলোক ও তাপরশ্মি বড় অবতল দর্পণে
          প্রতিফলিত হয়ে ঠিক <strong>প্রধান ফোকাস (F)</strong> বিন্দুতে জড়ো হয়!
        </div>
        <div className="text-xs opacity-90">
          সেখানে রাখা হাঁড়ি বা পাত্রের পানি প্রচণ্ড তাপে মুহূর্তেই গরম হয়ে খাবার
          রান্না করা যায়। একইভাবে <strong>স্যাটেলাইট ডিশ অ্যান্টেনা</strong>{" "}
          সংকেতকে তার ফোকাসে থাকা রিসিভারে জড়ো করে!
        </div>
      </div>
    ),
    note: "সূর্যের সমান্তরাল তাপরশ্মি প্রতিফলিত হয়ে F বিন্দুতে জড়ো হয়ে প্রচণ্ড তাপ তৈরি করে ✓",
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

export function ConcaveMirrorUsesScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const useCase: UseCase = USE_STEPS[activeStep]?.useCase ?? "torch";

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

  // Exact dentist mirror ray geometry (strictly collinear!)
  const denCy = 122;
  const denPoleX = 374;
  const denR = 160;
  const denCenterX = denPoleX - denR; // 214
  const denFocusX = denPoleX - denR / 2; // 294 (f = 80)
  const toothX = 336; // u = 38 (between F=294 and P=374)
  const toothTopY = 92; // h = 30
  const denRay1HitX =
    denCenterX + Math.sqrt(denR * denR - (denCy - toothTopY) * (denCy - toothTopY));
  const virtTip = intersectLines(
    denRay1HitX,
    toothTopY,
    denFocusX,
    denCy,
    denPoleX,
    denCy,
    toothX,
    toothTopY
  );
  // Ray 1 extended left through F
  const denR1LeftX = 210;
  const denR1LeftY =
    denCy + ((denR1LeftX - denFocusX) * (denCy - toothTopY)) / (denFocusX - denRay1HitX);
  // Ray 2 reflected downward-left symmetrically from Pole P
  const denR2Slope = (denCy - toothTopY) / (denPoleX - toothX); // +30/38
  const denR2LeftX = 278;
  const denR2LeftY = denCy + (denPoleX - denR2LeftX) * denR2Slope;

  const rayDys = [-36, -18, 18, 36];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const render = () => {
        const dots =
          stageRef.current?.querySelectorAll<SVGCircleElement>(
            ".cm-use-story-photon"
          ) ?? [];

        if (useCase === "torch") {
          dots.forEach((el, i) => {
            const dy = rayDys[i] ?? 0;
            const ry = 108 + dy;
            const hx = 235 - Math.sqrt(120 * 120 - dy * dy);
            const p = (sim.t * 0.48 + i * 0.08) % 1;
            if (p < 0.42) {
              const q = p / 0.42;
              el.setAttribute("cx", (175 + (hx - 175) * q).toFixed(1));
              el.setAttribute("cy", (108 + (ry - 108) * q).toFixed(1));
              el.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.42) / 0.58;
              el.setAttribute("cx", (hx + (460 - hx) * q).toFixed(1));
              el.setAttribute("cy", ry.toFixed(1));
              el.setAttribute("fill", "#38bdf8");
            }
          });
        } else if (useCase === "solar") {
          dots.forEach((el, i) => {
            const dy = rayDys[i] ?? 0;
            const ry = 108 + dy;
            const hx = 235 - Math.sqrt(120 * 120 - dy * dy);
            const p = (sim.t * 0.48 + i * 0.08) % 1;
            if (p < 0.58) {
              const q = p / 0.58;
              el.setAttribute("cx", (460 + (hx - 460) * q).toFixed(1));
              el.setAttribute("cy", ry.toFixed(1));
              el.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.58) / 0.42;
              el.setAttribute("cx", (hx + (175 - hx) * q).toFixed(1));
              el.setAttribute("cy", (ry + (108 - ry) * q).toFixed(1));
              el.setAttribute("fill", "#ef4444");
            }
          });
        } else {
          // Dentist rays (strictly collinear)
          const p = (sim.t * 0.45) % 1;
          const d0 = dots[0];
          const d1 = dots[1];
          if (d0) {
            if (p < 0.45) {
              const q = p / 0.45;
              d0.setAttribute(
                "cx",
                (toothX + (denRay1HitX - toothX) * q).toFixed(1)
              );
              d0.setAttribute("cy", toothTopY.toFixed(1));
              d0.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.45) / 0.55;
              d0.setAttribute(
                "cx",
                (denRay1HitX + (denR1LeftX - denRay1HitX) * q).toFixed(1)
              );
              d0.setAttribute(
                "cy",
                (toothTopY + (denR1LeftY - toothTopY) * q).toFixed(1)
              );
              d0.setAttribute("fill", "#34d399");
            }
          }
          if (d1) {
            if (p < 0.45) {
              const q = p / 0.45;
              d1.setAttribute(
                "cx",
                (toothX + (denPoleX - toothX) * q).toFixed(1)
              );
              d1.setAttribute(
                "cy",
                (toothTopY + (denCy - toothTopY) * q).toFixed(1)
              );
              d1.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.45) / 0.55;
              d1.setAttribute(
                "cx",
                (denPoleX + (denR2LeftX - denPoleX) * q).toFixed(1)
              );
              d1.setAttribute(
                "cy",
                (denCy + (denR2LeftY - denCy) * q).toFixed(1)
              );
              d1.setAttribute("fill", "#38bdf8");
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
    { scope: stageRef, dependencies: [useCase], revertOnUpdate: true }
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
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  const current = USE_STEPS[activeStep] ?? USE_STEPS[0];

  return (
    <div
      data-concave-uses-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 3 scrolling use-case cards (text stays crisp foreground) */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {USE_STEPS.map((step, idx) => {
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
                  {step.badge} / {toBanglaDigits(USE_STEPS.length)}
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

              <div className="text-base font-bold leading-snug text-foreground">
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

      {/* Right column: sticky GSAP real-world uses stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                GSAP অ্যানিমেশন · অবতল দর্পণের বাস্তব ব্যবহার
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="ব্যবহার সূচক">
              {USE_STEPS.map((s, idx) => (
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
              viewBox="0 0 500 212"
              className="w-full"
              role="img"
              aria-label={current.title}
            >
              {useCase !== "dentist" ? (
                <>
                  <line
                    x1="65"
                    y1="108"
                    x2="472"
                    y2="108"
                    stroke="#334155"
                    strokeWidth="1.2"
                    strokeDasharray="5 4"
                  />
                  <path
                    d={buildArcPath(235, 108, 120, Math.PI - 0.44, Math.PI + 0.44)}
                    fill="none"
                    stroke="#bae6fd"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <circle cx="175" cy="108" r="4" fill="#f43f5e" />
                  <text
                    x="175"
                    y="124"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#fda4af"
                  >
                    F
                  </text>

                  {useCase === "torch" ? (
                    <>
                      <circle cx="175" cy="108" r="8" fill="#fde047" opacity="0.92" />
                      <text
                        x="175"
                        y="94"
                        textAnchor="middle"
                        fontSize="9.2"
                        fontWeight="700"
                        fill="#fde047"
                      >
                        বাল্ব (F-এ)
                      </text>
                      {rayDys.map((dy, i) => {
                        const ry = 108 + dy;
                        const hx = 235 - Math.sqrt(120 * 120 - dy * dy);
                        return (
                          <g key={i}>
                            <line
                              x1="175"
                              y1="108"
                              x2={hx}
                              y2={ry}
                              stroke="#fde047"
                              strokeWidth="1.5"
                              opacity="0.6"
                            />
                            <line
                              x1={hx}
                              y1={ry}
                              x2="460"
                              y2={ry}
                              stroke="#38bdf8"
                              strokeWidth="1.8"
                              opacity="0.78"
                            />
                          </g>
                        );
                      })}
                      <text
                        x="330"
                        y="196"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fill="#7dd3fc"
                      >
                        সমান্তরাল আলোকরশ্মি বহু দূর পর্যন্ত পৌঁছায় →
                      </text>
                    </>
                  ) : (
                    <>
                      <rect
                        x="163"
                        y="97"
                        width="24"
                        height="22"
                        rx="4"
                        fill="#dc2626"
                        stroke="#fca5a5"
                        strokeWidth="1.5"
                      />
                      <text
                        x="175"
                        y="88"
                        textAnchor="middle"
                        fontSize="9.2"
                        fontWeight="700"
                        fill="#fca5a5"
                      >
                        হাঁড়ি / উত্তপ্ত বিন্দু (F)
                      </text>
                      {rayDys.map((dy, i) => {
                        const ry = 108 + dy;
                        const hx = 235 - Math.sqrt(120 * 120 - dy * dy);
                        return (
                          <g key={i}>
                            <line
                              x1="460"
                              y1={ry}
                              x2={hx}
                              y2={ry}
                              stroke="#facc15"
                              strokeWidth="1.5"
                              opacity="0.65"
                            />
                            <line
                              x1={hx}
                              y1={ry}
                              x2="175"
                              y2="108"
                              stroke="#ef4444"
                              strokeWidth="1.8"
                              opacity="0.8"
                            />
                          </g>
                        );
                      })}
                      <text
                        x="330"
                        y="196"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fill="#fca5a5"
                      >
                        সূর্যের সব তাপ একসাথে F বিন্দুতে জড়ো হচ্ছে!
                      </text>
                    </>
                  )}
                  {rayDys.map((_, i) => (
                    <circle
                      key={i}
                      className="cm-use-story-photon"
                      cx="175"
                      cy="108"
                      r="3.8"
                      fill="#facc15"
                    />
                  ))}
                </>
              ) : (
                <>
                  {/* Dentist / Shaving mirror — strictly collinear ray geometry */}
                  <line
                    x1="190"
                    y1={denCy}
                    x2="482"
                    y2={denCy}
                    stroke="#334155"
                    strokeWidth="1.2"
                    strokeDasharray="5 4"
                  />
                  <path
                    d={buildArcPath(denCenterX, denCy, denR, -0.36, 0.36)}
                    fill="none"
                    stroke="#bae6fd"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <circle cx={denFocusX} cy={denCy} r="3.8" fill="#f43f5e" />
                  <text
                    x={denFocusX}
                    y={denCy + 15}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#fda4af"
                  >
                    F
                  </text>
                  <circle cx={denPoleX} cy={denCy} r="3.5" fill="#22d3ee" />
                  <text
                    x={denPoleX + 9}
                    y={denCy + 15}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fill="#67e8f9"
                  >
                    P
                  </text>

                  {/* Real small tooth between F and P */}
                  <rect
                    x={toothX - 6}
                    y={toothTopY}
                    width="12"
                    height={denCy - toothTopY}
                    rx="4"
                    fill="#fde68a"
                    stroke="#f59e0b"
                    strokeWidth="1.4"
                  />
                  <text
                    x={toothX}
                    y={toothTopY - 8}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="#fde047"
                  >
                    দাঁত (আসল)
                  </text>

                  {/* Strictly aligned virtual magnified upright tooth behind mirror */}
                  <rect
                    x={virtTip.x - 13}
                    y={virtTip.y}
                    width="26"
                    height={denCy - virtTip.y}
                    rx="7"
                    fill="#a7f3d0"
                    stroke="#34d399"
                    strokeWidth="1.8"
                    strokeDasharray="4 2"
                    opacity="0.72"
                  />
                  <circle cx={virtTip.x} cy={virtTip.y} r="2.8" fill="#fde047" />
                  <text
                    x={virtTip.x}
                    y={Math.max(20, virtTip.y - 8)}
                    textAnchor="middle"
                    fontSize="9.2"
                    fontWeight="700"
                    fill="#6ee7b7"
                  >
                    অনেক বড় প্রতিবিম্ব ✓
                  </text>

                  {/* Ray 1: Parallel -> F */}
                  <line
                    x1={toothX}
                    y1={toothTopY}
                    x2={denRay1HitX}
                    y2={toothTopY}
                    stroke="#facc15"
                    strokeWidth="1.6"
                  />
                  <line
                    x1={denRay1HitX}
                    y1={toothTopY}
                    x2={denR1LeftX}
                    y2={denR1LeftY}
                    stroke="#34d399"
                    strokeWidth="1.7"
                  />
                  <line
                    x1={denRay1HitX}
                    y1={toothTopY}
                    x2={virtTip.x}
                    y2={virtTip.y}
                    stroke="#6ee7b7"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />

                  {/* Ray 2: Pole P -> symmetric */}
                  <line
                    x1={toothX}
                    y1={toothTopY}
                    x2={denPoleX}
                    y2={denCy}
                    stroke="#facc15"
                    strokeWidth="1.6"
                  />
                  <line
                    x1={denPoleX}
                    y1={denCy}
                    x2={denR2LeftX}
                    y2={denR2LeftY}
                    stroke="#38bdf8"
                    strokeWidth="1.7"
                  />
                  <line
                    x1={denPoleX}
                    y1={denCy}
                    x2={virtTip.x}
                    y2={virtTip.y}
                    stroke="#7dd3fc"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                  />

                  {[0, 1].map((i) => (
                    <circle
                      key={i}
                      className="cm-use-story-photon"
                      cx={toothX}
                      cy={toothTopY}
                      r="3.8"
                      fill="#facc15"
                    />
                  ))}

                  <text
                    x="250"
                    y="198"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#6ee7b7"
                  >
                    বস্তু F ও P-এর ভেতরে থাকলে আয়নায় সোজা ও অনেক বড় দেখায়!
                  </text>
                </>
              )}
            </svg>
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
