"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type HighlightKey =
  | "all"
  | "mirror"
  | "incident"
  | "point"
  | "normal"
  | "reflected"
  | "angleI"
  | "angleR";

interface ReflectionStep {
  id: number;
  key: Exclude<HighlightKey, "all">;
  badge: string;
  symbol: string;
  title: string;
  body: React.ReactNode;
  note: string;
}

const REFLECTION_STEPS: ReflectionStep[] = [
  {
    id: 0,
    key: "mirror",
    badge: "ধাপ ১",
    symbol: "MM'",
    title: "প্রতিফলক পৃষ্ঠ (MM')",
    body: (
      <>
        যে মসৃণ পৃষ্ঠে বা তলে আলো এসে ধাক্কা খেয়ে ফিরে যায়, তাকে{" "}
        <strong>প্রতিফলক পৃষ্ঠ (Reflecting Surface)</strong> বলে — যেমন এখানে
        সমতল আয়না <strong>MM&apos;</strong>।
      </>
    ),
    note: "প্রতিফলক পৃষ্ঠ (MM'): এই মসৃণ তলেই আলো এসে ধাক্কা খেয়ে ফিরে যায়।",
  },
  {
    id: 1,
    key: "incident",
    badge: "ধাপ ২",
    symbol: "AO",
    title: "আপতিত রশ্মি (AO)",
    body: (
      <>
        আলোর উৎস (যেমন টর্চ বা সূর্য) থেকে যে আলোকরশ্মিটি এসে প্রতিফলক পৃষ্ঠে
        পড়ে, তাকে <strong>আপতিত রশ্মি (Incident Ray)</strong> বলে।
      </>
    ),
    note: "আপতিত রশ্মি (AO): উৎস থেকে যে আলোকরশ্মিটি এসে আয়নার ওপর পড়ে।",
  },
  {
    id: 2,
    key: "point",
    badge: "ধাপ ৩",
    symbol: "O",
    title: "আপতন বিন্দু (O)",
    body: (
      <>
        আপতিত রশ্মিটি প্রতিফলক পৃষ্ঠের ঠিক <strong>যে বিন্দুতে</strong> এসে
        আঘাত করে, সেই বিন্দুটিকে{" "}
        <strong>আপতন বিন্দু (Point of Incidence)</strong> বলে।
      </>
    ),
    note: "আপতন বিন্দু (O): আয়নার ঠিক যে বিন্দুতে আপতিত রশ্মিটি এসে আঘাত করে।",
  },
  {
    id: 3,
    key: "normal",
    badge: "ধাপ ৪",
    symbol: "ON",
    title: "অভিলম্ব (ON)",
    body: (
      <div className="space-y-1.5">
        <div>
          আপতন বিন্দু <strong>O</strong>-তে প্রতিফলক পৃষ্ঠের (
          <strong>MM&apos;</strong>) ওপর ঠিক <strong>৯০° (সমকোণ)</strong> করে
          খাড়া যে কল্পিত সরলরেখা আঁকা হয়, তাকে{" "}
          <strong>অভিলম্ব (Normal)</strong> বলে।
        </div>
        <div className="text-xs opacity-90">
          <em>
            মনে রেখো: অভিলম্ব কোনো আসল আলোকরশ্মি নয় — এটি কেবল কোণ মাপার জন্য
            আঁকা সাহায্যকারী খাড়া রেখা!
          </em>
        </div>
      </div>
    ),
    note: "অভিলম্ব (ON): আপতন বিন্দু O-তে আয়নার সাথে ঠিক ৯০° কোণে আঁকা কল্পিত সোজা রেখা।",
  },
  {
    id: 4,
    key: "reflected",
    badge: "ধাপ ৫",
    symbol: "OB",
    title: "প্রতিফলিত রশ্মি (OB)",
    body: (
      <>
        আপতন বিন্দু <strong>O</strong>-তে ধাক্কা খেয়ে দিক পরিবর্তন করে যে
        আলোকরশ্মিটি আবার আগের মাধ্যমে ফিরে যায়, তাকে{" "}
        <strong>প্রতিফলিত রশ্মি (Reflected Ray)</strong> বলে।
      </>
    ),
    note: "প্রতিফলিত রশ্মি (OB): O বিন্দুতে ধাক্কা খেয়ে দিক বদলে ফিরে যাওয়া আলোকরশ্মি।",
  },
  {
    id: 5,
    key: "angleI",
    badge: "ধাপ ৬",
    symbol: "∠i",
    title: "আপতন কোণ (∠i)",
    body: (
      <div className="space-y-1.5">
        <div>
          <strong>আপতিত রশ্মি (AO)</strong> এবং <strong>অভিলম্ব (ON)</strong>
          -এর মধ্যবর্তী কোণকে <strong>আপতন কোণ (Angle of Incidence)</strong>{" "}
          বলে। একে <strong>i</strong> বা <strong>∠AON</strong> দিয়ে লেখা হয়।
        </div>
        <div className="text-xs font-medium opacity-95">
          সাবধান: কোণ সবসময় অভিলম্বের (ON) সাথে মাপতে হয়, আয়নার তলের সাথে নয়!
        </div>
      </div>
    ),
    note: "আপতন কোণ (∠i = ∠AON): আপতিত রশ্মি ও অভিলম্বের মধ্যবর্তী কোণ।",
  },
  {
    id: 6,
    key: "angleR",
    badge: "ধাপ ৭",
    symbol: "∠r",
    title: "প্রতিফলন কোণ (∠r)",
    body: (
      <>
        <strong>প্রতিফলিত রশ্মি (OB)</strong> এবং <strong>অভিলম্ব (ON)</strong>
        -এর মধ্যবর্তী কোণকে <strong>প্রতিফলন কোণ (Angle of Reflection)</strong>{" "}
        বলে। একে <strong>r</strong> বা <strong>∠BON</strong> দিয়ে লেখা হয় — এবং
        সর্বদা <strong>∠i = ∠r</strong>!
      </>
    ),
    note: "প্রতিফলন কোণ (∠r = ∠BON): প্রতিফলিত রশ্মি ও অভিলম্বের মধ্যবর্তী কোণ (সর্বদা ∠i-এর সমান)।",
  },
];

