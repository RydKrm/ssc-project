"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { cn, toBanglaDigits } from "@/lib/utils";

const BOX_W = 640;
const BOX_H = 240;
const WALL_PAD = 18;
const DIVIDER_X = BOX_W / 2;
const PARTICLE_COUNT = 36;
const PARTICLE_R = 5.5;

interface Particle {
  x: number;
  y: number;
  ux: number; // unit direction x
  uy: number; // unit direction y
}

const GAS_PRESETS = [
  { id: "h2", label: "H₂ (M=২)", molarMass: 2, color: "#06b6d4" },
  { id: "nh3", label: "NH₃ (M=১৭)", molarMass: 17, color: "#2563eb" },
  { id: "o2", label: "O₂ (M=৩২)", molarMass: 32, color: "#10b981" },
  { id: "co2", label: "CO₂ (M=৪৪)", molarMass: 44, color: "#8b5cf6" },
];

const GRAHAM_PAIRS = [
  {
    id: "nh3-hcl",
    label: "NH₃ (১৭) বনাম HCl (৩৬.৫)",
    gasA: { name: "NH₃", m: 17, color: "#2563eb" },
    gasB: { name: "HCl", m: 36.5, color: "#ef4444" },
    product: "সাদা NH₄Cl বলয়",
  },
  {
    id: "h2-o2",
    label: "H₂ (২) বনাম O₂ (৩২)",
    gasA: { name: "H₂", m: 2, color: "#06b6d4" },
    gasB: { name: "O₂", m: 32, color: "#10b981" },
    product: "সংঘর্ষ বিন্দু (৪ : ১ অনুপাত)",
  },
  {
    id: "ch4-so2",
    label: "CH₄ (১৬) বনাম SO₂ (৬৪)",
    gasA: { name: "CH₄", m: 16, color: "#8b5cf6" },
    gasB: { name: "SO₂", m: 64, color: "#f59e0b" },
    product: "সংঘর্ষ বিন্দু (২ : ১ অনুপাত)",
  },
];

function createInitialParticles(): Particle[] {
  const list: Particle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    // Deterministic spread inside the left chamber
    const fx = ((i * 37 + 13) % 100) / 100;
    const fy = ((i * 53 + 29) % 100) / 100;
    const angle = ((i * 71 + 19) % 360) * (Math.PI / 180);
    list.push({
      x: WALL_PAD + 14 + fx * (DIVIDER_X - WALL_PAD - 34),
      y: WALL_PAD + 14 + fy * (BOX_H - 2 * WALL_PAD - 28),
      ux: Math.cos(angle),
      uy: Math.sin(angle),
    });
  }
  return list;
}

