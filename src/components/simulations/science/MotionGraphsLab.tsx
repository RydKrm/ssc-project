"use client";

import { useMemo, useRef, useState } from "react";
import * as d3 from "d3";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type GraphScenarioId = "uniform" | "accel" | "decel" | "rest";

interface Scenario {
  id: GraphScenarioId;
  label: string;
  u: number;
  a: number;
  s0: number;
  totalT: number;
  maxS: number;
  maxV: number;
  trackMaxS: number;
  tTicks: number[];
  sTicks: number[];
  vTicks: number[];
  stDesc: string;
  vtDesc: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "uniform",
    label: "১. সমবেগ (v = ১০)",
    u: 10,
    a: 0,
    s0: 0,
    totalT: 5,
    maxS: 55,
    maxV: 15,
    trackMaxS: 55,
    tTicks: [0, 1, 2, 3, 4, 5],
    sTicks: [0, 10, 20, 30, 40, 50],
    vTicks: [0, 5, 10, 15],
    stDesc: "মূলবিন্দুগামী সরলরেখা (ঢাল = বেগ ১০ m/s)",
    vtDesc: "সমান্তরাল সরলরেখা (ঢাল = ০, ক্ষেত্রফল = ৫০ m)",
  },
  {
    id: "accel",
    label: "২. সুষম ত্বরণ (a = +২)",
    u: 0,
    a: 2,
    s0: 0,
    totalT: 10,
    maxS: 105,
    maxV: 22,
    trackMaxS: 100,
    tTicks: [0, 2, 4, 6, 8, 10],
    sTicks: [0, 20, 40, 60, 80, 100],
    vTicks: [0, 4, 8, 12, 16, 20],
    stDesc: "উপরের দিকে বাঁকানো পরাবৃত্ত (১০ সেকেন্ডে ১০০ m, ঢাল ক্রমশ বাড়ছে)",
    vtDesc: "উর্ধ্বমুখী সরলরেখা (ঢাল = +২ m/s², ত্রিভুজের ক্ষেত্রফল = ১০০ m)",
  },
  {
    id: "decel",
    label: "৩. মন্দন / ব্রেক (a = −২)",
    u: 20,
    a: -2,
    s0: 0,
    totalT: 10,
    maxS: 105,
    maxV: 22,
    trackMaxS: 100,
    tTicks: [0, 2, 4, 6, 8, 10],
    sTicks: [0, 20, 40, 60, 80, 100],
    vTicks: [0, 4, 8, 12, 16, 20],
    stDesc: "ক্রমে সমতল হয়ে আসা বক্ররেখা (১০ সেকেন্ডে ১০০ m-এ গিয়ে স্থির)",
    vtDesc: "নিম্নমুখী সরলরেখা (ঢাল = −২ m/s², ত্রিভুজের ক্ষেত্রফল = ১০০ m)",
  },
  {
    id: "rest",
    label: "৪. স্থির বস্তু (v = ০)",
    u: 0,
    a: 0,
    s0: 25,
    totalT: 5,
    maxS: 50,
    maxV: 10,
    trackMaxS: 55,
    tTicks: [0, 1, 2, 3, 4, 5],
    sTicks: [0, 10, 20, 30, 40, 50],
    vTicks: [0, 5, 10],
    stDesc: "সময় অক্ষের সমান্তরাল রেখা (অবস্থান ২৫m-এ স্থির)",
    vtDesc: "সময় অক্ষের ওপর v = ০ (ক্ষেত্রফল = ০ m)",
  },
];

interface MotionGraphsLabProps {
  mode?: GraphScenarioId;
}

