"use client";

import { useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface DataPoint {
  min: number;
  sec: number;
  kmh: number;
  ms: number;
}

const TRIP_POINTS: DataPoint[] = [
  { min: 0, sec: 0, kmh: 18, ms: 5 },
  { min: 5, sec: 300, kmh: 36, ms: 10 },
  { min: 10, sec: 600, kmh: 54, ms: 15 },
  { min: 15, sec: 900, kmh: 54, ms: 15 },
  { min: 20, sec: 1200, kmh: 54, ms: 15 },
  { min: 25, sec: 1500, kmh: 36, ms: 10 },
  { min: 30, sec: 1800, kmh: 18, ms: 5 },
];

const TOTAL_MIN = 30;

function getVelocityAtMin(min: number): number {
  if (min <= 10) return 5 + min; // 5 -> 15 m/s
  if (min <= 20) return 15; // uniform 15 m/s
  return 15 - (min - 20); // 15 -> 5 m/s
}

function getDistanceMetersAtMin(min: number): number {
  if (min <= 10) {
    const v = getVelocityAtMin(min);
    return ((5 + v) / 2) * (min * 60);
  }
  const d1 = ((5 + 15) / 2) * 600; // 6000 m in first 10 min
  if (min <= 20) {
    return d1 + 15 * ((min - 10) * 60);
  }
  const d2 = d1 + 15 * 600; // 15000 m at 20 min
  const v = getVelocityAtMin(min);
  return d2 + ((15 + v) / 2) * ((min - 20) * 60);
}

function getPhaseLabel(min: number): { title: string; color: string } {
  if (min < 10) {
    return {
      title: "অংশ ১ (০–১০ min): সুষম ত্বরণ (+০.০১৬৭ m/s²)",
      color: "text-blue-600 dark:text-blue-400",
    };
  }
  if (min <= 20) {
    return {
      title: "অংশ ২ (১০–২০ min): সমবেগ (১৫ m/s, ত্বরণ = ০)",
      color: "text-emerald-600 dark:text-emerald-400",
    };
  }
  return {
    title: "অংশ ৩ (২০–৩০ min): সুষম মন্দন (−০.০১৬৭ m/s²)",
    color: "text-amber-600 dark:text-amber-400",
  };
}

export function JaflongMicrobusLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [minNow, setMinNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { m: 0 };
      setMinNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.5,
        onRepeat: () => {
          proxy.m = 0;
          setMinNow(0);
        },
      });

      tl.to(proxy, {
        m: TOTAL_MIN,
        duration: 7.5,
        ease: "none",
        onUpdate: () => setMinNow(proxy.m),
      });

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  const curMin = Math.min(TOTAL_MIN, Math.max(0, minNow));
  const curV = getVelocityAtMin(curMin);
  const curKmh = curV * 3.6;
  const curDistKm = getDistanceMetersAtMin(curMin) / 1000;
  const totalDistKm = getDistanceMetersAtMin(TOTAL_MIN) / 1000; // 21 km
  const busX = 48 + (curDistKm / totalDistKm) * 470;
  const wheelAngle = curDistKm * 360;
  const phase = getPhaseLabel(curMin);

  const chart = useMemo(() => {
    const w = 560;
    const h = 230;
    const pad = { l: 48, r: 22, t: 24, b: 36 };

    const xScale = d3.scaleLinear().domain([0, 30]).range([pad.l, w - pad.r]);
    const yScale = d3.scaleLinear().domain([0, 18]).range([h - pad.b, pad.t]);

    const tTicks = [0, 5, 10, 15, 20, 25, 30];
    const vTicks = [0, 5, 10, 15];

    const livePts: Array<[number, number]> = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const m = (i / steps) * curMin;
      livePts.push([m, getVelocityAtMin(m)]);
    }

    const first5Pts: Array<[number, number]> = [
      [0, 5],
      [Math.min(5, curMin), getVelocityAtMin(Math.min(5, curMin))],
    ];

    const line = d3
      .line<[number, number]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]));

    const area = d3
      .area<[number, number]>()
      .x((d) => xScale(d[0]))
      .y0(yScale(0))
      .y1((d) => yScale(d[1]));

    return {
      w,
      h,
      x0: xScale(0),
      xMax: xScale(30),
      y0: yScale(0),
      yMax: yScale(18),
      tGrid: tTicks.map((t) => ({ t, x: xScale(t) })),
      vGrid: vTicks.map((v) => ({ v, y: yScale(v) })),
      fullPath: line(TRIP_POINTS.map((p) => [p.min, p.ms])) ?? "",
      livePath: line(livePts) ?? "",
      liveArea: area(livePts) ?? "",
      first5Area: curMin > 0 ? area(first5Pts) ?? "" : "",
      dots: TRIP_POINTS.map((p) => ({
        ...p,
        x: xScale(p.min),
        y: yScale(p.ms),
        reached: p.min <= curMin + 0.05,
      })),
      dotX: xScale(curMin),
      dotY: yScale(curV),
      x10: xScale(10),
      x20: xScale(20),
    };
  }, [curMin, curV]);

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
    setMinNow(0);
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
            GSAP + D3 সৃজনশীল সিমুলেশন · জাফলং যাত্রা (৩০ মিনিট)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            রাজীবের মাইক্রোবাসের স্পিডোমিটার ও বেগ–সময় (v–t) লেখচিত্র
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            t={toBanglaDigits(curMin.toFixed(1))}m · v={toBanglaDigits(curV.toFixed(1))} m/s ({toBanglaDigits(curKmh.toFixed(0))} km/h)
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

      {/* Phase banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-surface-muted/30 px-4 py-2 text-xs">
        <span className={`font-semibold ${phase.color}`}>{phase.title}</span>
        <span className="text-muted">
          মোট অতিক্রান্ত দূরত্ব: <strong className="text-foreground">{toBanglaDigits(curDistKm.toFixed(2))} km</strong> / ২১.০০ km
        </span>
      </div>

      <div className="space-y-4 p-4">
        {/* Microbus Track */}
        <svg
          viewBox="0 0 600 84"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="সিলেট থেকে জাফলং পথে রাজীবের মাইক্রোবাস"
        >
          <line x1={48} y1={62} x2={548} y2={62} stroke="currentColor" strokeOpacity={0.3} strokeWidth={2} />
          <text x={48} y={76} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
            যাত্রা শুরু (০ km)
          </text>
          <text x={298} y={76} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.55}>
            ১০.৫ km
          </text>
          <text x={548} y={76} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
            ২১ km
          </text>

          {/* Microbus SVG */}
          <g transform={`translate(${busX}, 44)`}>
            <rect x={-22} y={-8} width={44} height={18} rx={4} fill="#0284c7" />
            <rect x={-18} y={-5} width={10} height={7} rx={1} fill="#e0f2fe" />
            <rect x={-5} y={-5} width={10} height={7} rx={1} fill="#e0f2fe" />
            <rect x={8} y={-5} width={10} height={7} rx={1} fill="#bae6fd" />
            <g transform={`translate(-13, 12) rotate(${wheelAngle})`}>
              <circle r={5.5} fill="#0f172a" stroke="#e2e8f0" strokeWidth={1.5} />
              <line x1={-3.5} y1={0} x2={3.5} y2={0} stroke="#e2e8f0" strokeWidth={1} />
            </g>
            <g transform={`translate(13, 12) rotate(${wheelAngle})`}>
              <circle r={5.5} fill="#0f172a" stroke="#e2e8f0" strokeWidth={1.5} />
              <line x1={-3.5} y1={0} x2={3.5} y2={0} stroke="#e2e8f0" strokeWidth={1} />
            </g>
          </g>
        </svg>

        {/* Full v-t Graph */}
        <div className="rounded-xl border border-border bg-surface-muted/40 p-3">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-foreground">বেগ–সময় (v–t) লেখচিত্র (m/s বনাম মিনিট)</span>
            <span className="text-[11px] text-muted">
              প্রথম ৫ মিনিটের ক্ষেত্রফল = <strong className="text-sky-600 dark:text-sky-400">২.২৫ km</strong>
            </span>
          </div>

          <svg viewBox={`0 0 ${chart.w} ${chart.h}`} className="h-auto w-full">
            {/* Gridlines & Ticks */}
            {chart.tGrid.map((tg) => (
              <g key={`t-${tg.t}`}>
                <line
                  x1={tg.x}
                  y1={chart.yMax}
                  x2={tg.x}
                  y2={chart.y0}
                  stroke="currentColor"
                  strokeOpacity={0.1}
                  strokeDasharray="2 2"
                />
                <text x={tg.x} y={chart.y0 + 13} textAnchor="middle" fontSize={9.5} fill="currentColor" opacity={0.7}>
                  {toBanglaDigits(tg.t)}
                </text>
              </g>
            ))}

            {chart.vGrid.map((vg) => (
              <g key={`v-${vg.v}`}>
                <line
                  x1={chart.x0}
                  y1={vg.y}
                  x2={chart.xMax}
                  y2={vg.y}
                  stroke="currentColor"
                  strokeOpacity={0.1}
                  strokeDasharray="2 2"
                />
                <text x={chart.x0 - 7} y={vg.y + 3.5} textAnchor="end" fontSize={9.5} fill="currentColor" opacity={0.7}>
                  {toBanglaDigits(vg.v)}
                </text>
              </g>
            ))}

            {/* Phase dividers at 10m and 20m */}
            <line x1={chart.x10} y1={chart.yMax} x2={chart.x10} y2={chart.y0} stroke="#2563eb" strokeOpacity={0.25} strokeDasharray="4 3" />
            <line x1={chart.x20} y1={chart.yMax} x2={chart.x20} y2={chart.y0} stroke="#f59e0b" strokeOpacity={0.3} strokeDasharray="4 3" />

            {/* Axes */}
            <line x1={chart.x0} y1={chart.y0} x2={chart.xMax} y2={chart.y0} stroke="currentColor" strokeOpacity={0.45} />
            <line x1={chart.x0} y1={chart.yMax} x2={chart.x0} y2={chart.y0} stroke="currentColor" strokeOpacity={0.45} />
            <text x={chart.x0 + 6} y={chart.yMax + 8} textAnchor="start" fontSize={9.5} fill="currentColor" opacity={0.75}>
              বেগ v (m/s)
            </text>
            <text x={chart.xMax} y={chart.y0 + 28} textAnchor="end" fontSize={9.5} fill="currentColor" opacity={0.75}>
              সময় t (মিনিট)
            </text>

            {/* Areas & Lines */}
            <path d={chart.liveArea} fill="#10b981" fillOpacity={0.14} />
            {chart.first5Area ? (
              <path d={chart.first5Area} fill="#0284c7" fillOpacity={0.22} />
            ) : null}
            <path d={chart.fullPath} fill="none" stroke="#10b981" strokeOpacity={0.22} strokeWidth={1.6} strokeDasharray="4 3" />
            <path d={chart.livePath} fill="none" stroke="#10b981" strokeWidth={2.8} />

            {/* 7 Plotted Points */}
            {chart.dots.map((d) => (
              <g key={`pt-${d.min}`}>
                <circle
                  cx={d.x}
                  cy={d.y}
                  r={d.reached ? 4 : 3}
                  fill={d.reached ? "#10b981" : "transparent"}
                  stroke="#10b981"
                  strokeOpacity={d.reached ? 1 : 0.4}
                  strokeWidth={1.5}
                />
                <text
                  x={d.x}
                  y={d.y - 8}
                  textAnchor="middle"
                  fontSize={8.5}
                  fill="currentColor"
                  opacity={d.reached ? 0.85 : 0.35}
                >
                  {toBanglaDigits(d.ms)}
                </text>
              </g>
            ))}

            {/* Active crosshair & dot */}
            <line x1={chart.dotX} y1={chart.dotY} x2={chart.dotX} y2={chart.y0} stroke="#10b981" strokeOpacity={0.45} strokeDasharray="2 2" />
            <circle cx={chart.dotX} cy={chart.dotY} r={5} fill="#0284c7" stroke="#ffffff" strokeWidth={1.8} />
          </svg>
        </div>
      </div>
    </div>
  );
}