export function DiffusionLab() {
  const [mode, setMode] = useState<"chamber" | "graham">("chamber");
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  // Chamber state
  const [barrierOpen, setBarrierOpen] = useState(true);
  const [temperature, setTemperature] = useState(300);
  const [selectedGas, setSelectedGas] = useState(GAS_PRESETS[1]);
  const [particles, setParticles] = useState<Particle[]>(createInitialParticles);
  const [history, setHistory] = useState<
    Array<{ t: string; leftPct: number; rightPct: number }>
  >([{ t: "0.0", leftPct: 100, rightPct: 0 }]);

  // Graham tube state
  const [selectedPair, setSelectedPair] = useState(GRAHAM_PAIRS[0]);
  const [tubeProgress, setTubeProgress] = useState(0); // 0 -> 1 until meeting

  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const lastSampleRef = useRef(0);

  // Relative thermal speed proportional to sqrt(T / M)
  const particleSpeedPx = useMemo(() => {
    const base = Math.sqrt(temperature / selectedGas.molarMass);
    return base * 38;
  }, [temperature, selectedGas.molarMass]);

  const resetChamber = useCallback(() => {
    setParticles(createInitialParticles());
    setHistory([{ t: "0.0", leftPct: 100, rightPct: 0 }]);
    elapsedRef.current = 0;
    lastSampleRef.current = 0;
    setTubeProgress(0);
    setIsPlaying(true);
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      lastTsRef.current = null;
      return;
    }

    const tick = (ts: number) => {
      if (lastTsRef.current === null) lastTsRef.current = ts;
      const dt = Math.min(0.04, (ts - lastTsRef.current) / 1000) * speed;
      lastTsRef.current = ts;

      if (mode === "chamber") {
        elapsedRef.current += dt;
        const stepDist = particleSpeedPx * dt;

        setParticles((prev) => {
          const next = prev.map((p) => {
            let nx = p.x + p.ux * stepDist;
            let ny = p.y + p.uy * stepDist;
            let nux = p.ux;
            let nuy = p.uy;

            const minX = WALL_PAD + PARTICLE_R;
            const maxX = barrierOpen
              ? BOX_W - WALL_PAD - PARTICLE_R
              : p.x < DIVIDER_X
                ? DIVIDER_X - PARTICLE_R - 2
                : BOX_W - WALL_PAD - PARTICLE_R;
            const minRightX = barrierOpen
              ? WALL_PAD + PARTICLE_R
              : p.x >= DIVIDER_X
                ? DIVIDER_X + PARTICLE_R + 2
                : WALL_PAD + PARTICLE_R;

            if (nx < minRightX) {
              nx = minRightX;
              nux = Math.abs(nux);
            } else if (nx < minX) {
              nx = minX;
              nux = Math.abs(nux);
            }
            if (nx > maxX) {
              nx = maxX;
              nux = -Math.abs(nux);
            }

            const minY = WALL_PAD + PARTICLE_R;
            const maxY = BOX_H - WALL_PAD - PARTICLE_R;
            if (ny < minY) {
              ny = minY;
              nuy = Math.abs(nuy);
            } else if (ny > maxY) {
              ny = maxY;
              nuy = -Math.abs(nuy);
            }

            return { x: nx, y: ny, ux: nux, uy: nuy };
          });

          if (elapsedRef.current - lastSampleRef.current >= 0.4) {
            lastSampleRef.current = elapsedRef.current;
            const leftCount = next.filter((p) => p.x < DIVIDER_X).length;
            const leftPct = Math.round((leftCount / PARTICLE_COUNT) * 100);
            const rightPct = 100 - leftPct;
            const tLabel = elapsedRef.current.toFixed(1);
            setHistory((h) => [
              ...h.slice(-24),
              { t: tLabel, leftPct, rightPct },
            ]);
          }

          return next;
        });
      } else {
        setTubeProgress((prev) => {
          const next = prev + dt * 0.34;
          return next >= 1.35 ? 0 : next;
        });
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, speed, mode, barrierOpen, particleSpeedPx]);

  const leftCount = particles.filter((p) => p.x < DIVIDER_X).length;
  const leftPct = Math.round((leftCount / PARTICLE_COUNT) * 100);
  const rightPct = 100 - leftPct;

  // Graham calculations for 100 cm tube
  const ratioAtoB = Math.sqrt(selectedPair.gasB.m / selectedPair.gasA.m);
  const meetCm = 100 / (1 + 1 / ratioAtoB); // distance from left end (gasA)
  const clampedProg = Math.min(1, tubeProgress);
  const tubeLeftX = 48;
  const tubeRightX = BOX_W - 48;
  const tubeLenPx = tubeRightX - tubeLeftX;
  const meetPx = tubeLeftX + (meetCm / 100) * tubeLenPx;
  const gasAX = tubeLeftX + clampedProg * (meetPx - tubeLeftX);
  const gasBX = tubeRightX - clampedProg * (tubeRightX - meetPx);

  return (
    <SimulationFrame
      title="ব্যাপন, তাপমাত্রা ও গ্রাহামের সূত্র সিমুলেটর (Diffusion Lab)"
      subtitle="কণার তাপীয় গতি, ঘনত্ব সাম্যাবস্থা এবং গ্রাহামের সূত্র অনুযায়ী দুটি গ্যাসের ব্যাপন বেগের অনুপাত পরীক্ষা করুন।"
      badge="SSC ও HSC রসায়ন · পদার্থের অবস্থা ও গ্যাস"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={resetChamber}
      speed={speed}
      onSpeedChange={setSpeed}
      telemetry={
        mode === "chamber"
          ? [
              { label: "গ্যাস (ভর M)", value: selectedGas.label },
              { label: "তাপমাত্রা (T)", value: `${toBanglaDigits(temperature)} K`, highlight: true },
              { label: "বাম কক্ষ ঘনত্ব", value: `${toBanglaDigits(leftPct)}%` },
              { label: "ডান কক্ষ ঘনত্ব", value: `${toBanglaDigits(rightPct)}%`, highlight: true },
            ]
          : [
              { label: "গ্যাস A বনাম B", value: `${selectedPair.gasA.name} / ${selectedPair.gasB.name}` },
              { label: "বেগের অনুপাত (r₁/r₂)", value: `${toBanglaDigits(ratioAtoB.toFixed(2))} : ১`, highlight: true },
              { label: "বাম প্রান্ত থেকে দূরত্ব", value: `${toBanglaDigits(meetCm.toFixed(1))} cm`, highlight: true },
              { label: "ডান প্রান্ত থেকে দূরত্ব", value: `${toBanglaDigits((100 - meetCm).toFixed(1))} cm` },
            ]
      }
    >
      {/* Mode Switch */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-border bg-surface-muted/60 p-1 text-xs">
          <button
            type="button"
            onClick={() => setMode("chamber")}
            className={cn(
              "rounded-lg px-3 py-1.5 font-medium transition-colors",
              mode === "chamber"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            ১. কণার ব্যাপন ও সাম্যাবস্থা
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("graham");
              setTubeProgress(0);
            }}
            className={cn(
              "rounded-lg px-3 py-1.5 font-medium transition-colors",
              mode === "graham"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            ২. গ্রাহামের ব্যাপন নল (NH₃ বনাম HCl)
          </button>
        </div>

        {mode === "chamber" ? (
          <button
            type="button"
            onClick={() => setBarrierOpen((b) => !b)}
            className={cn(
              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
              barrierOpen
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
            )}
          >
            {barrierOpen ? "মাঝের পর্দা খোলা (ব্যাপন চলছে)" : "মাঝের পর্দা বন্ধ (সরান)"}
          </button>
        ) : null}
      </div>

      {mode === "chamber" ? (
        <>
          {/* 2D Particle Chamber SVG */}
          <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
            <svg
              viewBox={`0 0 ${BOX_W} ${BOX_H}`}
              className="h-auto w-full"
              role="img"
              aria-label="দ্বিকক্ষীয় ব্যাপন পাত্রে গ্যাস কণার এলোমেলো তাপীয় গতি"
            >
              {/* Chamber Box */}
              <rect
                x={WALL_PAD}
                y={WALL_PAD}
                width={BOX_W - 2 * WALL_PAD}
                height={BOX_H - 2 * WALL_PAD}
                rx={12}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.35}
                strokeWidth={2}
              />

              {/* Center divider */}
              <line
                x1={DIVIDER_X}
                y1={WALL_PAD}
                x2={DIVIDER_X}
                y2={BOX_H - WALL_PAD}
                stroke={barrierOpen ? "currentColor" : "#f59e0b"}
                strokeOpacity={barrierOpen ? 0.16 : 0.9}
                strokeWidth={barrierOpen ? 1.5 : 3}
                strokeDasharray={barrierOpen ? "4 4" : undefined}
              />

              <text x={WALL_PAD + 12} y={36} fontSize={11} fill="currentColor" opacity={0.65}>
                বাম কক্ষ ({toBanglaDigits(leftPct)}%)
              </text>
              <text
                x={BOX_W - WALL_PAD - 12}
                y={36}
                textAnchor="end"
                fontSize={11}
                fill="currentColor"
                opacity={0.65}
              >
                ডান কক্ষ ({toBanglaDigits(rightPct)}%)
              </text>

              {/* Particles */}
              {particles.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x}
                  cy={p.y}
                  r={PARTICLE_R}
                  fill={selectedGas.color}
                  fillOpacity={0.88}
                />
              ))}
            </svg>
          </div>

          {/* Controls + Concentration Curve */}
          <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
            <div className="space-y-4 rounded-xl border border-border bg-surface-muted/40 p-4">
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-foreground">তাপমাত্রা (T)</span>
                  <span className="font-mono text-accent">
                    {toBanglaDigits(temperature)} K ({toBanglaDigits(temperature - 273)}°C)
                  </span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={600}
                  step={20}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  aria-label="তাপমাত্রা"
                  className="w-full accent-accent"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-medium text-subtle">
                  গ্যাসের ধরন (আণবিক ভর M পরিবর্তন করুন):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {GAS_PRESETS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGas(g)}
                      className={cn(
                        "rounded-lg border px-2.5 py-1 text-xs transition-colors",
                        selectedGas.id === g.id
                          ? "border-accent bg-accent/10 font-medium text-accent"
                          : "border-border bg-surface text-muted hover:text-foreground"
                      )}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <p className="rounded-lg border border-border bg-surface p-2.5 text-xs text-muted">
                লক্ষ্য করুন: হালকা গ্যাস (<strong className="text-foreground">H₂</strong>) এবং বেশি তাপমাত্রায় কণাগুলো অনেক দ্রুত ছড়িয়ে দুই কক্ষে ৫০%–৫০% সাম্যাবস্থায় পৌঁছায়।
              </p>
            </div>

            {/* Concentration vs Time Chart */}
            <div className="rounded-xl border border-border bg-surface-muted/40 p-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">
                  সময়ের সাথে ঘনত্বের পরিবর্তন (%)
                </span>
                <span className="text-[11px] text-subtle">
                  নীল: বাম কক্ষ · সবুজ: ডান কক্ষ
                </span>
              </div>
              <div className="h-[155px] w-full">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <LineChart
                    data={history}
                    margin={{ top: 6, right: 6, left: -20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.18} />
                    <XAxis dataKey="t" tick={{ fontSize: 10 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{
                        fontSize: "11px",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="leftPct"
                      name="বাম কক্ষ (%)"
                      stroke="#2563eb"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="rightPct"
                      name="ডান কক্ষ (%)"
                      stroke="#10b981"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Graham's Law Glass Tube Experiment */
        <div className="space-y-4">
          <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
            <svg
              viewBox={`0 0 ${BOX_W} 210`}
              className="h-auto w-full"
              role="img"
              aria-label="গ্রাহামের ব্যাপন সূত্র কাঁচনল পরীক্ষা"
            >
              {/* Ruler markings 0 to 100 cm */}
              {[0, 20, 40, 50, 60, 80, 100].map((cm) => {
                const rx = tubeLeftX + (cm / 100) * tubeLenPx;
                return (
                  <g key={cm}>
                    <line
                      x1={rx}
                      y1={146}
                      x2={rx}
                      y2={154}
                      stroke="currentColor"
                      strokeOpacity={cm === 50 ? 0.5 : 0.28}
                    />
                    <text
                      x={rx}
                      y={168}
                      textAnchor="middle"
                      fontSize={9.5}
                      fill="currentColor"
                      opacity={0.65}
                    >
                      {toBanglaDigits(cm)} cm
                    </text>
                  </g>
                );
              })}

              {/* Center 50 cm reference */}
              <line
                x1={tubeLeftX + tubeLenPx * 0.5}
                y1={76}
                x2={tubeLeftX + tubeLenPx * 0.5}
                y2={146}
                stroke="currentColor"
                strokeOpacity={0.18}
                strokeDasharray="3 3"
              />

              {/* Glass tube */}
              <rect
                x={tubeLeftX}
                y={82}
                width={tubeLenPx}
                height={56}
                rx={10}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.35}
                strokeWidth={2.2}
              />

              {/* Left cotton plug & label */}
              <text
                x={tubeLeftX}
                y={64}
                fontSize={11.5}
                fill={selectedPair.gasA.color}
                fontWeight={700}
              >
                {selectedPair.gasA.name} (M = {toBanglaDigits(selectedPair.gasA.m)})
              </text>

              {/* Right cotton plug & label */}
              <text
                x={tubeRightX}
                y={64}
                textAnchor="end"
                fontSize={11.5}
                fill={selectedPair.gasB.color}
                fontWeight={700}
              >
                {selectedPair.gasB.name} (M = {toBanglaDigits(selectedPair.gasB.m)})
              </text>

              {/* Progress trails */}
              <line
                x1={tubeLeftX}
                y1={110}
                x2={gasAX}
                y2={110}
                stroke={selectedPair.gasA.color}
                strokeWidth={4}
                strokeOpacity={0.35}
              />
              <line
                x1={tubeRightX}
                y1={110}
                x2={gasBX}
                y2={110}
                stroke={selectedPair.gasB.color}
                strokeWidth={4}
                strokeOpacity={0.35}
              />

              {/* Moving front particles */}
              <circle cx={gasAX} cy={110} r={7.5} fill={selectedPair.gasA.color} />
              <circle cx={gasBX} cy={110} r={7.5} fill={selectedPair.gasB.color} />

              {/* Reaction Ring once they meet */}
              {clampedProg >= 0.98 ? (
                <g>
                  <rect
                    x={meetPx - 4}
                    y={84}
                    width={8}
                    height={52}
                    rx={4}
                    fill="#10b981"
                    fillOpacity={0.9}
                  />
                  <text
                    x={meetPx}
                    y={192}
                    textAnchor="middle"
                    fontSize={11}
                    fill="#10b981"
                    fontWeight={700}
                  >
                    {selectedPair.product} — {toBanglaDigits(meetCm.toFixed(1))} cm (বাম থেকে)
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-muted/40 p-4">
            <div className="flex flex-wrap gap-2">
              {GRAHAM_PAIRS.map((pair) => (
                <button
                  key={pair.id}
                  type="button"
                  onClick={() => {
                    setSelectedPair(pair);
                    setTubeProgress(0);
                    setIsPlaying(true);
                  }}
                  className={cn(
                    "rounded-lg border px-3 py-1.5 text-xs transition-colors",
                    selectedPair.id === pair.id
                      ? "border-accent bg-accent/10 font-medium text-accent"
                      : "border-border bg-surface text-muted hover:text-foreground"
                  )}
                >
                  {pair.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-muted">
              হালকা গ্যাস দ্রুত ছুটে ভারী গ্যাসের প্রান্তের কাছাকাছি মিলিত হয়!
            </p>
          </div>
        </div>
      )}
    </SimulationFrame>
  );
}
