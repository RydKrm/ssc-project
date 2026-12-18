"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import katex from "katex";
import { RotateCcw } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const MAX_TIME = 5;
const SVG_W = 640;
const SVG_H = 200;
const TRACK_LEFT = 46;
const TRACK_RIGHT = SVG_W - 46;
const TRACK_Y = 136;

const PRESETS = [
  { id: "accel", label: "সুষম ত্বরণ (u=০, a=+৩)", u: 0, a: 3 },
  { id: "brake", label: "মন্দন / ব্রেক (u=১৮, a=−৪)", u: 18, a: -4 },
  { id: "const", label: "সমবেগ (u=১০, a=০)", u: 10, a: 0 },
  { id: "turn", label: "দিক পরিবর্তন (u=+১২, a=−৫)", u: 12, a: -5 },
];

export function AccelerationLab() {
  const [u, setU] = useState(0);
  const [a, setA] = useState(3);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [reversed, setReversed] = useState(false);
  const [showStrobe, setShowStrobe] = useState(true);
  const [showVectors, setShowVectors] = useState(true);
  const [chartMode, setChartMode] = useState<"vt" | "st">("vt");
  const [time, setTime] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const proxyRef = useRef({ t: 0 });

  // GSAP-driven kinematic clock (supports pause, resume, reverse, timeScale, scrub)
  useGSAP(
    () => {
      proxyRef.current.t = 0;
      const tl = gsap.timeline({
        repeat: -1,
        onUpdate: () => {
          setTime(proxyRef.current.t);
        },
      });

      tl.to(proxyRef.current, {
        t: MAX_TIME,
        duration: MAX_TIME,
        ease: "none",
      });

      tl.timeScale(speed);
      if (!isPlaying) tl.pause();
      if (reversed) tl.reversed(true);

      tlRef.current = tl;
    },
    { scope: stageRef, dependencies: [u, a] }
  );

  useEffect(() => {
    tlRef.current?.timeScale(speed);
  }, [speed]);

  // Dynamic world bounds across t in [0, MAX_TIME]
  const { minS, maxS } = useMemo(() => {
    let lo = 0;
    let hi = 0;
    for (let i = 0; i <= 50; i++) {
      const t = (i / 50) * MAX_TIME;
      const s = u * t + 0.5 * a * t * t;
      if (s < lo) lo = s;
      if (s > hi) hi = s;
    }
    const span = Math.max(25, hi - lo);
    return { minS: lo - span * 0.08, maxS: hi + span * 0.12 };
  }, [u, a]);

  const toTrackX = useCallback(
    (s: number) =>
      TRACK_LEFT + ((s - minS) / (maxS - minS)) * (TRACK_RIGHT - TRACK_LEFT),
    [minS, maxS]
  );

  const clampedT = Math.max(0, Math.min(time, MAX_TIME));
  const curV = u + a * clampedT;
  const curS = u * clampedT + 0.5 * a * clampedT * clampedT;
  const carX = toTrackX(curS);
  const originX = toTrackX(0);
  const wheelAngle = curS * 24;

  // Strobe dots every 1 second passed so far
  const strobeDots = useMemo(() => {
    const dots: Array<{ sec: number; x: number }> = [];
    for (let sec = 0; sec <= Math.floor(clampedT + 0.001); sec++) {
      const s = u * sec + 0.5 * a * sec * sec;
      dots.push({ sec, x: toTrackX(s) });
    }
    return dots;
  }, [clampedT, u, a, toTrackX]);

  // Chart series
  const chartData = useMemo(() => {
    const rows: Array<{ t: number; v: number; s: number }> = [];
    for (let i = 0; i <= 25; i++) {
      const t = Number(((i / 25) * MAX_TIME).toFixed(1));
      rows.push({
        t,
        v: Number((u + a * t).toFixed(2)),
        s: Number((u * t + 0.5 * a * t * t).toFixed(2)),
      });
    }
    return rows;
  }, [u, a]);

  const nearestChartT = Number((Math.round(clampedT * 5) / 5).toFixed(1));

  const isBraking = Math.abs(a) >= 0.05 && curV * a < -0.1;
  const isBoosting = Math.abs(a) >= 0.05 && curV * a >= 0;

  const stateLabel =
    Math.abs(a) < 0.05
      ? "সমবেগ (ত্বরণ শূন্য)"
      : isBraking
        ? "মন্দন (বেগ কমছে)"
        : "ত্বরণ (বেগ বাড়ছে)";

  const vVecPx = Math.max(-95, Math.min(95, curV * 4.2));
  const aVecPx = Math.max(-75, Math.min(75, a * 9.5));

  const liveFormulaHtml = useMemo(() => {
    const tStr = clampedT.toFixed(1);
    const tex = `v(${tStr}) = ${u} + (${a})(${tStr}) = ${curV.toFixed(1)}\\text{ m/s} \\quad | \\quad s(${tStr}) = ${curS.toFixed(1)}\\text{ m}`;
    return katex.renderToString(tex, { displayMode: false, throwOnError: false });
  }, [u, a, clampedT, curV, curS]);

  function handleTogglePlay() {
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

  function handleReset() {
    const tl = tlRef.current;
    if (!tl) return;
    tl.reversed(false);
    setReversed(false);
    tl.restart();
    setIsPlaying(true);
  }

  function handleReverse() {
    const tl = tlRef.current;
    if (!tl) return;
    const nextRev = !tl.reversed();
    tl.reversed(nextRev);
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    }
    setReversed(nextRev);
  }

  return (
    <SimulationFrame
      title="ত্বরণ, মন্দন ও বেগ-সময় গ্রাফ সিমুলেটর (GSAP Acceleration Lab)"
      subtitle="GSAP টাইমলাইনে স্ট্রোব বিন্দু, চাকার ঘূর্ণন, বেগ-ত্বরণ ভেক্টর এবং সিঙ্ক্রোনাইজড v–t / s–t গ্রাফ সরাসরি পর্যবেক্ষণ করুন।"
      badge="SSC ও HSC পদার্থবিজ্ঞান · GSAP অ্যানিমেটেড ল্যাব"
      isPlaying={isPlaying}
      onTogglePlay={handleTogglePlay}
      onReset={handleReset}
      speed={speed}
      onSpeedChange={setSpeed}
      telemetry={[
        { label: "সময় (t)", value: `${toBanglaDigits(clampedT.toFixed(2))} s` },
        { label: "আদিবেগ (u)", value: `${toBanglaDigits(u.toFixed(1))} m/s` },
        { label: "তাৎক্ষণিক বেগ (v)", value: `${toBanglaDigits(curV.toFixed(1))} m/s`, highlight: true },
        { label: "ত্বরণ (a)", value: `${toBanglaDigits(a.toFixed(1))} m/s²`, highlight: true },
        { label: "সরণ (s)", value: `${toBanglaDigits(curS.toFixed(1))} m` },
        { label: "অবস্থা", value: stateLabel },
      ]}
    >
      <div ref={stageRef}>
        {/* Live KaTeX Equation Strip */}
        <div
          className="mb-3 overflow-x-auto rounded-xl border border-border bg-surface-muted/40 px-4 py-2 text-center text-xs"
          dangerouslySetInnerHTML={{ __html: liveFormulaHtml }}
        />

        {/* Animated Track SVG */}
        <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="h-auto w-full"
            role="img"
            aria-label="GSAP সুষম ত্বরণ ও মন্দনে চলমান গাড়ি, স্ট্রোব বিন্দু এবং ভেক্টর"
          >
            {/* Origin line s = 0 */}
            <line
              x1={originX}
              y1={36}
              x2={originX}
              y2={TRACK_Y + 28}
              stroke="currentColor"
              strokeOpacity={0.22}
              strokeDasharray="3 3"
            />
            <text
              x={originX}
              y={TRACK_Y + 42}
              textAnchor="middle"
              fontSize={10}
              fill="currentColor"
              opacity={0.65}
            >
              s = ০ m
            </text>

            {/* Road track */}
            <line
              x1={TRACK_LEFT - 14}
              y1={TRACK_Y}
              x2={TRACK_RIGHT + 14}
              y2={TRACK_Y}
              stroke="currentColor"
              strokeOpacity={0.35}
              strokeWidth={2}
            />

            {/* Strobe Dots */}
            {showStrobe
              ? strobeDots.map((dot) => (
                  <g key={dot.sec}>
                    <circle
                      cx={dot.x}
                      cy={TRACK_Y}
                      r={6.5}
                      fill="#2563eb"
                      fillOpacity={0.14}
                    />
                    <circle cx={dot.x} cy={TRACK_Y} r={4} fill="#64748b" />
                    <text
                      x={dot.x}
                      y={TRACK_Y + 18}
                      textAnchor="middle"
                      fontSize={9.5}
                      fill="currentColor"
                      opacity={0.75}
                    >
                      {toBanglaDigits(dot.sec)}s
                    </text>
                  </g>
                ))
              : null}

            {/* Moving Vehicle & Vectors */}
            <g transform={`translate(${carX}, ${TRACK_Y - 14})`}>
              {showVectors ? (
                <>
                  {/* Velocity vector */}
                  {Math.abs(vVecPx) > 3 ? (
                    <>
                      <line
                        x1={0}
                        y1={-24}
                        x2={vVecPx}
                        y2={-24}
                        stroke="#2563eb"
                        strokeWidth={2.5}
                      />
                      <polygon
                        points={
                          vVecPx > 0
                            ? `${vVecPx + 5},-24 ${vVecPx - 3},-28 ${vVecPx - 3},-20`
                            : `${vVecPx - 5},-24 ${vVecPx + 3},-28 ${vVecPx + 3},-20`
                        }
                        fill="#2563eb"
                      />
                      <text
                        x={vVecPx > 0 ? vVecPx + 7 : vVecPx - 20}
                        y={-20}
                        fontSize={10.5}
                        fill="#2563eb"
                        fontWeight={700}
                      >
                        v⃗
                      </text>
                    </>
                  ) : (
                    <text
                      x={0}
                      y={-22}
                      textAnchor="middle"
                      fontSize={10}
                      fill="#2563eb"
                      fontWeight={600}
                    >
                      v = ০
                    </text>
                  )}

                  {/* Acceleration vector */}
                  {Math.abs(aVecPx) > 3 ? (
                    <>
                      <line
                        x1={0}
                        y1={-46}
                        x2={aVecPx}
                        y2={-46}
                        stroke={a > 0 ? "#10b981" : "#ef4444"}
                        strokeWidth={2.5}
                      />
                      <polygon
                        points={
                          aVecPx > 0
                            ? `${aVecPx + 5},-46 ${aVecPx - 3},-50 ${aVecPx - 3},-42`
                            : `${aVecPx - 5},-46 ${aVecPx + 3},-50 ${aVecPx + 3},-42`
                        }
                        fill={a > 0 ? "#10b981" : "#ef4444"}
                      />
                      <text
                        x={aVecPx > 0 ? aVecPx + 7 : aVecPx - 20}
                        y={-42}
                        fontSize={10.5}
                        fill={a > 0 ? "#10b981" : "#ef4444"}
                        fontWeight={700}
                      >
                        a⃗
                      </text>
                    </>
                  ) : null}
                </>
              ) : null}

              {/* Booster / Brake Glow */}
              {isBoosting ? (
                <polygon
                  points={
                    curV >= 0
                      ? "-17,-3 -27,0 -17,3"
                      : "17,-3 27,0 17,3"
                  }
                  fill="#10b981"
                  opacity={0.85}
                />
              ) : null}
              {isBraking ? (
                <circle
                  cx={curV >= 0 ? -15 : 15}
                  cy={0}
                  r={4}
                  fill="#ef4444"
                  opacity={0.9}
                />
              ) : null}

              {/* Car Body */}
              <rect
                x={-16}
                y={-9}
                width={32}
                height={16}
                rx={5}
                fill="#2563eb"
                stroke="#ffffff"
                strokeWidth={1.5}
              />

              {/* Rotating Wheels */}
              <g transform={`translate(-9, 9) rotate(${wheelAngle})`}>
                <circle r={4.2} fill="currentColor" />
                <line x1={-3} y1={0} x2={3} y2={0} stroke="#ffffff" strokeWidth={1.2} />
              </g>
              <g transform={`translate(9, 9) rotate(${wheelAngle})`}>
                <circle r={4.2} fill="currentColor" />
                <line x1={-3} y1={0} x2={3} y2={0} stroke="#ffffff" strokeWidth={1.2} />
              </g>
            </g>

            {/* Top legend */}
            <text x={20} y={22} fontSize={10.5} fill="currentColor" opacity={0.75}>
              নীল তীর: বেগ (v⃗) · সবুজ/লাল তীর: ত্বরণ (a⃗) · ধূসর বিন্দু: প্রতি ১ সেকেন্ডের অবস্থান
            </text>
          </svg>
        </div>

        {/* Controls + Live Synchronized Graph */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.05fr_1fr]">
          <div className="space-y-3.5 rounded-xl border border-border bg-surface-muted/40 p-4">
            {/* GSAP Time Scrubber + Reverse */}
            <div className="rounded-lg border border-border bg-surface/70 p-2.5">
              <div className="mb-1 flex items-center justify-between text-[11px]">
                <span className="font-medium text-foreground">
                  GSAP সময় স্ক্রাবার (t = ০ → ৫ সে.)
                </span>
                <button
                  type="button"
                  onClick={handleReverse}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] transition-colors",
                    reversed
                      ? "border-accent bg-accent/10 font-medium text-accent"
                      : "border-border bg-surface text-muted hover:text-foreground"
                  )}
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{reversed ? "উল্টো চলছে" : "রিভার্স"}</span>
                </button>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.005}
                value={clampedT / MAX_TIME}
                onChange={(e) => {
                  const p = Number(e.target.value);
                  tlRef.current?.pause();
                  tlRef.current?.progress(p);
                  setTime(p * MAX_TIME);
                  setIsPlaying(false);
                }}
                aria-label="GSAP সময় স্ক্রাবার"
                className="w-full accent-accent"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-foreground">আদিবেগ (u)</span>
                <span className="font-mono text-accent">
                  {toBanglaDigits(u.toFixed(1))} m/s
                </span>
              </div>
              <input
                type="range"
                min={-8}
                max={20}
                step={1}
                value={u}
                onChange={(e) => setU(Number(e.target.value))}
                aria-label="আদিবেগ"
                className="w-full accent-accent"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-foreground">ত্বরণ (a)</span>
                <span className="font-mono text-accent">
                  {toBanglaDigits(a.toFixed(1))} m/s²
                </span>
              </div>
              <input
                type="range"
                min={-6}
                max={8}
                step={0.5}
                value={a}
                onChange={(e) => setA(Number(e.target.value))}
                aria-label="ত্বরণ"
                className="w-full accent-accent"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-[11px] font-medium text-subtle">
                দ্রুত উদাহরণ:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setU(p.u);
                      setA(p.a);
                      setReversed(false);
                      setIsPlaying(true);
                    }}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-[11px] transition-colors",
                      u === p.u && a === p.a
                        ? "border-accent bg-accent/10 font-medium text-accent"
                        : "border-border bg-surface text-muted hover:text-foreground"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={showStrobe}
                  onChange={(e) => setShowStrobe(e.target.checked)}
                  className="accent-accent"
                />
                <span>স্ট্রোব বিন্দু (প্রতি ১ সে.)</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={showVectors}
                  onChange={(e) => setShowVectors(e.target.checked)}
                  className="accent-accent"
                />
                <span>ভেক্টর (v⃗ ও a⃗) দেখান</span>
              </label>
            </div>
          </div>

          {/* Synchronized Graph */}
          <div className="rounded-xl border border-border bg-surface-muted/40 p-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setChartMode("vt")}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-medium transition-colors",
                    chartMode === "vt"
                      ? "bg-accent text-white"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  v–t গ্রাফ (ঢাল = a)
                </button>
                <button
                  type="button"
                  onClick={() => setChartMode("st")}
                  className={cn(
                    "rounded-md px-2.5 py-1 font-medium transition-colors",
                    chartMode === "st"
                      ? "bg-accent text-white"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  s–t গ্রাফ (সরণ)
                </button>
              </div>
              <span className="text-[11px] text-subtle">
                {chartMode === "vt"
                  ? "সরলরেখার ঢালই ত্বরণ"
                  : "বক্রতা বেশি মানে ত্বরণ বেশি"}
              </span>
            </div>

            <div className="h-[180px] w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart
                  data={chartData}
                  margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.18} />
                  <XAxis dataKey="t" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{
                      fontSize: "11px",
                      borderRadius: "8px",
                    }}
                  />
                  <ReferenceLine
                    x={nearestChartT}
                    stroke="#f59e0b"
                    strokeDasharray="3 3"
                    strokeWidth={1.75}
                  />
                  <Area
                    type="monotone"
                    dataKey={chartMode === "vt" ? "v" : "s"}
                    name={chartMode === "vt" ? "বেগ v (m/s)" : "সরণ s (m)"}
                    stroke="#2563eb"
                    fill="#2563eb"
                    fillOpacity={0.18}
                    strokeWidth={2.25}
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </SimulationFrame>
  );
}
