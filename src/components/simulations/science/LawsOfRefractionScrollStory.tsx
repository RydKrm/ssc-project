"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type HighlightKey =
  | "boundary"
  | "incident"
  | "point"
  | "normal"
  | "refracted"
  | "angleI"
  | "snell";

type PairId = "air-water" | "air-glass" | "water-air" | "glass-air";

interface MediumPair {
  id: PairId;
  shortLabel: string;
  m1Name: string;
  m2Name: string;
  n1: number;
  n2: number;
  m1Fill: string;
  m2Fill: string;
  m1LabelColor: string;
  m2LabelColor: string;
  ray1Color: string;
  ray2Color: string;
}

const MEDIUM_PAIRS: MediumPair[] = [
  {
    id: "air-water",
    shortLabel: "বায়ু → পানি",
    m1Name: "বায়ু (n₁ = 1.00)",
    m2Name: "পানি (n₂ = 1.33)",
    n1: 1.0,
    n2: 1.33,
    m1Fill: "#0c2238",
    m2Fill: "#042f2e",
    m1LabelColor: "#7dd3fc",
    m2LabelColor: "#5eead4",
    ray1Color: "#fde047",
    ray2Color: "#38bdf8",
  },
  {
    id: "air-glass",
    shortLabel: "বায়ু → কাচ",
    m1Name: "বায়ু (n₁ = 1.00)",
    m2Name: "কাচ (n₂ = 1.50)",
    n1: 1.0,
    n2: 1.5,
    m1Fill: "#0c2238",
    m2Fill: "#1e1b4b",
    m1LabelColor: "#7dd3fc",
    m2LabelColor: "#c4b5fd",
    ray1Color: "#fde047",
    ray2Color: "#a78bfa",
  },
  {
    id: "water-air",
    shortLabel: "পানি → বায়ু",
    m1Name: "পানি (n₁ = 1.33)",
    m2Name: "বায়ু (n₂ = 1.00)",
    n1: 1.33,
    n2: 1.0,
    m1Fill: "#042f2e",
    m2Fill: "#0c2238",
    m1LabelColor: "#5eead4",
    m2LabelColor: "#7dd3fc",
    ray1Color: "#38bdf8",
    ray2Color: "#fde047",
  },
  {
    id: "glass-air",
    shortLabel: "কাচ → বায়ু",
    m1Name: "কাচ (n₁ = 1.50)",
    m2Name: "বায়ু (n₂ = 1.00)",
    n1: 1.5,
    n2: 1.0,
    m1Fill: "#1e1b4b",
    m2Fill: "#0c2238",
    m1LabelColor: "#c4b5fd",
    m2LabelColor: "#7dd3fc",
    ray1Color: "#a78bfa",
    ray2Color: "#fde047",
  },
];

interface RefractionStep {
  id: number;
  key: HighlightKey;
  badge: string;
  symbol: string;
  title: string;
  body: React.ReactNode;
  note: string;
}

