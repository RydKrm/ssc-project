"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type FootballMode = "kick" | "stop";

export function RiyadFootballForceLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [mode, setMode] = useState<FootballMode>("kick");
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
    if (mode === "kick") {
      // 0..0.32: ball at rest at x=170, leg swings back then kicks at 0.35
      // 0.35..1.0: ball rolls right from 170 -> 490
      const kickMoment = 0.34;
      const isBeforeKick = prog < kickMoment;
      const moveT = isBeforeKick ? 0 : (prog - kickMoment) / (1 - kickMoment);
      const ballX = 170 + (1 - Math.pow(1 - moveT, 1.35)) * 320;
      const ballRot = moveT * 540;
      const legAngle =
        prog < 0.2
          ? -18 * (prog / 0.2)
          : prog < kickMoment
            ? -18 + 46 * ((prog - 0.2) / (kickMoment - 0.2))
            : Math.max(0, 28 - (prog - kickMoment) * 70);
      const showForce = prog >= 0.3 && prog <= 0.48;
      const curV = isBeforeKick ? 0 : Math.max(0, 12 * (1 - moveT * 0.25));

      return {
        ballX,
        ballRot,
        legAngle,
        showForce,
        curV,
        status: isBeforeKick
          ? "ফুটবলটি স্থির আছে (বেগ = ০)"
          : showForce
            ? "রিয়াদ পা দিয়ে বল প্রয়োগ করল (লাথি)!"
            : "বলের প্রভাবে ফুটবলটি স্থির থেকে গতিশীল হলো!",
      };
    }

    // mode === "stop"
    // Ball comes from right x=490 -> 185 at prog=0.62, Riyad traps it with foot, ball stops at 185
    const stopMoment = 0.62;
    const isStopped = prog >= stopMoment;
    const moveT = isStopped ? 1 : prog / stopMoment;
    const ballX = 490 - moveT * 305;
    const ballRot = -moveT * 520;
    const legAngle =
      prog < 0.45
        ? 0
        : prog < stopMoment
          ? 20 * ((prog - 0.45) / (stopMoment - 0.45))
          : 20;
    const showForce = prog >= 0.56 && prog <= 0.76;
    const curV = isStopped ? 0 : 12;

    return {
      ballX,
      ballRot,
      legAngle,
      showForce,
      curV,
      status: !isStopped
        ? "বন্ধুর কিক করা ফুটবলটি রিয়াদের দিকে ছুটে আসছে (গতিশীল)"
        : showForce
          ? "রিয়াদ পা দিয়ে বিপরীত বল প্রয়োগ করে বলটি থামালো!"
          : "বলের প্রভাবে গতিশীল ফুটবলটি স্থির হয়ে গেল (বেগ = ০)!",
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
            GSAP অ্যানিমেশন · রিয়াদের ফুটবল ও বলের ধারণা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বল প্রয়োগে স্থির বস্তু গতিশীল এবং গতিশীল বস্তু স্থির হয়
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            বেগ v = {toBanglaDigits(state.curV.toFixed(1))} m/s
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

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMode("kick")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            mode === "kick"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. স্থির ফুটবলকে লাথি (স্থির → গতি)
        </button>
        <button
          type="button"
          onClick={() => setMode("stop")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            mode === "stop"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. চলন্ত ফুটবল থামানো (গতি → স্থির)
        </button>
      </div>

      {/* Stage */}
      <div className="p-4">
        <svg
          viewBox="0 0 560 175"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="রিয়াদের ফুটবল খেলায় বল প্রয়োগের অ্যানিমেশন"
        >
          {/* Status Banner */}
          <text x={280} y={24} textAnchor="middle" fontSize={11.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {state.status}
          </text>

          {/* Grass Field */}
          <rect x={24} y={136} width={512} height={16} rx={4} fill="#10b981" fillOpacity={0.18} />
          <line x1={24} y1={136} x2={536} y2={136} stroke="#10b981" strokeOpacity={0.55} strokeWidth={2.5} />

          {/* Riyad stick/simple figure at x=128 */}
          <g transform="translate(128, 76)">
            {/* Head */}
            <circle cx={0} cy={-16} r={9} fill="#f59e0b" />
            {/* Torso */}
            <line x1={0} y1={-7} x2={0} y2={26} stroke="#1e293b" strokeWidth={5} strokeLinecap="round" />
            {/* Arms */}
            <line x1={0} y1={2} x2={-12} y2={18} stroke="#1e293b" strokeWidth={3.5} strokeLinecap="round" />
            <line x1={0} y1={2} x2={14} y2={16} stroke="#1e293b" strokeWidth={3.5} strokeLinecap="round" />
            {/* Standing leg */}
            <line x1={0} y1={26} x2={-8} y2={58} stroke="#0f172a" strokeWidth={4.5} strokeLinecap="round" />
            {/* Kicking / stopping leg */}
            <g transform={`translate(0, 26) rotate(${-state.legAngle})`}>
              <line x1={0} y1={0} x2={12} y2={31} stroke="#2563eb" strokeWidth={4.5} strokeLinecap="round" />
              <ellipse cx={16} cy={32} rx={7} ry={3.5} fill="#0f172a" />
            </g>
            <text x={0} y={76} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="currentColor" opacity={0.75}>
              রিয়াদ
            </text>
          </g>

          {/* Force Arrow */}
          {state.showForce ? (
            <g>
              {mode === "kick" ? (
                <g transform="translate(175, 96)">
                  <line x1={0} y1={0} x2={44} y2={0} stroke="#e11d48" strokeWidth={3} />
                  <polygon points="44,-5 54,0 44,5" fill="#e11d48" />
                  <text x={24} y={-8} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
                    প্রযুক্ত বল (F)
                  </text>
                </g>
              ) : (
                <g transform="translate(205, 96)">
                  <line x1={44} y1={0} x2={0} y2={0} stroke="#e11d48" strokeWidth={3} />
                  <polygon points="0,-5 -10,0 0,5" fill="#e11d48" />
                  <text x={22} y={-8} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
                    বাধাদানকারী বল (F)
                  </text>
                </g>
              )}
            </g>
          ) : null}

          {/* Football */}
          <g transform={`translate(${state.ballX}, 122) rotate(${state.ballRot})`}>
            <circle r={13} fill="#ffffff" stroke="#0f172a" strokeWidth={2} />
            <polygon points="0,-6 6,-2 4,5 -4,5 -6,-2" fill="#0f172a" />
            <line x1={0} y1={-6} x2={0} y2={-13} stroke="#0f172a" strokeWidth={1.3} />
            <line x1={6} y1={-2} x2={12} y2={-4} stroke="#0f172a" strokeWidth={1.3} />
            <line x1={-6} y1={-2} x2={-12} y2={-4} stroke="#0f172a" strokeWidth={1.3} />
          </g>
        </svg>
      </div>
    </div>
  );
}
