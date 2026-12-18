"use client";

import { useMemo, useState } from "react";
import * as d3 from "d3";
import katex from "katex";
import { SimulationFrame } from "@/components/animations/SimulationFrame";
import { toBanglaDigits } from "@/lib/utils";

const W = 600;
const H = 250;
const PAD = { top: 20, right: 24, bottom: 32, left: 42 };

export function D3KatexGraphLab() {
  const [amp, setAmp] = useState(2);
  const [freq, setFreq] = useState(1.5);
  const [phase, setPhase] = useState(0);

  const { pathD, xTicks, yTicks } = useMemo(() => {
    const xScale = d3
      .scaleLinear()
      .domain([0, 2 * Math.PI])
      .range([PAD.left, W - PAD.right]);
    const yScale = d3
      .scaleLinear()
      .domain([-4.5, 4.5])
      .range([H - PAD.bottom, PAD.top]);

    const pts: Array<[number, number]> = [];
    for (let x = 0; x <= 2 * Math.PI + 0.01; x += 0.05) {
      const y = amp * Math.sin(freq * x + (phase * Math.PI) / 180);
      pts.push([x, y]);
    }

    const lineGen = d3
      .line<[number, number]>()
      .x((d) => xScale(d[0]))
      .y((d) => yScale(d[1]))
      .curve(d3.curveMonotoneX);

    return {
      pathD: lineGen(pts) ?? "",
      xTicks: xScale.ticks(6).map((v) => ({ v, px: xScale(v) })),
      yTicks: yScale.ticks(5).map((v) => ({ v, py: yScale(v) })),
    };
  }, [amp, freq, phase]);

  const formulaHtml = useMemo(() => {
    const phaseSign = phase >= 0 ? `+ ${phase}°` : `- ${Math.abs(phase)}°`;
    const tex = `y(x) = ${amp.toFixed(1)} \\sin\\!(${freq.toFixed(1)}x ${phaseSign})`;
    return katex.renderToString(tex, { displayMode: true, throwOnError: false });
  }, [amp, freq, phase]);

  return (
    <SimulationFrame
      title="D3.js + KaTeX গাণিতিক গ্রাফ ও সমীকরণ ল্যাব"
      subtitle="D3 স্কেল ও কার্ভ জেনারেটরের সাথে লাইভ KaTeX সমীকরণ রেন্ডারিং (উচ্চতর গণিত: ত্রিকোণমিতিক লেখচিত্র)।"
      badge="ইঞ্জিন ৪ · D3.js + KaTeX"
      telemetry={[
        { label: "বিস্তার (a)", value: toBanglaDigits(amp.toFixed(1)), highlight: true },
        { label: "কৌণিক গুণক (b)", value: toBanglaDigits(freq.toFixed(1)) },
        { label: "দশা (φ)", value: `${toBanglaDigits(phase)}°` },
      ]}
    >
      <div className="space-y-4">
        <div
          className="rounded-xl border border-border bg-surface-muted/40 px-4 py-2 text-center"
          dangerouslySetInnerHTML={{ __html: formulaHtml }}
        />

        <div className="overflow-hidden rounded-xl border border-border bg-surface-muted/40">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            role="img"
            aria-label="D3 সাইন ফাংশনের লেখচিত্র"
          >
            {/* Horizontal grid & Y ticks */}
            {yTicks.map((t) => (
              <g key={t.v}>
                <line
                  x1={PAD.left}
                  y1={t.py}
                  x2={W - PAD.right}
                  y2={t.py}
                  stroke="currentColor"
                  strokeOpacity={t.v === 0 ? 0.35 : 0.1}
                />
                <text
                  x={PAD.left - 8}
                  y={t.py + 3}
                  textAnchor="end"
                  fontSize={10}
                  fill="currentColor"
                  opacity={0.7}
                >
                  {toBanglaDigits(t.v)}
                </text>
              </g>
            ))}

            {/* X ticks */}
            {xTicks.map((t) => (
              <g key={t.v}>
                <line
                  x1={t.px}
                  y1={PAD.top}
                  x2={t.px}
                  y2={H - PAD.bottom}
                  stroke="currentColor"
                  strokeOpacity={0.08}
                />
                <text
                  x={t.px}
                  y={H - PAD.bottom + 16}
                  textAnchor="middle"
                  fontSize={10}
                  fill="currentColor"
                  opacity={0.7}
                >
                  {toBanglaDigits(t.v)}
                </text>
              </g>
            ))}

            <path
              d={pathD}
              fill="none"
              stroke="#2563eb"
              strokeWidth={2.75}
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="grid gap-4 rounded-xl border border-border bg-surface-muted/40 p-4 sm:grid-cols-3">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span>বিস্তার (a)</span>
              <span className="font-mono text-accent">{toBanglaDigits(amp.toFixed(1))}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4}
              step={0.5}
              value={amp}
              onChange={(e) => setAmp(Number(e.target.value))}
              aria-label="বিস্তার"
              className="w-full accent-accent"
            />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span>কম্পাঙ্ক (b)</span>
              <span className="font-mono text-accent">{toBanglaDigits(freq.toFixed(1))}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4}
              step={0.5}
              value={freq}
              onChange={(e) => setFreq(Number(e.target.value))}
              aria-label="কম্পাঙ্ক"
              className="w-full accent-accent"
            />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span>দশা (φ)</span>
              <span className="font-mono text-accent">{toBanglaDigits(phase)}°</span>
            </div>
            <input
              type="range"
              min={-180}
              max={180}
              step={15}
              value={phase}
              onChange={(e) => setPhase(Number(e.target.value))}
              aria-label="দশা"
              className="w-full accent-accent"
            />
          </div>
        </div>
      </div>
    </SimulationFrame>
  );
}
