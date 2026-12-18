"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type MaterialType = "rubber" | "steel";

export function ElasticityHookesLawLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mat, setMat] = useState<MaterialType>("rubber");
  const [forceN, setForceN] = useState(40); // 10 .. 100 N
  const [stretchPx, setStretchPx] = useState(0);

  const metrics = useMemo(() => {
    // A = 1 cm^2 = 1e-4 m^2 => stress = F / 1e-4 = F * 10 kPa
    // Rubber: deltaL = F * 0.15 cm (out of L = 100 cm) => strain = F * 0.0015 => Y = 6.67 MPa (constant!)
    // Steel:  deltaL = F * 0.0015 cm (100x stiffer visually scaled) => Y = 667 MPa (constant!)
    const targetStretchPx =
      mat === "rubber" ? (forceN / 100) * 60 : (forceN / 100) * 12;
    const deltaLCm =
      mat === "rubber"
        ? +(forceN * 0.15).toFixed(1)
        : +(forceN * 0.015).toFixed(2);
    const stressKpa = forceN * 10;
    const strain = +(deltaLCm / 100).toFixed(4);
    const youngsMpa = mat === "rubber" ? "৬.৬৭ MPa" : "৬৬.৭ MPa (ইস্পাত অনেক বেশি!)";
    return { targetStretchPx, deltaLCm, stressKpa, strain, youngsMpa };
  }, [mat, forceN]);

  useGSAP(
    () => {
      const proxy = { s: 0 };
      setStretchPx(0);
      gsap.to(proxy, {
        s: metrics.targetStretchPx,
        duration: 1.0,
        ease: "elastic.out(1, 0.45)",
        onUpdate: () => setStretchPx(proxy.s),
      });
    },
    {
      scope: containerRef,
      dependencies: [mat, forceN, metrics.targetStretchPx],
      revertOnUpdate: true,
    }
  );

  function replay() {
    const proxy = { s: 0 };
    setStretchPx(0);
    gsap.to(proxy, {
      s: metrics.targetStretchPx,
      duration: 1.05,
      ease: "elastic.out(1, 0.4)",
      onUpdate: () => setStretchPx(proxy.s),
    });
  }

  // Generate zigzag spring path from y=24 to y = 88 + stretchPx
  const springTop = 24;
  const springBottom = 88 + stretchPx;
  const coils = 8;
  const stepY = (springBottom - springTop) / coils;
  let springPath = `M 145 ${springTop}`;
  for (let i = 0; i < coils; i++) {
    const yMid = springTop + (i + 0.5) * stepY;
    const yEnd = springTop + (i + 1) * stepY;
    const xOff = i % 2 === 0 ? 13 : -13;
    springPath += ` L ${145 + xOff} ${yMid} L 145 ${yEnd}`;
  }

  // Live dot on Stress vs Strain graph (origin at x=355, y=162)
  // Stress (Y axis) goes up 0..100px for F=0..100N
  // Strain (X axis): for rubber goes 0..145px; for steel goes 0..28px
  const curFraction =
    metrics.targetStretchPx > 0 ? Math.min(1.1, stretchPx / metrics.targetStretchPx) : 0;
  const stressY = 162 - curFraction * (forceN / 100) * 100;
  const strainX =
    mat === "rubber"
      ? 355 + curFraction * (forceN / 100) * 145
      : 355 + curFraction * (forceN / 100) * 28;

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · হুকের সূত্র ও ইয়ং-এর গুণাঙ্ক (Y)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            পীড়ন বনাম বিকৃতি গ্রাফ এবং ইয়ং-এর গুণাঙ্ক (Y) কীভাবে স্থিতিস্থাপকতা ঠিক করে?
          </h4>
        </div>
        <button
          type="button"
          onClick={replay}
          aria-label="আবার দেখান"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Material toggle */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMat("rubber")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            mat === "rubber"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. রাবার (ছোট Y → কম স্থিতিস্থাপক)
        </button>
        <button
          type="button"
          onClick={() => setMat("steel")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            mat === "steel"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. ইস্পাত (বিশাল Y → অনেক বেশি স্থিতিস্থাপক!)
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="elastic-force" className="font-semibold text-foreground">
              ঝুলানো বল (F) পরিবর্তন করে দেখো (Y ধ্রুবক থাকবে):
            </label>
            <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono font-bold text-accent">
              {toBanglaDigits(forceN)} N
            </span>
          </div>
          <input
            id="elastic-force"
            type="range"
            min={10}
            max={100}
            step={10}
            value={forceN}
            onChange={(e) => setForceN(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>

        <svg
          viewBox="0 0 560 205"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="হুকের সূত্র ও ইয়ং-এর গুণাঙ্ক গ্রাফ অ্যানিমেশন"
        >
          {/* LEFT: Spring / Wire stretch */}
          <rect x={95} y={14} width={100} height={10} rx={3} fill="currentColor" opacity={0.45} />
          <line x1={78} y1={88} x2={205} y2={88} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 3" />
          <text x={72} y={91} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>
            আদি L
          </text>

          <path
            d={springPath}
            fill="none"
            stroke={mat === "rubber" ? "#d97706" : "#2563eb"}
            strokeWidth={mat === "rubber" ? 3 : 2.6}
            strokeLinejoin="round"
          />

          <g transform={`translate(120, ${springBottom})`}>
            <rect
              width={50}
              height={32}
              rx={6}
              fill="#e11d48"
              fillOpacity={0.2}
              stroke="#e11d48"
              strokeWidth={2}
            />
            <text x={25} y={20} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
              {toBanglaDigits(forceN)} N
            </text>
          </g>

          {stretchPx > 3 ? (
            <g>
              <line x1={192} y1={88} x2={192} y2={springBottom} stroke="#10b981" strokeWidth={2} />
              <text x={200} y={(88 + springBottom) / 2 + 3} fontSize={9} fontWeight="bold" fill="#10b981">
                ΔL = {toBanglaDigits(metrics.deltaLCm)} cm
              </text>
            </g>
          ) : null}

          {/* RIGHT: Live Stress vs Strain Graph (Slope = Y) */}
          <text x={445} y={24} textAnchor="middle" fontSize={10} fontWeight="bold" fill="currentColor">
            পীড়ন বনাম বিকৃতি গ্রাফ (ঢাল = Y)
          </text>

          {/* Axes */}
          <line x1={355} y1={42} x2={355} y2={162} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.8} />
          <line x1={355} y1={162} x2={525} y2={162} stroke="currentColor" strokeOpacity={0.5} strokeWidth={1.8} />
          <text x={348} y={48} textAnchor="end" fontSize={8.8} fill="currentColor" opacity={0.8}>
            পীড়ন (σ)
          </text>
          <text x={522} y={176} textAnchor="end" fontSize={8.8} fill="currentColor" opacity={0.8}>
            বিকৃতি (ε) →
          </text>

          {/* Steel reference line (steep slope = large Y) */}
          <line
            x1={355}
            y1={162}
            x2={383}
            y2={62}
            stroke="#2563eb"
            strokeWidth={mat === "steel" ? 3 : 1.5}
            strokeOpacity={mat === "steel" ? 1 : 0.35}
          />
          <text x={386} y={58} fontSize={8.5} fontWeight="bold" fill="#2563eb" opacity={mat === "steel" ? 1 : 0.5}>
            ইস্পাত (Y বিশাল!)
          </text>

          {/* Rubber reference line (shallow slope = small Y) */}
          <line
            x1={355}
            y1={162}
            x2={500}
            y2={62}
            stroke="#d97706"
            strokeWidth={mat === "rubber" ? 3 : 1.5}
            strokeOpacity={mat === "rubber" ? 1 : 0.35}
          />
          <text x={496} y={76} textAnchor="middle" fontSize={8.5} fontWeight="bold" fill="#d97706" opacity={mat === "rubber" ? 1 : 0.5}>
            রাবার (Y কম)
          </text>

          {/* Live animated point on the selected curve */}
          <line x1={355} y1={stressY} x2={strainX} y2={stressY} stroke="#10b981" strokeDasharray="3 2" strokeWidth={1.2} />
          <line x1={strainX} y1={stressY} x2={strainX} y2={162} stroke="#10b981" strokeDasharray="3 2" strokeWidth={1.2} />
          <circle
            cx={strainX}
            cy={stressY}
            r={5}
            fill={mat === "rubber" ? "#d97706" : "#2563eb"}
            stroke="#ffffff"
            strokeWidth={1.5}
          />
        </svg>

        {/* Metrics row proving Y = Stress / Strain stays constant */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">পীড়ন (σ): </span>
            <strong className="font-mono text-foreground">{toBanglaDigits(metrics.stressKpa)} kPa</strong>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">বিকৃতি (ε): </span>
            <strong className="font-mono text-foreground">{toBanglaDigits(metrics.strain)}</strong>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs">
            <span className="text-emerald-700 dark:text-emerald-300">গুণাঙ্ক Y = σ / ε: </span>
            <strong className="font-mono text-emerald-700 dark:text-emerald-300">
              {metrics.youngsMpa}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
