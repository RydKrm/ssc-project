"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type CollisionExpMode = "exp1" | "exp2";

interface RiyadCuriousCollisionLabProps {
  mode?: CollisionExpMode;
}

export function RiyadCuriousCollisionLab({ mode = "exp1" }: RiyadCuriousCollisionLabProps) {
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
        repeatDelay: 1.5,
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
    { scope: containerRef, dependencies: [mode], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    if (mode === "exp2") {
      // Both moving: u1 = 20 m/s, u2 = 10 m/s -> after hit: v1 = 10 m/s, v2 = 20 m/s
      const hitTime = 0.54;
      const collided = prog >= hitTime;
      const flash = Math.abs(prog - hitTime) < 0.045;

      let x1 = 60;
      let x2 = 197;
      let v1 = 20;
      let v2 = 10;

      if (prog < 0.12) {
        x1 = 60;
        x2 = 197;
        v1 = 20;
        v2 = 10;
      } else if (!collided) {
        const t = (prog - 0.12) / (hitTime - 0.12);
        x1 = 60 + t * 226; // reaches 286
        x2 = 197 + t * 113; // reaches 310 (286 + 24)
        v1 = 20;
        v2 = 10;
      } else {
        const t = Math.min(1, (prog - hitTime) / 0.46);
        x1 = 286 + t * 100; // moves at 10 m/s
        x2 = 310 + t * 200; // moves at 20 m/s
        v1 = 10;
        v2 = 20;
      }

      const p1 = 0.02 * v1;
      const p2 = 0.02 * v2;

      return {
        x1,
        x2,
        v1,
        v2,
        p1,
        p2,
        maxP: 0.4,
        totalP: "০.৬",
        collided,
        flash,
        hitX: 298,
        subtitle: "১ম বল (২০ m/s) ও ২য় বল (১০ m/s) — উভয়ই গতিশীল",
        banner: collided
          ? "ধাক্কার পর বেগ অদলবদল: ১ম বল ১০ m/s ও ২য় বল ২০ m/s বেগে চলছে!"
          : "ধাক্কার আগে: ১ম বল (২০ m/s) পেছন থেকে ২য় বলকে (১০ m/s) ধরে ফেলছে",
      };
    }

    // exp1: u1 = 20 m/s, u2 = 0 -> v1 = 0, v2 = 20 m/s
    const hitTime = 0.55;
    const collided = prog >= hitTime;
    const flash = Math.abs(prog - hitTime) < 0.045;

    let x1 = 75;
    let x2 = 280;
    let v1 = 20;
    let v2 = 0;

    if (prog < 0.15) {
      x1 = 75;
      x2 = 280;
      v1 = 20;
      v2 = 0;
    } else if (!collided) {
      const t = (prog - 0.15) / (hitTime - 0.15);
      x1 = 75 + t * 181;
      x2 = 280;
      v1 = 20;
      v2 = 0;
    } else {
      const t = Math.min(1, (prog - hitTime) / 0.42);
      x1 = 256;
      x2 = 280 + t * 205;
      v1 = 0;
      v2 = 20;
    }

    const p1 = 0.02 * v1;
    const p2 = 0.02 * v2;

    return {
      x1,
      x2,
      v1,
      v2,
      p1,
      p2,
      maxP: 0.4,
      totalP: "০.৪",
      collided,
      flash,
      hitX: 268,
      subtitle: "১ম বল (২০ m/s) বনাম স্থির ২য় বল (০ m/s)",
      banner: collided
        ? "ধাক্কার পর: ১ম বল স্থির (০ m/s), ২য় বল ২০ m/s বেগে ছুটছে!"
        : "ধাক্কার আগে: ১ম বল ২০ m/s বেগে মাঝের স্থির ২য় বলের দিকে যাচ্ছে",
    };
  }, [mode, prog]);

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
            GSAP অ্যানিমেশন · {state.subtitle}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সমান ভরের দুটি বলের সংঘর্ষে ভরবেগ স্থানান্তর
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            মোট ভরবেগ = {state.totalP} kg·m/s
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

      {/* Stage */}
      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 150"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="রিয়াদের সমান ভরের দুটি বলের সংঘর্ষ"
        >
          <text x={280} y={24} textAnchor="middle" fontSize={11} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {state.banner}
          </text>

          {/* Smooth table surface */}
          <rect x={36} y={114} width={488} height={8} rx={3} fill="#0284c7" fillOpacity={0.18} />
          <line x1={36} y1={114} x2={524} y2={114} stroke="#0284c7" strokeOpacity={0.5} strokeWidth={2} />
          <text x={280} y={136} textAnchor="middle" fontSize={9.5} fill="currentColor" opacity={0.65}>
            মসৃণ তল (ঘর্ষণ ≈ ০)
          </text>

          {/* Impact flash */}
          {state.flash ? <circle cx={state.hitX} cy={102} r={22} fill="#f59e0b" fillOpacity={0.35} /> : null}

          {/* Ball 1 */}
          <g transform={`translate(${state.x1}, 102)`}>
            <circle r={12} fill="#2563eb" />
            <text y={3.5} textAnchor="middle" fontSize={8.5} fontWeight="bold" fill="#fff">
              m₁
            </text>
            <text y={-18} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
              ১ম বল · {toBanglaDigits(state.v1)} m/s
            </text>
          </g>

          {/* Ball 2 */}
          <g transform={`translate(${state.x2}, 102)`}>
            <circle r={12} fill="#10b981" />
            <text y={3.5} textAnchor="middle" fontSize={8.5} fontWeight="bold" fill="#fff">
              m₂
            </text>
            <text y={-18} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#10b981">
              ২য় বল · {toBanglaDigits(state.v2)} m/s
            </text>
          </g>
        </svg>

        {/* Momentum Transfer Bars */}
        <div className="grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-blue-600 dark:text-blue-400">১ম বলের ভরবেগ (p₁)</span>
              <span className="font-mono">{toBanglaDigits(state.p1.toFixed(2))} kg·m/s</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-blue-600 transition-all duration-150"
                style={{ width: `${(state.p1 / 0.4) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface-muted/40 p-2.5">
            <div className="mb-1 flex justify-between font-medium">
              <span className="text-emerald-600 dark:text-emerald-400">২য় বলের ভরবেগ (p₂)</span>
              <span className="font-mono">{toBanglaDigits(state.p2.toFixed(2))} kg·m/s</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
              <div
                className="h-full bg-emerald-500 transition-all duration-150"
                style={{ width: `${(state.p2 / 0.4) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
