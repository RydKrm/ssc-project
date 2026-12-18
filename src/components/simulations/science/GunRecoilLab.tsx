"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function GunRecoilLab() {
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
        repeatDelay: 1.6,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 4.0,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  const state = useMemo(() => {
    const fireTime = 0.28;
    const fired = prog >= fireTime;
    const flash = prog >= fireTime && prog <= fireTime + 0.08;
    const t = fired ? Math.min(1, (prog - fireTime) / (1 - fireTime)) : 0;

    // Gun recoils left from x=195 to x=135; bullet shoots right from x=235 to x=520
    const gunX = 195 - (1 - Math.pow(1 - t, 1.4)) * 60;
    const bulletX = 235 + t * 285;
    const vGun = fired ? -2 : 0;
    const vBullet = fired ? 400 : 0;
    const pGun = fired ? -8 : 0;
    const pBullet = fired ? 8 : 0;

    return { fired, flash, gunX, bulletX, vGun, vBullet, pGun, pBullet };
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
            GSAP অ্যানিমেশন · বন্দুকের পশ্চাৎ বেগ (Recoil)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            গুলি সামনে (+৮ kg·m/s) গেলে বন্দুক পেছনে (−৮ kg·m/s) ধাক্কা দেয় কেন?
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            মোট ভরবেগ = {toBanglaDigits(state.pGun)} + {toBanglaDigits(state.pBullet)} = ০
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
          viewBox="0 0 560 145"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="বন্দুকের পশ্চাৎ বেগ ও গুলির গতির অ্যানিমেশন"
        >
          <text x={280} y={24} textAnchor="middle" fontSize={11} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {state.fired
              ? "গুলি ছোড়ার পর: গুলি (+৪০০ m/s) সামনে, বন্দুক (−২ m/s) পেছনে!"
              : "গুলি ছোড়ার আগে: বন্দুক ও গুলি উভয়ই স্থির (মোট ভরবেগ = ০)"}
          </text>

          {/* Reference origin line */}
          <line x1={195} y1={42} x2={195} y2={122} stroke="currentColor" strokeOpacity={0.2} strokeDasharray="3 3" />

          {/* Gun SVG */}
          <g transform={`translate(${state.gunX}, 78)`}>
            {/* Barrel & body */}
            <rect x={-32} y={-8} width={72} height={11} rx={2} fill="#334155" />
            <rect x={-46} y={-5} width={16} height={18} rx={2} fill="#78350f" />
            <rect x={-16} y={3} width={10} height={18} rx={2} fill="#475569" />
            <text x={0} y={34} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
              বন্দুক (৪ kg) · {toBanglaDigits(state.vGun)} m/s
            </text>
            {state.fired ? (
              <g transform="translate(-52, -2)">
                <line x1={0} y1={0} x2={-28} y2={0} stroke="#e11d48" strokeWidth={2.5} />
                <polygon points="-28,-4 -36,0 -28,4" fill="#e11d48" />
              </g>
            ) : null}
          </g>

          {/* Muzzle flash */}
          {state.flash ? (
            <circle cx={242} cy={76} r={14} fill="#f59e0b" fillOpacity={0.65} />
          ) : null}

          {/* Bullet */}
          {state.fired ? (
            <g transform={`translate(${state.bulletX}, 76)`}>
              <ellipse cx={0} cy={0} rx={7} ry={3.5} fill="#2563eb" />
              <text x={0} y={-12} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
                গুলি (২০ g) · +{toBanglaDigits(state.vBullet)} m/s
              </text>
            </g>
          ) : null}
        </svg>

        {/* Momentum Balance */}
        <div className="grid gap-2 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2">
            <span className="font-semibold text-rose-600 dark:text-rose-400">বন্দুকের ভরবেগ (পেছনে): </span>
            <span className="font-mono font-semibold">{toBanglaDigits(state.pGun)} kg·m/s</span>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2">
            <span className="font-semibold text-blue-600 dark:text-blue-400">গুলির ভরবেগ (সামনে): </span>
            <span className="font-mono font-semibold">+{toBanglaDigits(state.pBullet)} kg·m/s</span>
          </div>
        </div>
      </div>
    </div>
  );
}
