"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function InteractiveCollisionLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [m1, setM1] = useState(2);
  const [m2, setM2] = useState(4);
  const [u1, setU1] = useState(10);
  const [u2, setU2] = useState(-2);
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const physics = useMemo(() => {
    const willCollide = u1 > u2;
    const v1 = willCollide ? ((m1 - m2) * u1 + 2 * m2 * u2) / (m1 + m2) : u1;
    const v2 = willCollide ? ((m2 - m1) * u2 + 2 * m1 * u1) / (m1 + m2) : u2;

    const pBefore = m1 * u1 + m2 * u2;
    const pAfter = m1 * v1 + m2 * v2;

    return { willCollide, v1, v2, pBefore, pAfter };
  }, [m1, m2, u1, u2]);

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
        duration: 4.4,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [m1, m2, u1, u2], revertOnUpdate: true }
  );

  const frame = useMemo(() => {
    const r1 = 10 + m1 * 1.1;
    const r2 = 10 + m2 * 1.1;
    const hitTime = 0.48;
    const maxSpeed = Math.max(8, Math.abs(u1), Math.abs(u2), Math.abs(physics.v1), Math.abs(physics.v2));
    const scale = 200 / (0.52 * maxSpeed);

    if (!physics.willCollide) {
      const x1 = 230 + u1 * scale * (prog - 0.3);
      const x2 = 330 + u2 * scale * (prog - 0.3);
      return {
        x1: Math.min(525, Math.max(35, x1)),
        x2: Math.min(525, Math.max(35, x2)),
        r1,
        r2,
        curV1: u1,
        curV2: u2,
        collided: false,
        flash: false,
      };
    }

    const hitLeft = 280 - r1;
    const hitRight = 280 + r2;
    const collided = prog >= hitTime;
    const dt = prog - hitTime;

    const x1 = collided ? hitLeft + physics.v1 * scale * dt : hitLeft + u1 * scale * dt;
    const x2 = collided ? hitRight + physics.v2 * scale * dt : hitRight + u2 * scale * dt;

    return {
      x1: Math.min(525, Math.max(35, x1)),
      x2: Math.min(525, Math.max(35, x2)),
      r1,
      r2,
      curV1: collided ? physics.v1 : u1,
      curV2: collided ? physics.v2 : u2,
      collided,
      flash: Math.abs(dt) < 0.045,
    };
  }, [m1, m2, u1, u2, physics, prog]);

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
            GSAP ইন্টারঅ্যাক্টিভ সিমুলেশন · নিজের মতো পরীক্ষা করুন
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            ভর ও বেগ বদলে দেখুন: সব অবস্থাতেই ভরবেগ সংরক্ষিত থাকে!
          </h4>
        </div>

        <div className="flex items-center gap-2">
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
      <div className="grid gap-3 border-b border-border/70 bg-surface-muted/25 p-4 sm:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-border bg-surface p-3">
          <div className="text-xs font-bold text-blue-600 dark:text-blue-400">১ম বস্তু (নীল বল)</div>
          <label className="block text-xs">
            <div className="mb-1 flex justify-between">
              <span className="text-muted">ভর (m₁)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(m1)} kg</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={m1}
              onChange={(e) => setM1(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </label>
          <label className="block text-xs">
            <div className="mb-1 flex justify-between">
              <span className="text-muted">আদিবেগ (u₁)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(u1)} m/s</span>
            </div>
            <input
              type="range"
              min={-10}
              max={15}
              step={1}
              value={u1}
              onChange={(e) => setU1(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
          </label>
        </div>

        <div className="space-y-2 rounded-xl border border-border bg-surface p-3">
          <div className="text-xs font-bold text-rose-600 dark:text-rose-400">২য় বস্তু (লাল বল)</div>
          <label className="block text-xs">
            <div className="mb-1 flex justify-between">
              <span className="text-muted">ভর (m₂)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(m2)} kg</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={m2}
              onChange={(e) => setM2(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </label>
          <label className="block text-xs">
            <div className="mb-1 flex justify-between">
              <span className="text-muted">আদিবেগ (u₂)</span>
              <span className="font-mono font-semibold">{toBanglaDigits(u2)} m/s</span>
            </div>
            <input
              type="range"
              min={-15}
              max={10}
              step={1}
              value={u2}
              onChange={(e) => setU2(Number(e.target.value))}
              className="w-full accent-rose-600"
            />
          </label>
        </div>
      </div>

      {/* Stage */}
      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 145"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="ভর ও বেগ পরিবর্তনশীল সংঘর্ষ সিমুলেশন"
        >
          <text x={280} y={24} textAnchor="middle" fontSize={11} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {!physics.willCollide
              ? "u₁ ≤ u₂ হওয়ায় বল দুটি পরস্পরকে ধরতে পারবে না (সংঘর্ষ হবে না)"
              : frame.collided
                ? `সংঘর্ষের পর: v₁ = ${toBanglaDigits(physics.v1.toFixed(1))} m/s, v₂ = ${toBanglaDigits(physics.v2.toFixed(1))} m/s`
                : `সংঘর্ষের আগে: u₁ = ${toBanglaDigits(u1)} m/s, u₂ = ${toBanglaDigits(u2)} m/s`}
          </text>

          <line x1={28} y1={115} x2={532} y2={115} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2.5} />

          {frame.flash ? <circle cx={280} cy={96} r={26} fill="#f59e0b" fillOpacity={0.35} /> : null}

          <g transform={`translate(${frame.x1}, ${115 - frame.r1})`}>
            <circle r={frame.r1} fill="#2563eb" />
            <text y={3.5} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff">
              {toBanglaDigits(m1)}kg
            </text>
            <text y={-frame.r1 - 8} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
              {toBanglaDigits(frame.curV1.toFixed(1))} m/s
            </text>
          </g>

          <g transform={`translate(${frame.x2}, ${115 - frame.r2})`}>
            <circle r={frame.r2} fill="#e11d48" />
            <text y={3.5} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff">
              {toBanglaDigits(m2)}kg
            </text>
            <text y={-frame.r2 - 8} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
              {toBanglaDigits(frame.curV2.toFixed(1))} m/s
            </text>
          </g>
        </svg>

        {/* Live Momentum Conservation Proof */}
        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">মোট ভরবেগ (নিত্যতা): </span>
          <span className="font-mono text-accent">
            আগে {toBanglaDigits(physics.pBefore.toFixed(2))} = পরে {toBanglaDigits(physics.pAfter.toFixed(2))} kg·m/s
          </span>
        </div>
      </div>
    </div>
  );
}
