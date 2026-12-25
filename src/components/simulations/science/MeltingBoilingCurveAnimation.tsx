"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface CurvePoint {
  pct: number; // 0..100 heat added
  temp: number; // °C
  x: number;
  y: number;
  stage: "ice" | "melting" | "water" | "boiling" | "steam";
}

// Piecewise mapping from heat progress (0..100) to SVG graph coords (x: 56..430, y: 186..42)
function sampleCurve(pct: number): CurvePoint {
  const clamped = Math.max(0, Math.min(100, pct));
  const x = 56 + (clamped / 100) * 374;

  // -20°C -> y=184, 0°C -> y=156, 100°C -> y=68, 120°C -> y=42
  let temp = -20;
  let y = 184;
  let stage: CurvePoint["stage"] = "ice";

  if (clamped < 15) {
    const t = clamped / 15;
    temp = -20 + t * 20;
    y = 184 - t * 28;
    stage = "ice";
  } else if (clamped < 38) {
    temp = 0;
    y = 156;
    stage = "melting";
  } else if (clamped < 64) {
    const t = (clamped - 38) / 26;
    temp = t * 100;
    y = 156 - t * 88;
    stage = "water";
  } else if (clamped < 88) {
    temp = 100;
    y = 68;
    stage = "boiling";
  } else {
    const t = (clamped - 88) / 12;
    temp = 100 + t * 20;
    y = 68 - t * 26;
    stage = "steam";
  }

  return { pct: clamped, temp: Math.round(temp), x, y, stage };
}

const STAGE_META: Record<
  CurvePoint["stage"],
  { label: string; color: string; desc: string }
> = {
  ice: {
    label: "বরফ গরম হচ্ছে",
    color: "#3b82f6",
    desc: "তাপ দিলে বরফের কণাগুলোর কম্পন দ্রুত বাড়ে এবং তাপমাত্রা −২০°C থেকে ০°C পর্যন্ত ওঠে।",
  },
  melting: {
    label: "গলন (০°C স্থির!)",
    color: "#06b6d4",
    desc: "তাপ দিলেও তাপমাত্রা ০°C-এ স্থির! এই তাপ (সুপ্ত তাপ) কেবল বরফের আকর্ষণ বল ভেঙে তরল বানাতে খরচ হচ্ছে।",
  },
  water: {
    label: "পানি গরম হচ্ছে",
    color: "#0ea5e9",
    desc: "সব বরফ গলে গেছে! এবার দেওয়া তাপ পানির কণাগুলোর বেগ বাড়িয়ে তাপমাত্রা ০°C থেকে ১০০°C-এ তোলে।",
  },
  boiling: {
    label: "স্ফুটন (১০০°C স্থির!)",
    color: "#f97316",
    desc: "আবার তাপমাত্রা ১০০°C-এ স্থির! এই তাপ (সুপ্ত তাপ) পানির কণাগুলোর আকর্ষণ বল পুরো ভেঙে বাষ্প বানাচ্ছে।",
  },
  steam: {
    label: "জলীয় বাষ্প গরম হচ্ছে",
    color: "#f43f5e",
    desc: "পুরো পানিই বায়বীয় বাষ্পে পরিণত হয়েছে — এখন তাপমাত্রা আবার ১০০°C-এর উপরে উঠছে!",
  },
};

