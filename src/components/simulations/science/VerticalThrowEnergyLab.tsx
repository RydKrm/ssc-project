"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const MASS = 2; // kg
const G = 9.8; // m/s^2
const U0 = 14; // m/s -> H_max = 14^2 / (2*9.8) = 10 m, E_total = 196 J
const MAX_H = 10; // m
const TOTAL_E = 196; // J

export function VerticalThrowEnergyLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.8,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 10.5,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  const state = useMemo(() => {
    // Phases:
    // 0.00..0.16: Ball resting on ground (h=0, v=0, Ek=0, Ep=0)
    // 0.16..0.24: Launch! Hand gives kinetic energy -> v=14 m/s, Ek=196 J
    // 0.24..0.54: Rising up (0 -> 10 m): Ek decreases 196 -> 0, Ep increases 0 -> 196
    // 0.54..0.68: Pause at peak (h=10 m, v=0, Ek=0, Ep=196 J)
    // 0.68..0.98: Falling down (10 -> 0 m): Ep decreases 196 -> 0, Ek increases 0 -> 196
    // 0.98..1.00: Back at ground
    let h = 0;
    let v = 0;
    let ek = 0;
    let ep = 0;
    let launching = false;
    let atPeak = false;
    let status = "ধাপ ১: বলটি মাটিতে স্থির আছে (v = ০, Eₖ = ০, Eₚ = ০)";

    if (prog < 0.16) {
      h = 0;
      v = 0;
      ek = 0;
      ep = 0;
      status = "ধাপ ১: বলটি মাটিতে স্থির আছে (বেগ = ০, গতিশক্তি = ০, বিভব শক্তি = ০)";
    } else if (prog < 0.24) {
      const t = (prog - 0.16) / 0.08;
      launching = true;
      h = 0;
      v = U0 * t;
      ek = 0.5 * MASS * v * v;
      ep = 0;
      status = `ধাপ ২: বলটিকে উপরের দিকে নিক্ষেপ করা হলো → গতিশক্তি ${toBanglaDigits(ek.toFixed(0))} J পেল!`;
    } else if (prog < 0.54) {
      const f = (prog - 0.24) / (0.54 - 0.24); // 0..1 normalized time up
      // Exact kinematics: h = H * (2f - f^2), v = U0 * (1 - f)
      h = MAX_H * (2 * f - f * f);
      v = U0 * (1 - f);
      ep = MASS * G * h;
      ek = TOTAL_E - ep;
      status = "ধাপ ৩ (উপরে উঠছে): গতিশক্তি (Eₖ) কমছে, বিভব শক্তি (Eₚ) বাড়ছে!";
    } else if (prog < 0.68) {
      h = MAX_H;
      v = 0;
      ek = 0;
      ep = TOTAL_E;
      atPeak = true;
      status = "ধাপ ৪ (সর্বোচ্চ উচ্চতা ১০ m): গতিশক্তি শূন্য (০ J), বিভব শক্তি সর্বোচ্চ (১৯৬ J)!";
    } else {
      const f = Math.min(1, (prog - 0.68) / (0.98 - 0.68)); // 0..1 normalized time down
      // Exact kinematics: h = H * (1 - f^2), v = U0 * f
      h = MAX_H * (1 - f * f);
      v = U0 * f;
      ep = MASS * G * h;
      ek = TOTAL_E - ep;
      status = "ধাপ ৫ (নিচে পড়ছে): বিভব শক্তি (Eₚ) কমে আবার গতিশক্তিতে (Eₖ) রূপান্তরিত হচ্ছে!";
    }

    const total = ek + ep;
    const ballY = 152 - (h / MAX_H) * 114; // 152 at ground, 38 at peak
    const isGoingUp = prog >= 0.24 && prog < 0.54;
    const isGoingDown = prog >= 0.68;

    return { h, v, ek, ep, total, ballY, launching, atPeak, isGoingUp, isGoingDown, status };
  }, [prog]);

  function togglePlay() {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    } else {
      tl.pause();
      setIsPlaying(false);
    }
  }

  function replay() {
    const tl = tlRef.current;
    if (!tl) return;
    setProg(0);
    tl.restart();
    setIsPlaying(true);
  }

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · উপরে নিক্ষিপ্ত বস্তু (m = ২ kg, u = ১৪ m/s)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            উপরে নিক্ষেপ করলে গতিশক্তি ও বিভব শক্তির রূপান্তর
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            h = {toBanglaDigits(state.h.toFixed(1))} m · v = {toBanglaDigits(state.v.toFixed(1))} m/s
          </span>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="আবার দেখান"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live Phase Banner */}
      <div className="border-b border-border/60 bg-surface-muted/30 px-4 py-2 text-xs font-semibold text-foreground">
        {state.status}
      </div>

      {/* Stage */}
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        {/* Ball Motion SVG */}
        <svg
          viewBox="0 0 280 180"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="উপরে নিক্ষিপ্ত বলের গতিশক্তি ও বিভব শক্তি পরিবর্তনের অ্যানিমেশন"
        >
          {/* Height Scale */}
          <line x1={34} y1={38} x2={34} y2={156} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="3 3" />
          <text x={29} y={42} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>১০ m</text>
          <text x={29} y={98} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>৫ m</text>
          <text x={29} y={155} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>০ m</text>

          {/* Peak dashed marker */}
          <line x1={44} y1={38} x2={256} y2={38} stroke="#f59e0b" strokeOpacity={0.35} strokeDasharray="4 3" />

          {/* Ground */}
          <line x1={18} y1={164} x2={262} y2={164} stroke="currentColor" strokeOpacity={0.4} strokeWidth={2.5} />

          {/* Launch arrow */}
          {state.launching ? (
            <g transform="translate(150, 134)">
              <line x1={0} y1={0} x2={0} y2={-28} stroke="#10b981" strokeWidth={3} />
              <polygon points="-4,-28 0,-36 4,-28" fill="#10b981" />
              <text x={14} y={-14} fontSize={9} fontWeight="bold" fill="#059669">
                নিক্ষেপ!
              </text>
            </g>
          ) : null}

          {/* Peak badge */}
          {state.atPeak ? (
            <text x={150} y={20} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#d97706">
              সর্বোচ্চ উচ্চতা (Eₖ = ০, Eₚ = ১৯৬ J)
            </text>
          ) : null}

          {/* Ball with Left (Kinetic Energy), Right (Potential Energy), Upward Throw Velocity, and Downward Gravity g */}
          <g transform={`translate(150, ${state.ballY})`}>
            {/* Upward Velocity Vector when rising */}
            {(state.launching || state.isGoingUp) && state.v > 0.4 ? (
              <g>
                <line
                  x1={0}
                  y1={-12}
                  x2={0}
                  y2={-16 - (state.v / U0) * 22}
                  stroke="#10b981"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
                <polygon
                  points={`-3.5,${-16 - (state.v / U0) * 22} 0,${-22 - (state.v / U0) * 22} 3.5,${-16 - (state.v / U0) * 22}`}
                  fill="#10b981"
                />
                <text x={8} y={-18 - (state.v / U0) * 14} fontSize={8} fontWeight="bold" fill="#059669">
                  নিক্ষেপের বেগ v ↑ ({toBanglaDigits(state.v.toFixed(1))})
                </text>
              </g>
            ) : null}

            {/* Downward Gravitational Acceleration Vector (g = 9.8 m/s²) when falling */}
            {state.isGoingDown ? (
              <g>
                <line
                  x1={0}
                  y1={12}
                  x2={0}
                  y2={34}
                  stroke="#e11d48"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
                <polygon
                  points="-3.5,34 0,40 3.5,34"
                  fill="#e11d48"
                />
                <text x={8} y={29} fontSize={8} fontWeight="bold" fill="#e11d48">
                  অভিকর্ষজ ত্বরণ g = ৯.৮ ↓
                </text>
              </g>
            ) : null}

            <circle r={11} fill={state.atPeak ? "#f59e0b" : "#2563eb"} />
            <text y={3.5} textAnchor="middle" fontSize={8} fontWeight="bold" fill="#fff">
              ২kg
            </text>

            {/* Left side: Kinetic Energy */}
            <text x={-16} y={-2} textAnchor="end" fontSize={8.5} fontWeight="bold" fill="#2563eb">
              গতিশক্তি
            </text>
            <text x={-16} y={9} textAnchor="end" fontSize={9} fontWeight="bold" fill="#2563eb">
              {toBanglaDigits(state.ek.toFixed(0))} J
            </text>

            {/* Right side: Potential Energy */}
            <text x={16} y={-2} textAnchor="start" fontSize={8.5} fontWeight="bold" fill="#d97706">
              বিভব শক্তি
            </text>
            <text x={16} y={9} textAnchor="start" fontSize={9} fontWeight="bold" fill="#d97706">
              {toBanglaDigits(state.ep.toFixed(0))} J
            </text>
          </g>
        </svg>

        {/* Live Energy Bars */}
        <div className="flex flex-col justify-center space-y-3 rounded-xl border border-border bg-surface-muted/40 p-3.5 text-xs">
          <div>
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-blue-600 dark:text-blue-400">গতিশক্তি (Eₖ = ½mv²)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.ek.toFixed(0))} J</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-blue-600 transition-all duration-75"
                style={{ width: `${(state.ek / TOTAL_E) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-amber-600 dark:text-amber-400">বিভব শক্তি (Eₚ = mgh)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.ep.toFixed(0))} J</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-amber-500 transition-all duration-75"
                style={{ width: `${(state.ep / TOTAL_E) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-emerald-600 dark:text-emerald-400">মোট যান্ত্রিক শক্তি (Eₖ + Eₚ)</span>
              <span className="font-mono font-bold">{toBanglaDigits(state.total.toFixed(0))} J</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${(state.total / TOTAL_E) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
