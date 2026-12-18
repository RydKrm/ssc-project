"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function PressureAreaLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [forceN, setForceN] = useState(100);
  const [areaCm2, setAreaCm2] = useState(50);
  const [pressT, setPressT] = useState(0);

  const metrics = useMemo(() => {
    const areaM2 = areaCm2 / 10000;
    const pressurePa = Math.round(forceN / areaM2);
    // Visual sink depth on foam (6px..36px)
    const maxSink = Math.min(36, Math.max(6, (pressurePa / 50000) * 28));
    // Visual block width (34px..124px) proportional to area
    const blockWidth = 34 + ((areaCm2 - 20) / 180) * 90;
    return { areaM2, pressurePa, maxSink, blockWidth };
  }, [forceN, areaCm2]);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setPressT(0);
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
      tl.to(proxy, {
        t: 1,
        duration: 1.4,
        ease: "power2.out",
        onUpdate: () => setPressT(proxy.t),
      }).to(proxy, {
        t: 1,
        duration: 1.2,
      });
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [forceN, areaCm2], revertOnUpdate: true }
  );

  function replay() {
    tlRef.current?.restart();
  }

  const sinkPx = pressT * metrics.maxSink;
  const blockX = 280 - metrics.blockWidth / 2;
  const foamTopY = 122;
  const blockBottomY = foamTopY + sinkPx;

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · চাপ (P = F / A)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বল (F) ও ক্ষেত্রফল (A) বদলালে চাপ কীভাবে বদলায়?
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

      <div className="space-y-4 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="pressure-force" className="font-semibold text-foreground">
                প্রযুক্ত বল (F):
              </label>
              <span className="font-mono font-bold text-accent">
                {toBanglaDigits(forceN)} N
              </span>
            </div>
            <input
              id="pressure-force"
              type="range"
              min={50}
              max={300}
              step={25}
              value={forceN}
              onChange={(e) => setForceN(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="pressure-area" className="font-semibold text-foreground">
                সংস্পর্শ ক্ষেত্রফল (A):
              </label>
              <span className="font-mono font-bold text-accent">
                {toBanglaDigits(areaCm2)} cm² ({toBanglaDigits(metrics.areaM2.toFixed(4))} m²)
              </span>
            </div>
            <input
              id="pressure-area"
              type="range"
              min={20}
              max={200}
              step={10}
              value={areaCm2}
              onChange={(e) => setAreaCm2(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>
        </div>

        <svg
          viewBox="0 0 560 185"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="বল ও ক্ষেত্রফলের সাথে চাপের পরিবর্তনের অ্যানিমেশন"
        >
          {/* Force arrow above block */}
          <line
            x1={280}
            y1={20 + sinkPx}
            x2={280}
            y2={56 + sinkPx}
            stroke="#e11d48"
            strokeWidth={3}
          />
          <polygon
            points={`274,${54 + sinkPx} 286,${54 + sinkPx} 280,${64 + sinkPx}`}
            fill="#e11d48"
          />
          <text
            x={294}
            y={42 + sinkPx}
            fontSize={10}
            fontWeight="bold"
            fill="#e11d48"
          >
            F = {toBanglaDigits(forceN)} N
          </text>

          {/* Block pressing down */}
          <rect
            x={blockX}
            y={blockBottomY - 56}
            width={metrics.blockWidth}
            height={56}
            rx={6}
            fill="#2563eb"
            fillOpacity={0.22}
            stroke="#2563eb"
            strokeWidth={2}
          />
          <text
            x={280}
            y={blockBottomY - 24}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight="bold"
            fill="#2563eb"
          >
            A = {toBanglaDigits(areaCm2)} cm²
          </text>

          {/* Soft foam surface with indentation */}
          <path
            d={`M 40 ${foamTopY} L ${blockX - 6} ${foamTopY} Q ${blockX} ${blockBottomY} ${blockX + 6} ${blockBottomY} L ${blockX + metrics.blockWidth - 6} ${blockBottomY} Q ${blockX + metrics.blockWidth} ${blockBottomY} ${blockX + metrics.blockWidth + 6} ${foamTopY} L 520 ${foamTopY} L 520 172 L 40 172 Z`}
            fill="#f59e0b"
            fillOpacity={0.2}
            stroke="#d97706"
            strokeWidth={1.8}
          />
          <text
            x={280}
            y={163}
            textAnchor="middle"
            fontSize={9}
            fill="currentColor"
            opacity={0.75}
          >
            নরম ফোমের তল (চাপ বেশি হলে বেশি দেবে যায়)
          </text>
        </svg>

        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">উৎপন্ন চাপ: </span>
          <span className="font-mono text-accent">
            P = {toBanglaDigits(forceN)} N / {toBanglaDigits(metrics.areaM2.toFixed(4))} m² ={" "}
            <strong>{toBanglaDigits(metrics.pressurePa)} Pa</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
