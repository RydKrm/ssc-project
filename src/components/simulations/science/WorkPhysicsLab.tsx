"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const ANGLES = [0, 30, 60, 90, 180] as const;

export function WorkPhysicsLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [force, setForce] = useState(20); // N
  const [dist, setDist] = useState(5); // m
  const [angle, setAngle] = useState<number>(0); // deg
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.4,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 3.8,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [force, dist, angle], revertOnUpdate: true }
  );

  const physics = useMemo(() => {
    const rad = (angle * Math.PI) / 180;
    const cosVal = Math.cos(rad);
    const work = force * dist * cosVal;
    const curS = prog * dist;
    const curW = force * curS * cosVal;

    let kind: "positive" | "zero" | "negative" = "positive";
    if (Math.abs(work) < 0.01) kind = "zero";
    else if (work < 0) kind = "negative";

    return { cosVal, work, curS, curW, kind };
  }, [force, dist, angle, prog]);

  const startX = 110;
  const maxPx = 320;
  const boxX = startX + (dist / 10) * prog * maxPx;

  // Force arrow vector from box center
  const arrowLen = 34 + (force / 50) * 44;
  const rad = (angle * Math.PI) / 180;
  const fx = Math.cos(rad) * arrowLen;
  const fy = -Math.sin(rad) * arrowLen; // SVG y is downward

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
            GSAP অ্যানিমেশন · কাজের সূত্র (W = F·s·cosθ)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বল (F), সরণ (s) এবং কোণ (θ) বদলে কাজ পরীক্ষা করুন
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold",
              physics.kind === "positive"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : physics.kind === "negative"
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  : "border-border bg-surface text-muted"
            )}
          >
            W = {toBanglaDigits(physics.curW.toFixed(0))} J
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

      {/* Controls */}
      <div className="grid gap-3 border-b border-border/70 bg-surface-muted/25 p-4 sm:grid-cols-3">
        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-blue-600 dark:text-blue-400">প্রযুক্ত বল (F)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(force)} N</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={5}
            value={force}
            onChange={(e) => setForce(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">সরণ (s)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(dist)} m</span>
          </div>
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={dist}
            onChange={(e) => setDist(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>

        <div className="rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1.5 font-semibold text-amber-600 dark:text-amber-400">
            বল ও সরণের মধ্যবর্তী কোণ (θ)
          </div>
          <div className="flex flex-wrap gap-1">
            {ANGLES.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAngle(a)}
                className={cn(
                  "rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors",
                  angle === a
                    ? "border-accent bg-accent/10 font-semibold text-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                {toBanglaDigits(a)}°
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stage */}
      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 160"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="বল ও সরণের কোণ অনুযায়ী কাজের অ্যানিমেশন"
        >
          {/* Status */}
          <text x={280} y={22} textAnchor="middle" fontSize={10.8} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {dist === 0
              ? "সরণ s = ০ m → যত বলই দাও, কাজ W = ০ J!"
              : angle === 90
                ? "বল ও সরণ লম্ব (θ = ৯০°, cos৯০° = ০) → কাজ W = ০ J!"
                : angle === 180
                  ? "বলের বিপরীত দিকে সরণ (θ = ১৮০°, cos১৮০° = −১) → ঋণাত্মক কাজ!"
                  : `ধনাত্মক কাজ: W = ${toBanglaDigits(force)} × ${toBanglaDigits(dist)} × cos(${toBanglaDigits(angle)}°) = ${toBanglaDigits(physics.work.toFixed(1))} J`}
          </text>

          {/* Floor */}
          <line x1={36} y1={126} x2={524} y2={126} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2.5} />

          {/* Displacement path */}
          {dist > 0 ? (
            <>
              <line x1={startX} y1={138} x2={boxX} y2={138} stroke="#10b981" strokeWidth={2.5} />
              <text x={(startX + boxX) / 2} y={152} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#059669">
                s = {toBanglaDigits(physics.curS.toFixed(1))} m
              </text>
            </>
          ) : null}

          {/* Box */}
          <g transform={`translate(${boxX}, 102)`}>
            <rect x={-24} y={-22} width={48} height={44} rx={5} fill="#2563eb" />
            <text y={4} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#fff">
              বস্তু
            </text>

            {/* Force Vector Arrow */}
            <line x1={0} y1={-4} x2={fx} y2={-4 + fy} stroke="#e11d48" strokeWidth={3} strokeLinecap="round" />
            <circle cx={fx} cy={-4 + fy} r={4} fill="#e11d48" />
            <text
              x={fx * 1.12}
              y={-12 + fy * 1.12}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill="#e11d48"
            >
              F ({toBanglaDigits(force)} N)
            </text>
          </g>
        </svg>

        {/* Bottom formula strip */}
        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">মোট কাজ (W = F·s·cosθ): </span>
          <span className="font-mono text-accent">
            {toBanglaDigits(force)} × {toBanglaDigits(dist)} × ({toBanglaDigits(physics.cosVal.toFixed(2))}) ={" "}
            <strong>{toBanglaDigits(physics.work.toFixed(1))} J</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
