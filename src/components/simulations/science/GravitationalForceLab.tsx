"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const G_CONST = 6.673e-11;

function formatScientificBangla(val: number): string {
  if (val === 0) return "০";
  const exp = Math.floor(Math.log10(val));
  const mant = val / Math.pow(10, exp);
  return `${toBanglaDigits(mant.toFixed(2))} × ১০^(${toBanglaDigits(exp)})`;
}

export function GravitationalForceLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Masses in multiples of 10^5 kg so F is easy to read, or kg directly
  const [m1, setM1] = useState(40); // kg
  const [m2, setM2] = useState(60); // kg
  const [dist, setDist] = useState(4); // m
  const [pulse, setPulse] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setPulse(0);
      setIsPlaying(true);

      const tl = gsap.timeline({ repeat: -1, yoyo: true });
      tl.to(proxy, {
        p: 1,
        duration: 1.4,
        ease: "sine.inOut",
        onUpdate: () => setPulse(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  const physics = useMemo(() => {
    const force = (G_CONST * m1 * m2) / (dist * dist);
    // Relative visual strength normalized around baseline (m1=40, m2=60, r=4)
    const baseline = (G_CONST * 40 * 60) / 16;
    const ratio = force / baseline;
    const arrowLen = Math.min(82, Math.max(22, 34 * Math.sqrt(ratio)));
    const strokeW = Math.min(5.5, Math.max(1.8, 2.5 * Math.pow(ratio, 0.35)));
    return { force, arrowLen, strokeW };
  }, [m1, m2, dist]);

  // Map distance 2..10m to separation on SVG
  const sepPx = 90 + ((dist - 2) / 8) * 230;
  const cx1 = 280 - sepPx / 2 - (1 - pulse) * 3;
  const cx2 = 280 + sepPx / 2 + (1 - pulse) * 3;
  const r1 = 15 + (m1 / 100) * 16;
  const r2 = 15 + (m2 / 100) * 16;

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

  function resetAll() {
    setM1(40);
    setM2(60);
    setDist(4);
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
            GSAP অ্যানিমেশন · নিউটনের মহাকর্ষ সূত্র (F = G·m₁m₂ / r²)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            ভর (m₁, m₂) ও দূরত্ব (r) বদলালে মহাকর্ষ বল কীভাবে বদলায়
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
            onClick={resetAll}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Sliders */}
      <div className="grid gap-3 border-b border-border/70 bg-surface-muted/25 p-4 sm:grid-cols-3">
        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-blue-600 dark:text-blue-400">১ম বস্তুর ভর (m₁)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(m1)} kg</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={m1}
            onChange={(e) => setM1(Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">২য় বস্তুর ভর (m₂)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(m2)} kg</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={m2}
            onChange={(e) => setM2(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>

        <label className="block rounded-xl border border-border bg-surface p-2.5 text-xs">
          <div className="mb-1 flex justify-between">
            <span className="font-semibold text-amber-600 dark:text-amber-400">মধ্যবর্তী দূরত্ব (r)</span>
            <span className="font-mono font-semibold">{toBanglaDigits(dist)} m</span>
          </div>
          <input
            type="range"
            min={2}
            max={10}
            step={1}
            value={dist}
            onChange={(e) => setDist(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </label>
      </div>

      {/* Visual Stage */}
      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 155"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="দুটি বস্তুর মধ্যকার মহাকর্ষ আকর্ষণ বল"
        >
          {/* Distance dashed line */}
          <line x1={cx1} y1={122} x2={cx2} y2={122} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="3 3" />
          <text x={280} y={138} textAnchor="middle" fontSize={10} fontWeight="bold" fill="currentColor" opacity={0.8}>
            দূরত্ব r = {toBanglaDigits(dist)} m
          </text>

          {/* Attraction Arrows pointing inward toward each other */}
          <line
            x1={cx1 + r1 + 4}
            y1={70}
            x2={cx1 + r1 + 4 + physics.arrowLen}
            y2={70}
            stroke="#e11d48"
            strokeWidth={physics.strokeW}
            strokeLinecap="round"
          />
          <polygon
            points={`${cx1 + r1 + 4 + physics.arrowLen},65 ${cx1 + r1 + 12 + physics.arrowLen},70 ${cx1 + r1 + 4 + physics.arrowLen},75`}
            fill="#e11d48"
          />

          <line
            x1={cx2 - r2 - 4}
            y1={70}
            x2={cx2 - r2 - 4 - physics.arrowLen}
            y2={70}
            stroke="#e11d48"
            strokeWidth={physics.strokeW}
            strokeLinecap="round"
          />
          <polygon
            points={`${cx2 - r2 - 4 - physics.arrowLen},65 ${cx2 - r2 - 12 - physics.arrowLen},70 ${cx2 - r2 - 4 - physics.arrowLen},75`}
            fill="#e11d48"
          />

          {/* Mass 1 */}
          <g transform={`translate(${cx1}, 70)`}>
            <circle r={r1} fill="#2563eb" fillOpacity={0.9} />
            <text y={4} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#ffffff">
              m₁
            </text>
            <text y={-r1 - 8} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
              {toBanglaDigits(m1)} kg
            </text>
          </g>

          {/* Mass 2 */}
          <g transform={`translate(${cx2}, 70)`}>
            <circle r={r2} fill="#10b981" fillOpacity={0.9} />
            <text y={4} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#ffffff">
              m₂
            </text>
            <text y={-r2 - 8} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#10b981">
              {toBanglaDigits(m2)} kg
            </text>
          </g>
        </svg>

        {/* Live Force Output */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/40 px-3.5 py-2.5 text-xs">
          <span className="font-semibold text-foreground">
            পারস্পরিক মহাকর্ষ বল (F):
          </span>
          <span className="font-mono text-sm font-bold text-rose-600 dark:text-rose-400">
            {formatScientificBangla(physics.force)} N
          </span>
        </div>
      </div>
    </div>
  );
}
