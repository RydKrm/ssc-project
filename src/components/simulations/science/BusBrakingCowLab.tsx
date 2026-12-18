"use client";

import { useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

// Physics constants from the problem
const A1 = 0.05; // m/s^2
const T1 = 400; // s (reaches 4000 m at 20 m/s)
const S1 = 4000; // m
const V_PEAK = 20; // m/s
const T2 = 28; // s braking time
const TOTAL_T = T1 + T2; // 428 s
const A2 = -V_PEAK / T2; // -5/7 m/s^2
const S_STOP = S1 + 0.5 * V_PEAK * T2; // 4280 m
const S_COW = 4300; // m (bus stand)

function getStateAtTime(t: number): { s: number; v: number; phase: 1 | 2 | 3 } {
  if (t <= T1) {
    return {
      s: 0.5 * A1 * t * t,
      v: A1 * t,
      phase: 1,
    };
  }
  if (t < TOTAL_T) {
    const dt = t - T1;
    return {
      s: S1 + V_PEAK * dt + 0.5 * A2 * dt * dt,
      v: Math.max(0, V_PEAK + A2 * dt),
      phase: 2,
    };
  }
  return {
    s: S_STOP,
    v: 0,
    phase: 3,
  };
}

export function BusBrakingCowLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [tNow, setTNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setTNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.8,
        onRepeat: () => {
          proxy.t = 0;
          setTNow(0);
        },
      });

      // Phase 1 (0 -> 400s) in 4.2s, Phase 2 (400 -> 428s) slowed down in 2.6s so braking is clearly visible
      tl.to(proxy, {
        t: T1,
        duration: 4.2,
        ease: "none",
        onUpdate: () => setTNow(proxy.t),
      }).to(proxy, {
        t: TOTAL_T,
        duration: 2.6,
        ease: "none",
        onUpdate: () => setTNow(proxy.t),
      });

      tlRef.current = tl;
    },
    { scope: containerRef }
  );

  const curT = Math.min(TOTAL_T, Math.max(0, tNow));
  const { s: curS, v: curV, phase } = getStateAtTime(curT);

  // Map 0..4350 m onto SVG x=44..540 (and zoomed inset or clear markers)
  const busX = 44 + (curS / 4350) * 490;
  const brakeX = 44 + (S1 / 4350) * 490;
  const stopX = 44 + (S_STOP / 4350) * 490;
  const cowX = 44 + (S_COW / 4350) * 490;
  const wheelAngle = curS * 2.5;

  const chart = useMemo(() => {
    const w = 560;
    const h = 190;
    const pad = { l: 46, r: 22, t: 20, b: 32 };

    const xScale = d3.scaleLinear().domain([0, 440]).range([pad.l, w - pad.r]);
    const yScale = d3.scaleLinear().domain([0, 24]).range([h - pad.b, pad.t]);

    const tTicks = [0, 100, 200, 300, 400, 428];
    const vTicks = [0, 5, 10, 15, 20];

    const fullPts: Array<[number, number]> = [
      [0, 0],
      [T1, V_PEAK],
      [TOTAL_T, 0],
    ];

    const livePts: Array<[number, number]> = [[0, 0]];
    if (curT > 0 && curT <= T1) {
      livePts.push([curT, curV]);
    } else if (curT > T1) {
      livePts.push([T1, V_PEAK]);
      livePts.push([curT, curV]);
    }

    const line = d3
      .line<[number, number]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]));

    const area = d3
      .area<[number, number]>()
      .x((d) => xScale(d[0]))
      .y0(yScale(0))
      .y1((d) => yScale(d[1]));

    const brakeAreaPts: Array<[number, number]> =
      curT > T1
        ? [
            [T1, V_PEAK],
            [curT, curV],
          ]
        : [];

    return {
      w,
      h,
      x0: xScale(0),
      xMax: xScale(440),
      y0: yScale(0),
      yMax: yScale(24),
      tGrid: tTicks.map((t) => ({ t, x: xScale(t) })),
      vGrid: vTicks.map((v) => ({ v, y: yScale(v) })),
      fullPath: line(fullPts) ?? "",
      livePath: line(livePts) ?? "",
      liveArea: area(livePts) ?? "",
      brakeArea: brakeAreaPts.length ? area(brakeAreaPts) ?? "" : "",
      dotX: xScale(curT),
      dotY: yScale(curV),
      xBrake: xScale(T1),
      yPeak: yScale(V_PEAK),
    };
  }, [curT, curV]);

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
    setTNow(0);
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
            GSAP + D3 সৃজনশীল সিমুলেশন · বাস বনাম গরু ব্রেকিং পরীক্ষা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            ৪.৩ km পথে বাসের ত্বরণ, ব্রেকিং দূরত্ব (২৮০ m) ও ২০ m নিরাপদ ব্যবধান
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            t={toBanglaDigits(curT.toFixed(0))}s · s={toBanglaDigits(curS.toFixed(0))}m · v={toBanglaDigits(curV.toFixed(1))} m/s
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

      {/* Live Status Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-surface-muted/30 px-4 py-2 text-xs">
        {phase === 1 ? (
          <span className="font-semibold text-blue-600 dark:text-blue-400">
            ধাপ ১ (০–৪০০ s): ০.০৫ m/s² সুষম ত্বরণে বাস ৪,০০০ m অতিক্রম করছে...
          </span>
        ) : phase === 2 ? (
          <span className="font-semibold text-rose-600 dark:text-rose-400">
            ধাপ ২ (ব্রেক!): ৩০০ m সামনে গরু দেখে ড্রাইভার ব্রেক কষেছেন (v = ২০ m/s → ০)
          </span>
        ) : (
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            ফলাফল: ২৮০ m গিয়ে ৪,২৮০ m-এ বাস থেমেছে — গরুর ২০ m আগেই নিরাপদ!
          </span>
        )}
        <span className="text-muted">
          গরু পর্যন্ত বাকি দূরত্ব:{" "}
          <strong className="text-foreground">{toBanglaDigits(Math.max(0, S_COW - curS).toFixed(0))} m</strong>
        </span>
      </div>

      <div className="space-y-4 p-4">
        {/* Road SVG */}
        <svg
          viewBox="0 0 600 100"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="বাসস্ট্যান্ডের পথে বাস ও গরুর অবস্থান"
        >
          {/* Road */}
          <line x1={44} y1={68} x2={560} y2={68} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2.5} />

          {/* Markers */}
          <text x={44} y={84} textAnchor="middle" fontSize={8.5} fill="currentColor" opacity={0.65}>
            ০ m
          </text>
          <line x1={brakeX} y1={52} x2={brakeX} y2={72} stroke="#f59e0b" strokeDasharray="2 2" strokeWidth={1.5} />
          <text x={brakeX - 4} y={84} textAnchor="end" fontSize={8.5} fill="#d97706">
            ৪০০০ m (ব্রেক)
          </text>
          <line x1={stopX} y1={54} x2={stopX} y2={72} stroke="#10b981" strokeWidth={1.5} />
          <line x1={cowX} y1={32} x2={cowX} y2={72} stroke="#ef4444" strokeDasharray="2 2" strokeWidth={1.5} />
          <text x={cowX + 4} y={84} textAnchor="start" fontSize={8.5} fill="#dc2626">
            ৪৩০০ m (গরু)
          </text>

          {/* Cow icon at 4300 m */}
          <g transform={`translate(${cowX + 8}, 55)`}>
            <ellipse cx={0} cy={0} rx={9} ry={5.5} fill="#92400e" />
            <circle cx={-8} cy={-4} r={3.5} fill="#78350f" />
            <line x1={-5} y1={4} x2={-5} y2={12} stroke="#78350f" strokeWidth={2} />
            <line x1={5} y1={4} x2={5} y2={12} stroke="#78350f" strokeWidth={2} />
            <text x={0} y={-12} textAnchor="middle" fontSize={8} fontWeight="bold" fill="#dc2626">
              গরু
            </text>
          </g>

          {/* Bus SVG */}
          <g transform={`translate(${busX}, 48)`}>
            <rect x={-26} y={-10} width={52} height={20} rx={4} fill={phase === 2 ? "#e11d48" : "#2563eb"} />
            <rect x={-21} y={-6} width={10} height={7} rx={1} fill="#dbeafe" />
            <rect x={-8} y={-6} width={10} height={7} rx={1} fill="#dbeafe" />
            <rect x={5} y={-6} width={10} height={7} rx={1} fill="#dbeafe" />
            <rect x={18} y={-6} width={5} height={9} rx={1} fill="#bfdbfe" />
            <g transform={`translate(-15, 13) rotate(${wheelAngle})`}>
              <circle r={6} fill="#0f172a" stroke="#e2e8f0" strokeWidth={1.5} />
              <line x1={-4} y1={0} x2={4} y2={0} stroke="#e2e8f0" strokeWidth={1} />
            </g>
            <g transform={`translate(15, 13) rotate(${wheelAngle})`}>
              <circle r={6} fill="#0f172a" stroke="#e2e8f0" strokeWidth={1.5} />
              <line x1={-4} y1={0} x2={4} y2={0} stroke="#e2e8f0" strokeWidth={1} />
            </g>
          </g>
        </svg>

        {/* v-t Graph */}
        <div className="rounded-xl border border-border bg-surface-muted/40 p-3">
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-foreground">বেগ–সময় (v–t) গ্রাফ</span>
            <span className="text-[11px] text-muted">
              ১ম অংশ ক্ষেত্রফল = <strong className="text-blue-600 dark:text-blue-400">৪,০০০ m</strong> · ব্রেকিং ক্ষেত্রফল ={" "}
              <strong className="text-rose-600 dark:text-rose-400">২৮০ m</strong>
            </span>
          </div>

          <svg viewBox={`0 0 ${chart.w} ${chart.h}`} className="h-auto w-full">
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
                <text x={tg.x} y={chart.y0 + 13} textAnchor="middle" fontSize={8.5} fill="currentColor" opacity={0.7}>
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
                <text x={chart.x0 - 6} y={vg.y + 3} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>
                  {toBanglaDigits(vg.v)}
                </text>
              </g>
            ))}

            {/* Brake divider */}
            <line x1={chart.xBrake} y1={chart.yMax} x2={chart.xBrake} y2={chart.y0} stroke="#f59e0b" strokeOpacity={0.4} strokeDasharray="4 3" />

            {/* Axes */}
            <line x1={chart.x0} y1={chart.y0} x2={chart.xMax} y2={chart.y0} stroke="currentColor" strokeOpacity={0.45} />
            <line x1={chart.x0} y1={chart.yMax} x2={chart.x0} y2={chart.y0} stroke="currentColor" strokeOpacity={0.45} />
            <text x={chart.x0 + 6} y={chart.yMax + 8} textAnchor="start" fontSize={9} fill="currentColor" opacity={0.75}>
              v (m/s)
            </text>
            <text x={chart.xMax} y={chart.y0 + 25} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.75}>
              সময় t (s)
            </text>

            {/* Areas & Paths */}
            <path d={chart.liveArea} fill="#2563eb" fillOpacity={0.16} />
            {chart.brakeArea ? <path d={chart.brakeArea} fill="#e11d48" fillOpacity={0.28} /> : null}
            <path d={chart.fullPath} fill="none" stroke="#2563eb" strokeOpacity={0.22} strokeWidth={1.5} strokeDasharray="4 3" />
            <path d={chart.livePath} fill="none" stroke="#2563eb" strokeWidth={2.6} />

            {/* Peak point */}
            <circle cx={chart.xBrake} cy={chart.yPeak} r={3.5} fill="#f59e0b" />

            {/* Live dot */}
            <circle cx={chart.dotX} cy={chart.dotY} r={4.8} fill={phase === 2 ? "#e11d48" : "#2563eb"} stroke="#ffffff" strokeWidth={1.6} />
          </svg>
        </div>
      </div>
    </div>
  );
}