export function LawsOfReflectionScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const photonRef = useRef<SVGCircleElement>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [angleDeg, setAngleDeg] = useState<number>(40);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const highlight: HighlightKey = showAll
    ? "all"
    : (REFLECTION_STEPS[activeStep]?.key ?? "mirror");

  // Sync active step (and diagram highlight) with scroll position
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

  const cx = 235;
  const cy = 166;
  const rayLen = 132;
  const rad = (angleDeg * Math.PI) / 180;

  const ax = cx - rayLen * Math.sin(rad);
  const ay = cy - rayLen * Math.cos(rad);
  const bx = cx + rayLen * Math.sin(rad);
  const by = cy - rayLen * Math.cos(rad);

  const arcR = 44;
  const incArcX = cx - arcR * Math.sin(rad);
  const incArcY = cy - arcR * Math.cos(rad);
  const refArcX = cx + arcR * Math.sin(rad);
  const refArcY = cy - arcR * Math.cos(rad);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const p = (sim.t * 0.45) % 1;
        if (photonRef.current) {
          if (p < 0.5) {
            const q = p / 0.5;
            photonRef.current.setAttribute(
              "cx",
              (ax + (cx - ax) * q).toFixed(1)
            );
            photonRef.current.setAttribute(
              "cy",
              (ay + (cy - ay) * q).toFixed(1)
            );
            photonRef.current.setAttribute("fill", "#facc15");
          } else {
            const q = (p - 0.5) / 0.5;
            photonRef.current.setAttribute(
              "cx",
              (cx + (bx - cx) * q).toFixed(1)
            );
            photonRef.current.setAttribute(
              "cy",
              (cy + (by - cy) * q).toFixed(1)
            );
            photonRef.current.setAttribute("fill", "#38bdf8");
          }
        }
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: 5,
        duration: 5,
        ease: "none",
        onUpdate: render,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
    },
    {
      scope: stageRef,
      dependencies: [angleDeg, ax, ay, bx, by],
      revertOnUpdate: true,
    }
  );

  // Subtle pulse on point O when highlighted
  useGSAP(
    () => {
      if (highlight === "point") {
        gsap.fromTo(
          ".point-pulse-ring",
          { scale: 1, opacity: 0.9 },
          {
            scale: 2.3,
            opacity: 0,
            duration: 1.1,
            repeat: -1,
            ease: "power2.out",
            transformOrigin: "center center",
          }
        );
      }
    },
    { scope: stageRef, dependencies: [highlight], revertOnUpdate: true }
  );

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (tlRef.current) {
      tlRef.current.timeScale(nextSpeed);
    }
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

  // Highlight opacity logic per SVG element
  const op = {
    mirror: highlight === "all" || highlight === "mirror" ? 1 : 0.3,
    incident:
      highlight === "all" || highlight === "incident" || highlight === "angleI"
        ? 1
        : 0.22,
    point: highlight === "all" || highlight === "point" ? 1 : 0.28,
    normal:
      highlight === "all" ||
      highlight === "normal" ||
      highlight === "angleI" ||
      highlight === "angleR"
        ? 1
        : 0.22,
    reflected:
      highlight === "all" || highlight === "reflected" || highlight === "angleR"
        ? 1
        : 0.22,
    angleI: highlight === "all" || highlight === "angleI" ? 1 : 0.18,
    angleR: highlight === "all" || highlight === "angleR" ? 1 : 0.18,
  };

  const activeNote =
    highlight === "all"
      ? "স্লাইডার ঘুরিয়ে দেখো: যেকোনো কোণেই আপতন কোণ (i) এবং প্রতিফলন কোণ (r) সর্বদা সমান থাকে!"
      : (REFLECTION_STEPS[activeStep]?.note ?? "");

  return (
    <div
      data-reflection-scroll-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 7 scrolling quantity steps */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {REFLECTION_STEPS.map((step, idx) => {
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
                  {step.badge} / {toBanglaDigits(REFLECTION_STEPS.length)}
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

      {/* Right column: sticky GSAP protractor + mirror lab */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                GSAP অ্যানিমেশন · আলোর প্রতিফলনের সূত্র ও রাশিসমূহ
              </span>
              <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {showAll
                  ? "সবগুলো উপাদান ও ∠i = ∠r সূত্র"
                  : `${REFLECTION_STEPS[activeStep].badge}: ${REFLECTION_STEPS[activeStep].title}`}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className={cn(
                "shrink-0 rounded-lg border px-2.5 py-1 text-xs font-semibold transition",
                showAll
                  ? "border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              )}
            >
              {showAll ? "স্ক্রল মোডে ফেরো" : "সবগুলো দেখাও"}
            </button>
          </div>

          <div className="mb-2 hidden rounded-xl sm:mb-3 sm:block bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-950 dark:bg-sky-950/40 dark:text-sky-200">
            {activeNote}
          </div>

          {/* SVG Protractor + Mirror Diagram */}
          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 470 218"
              className="w-full"
              role="img"
              aria-label="আলোর প্রতিফলনের রাশিসমূহ ও আপতন কোণ সমান প্রতিফলন কোণ প্রদর্শনের চাঁদা চিত্র"
            >
              {/* Semi-circular Protractor backdrop */}
              <path
                d={`M${cx - 122},${cy} A122,122 0 0,1 ${cx + 122},${cy}`}
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1.5"
              />
              {[-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map(
                (tickDeg) => {
                  const tr = (tickDeg * Math.PI) / 180;
                  const x1 = cx + 114 * Math.sin(tr);
                  const y1 = cy - 114 * Math.cos(tr);
                  const x2 = cx + 122 * Math.sin(tr);
                  const y2 = cy - 122 * Math.cos(tr);
                  return (
                    <line
                      key={tickDeg}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#475569"
                      strokeWidth="1.3"
                    />
                  );
                }
              )}

              {/* Plane Mirror MM' */}
              <g opacity={op.mirror} style={{ transition: "opacity 240ms ease" }}>
                <rect
                  x="48"
                  y={cy}
                  width="374"
                  height="14"
                  rx="2"
                  fill={highlight === "mirror" ? "#38bdf8" : "#bae6fd"}
                  stroke={highlight === "mirror" ? "#fde047" : "#0284c7"}
                  strokeWidth={highlight === "mirror" ? "2.8" : "2"}
                />
                <text
                  x="36"
                  y={cy + 11}
                  textAnchor="end"
                  fontSize="11"
                  fontWeight="700"
                  fill={highlight === "mirror" ? "#fde047" : "#7dd3fc"}
                >
                  M
                </text>
                <text
                  x="434"
                  y={cy + 11}
                  textAnchor="start"
                  fontSize="11"
                  fontWeight="700"
                  fill={highlight === "mirror" ? "#fde047" : "#7dd3fc"}
                >
                  M&apos;
                </text>
                <text
                  x={cx}
                  y={cy + 28}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill={highlight === "mirror" ? "#fde047" : "#94a3b8"}
                >
                  মসৃণ সমতল প্রতিফলক পৃষ্ঠ (দর্পণ MM&apos;)
                </text>
              </g>

              {/* Normal Line ON */}
              <g opacity={op.normal} style={{ transition: "opacity 240ms ease" }}>
                <line
                  x1={cx}
                  y1="28"
                  x2={cx}
                  y2={cy}
                  stroke="#10b981"
                  strokeWidth={highlight === "normal" ? "3.2" : "2"}
                  strokeDasharray="5 4"
                />
                <text
                  x={cx}
                  y="20"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#34d399"
                >
                  N (অভিলম্ব)
                </text>
                {highlight === "normal" && (
                  <rect
                    x={cx - 12}
                    y={cy - 12}
                    width="12"
                    height="12"
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="1.6"
                  />
                )}
              </g>

              {/* Angle Arcs (i and r) */}
              {angleDeg > 0 && (
                <>
                  <g opacity={op.angleI} style={{ transition: "opacity 240ms ease" }}>
                    <path
                      d={`M${cx},${cy - arcR} A${arcR},${arcR} 0 0,0 ${incArcX},${incArcY} L${cx},${cy} Z`}
                      fill="#facc15"
                      opacity={highlight === "angleI" ? "0.42" : "0.22"}
                    />
                    <text
                      x={cx - (arcR + 18) * Math.sin(rad / 2)}
                      y={cy - (arcR + 18) * Math.cos(rad / 2)}
                      textAnchor="middle"
                      fontSize={highlight === "angleI" ? "11.5" : "10.5"}
                      fontWeight="700"
                      fill="#fde047"
                    >
                      i = {toBanglaDigits(angleDeg)}°
                    </text>
                  </g>

                  <g opacity={op.angleR} style={{ transition: "opacity 240ms ease" }}>
                    <path
                      d={`M${cx},${cy - arcR} A${arcR},${arcR} 0 0,1 ${refArcX},${refArcY} L${cx},${cy} Z`}
                      fill="#38bdf8"
                      opacity={highlight === "angleR" ? "0.42" : "0.22"}
                    />
                    <text
                      x={cx + (arcR + 18) * Math.sin(rad / 2)}
                      y={cy - (arcR + 18) * Math.cos(rad / 2)}
                      textAnchor="middle"
                      fontSize={highlight === "angleR" ? "11.5" : "10.5"}
                      fontWeight="700"
                      fill="#7dd3fc"
                    >
                      r = {toBanglaDigits(angleDeg)}°
                    </text>
                  </g>
                </>
              )}

              {/* Incident Ray AO */}
              <g opacity={op.incident} style={{ transition: "opacity 240ms ease" }}>
                <line
                  x1={ax}
                  y1={ay}
                  x2={cx}
                  y2={cy}
                  stroke="#facc15"
                  strokeWidth={
                    highlight === "incident" || highlight === "angleI"
                      ? "3.8"
                      : "2.8"
                  }
                  strokeLinecap="round"
                />
                <text
                  x={ax - 10}
                  y={ay - 6}
                  textAnchor="end"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#fde047"
                >
                  A (আপতিত রশ্মি)
                </text>
              </g>

              {/* Reflected Ray OB */}
              <g opacity={op.reflected} style={{ transition: "opacity 240ms ease" }}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={bx}
                  y2={by}
                  stroke="#38bdf8"
                  strokeWidth={
                    highlight === "reflected" || highlight === "angleR"
                      ? "3.8"
                      : "2.8"
                  }
                  strokeLinecap="round"
                />
                <text
                  x={bx + 10}
                  y={by - 6}
                  textAnchor="start"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#7dd3fc"
                >
                  B (প্রতিফলিত রশ্মি)
                </text>
              </g>

              {/* Point of Incidence O */}
              <g opacity={op.point} style={{ transition: "opacity 240ms ease" }}>
                {highlight === "point" && (
                  <circle
                    className="point-pulse-ring"
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill="none"
                    stroke="#fda4af"
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={highlight === "point" ? 7.5 : 5}
                  fill="#f43f5e"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <text
                  x={cx + 12}
                  y={cy - 6}
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#fda4af"
                >
                  O (আপতন বিন্দু)
                </text>
              </g>

              {/* Animated light photon */}
              <circle
                ref={photonRef}
                cx={ax}
                cy={ay}
                r="4.5"
                fill="#facc15"
                stroke="#ffffff"
                strokeWidth="1.2"
              />

              <text
                x={cx}
                y="210"
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill="#cbd5e1"
              >
                {angleDeg === 0
                  ? "খাড়া ০° কোণে পড়লে আলো ঠিক একই পথে (০° কোণে) ফিরে যায়!"
                  : "আপতিত রশ্মি, অভিলম্ব ও প্রতিফলিত রশ্মি একই সমতলে আছে এবং ∠i = ∠r"}
              </text>
            </svg>
          </div>

          {/* Quick Angle Buttons + Slider */}
          <div className="mt-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {[0, 30, 45, 60].map((deg) => (
                  <button
                    key={deg}
                    type="button"
                    onClick={() => setAngleDeg(deg)}
                    className={cn(
                      "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
                      angleDeg === deg
                        ? "bg-sky-600 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                    )}
                  >
                    {toBanglaDigits(deg)}°
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="rounded-md bg-amber-50 px-2 py-0.5 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                  ∠i = {toBanglaDigits(angleDeg)}°
                </span>
                <span className="rounded-md bg-sky-50 px-2 py-0.5 text-sky-900 dark:bg-sky-950/30 dark:text-sky-200">
                  ∠r = {toBanglaDigits(angleDeg)}°
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="mb-1 flex justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                <span>আপতন কোণ (i) পরিবর্তন করো</span>
                <span>{toBanglaDigits(angleDeg)}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={72}
                step={1}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                aria-label="আপতন কোণ পরিবর্তন"
                className="w-full accent-sky-600"
              />
            </div>
          </div>

          {/* Playback & Speed Controls */}
          <div className="mt-3 hidden flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 sm:flex dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
              >
                {isPlaying ? "বিরতি (Pause)" : "চালু (Play)"}
              </button>
              <button
                type="button"
                onClick={handleReplay}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                পুনরায় (Replay)
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                গতি:
              </span>
              {[0.25, 0.5, 1].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => handleSpeedChange(rate)}
                  className={cn(
                    "rounded-md px-2 py-1 text-xs font-semibold transition",
                    speed === rate
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {toBanglaDigits(rate)}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
