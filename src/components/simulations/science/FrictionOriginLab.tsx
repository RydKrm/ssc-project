"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";

gsap.registerPlugin(useGSAP);

// Generate jagged sawtooth-like microscopic ridges for top and bottom surfaces
function buildTopTeethPath(startX: number, endX: number, baseY: number, teethCount: number, depth: number): string {
  const step = (endX - startX) / teethCount;
  let d = `M ${startX} ${baseY - 38} L ${endX} ${baseY - 38} L ${endX} ${baseY}`;
  for (let i = teethCount; i > 0; i--) {
    const xRight = startX + i * step;
    const xMid = xRight - step * 0.5;
    const xLeft = xRight - step;
    const extra = i % 2 === 0 ? depth : depth * 0.72;
    d += ` L ${xMid.toFixed(1)} ${(baseY + extra).toFixed(1)} L ${xLeft.toFixed(1)} ${baseY}`;
  }
  d += " Z";
  return d;
}

function buildBottomTeethPath(startX: number, endX: number, baseY: number, teethCount: number, depth: number): string {
  const step = (endX - startX) / teethCount;
  let d = `M ${startX} ${baseY + 38} L ${startX} ${baseY}`;
  for (let i = 0; i < teethCount; i++) {
    const xLeft = startX + i * step;
    const xMid = xLeft + step * 0.5;
    const xRight = xLeft + step;
    const extra = i % 2 === 0 ? depth : depth * 0.75;
    d += ` L ${xMid.toFixed(1)} ${(baseY - extra).toFixed(1)} L ${xRight.toFixed(1)} ${baseY}`;
  }
  d += ` L ${endX} ${baseY + 38} Z`;
  return d;
}

export function FrictionOriginLab() {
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
        duration: 6.0,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  const state = useMemo(() => {
    // Phase 1 (0..0.32): Zoom in from normal smooth look -> microscopic jagged ridges
    // Phase 2 (0.32..0.60): Top block lowers onto bottom surface -> teeth interlock!
    // Phase 3 (0.60..1.0): Applied force right -> teeth resist & push back (friction left!)
    const zoomT = Math.min(1, prog / 0.32);
    const toothDepth = 1.5 + zoomT * 13.5; // grows from nearly flat 1.5px to 15px jagged teeth
    const scale = 1 + zoomT * 0.14;

    const approachT = prog < 0.32 ? 0 : Math.min(1, (prog - 0.32) / 0.28);
    // Top block baseY goes from 66 down to 98 (where bottom baseY is 108, so teeth interlock!)
    const topBaseY = 66 + approachT * 32;
    const bottomBaseY = 108;

    const pushPhase = prog >= 0.6;
    const pushT = pushPhase ? (prog - 0.6) / 0.4 : 0;
    // Slight resist tug/jitter when pushing against interlocked teeth
    const topShiftX = pushPhase ? Math.sin(pushT * Math.PI * 5) * 2.5 + Math.min(1, pushT * 2) * 5 : 0;

    const topPath = buildTopTeethPath(120, 440, topBaseY, 12, toothDepth);
    const bottomPath = buildBottomTeethPath(70, 490, bottomBaseY, 16, toothDepth);

    let title = "ধাপ ১: খালি চোখে মসৃণ মনে হলেও জুম করলে অসংখ্য এবড়ো-থেবড়ো খাঁজ দেখা যায়!";
    if (prog >= 0.32 && prog < 0.6) {
      title = "ধাপ ২: বস্তু দুটি কাছাকাছি আসতেই খাঁজগুলো একে অপরের ভেতর ঢুকে আটকে যাচ্ছে!";
    } else if (pushPhase) {
      title = "ধাপ ৩: সামনে বল (F) দিলে আটকে থাকা খাঁজগুলো গতির বিপরীতে ঘর্ষণ বল (f) দেয়!";
    }

    return {
      zoomT,
      scale,
      topPath,
      bottomPath,
      topShiftX,
      topBaseY,
      pushPhase,
      interlocked: approachT >= 0.85,
      title,
    };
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
            GSAP মাইক্রোস্কোপ জুম · ঘর্ষণ বলের উৎপত্তি
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            দুটি বস্তুর তলের সূক্ষ্ম খাঁজ কীভাবে আটকে গিয়ে ঘর্ষণ তৈরি করে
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

      {/* Stage */}
      <div className="space-y-2 p-4">
        <svg
          viewBox="0 0 560 185"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="মাইক্রোস্কোপিক জুমের মাধ্যমে ঘর্ষণ বল সৃষ্টির অ্যানিমেশন"
        >
          {/* Step caption */}
          <text x={280} y={22} textAnchor="middle" fontSize={10.8} fontWeight="bold" fill="currentColor" opacity={0.9}>
            {state.title}
          </text>

          {/* Zoom lens circle */}
          <circle
            cx={280}
            cy={102}
            r={62 + state.zoomT * 30}
            fill="none"
            stroke="#0284c7"
            strokeOpacity={0.28}
            strokeWidth={1.8}
            strokeDasharray="5 3"
          />

          {/* Zoomed group */}
          <g transform={`translate(280, 102) scale(${state.scale}) translate(-280, -102)`}>
            {/* Bottom surface */}
            <path d={state.bottomPath} fill="#64748b" fillOpacity={0.85} stroke="#334155" strokeWidth={1.2} />

            {/* Top object */}
            <g transform={`translate(${state.topShiftX}, 0)`}>
              <path d={state.topPath} fill="#2563eb" fillOpacity={0.9} stroke="#1d4ed8" strokeWidth={1.2} />
              <text x={280} y={state.topBaseY - 14} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#ffffff">
                উপরের বস্তু
              </text>
            </g>

            {/* Interlocking stress highlights when pushing */}
            {state.pushPhase ? (
              <g>
                {[185, 240, 295, 350, 405].map((cx) => (
                  <circle key={cx} cx={cx} cy={101} r={4.5} fill="#f59e0b" fillOpacity={0.85} />
                ))}
              </g>
            ) : null}
          </g>

          {/* Force Arrows in Phase 3 */}
          {state.pushPhase ? (
            <g>
              <line x1={452} y1={76} x2={504} y2={76} stroke="#10b981" strokeWidth={3} />
              <polygon points="504,71 513,76 504,81" fill="#10b981" />
              <text x={480} y={66} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#059669">
                প্রযুক্ত বল (F)
              </text>

              <line x1={108} y1={104} x2={56} y2={104} stroke="#e11d48" strokeWidth={3} />
              <polygon points="56,99 47,104 56,109" fill="#e11d48" />
              <text x={80} y={94} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                ঘর্ষণ বল (f)
              </text>
            </g>
          ) : null}
        </svg>
        <p className="text-xs text-muted">
          তল যতই মসৃণ দেখাক, অণুবীক্ষণ যন্ত্রে দেখা সূক্ষ্ম খাঁজগুলো একে অপরের ভেতর ঢুকে আটকে যায় — আর এতেই গতির বিপরীতে ঘর্ষণ বল তৈরি হয়।
        </p>
      </div>
    </div>
  );
}
