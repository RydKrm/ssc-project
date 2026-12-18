"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function KineticEnergyLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [mass, setMass] = useState(2); // kg
  const [vel, setVel] = useState(8); // m/s
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const ek = 0.5 * mass * vel * vel;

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
    { scope: containerRef, dependencies: [mass, vel], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    // 0..0.25: force pushes ball from rest -> gains velocity v & Ek
    // 0.25..0.60: ball travels to hit wooden block at x=310
    // 0.60..1.0: ball transfers Ek to push block (distance proportional to Ek, clamped to track)
    const hitTime = 0.6;
    const maxPushPx = Math.min(180, (ek / 720) * 180 + 18);

    let ballX = 72;
    let blockX = 324;
    let curEk = 0;
    let workDone = 0;
    let status = "১. স্থির বস্তুতে বল দিয়ে কাজ করা হচ্ছে → গতিশক্তি জমা হচ্ছে!";

    if (prog < 0.25) {
      const t = prog / 0.25;
      ballX = 72 + t * t * 44;
      curEk = ek * t;
      status = `১. স্থির বলে কাজ (W = Fs) করায় গতিশক্তি ${toBanglaDigits(curEk.toFixed(0))} J জমা হচ্ছে!`;
    } else if (prog < hitTime) {
      const t = (prog - 0.25) / (hitTime - 0.25);
      ballX = 116 + t * 184; // reaches 300 (touching block at 324 - 24)
      curEk = ek;
      status = `২. বলটি ${toBanglaDigits(vel)} m/s বেগে ও ${toBanglaDigits(ek.toFixed(0))} J গতিশক্তি নিয়ে ছুটছে!`;
    } else {
      const t = Math.min(1, (prog - hitTime) / (1 - hitTime));
      const easeOut = 1 - Math.pow(1 - t, 1.5);
      const push = easeOut * maxPushPx;
      ballX = 300 + push;
      blockX = 324 + push;
      curEk = ek * (1 - easeOut);
      workDone = ek * easeOut;
      status = `৩. গতিশক্তি ব্যয় হয়ে ব্লকে ${toBanglaDigits(workDone.toFixed(0))} J কাজ করছে!`;
    }

    const radius = 12 + mass * 0.8;

    return {
      ballX,
      blockX,
      radius,
      curEk,
      workDone,
      pushing: prog < 0.25,
      hit: prog >= hitTime,
      status,
    };
  }, [prog, mass, vel, ek]);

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
            GSAP অ্যানিমেশন · গতিশক্তি (Eₖ = ½mv²)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            কাজ থেকে কীভাবে গতিশক্তি আসে এবং গতিশক্তি কীভাবে কাজ করে
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            Eₖ = {toBanglaDigits(ek.toFixed(0))} J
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
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">বস্তুর বেগ (v)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(vel)} m/s</span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            step={1}
            value={vel}
            onChange={(e) => setVel(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>
      </div>

      {/* Stage */}
      <div className="space-y-2 p-4">
        <svg
          viewBox="0 0 560 155"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="গতিশক্তি অর্জন ও কাঠের ব্লকে কাজ করার অ্যানিমেশন"
        >
          <text x={280} y={22} textAnchor="middle" fontSize={10.8} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {state.status}
          </text>

          {/* Floor */}
          <line x1={32} y1={122} x2={530} y2={122} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2.5} />

          {/* Initial push arrow */}
          {state.pushing ? (
            <g transform="translate(36, 98)">
              <line x1={0} y1={0} x2={34} y2={0} stroke="#10b981" strokeWidth={3} />
              <polygon points="34,-5 42,0 34,5" fill="#10b981" />
              <text x={18} y={-8} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#059669">
                কাজ (W)
              </text>
            </g>
          ) : null}

          {/* Moving Ball */}
          <g transform={`translate(${state.ballX}, ${122 - state.radius})`}>
            <circle r={state.radius} fill="#2563eb" />
            <text y={3.5} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff">
              {toBanglaDigits(mass)}kg
            </text>
            <text y={-state.radius - 8} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
              Eₖ = {toBanglaDigits(state.curEk.toFixed(0))} J
            </text>
          </g>

          {/* Wooden Target Block */}
          <g transform={`translate(${state.blockX}, 84)`}>
            <rect x={0} y={0} width={38} height={38} rx={4} fill="#b45309" stroke="#78350f" strokeWidth={1.5} />
            <text x={19} y={22} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff">
              ব্লক
            </text>
          </g>
        </svg>

        {/* Live Energy & Work Bars + Formula Readout */}
        <div className="grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-blue-600 dark:text-blue-400">বলের গতিশক্তি (Eₖ)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.curEk.toFixed(0))} J</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-blue-600 transition-all duration-75"
                style={{ width: `${(state.curEk / 720) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-emerald-600 dark:text-emerald-400">ব্লকের ওপর কৃত কাজ (W)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(state.workDone.toFixed(0))} J</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${(state.workDone / 720) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">গাণিতিক হিসাব: </span>
          <span className="font-mono text-accent">
            Eₖ = ½ × {toBanglaDigits(mass)} × ({toBanglaDigits(vel)})² = <strong>{toBanglaDigits(ek.toFixed(0))} J</strong>
          </span>
          <span className="ml-2 text-muted">
            (ভর ও বেগ বদলালেই Eₖ ও ব্লকের সরণ সাথে সাথে বদলায়!)
          </span>
        </div>
      </div>
    </div>
  );
}
