"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const G = 9.8;

export function PotentialEnergyLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [mass, setMass] = useState(4); // kg
  const [height, setHeight] = useState(10); // m
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const epMax = mass * G * height; // max = 10 * 9.8 * 15 = 1470 J

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.5,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 4.5,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [mass, height], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    // 0..0.38: lifting mass from ground (y=130) to height h (liftPx up)
    // 0.38..0.52: holding at height h (stored Ep = mgh)
    // 0.52..0.82: dropping onto nail at y=130
    // 0.82..1.0: driving nail down proportional to Ep
    const groundY = 136;
    const maxLiftPx = 92;
    const liftPx = (height / 15) * maxLiftPx;
    const topY = groundY - liftPx;
    const maxNailPush = Math.min(26, (epMax / 1470) * 24 + 4);

    let blockY = groundY;
    let nailPush = 0;
    let curEp = 0;
    let workDone = 0;
    let status = "১. অভিকর্ষের বিপরীতে ওপরে তোলা হচ্ছে → বিভব শক্তি জমা হচ্ছে!";

    if (prog < 0.38) {
      const t = prog / 0.38;
      blockY = groundY - t * liftPx;
      curEp = epMax * t;
      status = `১. ওপরে তুলে কাজ (W = mgh) করায় ${toBanglaDigits(curEp.toFixed(0))} J বিভব শক্তি জমা হচ্ছে!`;
    } else if (prog < 0.52) {
      blockY = topY;
      curEp = epMax;
      status = `২. ${toBanglaDigits(height)} m উচ্চতায় মোট বিভব শক্তি Eₚ = ${toBanglaDigits(epMax.toFixed(0))} J জমা আছে!`;
    } else if (prog < 0.82) {
      const t = (prog - 0.52) / (0.82 - 0.52);
      blockY = topY + t * t * (groundY - topY);
      curEp = epMax * (1 - t * t);
      status = "৩. ছেড়ে দেওয়ায় জমা বিভব শক্তি কাজে রূপান্তরিত হচ্ছে!";
    } else {
      const t = Math.min(1, (prog - 0.82) / 0.18);
      nailPush = t * maxNailPush;
      blockY = groundY + nailPush;
      curEp = 0;
      workDone = epMax * t;
      status = `৪. বিভব শক্তি ব্যয় হয়ে খুঁটি পুঁতে ${toBanglaDigits(workDone.toFixed(0))} J কাজ সম্পন্ন হলো!`;
    }

    return { blockY, nailPush, curEp, workDone, lifting: prog < 0.38, status };
  }, [prog, height, epMax]);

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
            GSAP অ্যানিমেশন · বিভব শক্তি (Eₚ = mgh)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            উচ্চতায় তুলে কীভাবে বিভব শক্তি জমা হয় ও তা দিয়ে কীভাবে কাজ হয়
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            Eₚ = {toBanglaDigits(epMax.toFixed(0))} J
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
            <span className="font-semibold text-blue-600 dark:text-blue-400">বস্তুর ভর (m)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(mass)} kg</span>
          </div>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-amber-600 dark:text-amber-400">উচ্চতা (h)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(height)} m</span>
          </div>
          <input
            type="range"
            min={2}
            max={15}
            step={1}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </label>
      </div>

      {/* Stage */}
      <div className="space-y-2 p-4">
        <svg
          viewBox="0 0 560 185"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="বিভব শক্তি সঞ্চয় ও খুঁটি পোঁতার কাজ করার অ্যানিমেশন"
        >
          <text x={280} y={20} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {state.status}
          </text>

          {/* Ground */}
          <rect x={40} y={160} width={480} height={18} rx={3} fill="#78350f" fillOpacity={0.22} />
          <line x1={40} y1={160} x2={520} y2={160} stroke="currentColor" strokeOpacity={0.4} strokeWidth={2.5} />

          {/* Nail / Stake */}
          <g transform={`translate(280, ${136 + state.nailPush})`}>
            <rect x={-10} y={0} width={20} height={4} rx={1} fill="#475569" />
            <rect x={-3} y={4} width={6} height={24} fill="#64748b" />
          </g>

          {/* Lifting rope / arrow */}
          {state.lifting ? (
            <g transform={`translate(280, ${state.blockY - 26})`}>
              <line x1={0} y1={10} x2={0} y2={-14} stroke="#10b981" strokeWidth={2.8} />
              <polygon points="-4,-14 0,-21 4,-14" fill="#10b981" />
              <text x={38} y={-2} fontSize={9} fontWeight="bold" fill="#059669">
                উপরে তোলার কাজ
              </text>
            </g>
          ) : null}

          {/* Heavy Block */}
          <g transform={`translate(280, ${state.blockY - 14})`}>
            <rect x={-26} y={-14} width={52} height={28} rx={4} fill="#2563eb" />
            <text y={4} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#fff">
              {toBanglaDigits(mass)} kg
            </text>
            <text x={36} y={4} fontSize={9.5} fontWeight="bold" fill="#d97706">
              Eₚ = {toBanglaDigits(state.curEp.toFixed(0))} J
            </text>
          </g>
        </svg>

        {/* Live Bars + Formula */}
        <div className="grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-amber-600 dark:text-amber-400">জমা বিভব শক্তি (Eₚ)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.curEp.toFixed(0))} J</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-amber-500 transition-all duration-75"
                style={{ width: `${(state.curEp / 1470) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-emerald-600 dark:text-emerald-400">খুঁটিতে কৃত কাজ (W)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.workDone.toFixed(0))} J</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${(state.workDone / 1470) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">গাণিতিক হিসাব: </span>
          <span className="font-mono text-accent">
            Eₚ = {toBanglaDigits(mass)} × ৯.৮ × {toBanglaDigits(height)} = <strong>{toBanglaDigits(epMax.toFixed(0))} J</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
