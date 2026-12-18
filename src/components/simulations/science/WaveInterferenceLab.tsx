"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { cn, toBanglaDigits } from "@/lib/utils";

const SVG_W = 640;
const SVG_H = 260;
const MID_Y = SVG_H / 2;
const LEFT = 28;
const RIGHT = SVG_W - 24;
const PARTICLE_X = 210;

export function WaveInterferenceLab() {
  const [amp1, setAmp1] = useState(32);
  const [amp2, setAmp2] = useState(32);
  const [freq, setFreq] = useState(1.2);
  const [phaseDeg, setPhaseDeg] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showComponents, setShowComponents] = useState(true);
  const [showParticle, setShowParticle] = useState(true);
  const [t, setT] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const tick = (ts: number) => {
      if (lastRef.current === null) lastRef.current = ts;
      const dt = Math.min(0.05, (ts - lastRef.current) / 1000) * speed;
      lastRef.current = ts;
      setT((prev) => prev + dt);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, speed]);

  const phaseRad = (phaseDeg * Math.PI) / 180;
  const k = (2 * Math.PI) / 170; // spatial wave number in px
  const omega = 2 * Math.PI * freq;

  const { path1, path2, pathSum, particleY1, particleY2, particleYSum } = useMemo(() => {
    const p1: string[] = [];
    const p2: string[] = [];
    const ps: string[] = [];
    const step = 4;

    for (let x = LEFT; x <= RIGHT; x += step) {
      const arg = k * (x - LEFT) - omega * t;
      const y1 = amp1 * Math.sin(arg);
      const y2 = amp2 * Math.sin(arg + phaseRad);
      const ys = y1 + y2;
      const cmd = x === LEFT ? "M" : "L";
      p1.push(`${cmd} ${x} ${(MID_Y - y1).toFixed(1)}`);
      p2.push(`${cmd} ${x} ${(MID_Y - y2).toFixed(1)}`);
      ps.push(`${cmd} ${x} ${(MID_Y - ys).toFixed(1)}`);
    }

    const pArg = k * (PARTICLE_X - LEFT) - omega * t;
    const py1 = amp1 * Math.sin(pArg);
    const py2 = amp2 * Math.sin(pArg + phaseRad);
    return {
      path1: p1.join(" "),
      path2: p2.join(" "),
      pathSum: ps.join(" "),
      particleY1: MID_Y - py1,
      particleY2: MID_Y - py2,
      particleYSum: MID_Y - (py1 + py2),
    };
  }, [amp1, amp2, omega, t, phaseRad, k]);

  // Resultant amplitude: sqrt(A1^2 + A2^2 + 2 A1 A2 cos(phi))
  const resultantAmp = Math.sqrt(
    amp1 * amp1 + amp2 * amp2 + 2 * amp1 * amp2 * Math.cos(phaseRad)
  );

  const interferenceType =
    phaseDeg <= 25 || phaseDeg >= 335
      ? "গঠনমূলক ব্যতিচার (Constructive)"
      : Math.abs(phaseDeg - 180) <= 25
        ? "ধ্বংসাত্মক ব্যতিচার (Destructive)"
        : "আংশিক উপরিপাতন";

  return (
    <SimulationFrame
      title="তরঙ্গ, দশা পার্থক্য ও উপরিপাতন ল্যাব (Wave Lab)"
      subtitle="দুটি তরঙ্গের বিস্তার ও দশা পার্থক্য (Δφ) পরিবর্তন করে গঠনমূলক ও ধ্বংসাত্মক ব্যতিচার সরাসরি দেখুন।"
      badge="SSC ও HSC পদার্থবিজ্ঞান · তরঙ্গ ও শব্দ"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setT(0);
        setPhaseDeg(0);
        setAmp1(32);
        setAmp2(32);
      }}
      speed={speed}
      onSpeedChange={setSpeed}
      telemetry={[
        { label: "কম্পাঙ্ক (f)", value: `${toBanglaDigits(freq.toFixed(1))} Hz` },
        { label: "দশা পার্থক্য (Δφ)", value: `${toBanglaDigits(phaseDeg)}°`, highlight: true },
        { label: "লব্ধি বিস্তার (A)", value: `${toBanglaDigits(resultantAmp.toFixed(1))} একক`, highlight: true },
        { label: "অবস্থা", value: interferenceType },
      ]}
    >
      <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-auto w-full"
          role="img"
          aria-label="দুটি তরঙ্গের উপরিপাতন এবং মাধ্যমের কণার সরল ছন্দিত স্পন্দন"
        >
          {/* Equilibrium line */}
          <line
            x1={LEFT}
            y1={MID_Y}
            x2={RIGHT}
            y2={MID_Y}
            stroke="currentColor"
            strokeOpacity={0.28}
            strokeDasharray="4 4"
          />

          {/* Component waves */}
          {showComponents ? (
            <>
              <path
                d={path1}
                fill="none"
                stroke="#10b981"
                strokeWidth={1.75}
                strokeOpacity={0.7}
              />
              <path
                d={path2}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={1.75}
                strokeDasharray="5 3"
                strokeOpacity={0.8}
              />
            </>
          ) : null}

          {/* Resultant wave */}
          <path
            d={pathSum}
            fill="none"
            stroke="#2563eb"
            strokeWidth={3}
            strokeLinecap="round"
          />

          {/* Oscillating medium particle */}
          {showParticle ? (
            <>
              <line
                x1={PARTICLE_X}
                y1={24}
                x2={PARTICLE_X}
                y2={SVG_H - 24}
                stroke="currentColor"
                strokeOpacity={0.22}
                strokeDasharray="3 3"
              />
              {showComponents ? (
                <>
                  <circle cx={PARTICLE_X} cy={particleY1} r={3.5} fill="#10b981" />
                  <circle cx={PARTICLE_X} cy={particleY2} r={3.5} fill="#f59e0b" />
                </>
              ) : null}
              <circle
                cx={PARTICLE_X}
                cy={particleYSum}
                r={6.5}
                fill="#2563eb"
                stroke="#ffffff"
                strokeWidth={2}
              />
              <text
                x={PARTICLE_X + 10}
                y={22}
                fontSize={10.5}
                fill="currentColor"
                opacity={0.75}
              >
                মাধ্যমের কণা (শুধু উপর-নিচে দোলে)
              </text>
            </>
          ) : null}

          {/* Legend */}
          <text x={LEFT} y={22} fontSize={10.5} fill="#2563eb" fontWeight={600}>
            নীল: লব্ধি তরঙ্গ (y = y₁ + y₂)
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div className="mt-5 grid gap-4 rounded-xl border border-border bg-surface-muted/40 p-4 sm:grid-cols-2">
        <div className="space-y-3">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">দশা পার্থক্য (Δφ)</span>
              <span className="font-mono text-accent">{toBanglaDigits(phaseDeg)}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              step={5}
              value={phaseDeg}
              onChange={(e) => setPhaseDeg(Number(e.target.value))}
              aria-label="দশা পার্থক্য"
              className="w-full accent-accent"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: "০° (সমদশা)", val: 0 },
              { label: "৯০°", val: 90 },
              { label: "১৮০° (বিপরীত দশা)", val: 180 },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => setPhaseDeg(p.val)}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-xs transition-colors",
                  phaseDeg === p.val
                    ? "border-accent bg-accent/10 font-medium text-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span>বিস্তার A₁</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">
                  {toBanglaDigits(amp1)}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={48}
                value={amp1}
                onChange={(e) => setAmp1(Number(e.target.value))}
                aria-label="প্রথম তরঙ্গের বিস্তার"
                className="w-full accent-emerald-600"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span>বিস্তার A₂</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">
                  {toBanglaDigits(amp2)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={48}
                value={amp2}
                onChange={(e) => setAmp2(Number(e.target.value))}
                aria-label="দ্বিতীয় তরঙ্গের বিস্তার"
                className="w-full accent-amber-500"
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span>কম্পাঙ্ক (f)</span>
              <span className="font-mono text-accent">{toBanglaDigits(freq.toFixed(1))} Hz</span>
            </div>
            <input
              type="range"
              min={0.4}
              max={2.5}
              step={0.1}
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value))}
              aria-label="কম্পাঙ্ক"
              className="w-full accent-accent"
            />
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={showComponents}
                onChange={(e) => setShowComponents(e.target.checked)}
                className="accent-accent"
              />
              <span>মূল তরঙ্গ দুটি (y₁, y₂) দেখান</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={showParticle}
                onChange={(e) => setShowParticle(e.target.checked)}
                className="accent-accent"
              />
              <span>কণার স্পন্দন দেখান</span>
            </label>
          </div>
        </div>
      </div>
    </SimulationFrame>
  );
}