export function MotionGraphsLab({ mode }: MotionGraphsLabProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const initialScenario =
    (mode ? SCENARIOS.find((s) => s.id === mode) : undefined) ?? SCENARIOS[1];
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(initialScenario);
  const scenario = mode
    ? SCENARIOS.find((s) => s.id === mode) ?? SCENARIOS[1]
    : selectedScenario;
  const [tNow, setTNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setTNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.4,
        onRepeat: () => {
          proxy.t = 0;
          setTNow(0);
        },
      });

      tl.to(proxy, {
        t: scenario.totalT,
        duration: scenario.totalT > 5 ? 6.5 : 4.5,
        ease: "none",
        onUpdate: () => setTNow(proxy.t),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [scenario.id, scenario.totalT], revertOnUpdate: true }
  );

  const curT = Math.min(scenario.totalT, Math.max(0, tNow));
  const curV = scenario.u + scenario.a * curT;
  const curS = scenario.s0 + scenario.u * curT + 0.5 * scenario.a * curT * curT;

  const bikeX = 48 + (curS / scenario.trackMaxS) * 480;
  const wheelAngle = (curS - scenario.s0) * 14;

  // D3 scales, gridlines, integer-second data points & live paths for both charts
  const charts = useMemo(() => {
    const pad = { l: 38, r: 16, t: 18, b: 28 };
    const w = 300;
    const h = 185;

    const xScale = d3.scaleLinear().domain([0, scenario.totalT]).range([pad.l, w - pad.r]);
    const yScaleS = d3.scaleLinear().domain([0, scenario.maxS]).range([h - pad.b, pad.t]);
    const yScaleV = d3.scaleLinear().domain([0, scenario.maxV]).range([h - pad.b, pad.t]);

    const sPts: Array<[number, number]> = [];
    const vPts: Array<[number, number]> = [];
    const steps = 80;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * curT;
      const s = scenario.s0 + scenario.u * t + 0.5 * scenario.a * t * t;
      const v = scenario.u + scenario.a * t;
      sPts.push([t, s]);
      vPts.push([t, v]);
    }

    const fullSPts: Array<[number, number]> = [];
    const fullVPts: Array<[number, number]> = [];
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * scenario.totalT;
      fullSPts.push([t, scenario.s0 + scenario.u * t + 0.5 * scenario.a * t * t]);
      fullVPts.push([t, scenario.u + scenario.a * t]);
    }

    const sampleDots = Array.from({ length: scenario.totalT + 1 }, (_, sec) => {
      const s = scenario.s0 + scenario.u * sec + 0.5 * scenario.a * sec * sec;
      const v = scenario.u + scenario.a * sec;
      return {
        sec,
        reached: sec <= curT + 0.02,
        sx: xScale(sec),
        sy: yScaleS(s),
        vx: xScale(sec),
        vy: yScaleV(v),
      };
    });

    const lineS = d3
      .line<[number, number]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScaleS(d[1]));

    const lineV = d3
      .line<[number, number]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScaleV(d[1]));

    const areaV = d3
      .area<[number, number]>()
      .x((d) => xScale(d[0]))
      .y0(yScaleV(0))
      .y1((d) => yScaleV(d[1]));

    return {
      w,
      h,
      pad,
      sPath: lineS(sPts) ?? "",
      sFullPath: lineS(fullSPts) ?? "",
      vPath: lineV(vPts) ?? "",
      vFullPath: lineV(fullVPts) ?? "",
      vAreaPath: areaV(vPts) ?? "",
      dotSx: xScale(curT),
      dotSy: yScaleS(curS),
      dotVx: xScale(curT),
      dotVy: yScaleV(curV),
      x0: xScale(0),
      xMax: xScale(scenario.totalT),
      yS0: yScaleS(0),
      ySMax: yScaleS(scenario.maxS),
      yV0: yScaleV(0),
      yVMax: yScaleV(scenario.maxV),
      tGrid: scenario.tTicks.map((val) => ({ val, x: xScale(val) })),
      sGrid: scenario.sTicks.map((val) => ({ val, y: yScaleS(val) })),
      vGrid: scenario.vTicks.map((val) => ({ val, y: yScaleV(val) })),
      sampleDots,
    };
  }, [scenario, curT, curS, curV]);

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
            GSAP + D3 গ্রাফ ল্যাব · s–t এবং v–t লেখচিত্র
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বাইকের গতির সাথে সাথে s–t ও v–t গ্রাফ কীভাবে আঁকা হয়
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            t={toBanglaDigits(curT.toFixed(1))}s · s={toBanglaDigits(curS.toFixed(0))}m · v={toBanglaDigits(curV.toFixed(0))} m/s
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

      {/* Scenario Selector (only when no fixed mode is passed) */}
      {!mode ? (
        <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setSelectedScenario(sc)}
              className={cn(
                "rounded-lg border px-2.5 py-1 text-xs transition-colors",
                scenario.id === sc.id
                  ? "border-accent bg-accent/10 font-semibold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {sc.label}
            </button>
          ))}
        </div>
      ) : null}

      {/* Visual Stage */}
      <div className="space-y-4 p-4">
        {/* Bike Track */}
        <svg
          viewBox="0 0 600 84"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="গতির সাথে রিয়াদের বাইকের অবস্থান"
        >
          <line x1={48} y1={62} x2={528} y2={62} stroke="currentColor" strokeOpacity={0.3} strokeWidth={2} />
          <text x={48} y={76} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
            ০ m
          </text>
          <text x={288} y={76} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.55}>
            {toBanglaDigits(Math.round(scenario.trackMaxS / 2))} m
          </text>
          <text x={528} y={76} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.65}>
            {toBanglaDigits(scenario.trackMaxS)} m
          </text>
          <g transform={`translate(${bikeX}, 46)`}>
            <g transform={`translate(-12, 9) rotate(${wheelAngle})`}>
              <circle r={6} fill="none" stroke="currentColor" strokeWidth={2} />
              <line x1={-4} y1={0} x2={4} y2={0} stroke="currentColor" strokeWidth={1} />
            </g>
            <g transform={`translate(12, 9) rotate(${wheelAngle})`}>
              <circle r={6} fill="none" stroke="currentColor" strokeWidth={2} />
              <line x1={-4} y1={0} x2={4} y2={0} stroke="currentColor" strokeWidth={1} />
            </g>
            <path d="M -15 4 L -5 -4 L 8 -4 L 14 5 L 8 7 L -12 7 Z" fill="#2563eb" />
            <circle cx={-1} cy={-14} r={4.2} fill="#f59e0b" />
            <path d="M -4 -9 L 3 -9 L 5 -3 L -4 -2 Z" fill="#1e293b" />
          </g>
        </svg>

        {/* Side-by-side s-t and v-t D3 graphs */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* s-t Graph */}
          <div className="rounded-xl border border-border bg-surface-muted/40 p-3">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-bold text-foreground">সরণ–সময় (s–t) গ্রাফ</span>
              <span className="text-[11px] text-accent">ঢাল = বেগ (v)</span>
            </div>
            <svg viewBox={`0 0 ${charts.w} ${charts.h}`} className="h-auto w-full">
              {/* Gridlines & Ticks */}
              {charts.tGrid.map((tg) => (
                <g key={`st-t-${tg.val}`}>
                  <line
                    x1={tg.x}
                    y1={charts.ySMax}
                    x2={tg.x}
                    y2={charts.yS0}
                    stroke="currentColor"
                    strokeOpacity={0.1}
                    strokeDasharray="2 2"
                  />
                  <text x={tg.x} y={charts.yS0 + 11} textAnchor="middle" fontSize={8} fill="currentColor" opacity={0.65}>
                    {toBanglaDigits(tg.val)}
                  </text>
                </g>
              ))}
              {charts.sGrid.map((sg) => (
                <g key={`st-s-${sg.val}`}>
                  <line
                    x1={charts.x0}
                    y1={sg.y}
                    x2={charts.xMax}
                    y2={sg.y}
                    stroke="currentColor"
                    strokeOpacity={0.1}
                    strokeDasharray="2 2"
                  />
                  <text x={charts.x0 - 5} y={sg.y + 3} textAnchor="end" fontSize={8} fill="currentColor" opacity={0.65}>
                    {toBanglaDigits(sg.val)}
                  </text>
                </g>
              ))}

              {/* Axes */}
              <line x1={charts.x0} y1={charts.yS0} x2={charts.xMax} y2={charts.yS0} stroke="currentColor" strokeOpacity={0.4} />
              <line x1={charts.x0} y1={charts.ySMax} x2={charts.x0} y2={charts.yS0} stroke="currentColor" strokeOpacity={0.4} />
              <text x={charts.x0 + 4} y={charts.ySMax + 6} textAnchor="start" fontSize={8.5} fill="currentColor" opacity={0.7}>
                s (m)
              </text>
              <text x={charts.xMax} y={charts.yS0 + 22} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>
                সময় t (s)
              </text>

              {/* Full guide curve & live animated curve */}
              <path d={charts.sFullPath} fill="none" stroke="#2563eb" strokeOpacity={0.2} strokeWidth={1.5} strokeDasharray="3 3" />
              <path d={charts.sPath} fill="none" stroke="#2563eb" strokeWidth={2.5} />

              {/* Integer-second data points */}
              {charts.sampleDots.map((d) => (
                <circle
                  key={`s-dot-${d.sec}`}
                  cx={d.sx}
                  cy={d.sy}
                  r={d.reached ? 2.8 : 2}
                  fill={d.reached ? "#2563eb" : "transparent"}
                  stroke="#2563eb"
                  strokeOpacity={d.reached ? 0.95 : 0.35}
                  strokeWidth={1.2}
                />
              ))}

              {/* Live crosshair & active dot */}
              <line x1={charts.dotSx} y1={charts.dotSy} x2={charts.dotSx} y2={charts.yS0} stroke="#2563eb" strokeOpacity={0.4} strokeDasharray="2 2" />
              <line x1={charts.x0} y1={charts.dotSy} x2={charts.dotSx} y2={charts.dotSy} stroke="#2563eb" strokeOpacity={0.4} strokeDasharray="2 2" />
              <circle cx={charts.dotSx} cy={charts.dotSy} r={4.5} fill="#2563eb" stroke="#ffffff" strokeWidth={1.5} />
            </svg>
            <p className="mt-1 text-[11px] text-muted">{scenario.stDesc}</p>
          </div>

          {/* v-t Graph */}
          <div className="rounded-xl border border-border bg-surface-muted/40 p-3">
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className="font-bold text-foreground">বেগ–সময় (v–t) গ্রাফ</span>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400">
                ঢাল = a · ক্ষেত্রফল = s
              </span>
            </div>
            <svg viewBox={`0 0 ${charts.w} ${charts.h}`} className="h-auto w-full">
              {/* Gridlines & Ticks */}
              {charts.tGrid.map((tg) => (
                <g key={`vt-t-${tg.val}`}>
                  <line
                    x1={tg.x}
                    y1={charts.yVMax}
                    x2={tg.x}
                    y2={charts.yV0}
                    stroke="currentColor"
                    strokeOpacity={0.1}
                    strokeDasharray="2 2"
                  />
                  <text x={tg.x} y={charts.yV0 + 11} textAnchor="middle" fontSize={8} fill="currentColor" opacity={0.65}>
                    {toBanglaDigits(tg.val)}
                  </text>
                </g>
              ))}
              {charts.vGrid.map((vg) => (
                <g key={`vt-v-${vg.val}`}>
                  <line
                    x1={charts.x0}
                    y1={vg.y}
                    x2={charts.xMax}
                    y2={vg.y}
                    stroke="currentColor"
                    strokeOpacity={0.1}
                    strokeDasharray="2 2"
                  />
                  <text x={charts.x0 - 5} y={vg.y + 3} textAnchor="end" fontSize={8} fill="currentColor" opacity={0.65}>
                    {toBanglaDigits(vg.val)}
                  </text>
                </g>
              ))}

              {/* Axes */}
              <line x1={charts.x0} y1={charts.yV0} x2={charts.xMax} y2={charts.yV0} stroke="currentColor" strokeOpacity={0.4} />
              <line x1={charts.x0} y1={charts.yVMax} x2={charts.x0} y2={charts.yV0} stroke="currentColor" strokeOpacity={0.4} />
              <text x={charts.x0 + 4} y={charts.yVMax + 6} textAnchor="start" fontSize={8.5} fill="currentColor" opacity={0.7}>
                v (m/s)
              </text>
              <text x={charts.xMax} y={charts.yV0 + 22} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>
                সময় t (s)
              </text>

              {/* Full guide line, shaded area & live animated line */}
              <path d={charts.vFullPath} fill="none" stroke="#10b981" strokeOpacity={0.22} strokeWidth={1.5} strokeDasharray="3 3" />
              <path d={charts.vAreaPath} fill="#10b981" fillOpacity={0.22} />
              <path d={charts.vPath} fill="none" stroke="#10b981" strokeWidth={2.5} />

              {/* Integer-second data points */}
              {charts.sampleDots.map((d) => (
                <circle
                  key={`v-dot-${d.sec}`}
                  cx={d.vx}
                  cy={d.vy}
                  r={d.reached ? 2.8 : 2}
                  fill={d.reached ? "#10b981" : "transparent"}
                  stroke="#10b981"
                  strokeOpacity={d.reached ? 0.95 : 0.35}
                  strokeWidth={1.2}
                />
              ))}

              {/* Live crosshair & active dot */}
              <line x1={charts.dotVx} y1={charts.dotVy} x2={charts.dotVx} y2={charts.yV0} stroke="#10b981" strokeOpacity={0.4} strokeDasharray="2 2" />
              <line x1={charts.x0} y1={charts.dotVy} x2={charts.dotVx} y2={charts.dotVy} stroke="#10b981" strokeOpacity={0.4} strokeDasharray="2 2" />
              <circle cx={charts.dotVx} cy={charts.dotVy} r={4.5} fill="#10b981" stroke="#ffffff" strokeWidth={1.5} />
            </svg>
            <p className="mt-1 text-[11px] text-muted">{scenario.vtDesc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
