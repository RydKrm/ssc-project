"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const G = 9.8;
const MAX_T_GALILEO = 2.0; // seconds for tube drop
const MAX_T_STOBES = 3.0; // seconds for 1s, 2s, 3s markers

export function FallingBodiesAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [mode, setMode] = useState<"vacuum" | "laws">("vacuum");
  const [hasAir, setHasAir] = useState(true);
  const [tNow, setTNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const dur = mode === "vacuum" ? MAX_T_GALILEO : MAX_T_STOBES;
      const proxy = { t: 0 };
      setTNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.25,
        onRepeat: () => {
          proxy.t = 0;
          setTNow(0);
        },
      });

      tl.to(proxy, {
        t: dur,
        duration: mode === "vacuum" ? 2.6 : 3.8,
        ease: "none",
        onUpdate: () => setTNow(proxy.t),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [mode, hasAir], revertOnUpdate: true }
  );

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

  // Mode 1: Stone vs Feather coordinates (top y=40, bottom y=215)
  const tubeTop = 42;
  const tubeBot = 212;
  const tubeSpan = tubeBot - tubeTop;
  const maxDropH = 0.5 * G * MAX_T_GALILEO * MAX_T_GALILEO; // 19.6 m
  const stoneDrop = Math.min(1, (0.5 * G * tNow * tNow) / maxDropH);
  const stoneY = tubeTop + stoneDrop * tubeSpan;

  // In air: feather falls much slower with gentle sway; in vacuum: exact same as stone
  const featherDrop = hasAir
    ? Math.min(1, tNow / (MAX_T_GALILEO * 1.45))
    : stoneDrop;
  const featherY = tubeTop + featherDrop * tubeSpan;
  const featherSwayX = hasAir && featherDrop < 0.99 ? Math.sin(tNow * 6) * 8 : 0;

  // Mode 2: 1s, 2s, 3s strobe positions (h = 1/2 g t^2, max at 3s = 44.1m)
  const maxH3 = 0.5 * G * MAX_T_STOBES * MAX_T_STOBES; // 44.1 m
  const curH = 0.5 * G * tNow * tNow;
  const curV = G * tNow;
  const lawTop = 30;
  const lawBot = 218;
  const toLawY = (h: number) => lawTop + (h / maxH3) * (lawBot - lawTop);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP সিমুলেশন · পড়ন্ত বস্তুর সূত্র
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {mode === "vacuum"
              ? "গ্যালিলিওর পরীক্ষা: পাথর বনাম পালক"
              : "বেগ (v ∝ t) ও অতিক্রান্ত দূরত্বের (h ∝ t²) অনুপাত"}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            t = {toBanglaDigits(tNow.toFixed(1))}s
            {mode === "laws"
              ? ` · v = ${toBanglaDigits(curV.toFixed(1))} m/s · h = ${toBanglaDigits(curH.toFixed(1))} m`
              : ""}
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

      {/* Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2.5">
        <div className="inline-flex rounded-xl border border-border bg-surface-muted/60 p-1 text-xs">
          <button
            type="button"
            onClick={() => setMode("vacuum")}
            className={cn(
              "rounded-lg px-3 py-1 font-medium transition-colors",
              mode === "vacuum"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            ১. পাথর বনাম পালক (১ম সূত্র)
          </button>
          <button
            type="button"
            onClick={() => setMode("laws")}
            className={cn(
              "rounded-lg px-3 py-1 font-medium transition-colors",
              mode === "laws"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            ২. v ∝ t ও h ∝ t² (২য় ও ৩য় সূত্র)
          </button>
        </div>

        {mode === "vacuum" ? (
          <div className="inline-flex rounded-xl border border-border bg-surface-muted/60 p-1 text-xs">
            <button
              type="button"
              onClick={() => setHasAir(true)}
              className={cn(
                "rounded-lg px-2.5 py-1 font-medium transition-colors",
                hasAir
                  ? "bg-amber-500 text-white"
                  : "text-muted hover:text-foreground"
              )}
            >
              বাতাস আছে
            </button>
            <button
              type="button"
              onClick={() => setHasAir(false)}
              className={cn(
                "rounded-lg px-2.5 py-1 font-medium transition-colors",
                !hasAir
                  ? "bg-emerald-600 text-white"
                  : "text-muted hover:text-foreground"
              )}
            >
              শূন্যস্থান (Vacuum)
            </button>
          </div>
        ) : null}
      </div>

      {/* Stage */}
      <div className="p-4">
        {mode === "vacuum" ? (
          <svg
            viewBox="0 0 600 245"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="বাতাস ও শূন্যস্থানে পাথর ও পালকের পতন অ্যানিমেশন"
          >
            {/* Left Tube: Heavy Stone */}
            <rect
              x={145}
              y={26}
              width={90}
              height={202}
              rx={12}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.3}
              strokeWidth={2}
            />
            <text x={190} y={18} textAnchor="middle" fontSize={10.5} fill="currentColor" fontWeight={700}>
              ভারী পাথর (৫ kg)
            </text>
            <circle cx={190} cy={stoneY} r={11} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />

            {/* Right Tube: Feather */}
            <rect
              x={365}
              y={26}
              width={90}
              height={202}
              rx={12}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.3}
              strokeWidth={2}
            />
            <text x={410} y={18} textAnchor="middle" fontSize={10.5} fill="currentColor" fontWeight={700}>
              হালকা পালক (০.০১ kg)
            </text>

            {/* Feather icon */}
            <g transform={`translate(${410 + featherSwayX}, ${featherY}) rotate(-20)`}>
              <path
                d="M -10 2 Q 0 -10 12 -4 Q 4 6 -10 2 Z"
                fill="#10b981"
                fillOpacity={0.85}
                stroke="#059669"
                strokeWidth={1.2}
              />
              <line x1={-12} y1={4} x2={10} y2={-4} stroke="#ffffff" strokeWidth={1.2} />
            </g>

            {/* Status banner */}
            <text
              x={300}
              y={240}
              textAnchor="middle"
              fontSize={11}
              fill={hasAir ? "#d97706" : "#059669"}
              fontWeight={700}
            >
              {hasAir
                ? "বাতাসের বাধার কারণে পালকটি দেরিতে পড়ছে!"
                : "শূন্যস্থানে বাতাস নেই — পাথর ও পালক ঠিক একসাথেই পড়ছে (১ম সূত্র)!"}
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 600 245"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="পড়ন্ত বস্তুর ২য় ও ৩য় সূত্র: v সমানুপাতিক t এবং h সমানুপাতিক t²"
          >
            {/* Vertical Drop Ruler */}
            <line
              x1={120}
              y1={lawTop}
              x2={120}
              y2={lawBot}
              stroke="currentColor"
              strokeOpacity={0.3}
              strokeWidth={2}
            />

            {/* Strobe markers at t = 0, 1, 2, 3s */}
            {[0, 1, 2, 3].map((sec) => {
              const h = 0.5 * G * sec * sec;
              const v = G * sec;
              const py = toLawY(h);
              const reached = tNow >= sec - 0.02;
              return (
                <g key={sec} opacity={reached ? 1 : 0.25}>
                  <line
                    x1={110}
                    y1={py}
                    x2={330}
                    y2={py}
                    stroke={reached ? "#2563eb" : "currentColor"}
                    strokeOpacity={0.28}
                    strokeDasharray="4 3"
                  />
                  <circle cx={120} cy={py} r={4.5} fill={reached ? "#2563eb" : "#64748b"} />
                  <text x={102} y={py + 3} textAnchor="end" fontSize={10} fill="currentColor" fontWeight={700}>
                    t={toBanglaDigits(sec)}s
                  </text>
                  <text x={342} y={py + 3} fontSize={10} fill="currentColor" fontWeight={600}>
                    h = {toBanglaDigits(h.toFixed(1))} m ({toBanglaDigits(sec * sec)}×) · v ={" "}
                    {toBanglaDigits(v.toFixed(1))} m/s
                  </text>
                </g>
              );
            })}

            {/* Falling Ball */}
            <circle
              cx={120}
              cy={toLawY(curH)}
              r={9}
              fill="#2563eb"
              stroke="#ffffff"
              strokeWidth={2}
            />
          </svg>
        )}
      </div>
    </div>
  );
}