const STEPS: RefractionStep[] = [
  {
    id: 0,
    key: "boundary",
    badge: "ধাপ ১",
    symbol: "XY",
    title: "বিভেদতল (XY)",
    body: (
      <>
        ভিন্ন আলোকীয় ঘনত্বের দুটি স্বচ্ছ মাধ্যমকে (যেমন বায়ু ও পানি) যে তলটি
        আলাদা করে রাখে, তাকে <strong>বিভেদতল (Interface / Boundary)</strong> বলে।
        এই বিভেদতলেই আলোর দিক পরিবর্তিত হয়।
      </>
    ),
    note: "বিভেদতল (XY): ওপরের প্রথম মাধ্যম ও নিচের দ্বিতীয় মাধ্যমের সীমানারেখা।",
  },
  {
    id: 1,
    key: "incident",
    badge: "ধাপ ২",
    symbol: "AO",
    title: "আপতিত রশ্মি (AO)",
    body: (
      <>
        প্রথম মাধ্যম থেকে যে আলোকরশ্মিটি এসে বিভেদতলের ওপর পড়ে, তাকে{" "}
        <strong>আপতিত রশ্মি (Incident Ray)</strong> বলে।
      </>
    ),
    note: "আপতিত রশ্মি (AO): প্রথম মাধ্যম দিয়ে এসে বিভেদতলে আঘাত করা রশ্মি।",
  },
  {
    id: 2,
    key: "point",
    badge: "ধাপ ৩",
    symbol: "O",
    title: "আপতন বিন্দু (O)",
    body: (
      <>
        আপতিত রশ্মিটি বিভেদতলের ঠিক <strong>যে বিন্দুতে</strong> এসে স্পর্শ বা
        আঘাত করে, সেই বিন্দুটিকে{" "}
        <strong>আপতন বিন্দু (Point of Incidence)</strong> বলে।
      </>
    ),
    note: "আপতন বিন্দু (O): যে বিন্দু থেকে আলো দ্বিতীয় মাধ্যমে দিক বদলে প্রবেশ করে।",
  },
  {
    id: 3,
    key: "normal",
    badge: "ধাপ ৪",
    symbol: "NN'",
    title: "অভিলম্ব (NN')",
    body: (
      <div className="space-y-1.5">
        <div>
          আপতন বিন্দু <strong>O</strong>-তে বিভেদতল <strong>XY</strong>-এর ওপর
          ঠিক <strong>৯০° (সমকোণ)</strong> করে খাড়া যে কল্পিত সরলরেখা আঁকা হয়,
          তাকে <strong>অভিলম্ব (Normal)</strong> বলে।
        </div>
        <div className="text-xs opacity-90">
          <em>
            মনে রেখো: আপতন ও প্রতিসরণ কোণ দুটি সবসময় বিভেদতলের সাথে নয়, বরং এই{" "}
            অভিলম্বের সাথে মাপা হয়!
          </em>
        </div>
      </div>
    ),
    note: "অভিলম্ব (NN'): বিভেদতলের সাথে ঠিক ৯০° কোণে আঁকা সাহায্যকারী রেখা।",
  },
  {
    id: 4,
    key: "refracted",
    badge: "ধাপ ৫",
    symbol: "OB",
    title: "প্রতিসরিত রশ্মি (OB)",
    body: (
      <>
        আপতন বিন্দু <strong>O</strong> থেকে দ্বিতীয় মাধ্যমে প্রবেশ করার পর যে
        আলোকরশ্মিটি দিক পরিবর্তন করে এগিয়ে যায়, তাকে{" "}
        <strong>প্রতিসরিত রশ্মি (Refracted Ray)</strong> বলে। (হালকা → ঘন হলে
        অভিলম্বের দিকে বাঁকে, আর ঘন → হালকা হলে অভিলম্ব থেকে দূরে সরে যায়।)
      </>
    ),
    note: "প্রতিসরিত রশ্মি (OB): দ্বিতীয় মাধ্যমে ফেজ বেগ বদলানোর ফলে বেঁকে যাওয়া রশ্মি।",
  },
  {
    id: 5,
    key: "angleI",
    badge: "ধাপ ৬",
    symbol: "∠i",
    title: "আপতন কোণ (∠i)",
    body: (
      <>
        আপতিত রশ্মি (<strong>AO</strong>) এবং অভিলম্ব (<strong>ON</strong>)-এর
        মধ্যবর্তী কোণকে <strong>আপতন কোণ (Angle of Incidence, ∠i)</strong> বলে।
        এটি স্লাইডার দিয়ে বদলে দেখো কীভাবে নিচের কোণটিও বদলে যায়!
      </>
    ),
    note: "আপতন কোণ (∠i = ∠AON): আপতিত রশ্মি ও অভিলম্বের মধ্যবর্তী কোণ।",
  },
  {
    id: 6,
    key: "snell",
    badge: "ধাপ ৭",
    symbol: "∠r ও n",
    title: "প্রতিসরণ কোণ (∠r) ও স্নেলের সূত্র",
    body: (
      <>
        প্রতিসরিত রশ্মি (<strong>OB</strong>) এবং অভিলম্ব (<strong>ON&apos;</strong>
        )-এর মধ্যবর্তী কোণ হলো <strong>প্রতিসরণ কোণ (∠r)</strong>। স্লাইডার
        টেনে যেকোনো কোণ বেছে নাও — <strong>i</strong> ও <strong>r</strong>{" "}
        দুটোই বদলাবে, কিন্তু নির্দিষ্ট মাধ্যম জোড়ার জন্য{" "}
        <span className="font-mono text-[0.92em]">sin i / sin r</span>-এর
        মান সর্বদা <strong>n₂ / n₁</strong> ধ্রুবক থাকবে!
      </>
    ),
    note: "স্নেলের সূত্র: sin i / sin r = n₂ / n₁ (এক জোড়া মাধ্যম ও নির্দিষ্ট রঙের জন্য ধ্রুবক)।",
  },
];

