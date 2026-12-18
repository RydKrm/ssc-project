"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type MaterialId = "wood" | "ice" | "aluminum" | "iron";

const MATERIALS: Record<
  MaterialId,
  {
    name: string;
    density: number; // kg/m^3
    color: string;
    particleCount: number;
  }
> = {
  wood: { name: "কাঠ", density: 600, color: "#d97706", particleCount: 9 },
  ice: { name: "বরফ", density: 920, color: "#0ea5e9", particleCount: 14 },
  aluminum: {
    name: "অ্যালুমিনিয়াম",
    density: 2700,
    color: "#64748b",
    particleCount: 22,
  },
  iron: { name: "লোহা", density: 7800, color: "#334155", particleCount: 34 },
};

export function DensityFloatSinkLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [mat, setMat] = useState<MaterialId>("wood");
  const [dropT, setDropT] = useState(0);

  const spec = MATERIALS[mat];
  const floats = spec.density <= 1000;

  // Fixed cube volume V = 1 m^3 => mass = density * 1 kg
  // Water top at y=86, tank bottom at y=176
  const targetY = useMemo(() => {
    if (mat === "wood") return 66; // mostly above water
    if (mat === "ice") return 80; // ~92% submerged
    return 126; // sinks to bottom
  }, [mat]);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setDropT(0);
      const tl = gsap.timeline();
      tl.to(proxy, {
        t: 1,
        duration: 1.3,
        ease: floats ? "bounce.out" : "power2.in",
        onUpdate: () => setDropT(proxy.t),
      });
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [mat, floats], revertOnUpdate: true }
  );

  function replay() {
    tlRef.current?.restart();
  }

  const blockY = 22 + dropT * (targetY - 22);

  // Deterministic particle positions inside 52x52 cube
  const particles = useMemo(() => {
    const pts: { dx: number; dy: number }[] = [];
    const cols = Math.ceil(Math.sqrt(spec.particleCount));
    for (let i = 0; i < spec.particleCount; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      pts.push({
        dx: 8 + (c + 0.5) * (36 / cols),
        dy: 8 + (r + 0.5) * (36 / cols),
      });
    }
    return pts;
  }, [spec.particleCount]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · ঘনত্ব (ρ = m / V)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            একই আয়তনের (১ m³) ভিন্ন পদার্থের ভর, কণার ঘনত্ব ও পানিতে ভাসা-ডোবা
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

      {/* Material selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {(Object.keys(MATERIALS) as MaterialId[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMat(m)}
            className={cn(
              "rounded-lg border px-3 py-1 text-xs transition-colors",
              mat === m
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {MATERIALS[m].name} ({toBanglaDigits(MATERIALS[m].density)} kg/m³)
          </button>
        ))}
      </div>

      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 190"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="ঘনত্ব ও পানিতে ভাসা-ডোবার অ্যানিমেশন"
        >
          {/* Left box: Zoomed particle packing */}
          <text x={115} y={24} textAnchor="middle" fontSize={10} fontWeight="bold" fill="currentColor">
            ১ m³ আয়তনে কণার ঘনত্ব
          </text>
          <rect
            x={89}
            y={38}
            width={52}
            height={52}
            rx={6}
            fill={spec.color}
            fillOpacity={0.14}
            stroke={spec.color}
            strokeWidth={2}
          />
          {particles.map((pt, idx) => (
            <circle
              key={idx}
              cx={89 + pt.dx}
              cy={38 + pt.dy}
              r={2.3}
              fill={spec.color}
            />
          ))}
          <text x={115} y={110} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill={spec.color}>
            ভর (m) = {toBanglaDigits(spec.density)} kg
          </text>
          <text x={115} y={125} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.75}>
            আয়তন (V) = ১ m³
          </text>

          {/* Right side: Water tank */}
          <rect
            x={250}
            y={86}
            width={270}
            height={92}
            fill="#0284c7"
            fillOpacity={0.18}
          />
          <line x1={250} y1={86} x2={520} y2={86} stroke="#0284c7" strokeWidth={1.8} />
          <path
            d="M 250 40 L 250 178 L 520 178 L 520 40"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.4}
            strokeWidth={2}
          />
          <text x={462} y={102} fontSize={9} fontWeight="bold" fill="#0284c7">
            পানি (১০০০ kg/m³)
          </text>

          {/* Block in tank */}
          <g transform={`translate(358, ${blockY})`}>
            <rect
              width={52}
              height={52}
              rx={6}
              fill={spec.color}
              fillOpacity={0.28}
              stroke={spec.color}
              strokeWidth={2}
            />
            <text
              x={26}
              y={30}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill={spec.color}
            >
              {spec.name}
            </text>
          </g>
        </svg>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">ঘনত্ব (ρ = m / V): </span>
            <strong className="font-mono text-accent">
              {toBanglaDigits(spec.density)} kg / ১ m³ = {toBanglaDigits(spec.density)} kg/m³
            </strong>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">পানিতে অবস্থা: </span>
            <strong
              className={
                floats
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-rose-600 dark:text-rose-400"
              }
            >
              {floats
                ? "ভাসবে (পানির চেয়ে ঘনত্ব কম)"
                : "ডুবে যাবে (পানির চেয়ে ঘনত্ব বেশি)"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
