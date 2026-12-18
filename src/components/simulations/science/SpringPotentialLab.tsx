"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

function buildSpringPath(startX: number, endX: number, midY: number, coils: number, amp: number): string {
  const len = endX - startX;
  const step = len / (coils * 2);
  let d = `M ${startX.toFixed(1)} ${midY}`;
  for (let i = 1; i < coils * 2; i++) {
    const x = startX + i * step;
    const y = midY + (i % 2 === 1 ? -amp : amp);
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  d += ` L ${endX.toFixed(1)} ${midY}`;
  return d;
}

export function SpringPotentialLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [k, setK] = useState(200); // N/m
  const [xComp, setXComp] = useState(0.5); // m
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const epMax = 0.5 * k * xComp * xComp; // max = 0.5 * 400 * 1 = 200 J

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
        duration: 4.2,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [k, xComp], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    // Wall at x=54, rest spring end at x=210, max compression shifts end left by compPx
    const wallX = 54;
    const restEndX = 210;
    const compPx = xComp * 85; // 0.2..1.0m -> 17..85px

    let springEndX = restEndX;
    let ballX = restEndX + 14;
    let curEp = 0;
    let workDone = 0;
    let status = "১. স্প্রিং সংকুচিত করা হচ্ছে → বিভব শক্তি জমা হচ্ছে!";

    if (prog < 0.36) {
      const t = prog / 0.36;
      springEndX = restEndX - t * compPx;
      ballX = springEndX + 14;
      curEp = epMax * t * t;
      status = `১. স্প্রিং চাপা হচ্ছে → ${toBanglaDigits(curEp.toFixed(0))} J বিভব শক্তি জমা হচ্ছে!`;
    } else if (prog < 0.5) {
      springEndX = restEndX - compPx;
      ballX = springEndX + 14;
      curEp = epMax;
      status = `২. সংকুচিত অবস্থায় Eₚ = ${toBanglaDigits(epMax.toFixed(0))} J বিভব শক্তি জমা আছে!`;
    } else if (prog < 0.65) {
      const t = (prog - 0.5) / (0.65 - 0.5);
      springEndX = restEndX - (1 - t) * compPx;
      ballX = springEndX + 14;
      curEp = epMax * (1 - t);
      workDone = epMax * t;
      status = "৩. ছেড়ে দেওয়ায় স্প্রিং বলটিকে সামনের দিকে ছুড়ে দিচ্ছে!";
    } else {
      const t = (prog - 0.65) / (1 - 0.65);
      const launchDist = (epMax / 200) * 240 + 40;
      springEndX = restEndX;
      ballX = restEndX + 14 + t * launchDist;
      curEp = 0;
      workDone = epMax;
      status = `৪. স্প্রিংয়ের বিভব শক্তি (${toBanglaDigits(epMax.toFixed(0))} J) বলকে ছুটিয়ে কাজ করল!`;
    }

    const springPath = buildSpringPath(wallX, springEndX, 95, 9, 14);

    return { springPath, springEndX, ballX, curEp, workDone, compressing: prog < 0.36, status };
  }, [prog, xComp, epMax]);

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
            GSAP অ্যানিমেশন · স্প্রিংয়ের বিভব শক্তি (Eₚ = ½kx²)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            স্প্রিং সংকুচিত করে কীভাবে বিভব শক্তি জমা হয় এবং বলকে ছুড়ে দেয়
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            Eₚ = {toBanglaDigits(epMax.toFixed(1))} J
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

      {/* Sliders */}
      <div className="grid gap-3 border-b border-border/70 bg-surface-muted/25 p-4 sm:grid-cols-2">
        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-blue-600 dark:text-blue-400">স্প্রিং ধ্রুবক (k)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(k)} N/m</span>
          </div>
          <input
            type="range"
            min={100}
            max={400}
            step={50}
            value={k}
            onChange={(e) => setK(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-amber-600 dark:text-amber-400">সংকোচন (x)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(xComp.toFixed(1))} m</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={1.0}
            step={0.1}
            value={xComp}
            onChange={(e) => setXComp(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </label>
      </div>

      {/* Stage */}
      <div className="space-y-2 p-4">
        <svg
          viewBox="0 0 560 150"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="স্প্রিং সংকুচিত করে বিভব শক্তি সঞ্চয় ও বল ছোড়ার অ্যানিমেশন"
        >
          <text x={280} y={22} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {state.status}
          </text>

          {/* Wall & Floor */}
          <rect x={40} y={55} width={14} height={66} rx={2} fill="#475569" />
          <line x1={40} y1={121} x2={526} y2={121} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2.5} />

          {/* Spring */}
          <path d={state.springPath} fill="none" stroke="#0284c7" strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={state.springEndX - 3} y={76} width={6} height={38} rx={1.5} fill="#0284c7" />

          {/* Ball */}
          <circle cx={state.ballX} cy={107} r={13} fill="#e11d48" />
        </svg>

        {/* Live Bars + Formula */}
        <div className="grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-amber-600 dark:text-amber-400">স্প্রিংয়ের বিভব শক্তি (Eₚ)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.curEp.toFixed(1))} J</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-amber-500 transition-all duration-75"
                style={{ width: `${(state.curEp / 200) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-emerald-600 dark:text-emerald-400">বলের ওপর কৃত কাজ (W)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.workDone.toFixed(1))} J</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${(state.workDone / 200) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">গাণিতিক হিসাব: </span>
          <span className="font-mono text-accent">
            Eₚ = ½ × {toBanglaDigits(k)} × ({toBanglaDigits(xComp.toFixed(1))})² = <strong>{toBanglaDigits(epMax.toFixed(1))} J</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
