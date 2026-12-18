"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const MASS = 2; // kg
const G = 9.8; // m/s^2
const MAX_H = 20; // m
const TOTAL_E = MASS * G * MAX_H; // 392 J
const TOTAL_T = Math.sqrt((2 * MAX_H) / G); // ~2.02 s

export function EnergyConservationLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [tNow, setTNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setTNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.5,
        onRepeat: () => {
          proxy.t = 0;
          setTNow(0);
        },
      });

      tl.to(proxy, {
        t: TOTAL_T,
        duration: 3.6,
        ease: "none",
        onUpdate: () => setTNow(proxy.t),
      });

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  const state = useMemo(() => {
    const t = Math.min(TOTAL_T, Math.max(0, tNow));
    const fallen = 0.5 * G * t * t;
    const h = Math.max(0, MAX_H - fallen);
    const v = G * t;
    const ep = MASS * G * h;
    const ek = 0.5 * MASS * v * v;
    const total = ep + ek;

    // Map h (20..0 m) -> SVG y (32..148)
    const ballY = 32 + ((MAX_H - h) / MAX_H) * 116;

    return { h, v, ep, ek, total, ballY };
  }, [tNow]);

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
    setTNow(0);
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
            GSAP অ্যানিমেশন · বিভব শক্তি বনাম গতিশক্তি (m = ২ kg, H = ২০ m)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            পড়ন্ত বস্তুর প্রতি মুহূর্তে মোট শক্তি (Eₚ + Eₖ = ৩৯২ J) ধ্রুব থাকে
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

      {/* Visual Stage */}
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        {/* Falling Ball SVG */}
        <svg
          viewBox="0 0 260 175"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="২০ মিটার উচ্চতা থেকে পড়ন্ত বলের বিভব ও গতিশক্তি পরিবর্তন"
        >
          <line x1={48} y1={32} x2={48} y2={156} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="3 3" />
          <text x={42} y={36} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.7}>২০ m</text>
          <text x={42} y={94} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.7}>১০ m</text>
          <text x={42} y={156} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.7}>০ m</text>

          {/* Ground */}
          <line x1={20} y1={158} x2={240} y2={158} stroke="currentColor" strokeOpacity={0.4} strokeWidth={2.5} />

          {/* Ball */}
          <g transform={`translate(135, ${state.ballY})`}>
            <circle r={11} fill="#2563eb" />
            <text x={18} y={4} fontSize={9.5} fontWeight="bold" fill="#2563eb">
              ২ kg
            </text>
          </g>
        </svg>

        {/* Live Energy Bars */}
        <div className="flex flex-col justify-center space-y-3 rounded-xl border border-border bg-surface-muted/40 p-3.5 text-xs">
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
              <span className="text-emerald-600 dark:text-emerald-400">মোট শক্তি (Eₚ + Eₖ)</span>
              <span className="font-mono font-bold">{toBanglaDigits(state.total.toFixed(0))} J</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-surface">
              <div className="h-full w-full bg-emerald-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
