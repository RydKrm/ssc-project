"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import katex from "katex";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { cn, toBanglaDigits } from "@/lib/utils";

const GRAVITY_PRESETS = [
  { id: "earth", label: "পৃথিবী (৯.৮)", g: 9.8 },
  { id: "moon", label: "চাঁদ (১.৬২)", g: 1.62 },
  { id: "mars", label: "মঙ্গল (৩.৭১)", g: 3.71 },
];

const SVG_W = 640;
const SVG_H = 300;
const PAD_L = 48;
const PAD_R = 26;
const PAD_T = 28;
const PAD_B = 40;

export function ProjectileMotionLab() {
  const [v0, setV0] = useState(28);
  const [angleDeg, setAngleDeg] = useState(45);
  const [gravity, setGravity] = useState(9.8);
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showVectors, setShowVectors] = useState(true);
  const [showComplement, setShowComplement] = useState(true);
  const [chartTab, setChartTab] = useState<"energy" | "range">("energy");
  const [time, setTime] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number | null>(null);

  const rad = (angleDeg * Math.PI) / 180;
  const vx0 = v0 * Math.cos(rad);
  const vy0 = v0 * Math.sin(rad);
  const totalTime = (2 * vy0) / gravity;
  const maxHeight = (vy0 * vy0) / (2 * gravity);
  const range = (v0 * v0 * Math.sin(2 * rad)) / gravity;

  // Complementary angle (90 - theta)
  const compDeg = 90 - angleDeg;
  const compRad = (compDeg * Math.PI) / 180;
  const compMaxH = ((v0 * Math.sin(compRad)) ** 2) / (2 * gravity);
  const compTime = (2 * v0 * Math.sin(compRad)) / gravity;

  // Fixed visual world bounds so changing angle/velocity visibly scales the arc
  const worldMaxX = useMemo(() => Math.max(100, range * 1.12), [range]);
  const worldMaxY = useMemo(
    () => Math.max(35, Math.max(maxHeight, compMaxH) * 1.24),
    [maxHeight, compMaxH]
  );

  const toSx = useCallback(
    (x: number) => PAD_L + (x / worldMaxX) * (SVG_W - PAD_L - PAD_R),
    [worldMaxX]
  );
  const toSy = useCallback(
    (y: number) =>
      SVG_H - PAD_B - (y / worldMaxY) * (SVG_H - PAD_T - PAD_B),
    [worldMaxY]
  );

  useEffect(() => {
    if (!isPlaying) {
      lastTsRef.current = null;
      return;
    }

    const tick = (ts: number) => {
      if (lastTsRef.current === null) {
        lastTsRef.current = ts;
      }
      const dt = Math.min(0.05, (ts - lastTsRef.current) / 1000) * speed;
      lastTsRef.current = ts;

      setTime((prev) => {
        const next = prev + dt;
        if (next >= totalTime) {
          return 0;
        }
        return next;
      });

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, speed, totalTime]);

  const clampedTime = Math.min(time, totalTime);
  const curX = vx0 * clampedTime;
  const curY = Math.max(0, vy0 * clampedTime - 0.5 * gravity * clampedTime ** 2);
  const curVy = vy0 - gravity * clampedTime;

  const fullPath = useMemo(() => {
    const pts: string[] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * totalTime;
      const x = vx0 * t;
      const y = Math.max(0, vy0 * t - 0.5 * gravity * t * t);
      pts.push(`${i === 0 ? "M" : "L"} ${toSx(x).toFixed(1)} ${toSy(y).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [totalTime, vx0, vy0, gravity, toSx, toSy]);

  const activeTrailPath = useMemo(() => {
    const pts: string[] = [];
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * clampedTime;
      const x = vx0 * t;
      const y = Math.max(0, vy0 * t - 0.5 * gravity * t * t);
      pts.push(`${i === 0 ? "M" : "L"} ${toSx(x).toFixed(1)} ${toSy(y).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [clampedTime, vx0, vy0, gravity, toSx, toSy]);

  const compPath = useMemo(() => {
    const pts: string[] = [];
    const cvx = v0 * Math.cos(compRad);
    const cvy = v0 * Math.sin(compRad);
    const steps = 50;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * compTime;
      const x = cvx * t;
      const y = Math.max(0, cvy * t - 0.5 * gravity * t * t);
      pts.push(`${i === 0 ? "M" : "L"} ${toSx(x).toFixed(1)} ${toSy(y).toFixed(1)}`);
    }
    return pts.join(" ");
  }, [v0, compRad, compTime, gravity, toSx, toSy]);

  // Energy data across flight for 1 kg mass
  const energyData = useMemo(() => {
    const rows: Array<{ t: string; ek: number; ep: number }> = [];
    const samples = 24;
    for (let i = 0; i <= samples; i++) {
      const t = (i / samples) * totalTime;
      const y = Math.max(0, vy0 * t - 0.5 * gravity * t * t);
      const vy = vy0 - gravity * t;
      const vSq = vx0 * vx0 + vy * vy;
      rows.push({
        t: t.toFixed(1),
        ek: Math.round(0.5 * vSq),
        ep: Math.round(gravity * y),
      });
    }
    return rows;
  }, [totalTime, vx0, vy0, gravity]);

  // D3 Range vs Angle R(theta) curve (0 to 90 deg)
  const d3RangeChart = useMemo(() => {
    const maxR = (v0 * v0) / gravity;
    const xScale = d3.scaleLinear().domain([0, 90]).range([30, 268]);
    const yScale = d3.scaleLinear().domain([0, maxR * 1.08]).range([136, 16]);

    const pts: Array<[number, number]> = [];
    for (let deg = 0; deg <= 90; deg += 2) {
      const r = (v0 * v0 * Math.sin((2 * deg * Math.PI) / 180)) / gravity;
      pts.push([deg, r]);
    }
    const lineGen = d3
      .line<[number, number]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]))
      .curve(d3.curveMonotoneX);

    return {
      pathD: lineGen(pts) ?? "",
      curX: xScale(angleDeg),
      curY: yScale(range),
      compX: xScale(90 - angleDeg),
      compY: yScale(range),
      peakX: xScale(45),
      peakY: yScale(maxR),
    };
  }, [v0, gravity, angleDeg, range]);

  const liveFormulaHtml = useMemo(() => {
    const tex = `R = \\frac{${v0}^2 \\sin(${2 * angleDeg}^\\circ)}{${gravity}} = ${range.toFixed(1)}\\text{ m} \\quad | \\quad H_{\\max} = ${maxHeight.toFixed(1)}\\text{ m}`;
    return katex.renderToString(tex, { displayMode: false, throwOnError: false });
  }, [v0, angleDeg, gravity, range, maxHeight]);

  const bx = toSx(curX);
  const by = toSy(curY);
  const vecScale = 1.9;
  const vxPx = vx0 * vecScale;
  const vyPx = -curVy * vecScale; // SVG y points down

  const peakX = toSx(range / 2);
  const peakY = toSy(maxHeight);

  return (
    <SimulationFrame
      title="প্রাসের গতি ও বেগ উপাংশ সিমুলেটর (Projectile Lab)"
      subtitle="আদিবেগ (v₀), নিক্ষেপণ কোণ (θ) এবং অভিকর্ষজ ত্বরণ (g) বদলে ভেক্টর উপাংশ ও গতিপথ পর্যবেক্ষণ করুন।"
      badge="HSC পদার্থবিজ্ঞান · দ্বিমাত্রিক গতি"
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setTime(0);
        setIsPlaying(true);
      }}
      speed={speed}
      onSpeedChange={setSpeed}
      telemetry={[
        { label: "সময় (t)", value: `${toBanglaDigits(clampedTime.toFixed(2))} s` },
        { label: "অনুভূমিক বেগ (vₓ)", value: `${toBanglaDigits(vx0.toFixed(1))} m/s`, highlight: true },
        { label: "উল্লম্ব বেগ (vᵧ)", value: `${toBanglaDigits(curVy.toFixed(1))} m/s` },
        { label: "সর্বোচ্চ উচ্চতা (Hₘₐₓ)", value: `${toBanglaDigits(maxHeight.toFixed(1))} m` },
        { label: "উড্ডয়নকাল (T)", value: `${toBanglaDigits(totalTime.toFixed(2))} s` },
        { label: "পাল্লা (R)", value: `${toBanglaDigits(range.toFixed(1))} m`, highlight: true },
      ]}
    >
      {/* Live KaTeX Equation Strip */}
      <div
        className="mb-3 overflow-x-auto rounded-xl border border-border bg-surface-muted/40 px-4 py-2 text-center text-xs"
        dangerouslySetInnerHTML={{ __html: liveFormulaHtml }}
      />

      {/* Main SVG Trajectory Canvas */}
      <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="h-auto w-full"
          role="img"
          aria-label="প্রাসের পরাবৃত্তাকার গতিপথ এবং বেগের উপাংশ ভেক্টর"
        >
          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const gy = toSy(worldMaxY * frac);
            return (
              <line
                key={frac}
                x1={PAD_L}
                y1={gy}
                x2={SVG_W - PAD_R}
                y2={gy}
                stroke="currentColor"
                strokeOpacity={0.08}
              />
            );
          })}

          {/* Axes */}
          <line
            x1={PAD_L}
            y1={SVG_H - PAD_B}
            x2={SVG_W - PAD_R}
            y2={SVG_H - PAD_B}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={1.5}
          />
          <line
            x1={PAD_L}
            y1={PAD_T}
            x2={PAD_L}
            y2={SVG_H - PAD_B}
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={1.5}
          />

          {/* Complementary angle arc */}
          {showComplement && compDeg !== angleDeg ? (
            <path
              d={compPath}
              fill="none"
              stroke="#8b5cf6"
              strokeWidth={1.75}
              strokeDasharray="5 4"
              strokeOpacity={0.7}
            />
          ) : null}

          {/* Full predicted trajectory */}
          <path
            d={fullPath}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.2}
            strokeDasharray="4 4"
            strokeWidth={1.75}
          />

          {/* Active trail */}
          <path
            d={activeTrailPath}
            fill="none"
            stroke="#2563eb"
            strokeWidth={2.75}
            strokeLinecap="round"
          />

          {/* Hmax indicator */}
          <line
            x1={peakX}
            y1={peakY}
            x2={peakX}
            y2={SVG_H - PAD_B}
            stroke="currentColor"
            strokeOpacity={0.22}
            strokeDasharray="3 3"
          />
          <text
            x={peakX}
            y={Math.max(16, peakY - 8)}
            textAnchor="middle"
            fontSize={10.5}
            fill="currentColor"
            opacity={0.75}
          >
            Hₘₐₓ = {toBanglaDigits(maxHeight.toFixed(1))} m
          </text>

          {/* Range marker */}
          <circle cx={toSx(range)} cy={SVG_H - PAD_B} r={3.5} fill="#2563eb" />
          <text
            x={toSx(range)}
            y={SVG_H - PAD_B + 16}
            textAnchor="middle"
            fontSize={10.5}
            fill="currentColor"
            opacity={0.8}
          >
            R = {toBanglaDigits(range.toFixed(1))} m
          </text>

          {/* Angle indicator at origin */}
          <text
            x={PAD_L + 10}
            y={SVG_H - PAD_B - 8}
            fontSize={10.5}
            fill="#2563eb"
            fontWeight={600}
          >
            θ = {toBanglaDigits(angleDeg)}°
          </text>
          {showComplement && compDeg !== angleDeg ? (
            <text
              x={PAD_L + 10}
              y={22}
              fontSize={10.5}
              fill="#8b5cf6"
              fontWeight={500}
            >
              তুলনা: ৯০°−θ = {toBanglaDigits(compDeg)}° (একই পাল্লা!)
            </text>
          ) : null}

          {/* Moving Ball + Vectors */}
          <g transform={`translate(${bx}, ${by})`}>
            {showVectors ? (
              <>
                {/* vx */}
                <line
                  x1={0}
                  y1={0}
                  x2={vxPx}
                  y2={0}
                  stroke="#10b981"
                  strokeWidth={2.25}
                />
                <polygon
                  points={`${vxPx + 5},0 ${vxPx - 3},-3.5 ${vxPx - 3},3.5`}
                  fill="#10b981"
                />
                <text x={vxPx + 6} y={4} fontSize={10} fill="#10b981" fontWeight={700}>
                  vₓ
                </text>

                {/* vy */}
                {Math.abs(vyPx) > 2 ? (
                  <>
                    <line
                      x1={0}
                      y1={0}
                      x2={0}
                      y2={vyPx}
                      stroke="#f59e0b"
                      strokeWidth={2.25}
                    />
                    <polygon
                      points={
                        vyPx < 0
                          ? `0,${vyPx - 5} -3.5,${vyPx + 3} 3.5,${vyPx + 3}`
                          : `0,${vyPx + 5} -3.5,${vyPx - 3} 3.5,${vyPx - 3}`
                      }
                      fill="#f59e0b"
                    />
                    <text
                      x={7}
                      y={vyPx < 0 ? vyPx + 4 : vyPx - 2}
                      fontSize={10}
                      fill="#f59e0b"
                      fontWeight={700}
                    >
                      vᵧ
                    </text>
                  </>
                ) : null}

                {/* Total v */}
                <line
                  x1={0}
                  y1={0}
                  x2={vxPx}
                  y2={vyPx}
                  stroke="#2563eb"
                  strokeWidth={1.6}
                  strokeDasharray="3 2"
                />
              </>
            ) : null}

            <circle r={7} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
          </g>
        </svg>
      </div>

      {/* Controls + Energy Chart */}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4 rounded-xl border border-border bg-surface-muted/40 p-4">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">আদিবেগ (v₀)</span>
              <span className="font-mono text-accent">{toBanglaDigits(v0)} m/s</span>
            </div>
            <input
              type="range"
              min={12}
              max={45}
              step={1}
              value={v0}
              onChange={(e) => {
                setV0(Number(e.target.value));
                setTime(0);
              }}
              aria-label="আদিবেগ"
              className="w-full accent-accent"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">নিক্ষেপণ কোণ (θ)</span>
              <span className="font-mono text-accent">{toBanglaDigits(angleDeg)}°</span>
            </div>
            <input
              type="range"
              min={15}
              max={80}
              step={1}
              value={angleDeg}
              onChange={(e) => {
                setAngleDeg(Number(e.target.value));
                setTime(0);
              }}
              aria-label="নিক্ষেপণ কোণ"
              className="w-full accent-accent"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted">গ্রহ (g):</span>
            {GRAVITY_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setGravity(preset.g);
                  setTime(0);
                }}
                className={cn(
                  "rounded-lg border px-2.5 py-1 text-xs transition-colors",
                  gravity === preset.g
                    ? "border-accent bg-accent/10 font-medium text-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1 text-xs">
            <label className="inline-flex cursor-pointer items-center gap-2 text-foreground">
              <input
                type="checkbox"
                checked={showVectors}
                onChange={(e) => setShowVectors(e.target.checked)}
                className="accent-accent"
              />
              <span>বেগের উপাংশ (vₓ, vᵧ) দেখান</span>
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2 text-foreground">
              <input
                type="checkbox"
                checked={showComplement}
                onChange={(e) => setShowComplement(e.target.checked)}
                className="accent-accent"
              />
              <span>পূরক কোণ (৯০° − θ) তুলনা</span>
            </label>
          </div>

          {/* Time Scrubber */}
          <div className="border-t border-border/70 pt-3">
            <div className="mb-1 flex justify-between text-[11px] text-subtle">
              <span>সময় স্ক্রাবার (যেকোনো মুহূর্তে থামিয়ে দেখুন)</span>
              <span className="font-mono text-accent">
                {toBanglaDigits(clampedTime.toFixed(2))} / {toBanglaDigits(totalTime.toFixed(2))} s
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={totalTime}
              step={0.01}
              value={clampedTime}
              onChange={(e) => {
                setIsPlaying(false);
                setTime(Number(e.target.value));
              }}
              aria-label="সময় স্ক্রাবার"
              className="w-full accent-accent"
            />
          </div>
        </div>

        {/* Energy Conservation or D3 R(theta) Chart */}
        <div className="rounded-xl border border-border bg-surface-muted/40 p-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setChartTab("energy")}
                className={cn(
                  "rounded-md px-2 py-1 font-medium transition-colors",
                  chartTab === "energy"
                    ? "bg-accent text-white"
                    : "text-muted hover:text-foreground"
                )}
              >
                শক্তির নিত্যতা
              </button>
              <button
                type="button"
                onClick={() => setChartTab("range")}
                className={cn(
                  "rounded-md px-2 py-1 font-medium transition-colors",
                  chartTab === "range"
                    ? "bg-accent text-white"
                    : "text-muted hover:text-foreground"
                )}
              >
                D3 পাল্লা R(θ)
              </button>
            </div>
            <span className="text-[11px] text-subtle">
              {chartTab === "energy"
                ? "সবুজ: গতিশক্তি · হলুদ: বিভবশক্তি"
                : "৪৫°-এ পাল্লা সর্বোচ্চ"}
            </span>
          </div>

          {chartTab === "energy" ? (
            <div className="h-[155px] w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={energyData} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.18} />
                  <XAxis dataKey="t" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{
                      fontSize: "11px",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="ek"
                    name="গতিশক্তি (J)"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.22}
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="ep"
                    name="বিভবশক্তি (J)"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.22}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <svg viewBox="0 0 280 155" className="h-[155px] w-full" role="img" aria-label="D3 পাল্লা বনাম কোণ গ্রাফ">
              <line x1="30" y1="136" x2="268" y2="136" stroke="currentColor" strokeOpacity={0.3} />
              <line x1="30" y1="16" x2="30" y2="136" stroke="currentColor" strokeOpacity={0.3} />
              <path d={d3RangeChart.pathD} fill="none" stroke="#2563eb" strokeWidth={2.25} />
              {/* Horizontal line connecting theta and 90-theta */}
              <line
                x1={Math.min(d3RangeChart.curX, d3RangeChart.compX)}
                y1={d3RangeChart.curY}
                x2={Math.max(d3RangeChart.curX, d3RangeChart.compX)}
                y2={d3RangeChart.compY}
                stroke="#8b5cf6"
                strokeDasharray="3 3"
                strokeWidth={1.5}
              />
              <circle cx={d3RangeChart.peakX} cy={d3RangeChart.peakY} r={3.5} fill="#10b981" />
              <circle cx={d3RangeChart.curX} cy={d3RangeChart.curY} r={4.5} fill="#2563eb" />
              <circle cx={d3RangeChart.compX} cy={d3RangeChart.compY} r={4.5} fill="#8b5cf6" />
              <text x="149" y="150" textAnchor="middle" fontSize={9.5} fill="currentColor" opacity={0.7}>
                নিক্ষেপণ কোণ θ (০° → ৯০°)
              </text>
            </svg>
          )}
        </div>
      </div>
    </SimulationFrame>
  );
}