export function MeltingBoilingCurveAnimation() {
  const [pct, setPct] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const loop = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      setTime((prev) => prev + dt);
      setPct((prev) => (prev >= 100 ? 0 : Math.min(100, prev + dt * 9.2)));
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const pt = sampleCurve(pct);
  const meta = STAGE_META[pt.stage];
  const polyline =
    "56,184 112.1,156 198.1,156 295.4,68 385.1,68 430,42";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ অ্যানিমেশন · তাপ প্রদানের লেখচিত্র (Heating Curve)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            গলন (০°C) ও স্ফুটন (১০০°C)-এর সময় তাপমাত্রা কেন স্থির থাকে?
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className="rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white"
            style={{ backgroundColor: meta.color }}
          >
            {meta.label}
          </span>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPct(0);
              setIsPlaying(true);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Quick jump buttons + heat slider */}
      <div className="space-y-2.5 border-b border-border/70 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { label: "বরফ (−২০°C)", val: 0, s: "ice" },
            { label: "গলন (০°C স্থির)", val: 26, s: "melting" },
            { label: "পানি গরম", val: 50, s: "water" },
            { label: "স্ফুটন (১০০°C স্থির)", val: 76, s: "boiling" },
            { label: "বাষ্প", val: 96, s: "steam" },
          ].map((btn) => (
            <button
              key={btn.s}
              type="button"
              onClick={() => {
                setPct(btn.val);
                setIsPlaying(false);
              }}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                pt.stage === btn.s
                  ? "border-accent bg-accent/10 font-semibold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="shrink-0 text-[11px] font-medium text-subtle">
            তাপ প্রয়োগ:
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={pct}
            onChange={(e) => {
              setPct(Number(e.target.value));
              setIsPlaying(false);
            }}
            aria-label="প্রদত্ত তাপের পরিমাণ পরিবর্তন করুন"
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-blue-600"
          />
          <span className="w-16 shrink-0 text-right font-mono text-xs font-bold text-foreground">
            {pt.temp < 0
              ? `−${toBanglaDigits(Math.abs(pt.temp))}`
              : toBanglaDigits(pt.temp)}
            °C
          </span>
        </div>
      </div>

      {/* SVG Graph + live mini beaker */}
      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 560 232"
            className="h-auto w-full"
            role="img"
            aria-label="পানির তাপ প্রদানের লেখচিত্র যেখানে ০ ডিগ্রি সেলসিয়াসে গলন এবং ১০০ ডিগ্রি সেলসিয়াসে স্ফুটন রেখা অনুভূমিক বা স্থির থাকে"
          >
            {/* Axes */}
            <line x1="56" y1="24" x2="56" y2="196" stroke="#64748b" strokeWidth="2" />
            <line x1="56" y1="196" x2="438" y2="196" stroke="#64748b" strokeWidth="2" />

            {/* Guide lines for 0°C and 100°C */}
            <line x1="56" y1="156" x2="432" y2="156" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
            <line x1="56" y1="68" x2="432" y2="68" stroke="#f97316" strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />

            {/* Y-axis labels */}
            <g fill="#94a3b8" fontSize="9.5" textAnchor="end">
              <text x="50" y="45">১২০°C</text>
              <text x="50" y="71" fill="#fdba74" fontWeight="700">১০০°C</text>
              <text x="50" y="159" fill="#67e8f9" fontWeight="700">০°C</text>
              <text x="50" y="187">−২০°C</text>
            </g>

            {/* Full faint curve */}
            <polyline
              points={polyline}
              fill="none"
              stroke="#334155"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Highlighted flat plateaus */}
            <line x1="112.1" y1="156" x2="198.1" y2="156" stroke="#06b6d4" strokeWidth="5" strokeLinecap="round" />
            <line x1="295.4" y1="68" x2="385.1" y2="68" stroke="#f97316" strokeWidth="5" strokeLinecap="round" />

            {/* Curve labels */}
            <text x="155" y="146" textAnchor="middle" fill="#67e8f9" fontSize="9.5" fontWeight="700">
              গলন (স্থির ০°C)
            </text>
            <text x="340" y="58" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontWeight="700">
              স্ফুটন (স্থির ১০০°C)
            </text>
            <text x="247" y="216" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">
              সময় / প্রদত্ত তাপের পরিমাণ →
            </text>

            {/* Moving indicator dot */}
            <circle cx={pt.x} cy={pt.y} r="9" fill={meta.color} fillOpacity="0.28" />
            <circle cx={pt.x} cy={pt.y} r="5.5" fill={meta.color} stroke="#ffffff" strokeWidth="1.8" />

            {/* Mini beaker on right */}
            <g transform="translate(454, 48)">
              <text x="46" y="-8" textAnchor="middle" fill="#e2e8f0" fontSize="9.8" fontWeight="700">
                বিকারে অবস্থা
              </text>
              <path
                d="M 10 8 L 10 128 Q 10 136 18 136 L 74 136 Q 82 136 82 128 L 82 8"
                fill="#0f172a"
                stroke="#94a3b8"
                strokeWidth="2.4"
              />
              {/* Content depending on stage */}
              {(pt.stage === "water" || pt.stage === "boiling" || pt.stage === "melting") ? (
                <rect
                  x="12"
                  y="74"
                  width="68"
                  height="60"
                  rx="3"
                  fill="#0ea5e9"
                  fillOpacity={pt.stage === "melting" ? 0.25 : 0.45}
                />
              ) : null}
              {(pt.stage === "ice" || pt.stage === "melting") ? (
                <rect
                  x="22"
                  y={pt.stage === "ice" ? 86 : 96}
                  width={pt.stage === "ice" ? 48 : 34}
                  height={pt.stage === "ice" ? 44 : 30}
                  rx="5"
                  fill="#60a5fa"
                  stroke="#dbeafe"
                  strokeWidth="1.2"
                />
              ) : null}
              {(pt.stage === "boiling" || pt.stage === "steam")
                ? [0, 1, 2, 3].map((i) => {
                    const cyc = (time * 1.1 + i * 0.25) % 1;
                    return (
                      <circle
                        key={i}
                        cx={26 + i * 14 + Math.sin(cyc * 5 + i) * 4}
                        cy={76 - cyc * 62}
                        r={4.2}
                        fill="#fda4af"
                        fillOpacity={1 - cyc * 0.7}
                      />
                    );
                  })
                : null}
              <text x="46" y="156" textAnchor="middle" fill={meta.color} fontSize="10" fontWeight="700">
                {pt.temp < 0
                  ? `−${toBanglaDigits(Math.abs(pt.temp))}°C`
                  : `${toBanglaDigits(pt.temp)}°C`}
              </text>
            </g>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {meta.desc}
        </p>
      </div>
    </div>
  );
}
