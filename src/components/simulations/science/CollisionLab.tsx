"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type PresetId = "equal" | "heavy_light" | "head_on";

interface CollisionPreset {
  id: PresetId;
  label: string;
  m1: number;
  m2: number;
  u1: number;
  u2: number;
  x1Start: number;
  x2Start: number;
  hitTime: number; // 0..1 fraction
  desc: string;
}

const PRESETS: CollisionPreset[] = [
  {
    id: "equal",
    label: "১. সমান ভর (মার্বেল পরীক্ষা)",
    m1: 1,
    m2: 1,
    u1: 8,
    u2: 0,
    x1Start: 85,
    x2Start: 270,
    hitTime: 0.48,
    desc: "সমান ভরের দুটি মার্বেল: ধাক্কার পর ১ম মার্বেল স্থির হয়, ২য় মার্বেলটি ঠিক ৮ m/s বেগে ছোটে!",
  },
  {
    id: "heavy_light",
    label: "২. ভারী বনাম হালকা বস্তু",
    m1: 4,
    m2: 1,
    u1: 6,
    u2: 0,
    x1Start: 85,
    x2Start: 265,
    hitTime: 0.48,
    desc: "ভারী বস্তুটি (৪ kg) ধাক্কার পরও সামনে এগোয় (৩.৬ m/s), আর হালকা বস্তুটি (১ kg) ৯.৬ m/s বেগে ছিটকে যায়!",
  },
  {
    id: "head_on",
    label: "৩. মুখোমুখি সংঘর্ষ",
    m1: 2,
    m2: 3,
    u1: 6,
    u2: -4,
    x1Start: 80,
    x2Start: 460,
    hitTime: 0.5,
    desc: "বিপরীত দিক থেকে এসে ধাক্কা খেয়ে দুটি বস্তুই উল্টো দিকে ফিরে যাচ্ছে — কিন্তু মোট ভরবেগ ও গতিশক্তি অপরিবর্তিত!",
  },
];

export function CollisionLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [presetId, setPresetId] = useState<PresetId>("equal");
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  const physics = useMemo(() => {
    const { m1, m2, u1, u2 } = preset;
    const v1 = ((m1 - m2) * u1 + 2 * m2 * u2) / (m1 + m2);
    const v2 = ((m2 - m1) * u2 + 2 * m1 * u1) / (m1 + m2);
    const pBefore = m1 * u1 + m2 * u2;
    const pAfter = m1 * v1 + m2 * v2;
    const keBefore = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
    const keAfter = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    return { v1, v2, pBefore, pAfter, keBefore, keAfter };
  }, [preset]);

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
        duration: 4.4,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [preset.id], revertOnUpdate: true }
  );

  const frame = useMemo(() => {
    const { m1, m2, u1, u2, x1Start, x2Start, hitTime } = preset;
    const { v1, v2 } = physics;

    const r1 = m1 >= 3 ? 20 : m1 >= 2 ? 16 : 13;
    const r2 = m2 >= 3 ? 17 : 13;
    const scale = 24; // px per (m/s * unit-time)

    // Compute collision point so balls touch cleanly at hitTime
    const totalApproach = (u1 - u2) * hitTime * scale;
    const actualScale = totalApproach > 0 ? (x2Start - x1Start - (r1 + r2)) / ((u1 - u2) * hitTime) : scale;
    const hitX1 = x1Start + u1 * hitTime * actualScale;
    const hitX2 = hitX1 + r1 + r2;

    const collided = prog >= hitTime;
    let x1 = x1Start + u1 * prog * actualScale;
    let x2 = x2Start + u2 * prog * actualScale;

    if (collided) {
      const dt = prog - hitTime;
      x1 = hitX1 + v1 * dt * actualScale;
      x2 = hitX2 + v2 * dt * actualScale;
    }

    const curV1 = collided ? v1 : u1;
    const curV2 = collided ? v2 : u2;
    const flash = Math.abs(prog - hitTime) < 0.05;

    return {
      x1: Math.min(525, Math.max(35, x1)),
      x2: Math.min(525, Math.max(35, x2)),
      r1,
      r2,
      curV1,
      curV2,
      collided,
      flash,
      hitMidX: (hitX1 + hitX2) / 2,
    };
  }, [preset, physics, prog]);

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
            GSAP অ্যানিমেশন · স্থিতিস্থাপক সংঘর্ষ ল্যাব
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সংঘর্ষের আগে ও পরে ভরবেগ এবং গতিশক্তির সংরক্ষণশীলতা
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

      {/* Presets */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPresetId(p.id)}
            className={cn(
              "rounded-lg border px-2.5 py-1 text-xs transition-colors",
              preset.id === p.id
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Stage */}
      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 150"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="দুটি বস্তুর সংঘর্ষের অ্যানিমেশন"
        >
          <text x={280} y={24} textAnchor="middle" fontSize={11} fontWeight="bold" fill="currentColor" opacity={0.85}>
            {frame.collided ? "সংঘর্ষের পর (v₁ ও v₂)" : "সংঘর্ষের আগে (u₁ ও u₂)"}
          </text>

          {/* Floor */}
          <line x1={28} y1={116} x2={532} y2={116} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2.5} />

          {/* Collision flash */}
          {frame.flash ? (
            <circle cx={frame.hitMidX} cy={96} r={24} fill="#f59e0b" fillOpacity={0.35} />
          ) : null}

          {/* Ball 1 */}
          <g transform={`translate(${frame.x1}, ${116 - frame.r1})`}>
            <circle r={frame.r1} fill="#2563eb" />
            <text y={4} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#ffffff">
              m₁
            </text>
            <text y={-frame.r1 - 8} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
              {toBanglaDigits(frame.curV1.toFixed(1))} m/s
            </text>
          </g>

          {/* Ball 2 */}
          <g transform={`translate(${frame.x2}, ${116 - frame.r2})`}>
            <circle r={frame.r2} fill="#e11d48" />
            <text y={4} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#ffffff">
              m₂
            </text>
            <text y={-frame.r2 - 8} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
              {toBanglaDigits(frame.curV2.toFixed(1))} m/s
            </text>
          </g>
        </svg>

        {/* Conservation Readout */}
        <div className="grid gap-2 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2">
            <span className="font-semibold text-foreground">মোট ভরবেগ সংরক্ষিত: </span>
            <span className="font-mono text-accent">
              আগে {toBanglaDigits(physics.pBefore.toFixed(1))} = পরে {toBanglaDigits(physics.pAfter.toFixed(1))} kg·m/s
            </span>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2">
            <span className="font-semibold text-foreground">মোট গতিশক্তি সংরক্ষিত: </span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">
              আগে {toBanglaDigits(physics.keBefore.toFixed(1))} = পরে {toBanglaDigits(physics.keAfter.toFixed(1))} J
            </span>
          </div>
        </div>
        <p className="text-xs text-muted">{preset.desc}</p>
      </div>
    </div>
  );
}