const CX = 235;
const CY = 122;
const RAY_LEN = 100;
const PROTRACTOR_R = 90;

function degToRad(d: number) {
  return (d * Math.PI) / 180;
}

function radToDeg(r: number) {
  return (r * 180) / Math.PI;
}

function buildArcPath(
  cx: number,
  cy: number,
  radius: number,
  startDeg: number,
  endDeg: number
) {
  const s = degToRad(startDeg);
  const e = degToRad(endDeg);
  const x1 = cx + radius * Math.cos(s);
  const y1 = cy + radius * Math.sin(s);
  const x2 = cx + radius * Math.cos(e);
  const y2 = cy + radius * Math.sin(e);
  const sweep = endDeg >= startDeg ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

// Precompute protractor ticks every 15 degrees from normal on both halves
const TICKS = [15, 30, 45, 60, 75];

export function LawsOfRefractionScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [pairId, setPairId] = useState<PairId>("air-water");
  const [angleI, setAngleI] = useState<number>(45);

  const pair = MEDIUM_PAIRS.find((p) => p.id === pairId) ?? MEDIUM_PAIRS[0];
  const current = STEPS[activeStep] ?? STEPS[0];
  const focus = current.key;

  const sinI = Math.sin(degToRad(angleI));
  const rawSinR = (pair.n1 / pair.n2) * sinI;
  const isTIR = pair.n1 > pair.n2 && rawSinR > 1;
  const criticalDeg =
    pair.n1 > pair.n2 ? radToDeg(Math.asin(pair.n2 / pair.n1)) : null;
  const angleR = isTIR ? angleI : radToDeg(Math.asin(Math.min(1, rawSinR)));
  const sinR = isTIR ? 0 : Math.sin(degToRad(angleR));
  const etaRatio = pair.n2 / pair.n1;

  // Scroll sync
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

  // Exact ray endpoints
  const iRad = degToRad(angleI);
  const rRad = degToRad(angleR);

  const inStart = {
    x: CX - RAY_LEN * Math.sin(iRad),
    y: CY - RAY_LEN * Math.cos(iRad),
  };

  const outEnd = isTIR
    ? {
        x: CX + RAY_LEN * Math.sin(iRad),
        y: CY - RAY_LEN * Math.cos(iRad),
      }
    : {
        x: CX + RAY_LEN * Math.sin(rRad),
        y: CY + RAY_LEN * Math.cos(rRad),
      };

  const straightEnd = {
    x: CX + RAY_LEN * Math.sin(iRad),
    y: CY + RAY_LEN * Math.cos(iRad),
  };

  const incidentArc =
    angleI > 0 ? buildArcPath(CX, CY, 34, -90 - angleI, -90) : "";

  const refractedArc =
    angleR > 0
      ? isTIR
        ? buildArcPath(CX, CY, 38, -90, -90 + angleI)
        : buildArcPath(CX, CY, 38, 90 - angleR, 90)
      : "";

  const iLabel = {
    x: CX - 49 * Math.sin(iRad / 2),
    y: CY - 49 * Math.cos(iRad / 2) + 4,
  };

  const rLabel = isTIR
    ? {
        x: CX + 53 * Math.sin(iRad / 2),
        y: CY - 53 * Math.cos(iRad / 2) + 4,
      }
    : {
        x: CX + 53 * Math.sin(rRad / 2),
        y: CY + 53 * Math.cos(rRad / 2) + 4,
      };

  // GSAP continuous ray pulse scaled by exact relative phase speed v1 vs v2
  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const root = stageRef.current;
      if (!root) return;

      const dots = root.querySelectorAll<SVGCircleElement>(".lr-ray-dot");
      if (!dots.length) return;

      const v1 = 1 / pair.n1;
      const v2 = isTIR ? v1 : 1 / pair.n2;
      const t1 = 1 / v1;
      const t2 = 1 / v2;
      const tTot = t1 + t2;
      const sim = { t: 0 };

      const render = () => {
        dots.forEach((dot, idx) => {
          const p = (sim.t * 0.25 + idx * 0.25) % 1;
          const cur = p * tTot;
          let x: number;
          let y: number;
          let fill: string;

          if (cur <= t1) {
            const q = cur / t1;
            x = inStart.x + (CX - inStart.x) * q;
            y = inStart.y + (CY - inStart.y) * q;
            fill = pair.ray1Color;
          } else {
            const q = (cur - t1) / t2;
            x = CX + (outEnd.x - CX) * q;
            y = CY + (outEnd.y - CY) * q;
            fill = isTIR ? "#fb923c" : pair.ray2Color;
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
      dependencies: [pairId, angleI, isTIR, activeStep],
      revertOnUpdate: true,
    }
  );

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // Visual emphasis helpers (keep geometry exact, adjust opacity/strokeWidth only)
  const hiBoundary = focus === "boundary";
  const hiIncident = focus === "incident" || focus === "angleI";
  const hiPoint = focus === "point";
  const hiNormal = focus === "normal" || focus === "angleI" || focus === "snell";
  const hiRefracted = focus === "refracted" || focus === "snell";
  const hiAngleI = focus === "angleI" || focus === "snell";
  const hiAngleR = focus === "snell";

  return (
    <div
      data-laws-of-refraction-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: scrolling step cards */}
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
                    "font-mono text-[10px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.symbol}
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

      {/* Right column: sticky live protractor lab */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          {/* Header */}
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                লাইভ চাঁদা ল্যাব · আলোর প্রতিসরণের সূত্র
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

          {/* Controls: Medium pair pills + angle slider */}
          <div className="mb-2 space-y-1.5 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2 sm:mb-3 sm:space-y-2 sm:px-3">
            <div className="flex flex-wrap gap-1">
              {MEDIUM_PAIRS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPairId(m.id)}
                  className={cn(
                    "cursor-pointer rounded-md px-2 py-0.5 text-[10px] font-semibold transition-colors sm:text-[11px]",
                    pairId === m.id
                      ? "bg-accent text-white"
                      : "bg-surface text-muted hover:text-foreground"
                  )}
                >
                  {m.shortLabel}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="lr-angle-slider"
                className="shrink-0 text-[10.5px] font-semibold text-foreground sm:text-[11.5px]"
              >
                আপতন কোণ (i):{" "}
                <span className="font-mono text-accent">
                  {toBanglaDigits(angleI)}°
                </span>
              </label>
              <input
                id="lr-angle-slider"
                type="range"
                min={0}
                max={75}
                step={1}
                value={angleI}
                onChange={(e) => setAngleI(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-accent"
              />
            </div>
          </div>

          {/* SVG Protractor Stage */}
          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1 sm:p-2.5 md:p-3">
            <svg
              viewBox="0 0 470 244"
              className="h-auto w-full"
              role="img"
              aria-label="আলোর প্রতিসরণের সূত্র এবং স্নেলের সূত্রের লাইভ চাঁদা চিত্র"
            >
              <defs>
                <filter
                  id="lrGlow"
                  x="-60%"
                  y="-60%"
                  width="220%"
                  height="220%"
                >
                  <feGaussianBlur stdDeviation="2.4" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Medium 1 (Top) & Medium 2 (Bottom) */}
              <rect
                x="0"
                y="0"
                width="470"
                height={CY}
                fill={pair.m1Fill}
                fillOpacity="0.92"
              />
              <rect
                x="0"
                y={CY}
                width="470"
                height={244 - CY}
                fill={pair.m2Fill}
                fillOpacity="0.92"
              />

              {/* Medium labels */}
              <text
                x="14"
                y="22"
                fill={pair.m1LabelColor}
                fontSize="10.5"
                fontWeight="700"
              >
                ১ম মাধ্যম: {pair.m1Name}
              </text>
              <text
                x="14"
                y="230"
                fill={pair.m2LabelColor}
                fontSize="10.5"
                fontWeight="700"
              >
                ২য় মাধ্যম: {pair.m2Name}
              </text>

              {/* Circular protractor rings & ticks */}
              <circle
                cx={CX}
                cy={CY}
                r={PROTRACTOR_R}
                fill="none"
                stroke="#64748b"
                strokeOpacity="0.32"
                strokeWidth="1"
              />
              {TICKS.map((deg) => {
                const rad = degToRad(deg);
                const rIn = PROTRACTOR_R - 6;
                const rOut = PROTRACTOR_R + 2;
                const pts = [
                  [-1, -1],
                  [1, -1],
                  [-1, 1],
                  [1, 1],
                ];
                return (
                  <g key={deg}>
                    {pts.map(([sx, sy], i) => (
                      <line
                        key={i}
                        x1={(CX + sx * rIn * Math.sin(rad)).toFixed(1)}
                        y1={(CY + sy * rIn * Math.cos(rad)).toFixed(1)}
                        x2={(CX + sx * rOut * Math.sin(rad)).toFixed(1)}
                        y2={(CY + sy * rOut * Math.cos(rad)).toFixed(1)}
                        stroke="#94a3b8"
                        strokeOpacity="0.4"
                        strokeWidth="1"
                      />
                    ))}
                  </g>
                );
              })}

              {/* Interface / Boundary line XY */}
              <line
                x1="16"
                y1={CY}
                x2="454"
                y2={CY}
                stroke={hiBoundary ? "#38bdf8" : "#cbd5e1"}
                strokeWidth={hiBoundary ? "3.4" : "1.8"}
                strokeOpacity={hiBoundary ? "1" : "0.75"}
              />
              <text
                x="18"
                y={CY - 7}
                fill={hiBoundary ? "#7dd3fc" : "#94a3b8"}
                fontSize="10.5"
                fontWeight="700"
              >
                X
              </text>
              <text
                x="445"
                y={CY - 7}
                fill={hiBoundary ? "#7dd3fc" : "#94a3b8"}
                fontSize="10.5"
                fontWeight="700"
              >
                Y
              </text>

              {/* Normal line NN' */}
              <line
                x1={CX}
                y1="14"
                x2={CX}
                y2="232"
                stroke={hiNormal ? "#4ade80" : "#94a3b8"}
                strokeWidth={hiNormal ? "2.4" : "1.3"}
                strokeDasharray="5 4"
                strokeOpacity={hiNormal ? "1" : "0.7"}
              />
              <text
                x={CX + 6}
                y="24"
                fill={hiNormal ? "#86efac" : "#cbd5e1"}
                fontSize="11"
                fontWeight="700"
              >
                N
              </text>
              <text
                x={CX + 6}
                y="232"
                fill={hiNormal ? "#86efac" : "#cbd5e1"}
                fontSize="11"
                fontWeight="700"
              >
                N&apos;
              </text>

              {/* 90-degree square marker when normal is highlighted */}
              {hiNormal && (
                <path
                  d={`M ${CX} ${CY - 12} L ${CX + 12} ${CY - 12} L ${CX + 12} ${CY}`}
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="1.4"
                />
              )}

              {/* Faint dashed unbent path for visual reference */}
              {!isTIR && angleI > 0 && (
                <line
                  x1={CX}
                  y1={CY}
                  x2={straightEnd.x}
                  y2={straightEnd.y}
                  stroke="#94a3b8"
                  strokeDasharray="3 4"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                />
              )}

              {/* Angle arcs & labels */}
              {angleI > 0 && (
                <g opacity={hiAngleI ? "1" : "0.55"}>
                  <path
                    d={incidentArc}
                    fill="none"
                    stroke={pair.ray1Color}
                    strokeWidth={hiAngleI ? "2.4" : "1.5"}
                  />
                  <text
                    x={iLabel.x}
                    y={iLabel.y}
                    textAnchor="middle"
                    fill={pair.ray1Color}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    i={toBanglaDigits(angleI)}°
                  </text>
                </g>
              )}

              {angleR > 0 && (
                <g opacity={hiAngleR ? "1" : "0.6"}>
                  <path
                    d={refractedArc}
                    fill="none"
                    stroke={isTIR ? "#fb923c" : pair.ray2Color}
                    strokeWidth={hiAngleR ? "2.4" : "1.5"}
                  />
                  <text
                    x={rLabel.x}
                    y={rLabel.y}
                    textAnchor="middle"
                    fill={isTIR ? "#fdba74" : pair.ray2Color}
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {isTIR ? "r" : "r"}={toBanglaDigits(angleR.toFixed(1))}°
                  </text>
                </g>
              )}

              {/* Incident ray AO */}
              <line
                x1={inStart.x}
                y1={inStart.y}
                x2={CX}
                y2={CY}
                stroke={pair.ray1Color}
                strokeWidth={hiIncident ? "3.6" : "2.5"}
                strokeLinecap="round"
                strokeOpacity={hiIncident || focus === "snell" ? "1" : "0.82"}
              />
              <text
                x={inStart.x - 10}
                y={inStart.y + 4}
                textAnchor="middle"
                fill={pair.ray1Color}
                fontSize="11.5"
                fontWeight="700"
              >
                A
              </text>

              {/* Refracted (or TIR reflected) ray OB */}
              <line
                x1={CX}
                y1={CY}
                x2={outEnd.x}
                y2={outEnd.y}
                stroke={isTIR ? "#fb923c" : pair.ray2Color}
                strokeWidth={hiRefracted ? "3.6" : "2.5"}
                strokeLinecap="round"
                strokeOpacity={hiRefracted ? "1" : "0.82"}
              />
              <text
                x={outEnd.x + 11}
                y={outEnd.y + 4}
                textAnchor="middle"
                fill={isTIR ? "#fdba74" : pair.ray2Color}
                fontSize="11.5"
                fontWeight="700"
              >
                B
              </text>

              {/* Moving GSAP pulse dots */}
              {[0, 1, 2, 3].map((i) => (
                <circle
                  key={i}
                  className="lr-ray-dot"
                  r="3.8"
                  filter="url(#lrGlow)"
                />
              ))}

              {/* Incidence point O */}
              {hiPoint && (
                <circle
                  cx={CX}
                  cy={CY}
                  r="11"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="1.8"
                />
              )}
              <circle
                cx={CX}
                cy={CY}
                r={hiPoint ? "5.2" : "3.8"}
                fill={hiPoint ? "#f43f5e" : "#ffffff"}
              />
              <text
                x={CX - 14}
                y={CY + 16}
                fill={hiPoint ? "#fda4af" : "#e2e8f0"}
                fontSize="11"
                fontWeight="700"
              >
                O
              </text>

              {/* TIR badge */}
              {isTIR && (
                <g>
                  <rect
                    x="252"
                    y="150"
                    width="202"
                    height="38"
                    rx="8"
                    fill="#7c2d12"
                    fillOpacity="0.9"
                    stroke="#fb923c"
                    strokeWidth="1"
                  />
                  <text
                    x="353"
                    y="167"
                    textAnchor="middle"
                    fill="#ffedd5"
                    fontSize="10"
                    fontWeight="700"
                  >
                    সংকট কোণ ({toBanglaDigits(criticalDeg?.toFixed(1) ?? "")}°) অতিক্রম!
                  </text>
                  <text
                    x="353"
                    y="181"
                    textAnchor="middle"
                    fill="#fed7aa"
                    fontSize="9.3"
                  >
                    পূর্ণ অভ্যন্তরীণ প্রতিফলন ঘটেছে
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Live Snell's Law readout bar */}
          <div className="mt-2 rounded-xl border border-border bg-surface-muted/60 px-3 py-2 text-center font-mono text-[11px] text-foreground sm:mt-2.5 sm:text-[12px]">
            {angleI === 0 ? (
              <span>
                i = ০° হলে r = ০° — বেগ বদলায়, কিন্তু দিক বদলায় না (sin ০° = ০)
              </span>
            ) : isTIR ? (
              <span className="text-amber-600 dark:text-amber-400">
                sin i = {sinI.toFixed(3)} &gt; n₂/n₁ ({etaRatio.toFixed(2)}) →
                কোনো প্রতিসরণ নেই (পূর্ণ অভ্যন্তরীণ প্রতিফলন)
              </span>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
                <span>
                  sin {toBanglaDigits(angleI)}° / sin{" "}
                  {toBanglaDigits(angleR.toFixed(1))}° =
                </span>
                <span className="font-semibold text-accent">
                  {sinI.toFixed(3)} / {sinR.toFixed(3)} ={" "}
                  <strong>{etaRatio.toFixed(2)}</strong>
                </span>
                <span className="text-muted">(n₂/n₁ = ধ্রুবক)</span>
              </div>
            )}
          </div>

          <div className="mt-2 hidden rounded-xl bg-slate-50 px-3 py-2 text-center text-[11.5px] font-medium text-muted sm:block dark:bg-slate-800/60">
            {current.note}
          </div>
        </div>
      </div>
    </div>
  );
}
