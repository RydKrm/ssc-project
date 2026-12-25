"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type ContainerShape = "beaker" | "tray" | "tube";

const CONTAINER_CONFIG: Record<
  ContainerShape,
  {
    label: string;
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
    wallPath: string;
    surfaceY: number;
    caption: string;
  }
> = {
  beaker: {
    label: "বিকার",
    xMin: 185,
    xMax: 335,
    yMin: 112,
    yMax: 188,
    wallPath: "M 168 58 L 168 194 Q 168 202 176 202 L 344 202 Q 352 202 352 194 L 352 58",
    surfaceY: 102,
    caption: "মাঝারি আকর্ষণ বলের কারণে কণাগুলো একে অপরের পাশ দিয়ে গড়িয়ে বিকারে বসেছে",
  },
  tray: {
    label: "চ্যাপ্টা ট্রে",
    xMin: 102,
    xMax: 418,
    yMin: 152,
    yMax: 188,
    wallPath: "M 86 116 L 86 194 Q 86 202 94 202 L 426 202 Q 434 202 434 194 L 434 116",
    surfaceY: 140,
    caption: "একই পরিমাণ তরল চ্যাপ্টা ট্রেতে ঢাললে পাত্রের আকার নেয় — কিন্তু আয়তন সমান থাকে!",
  },
  tube: {
    label: "সরু নল",
    xMin: 230,
    xMax: 290,
    yMin: 64,
    yMax: 188,
    wallPath: "M 214 42 L 214 194 Q 214 202 222 202 L 298 202 Q 306 202 306 194 L 306 42",
    surfaceY: 54,
    caption: "সরু নলে ঢাললে তরল ওপরে উঠে যায় — আকার বদলালেও কণার সংখ্যা ও আয়তন একই!",
  },
};

const PARTICLE_SEEDS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  fx: ((i * 37) % 100) / 100,
  fy: ((i * 53) % 100) / 100,
  px: i * 0.91,
  py: i * 1.43,
  sx: 1.25 + (i % 4) * 0.28,
  sy: 1.05 + ((i + 2) % 3) * 0.34,
}));

export function LiquidStructureAnimation() {
  const [shape, setShape] = useState<ContainerShape>("beaker");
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
      if (lastRef.current === null) {
        lastRef.current = now;
      }
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      setTime((prev) => prev + dt);
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const cfg = CONTAINER_CONFIG[shape];
  const width = cfg.xMax - cfg.xMin;
  const height = cfg.yMax - cfg.yMin;

  // Deterministic flowing particle positions inside current container
  const pts = PARTICLE_SEEDS.map((s) => {
    const waveX = Math.sin(time * s.sx + s.px) * 0.5 + 0.5;
    const waveY = Math.cos(time * s.sy + s.py) * 0.5 + 0.5;
    const x = cfg.xMin + ((s.fx * 0.45 + waveX * 0.55) * width);
    const y = cfg.yMin + ((s.fy * 0.35 + waveY * 0.65) * height);
    return { x, y, id: s.id };
  });

  // Temporary weak bonds between nearby liquid particles
  const weakBonds: Array<{ x1: number; y1: number; x2: number; y2: number; op: number; k: string }> = [];
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i].x - pts[j].x;
      const dy = pts[i].y - pts[j].y;
      const d = Math.hypot(dx, dy);
      if (d < 44) {
        weakBonds.push({
          x1: pts[i].x,
          y1: pts[i].y,
          x2: pts[j].x,
          y2: pts[j].y,
          op: Math.max(0.15, (44 - d) / 44) * 0.55,
          k: `${i}-${j}`,
        });
      }
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
            স্বাভাবিক অ্যানিমেশন · তরল পদার্থের আণবিক গঠন
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            কণাগুলো কাছাকাছি থাকে, তবে একে অপরের পাশ দিয়ে গড়িয়ে চলে
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-border-strong"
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
              setTime(0);
              setShape("beaker");
              setIsPlaying(true);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-border/70 px-4 py-2.5">
        <span className="text-[11px] font-medium text-subtle">পাত্র বদলে দেখুন:</span>
        {(Object.keys(CONTAINER_CONFIG) as ContainerShape[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setShape(key)}
            className={cn(
              "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
              shape === key
                ? "border-cyan-500 bg-cyan-500/10 font-semibold text-cyan-600 dark:text-cyan-400"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {CONTAINER_CONFIG[key].label}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 520 228"
            className="h-auto w-full"
            role="img"
            aria-label="তরল পদার্থের কণাগুলো কাছাকাছি থেকে একে অপরের পাশ দিয়ে গড়িয়ে চলছে এবং পাত্রের আকার নিচ্ছে"
          >
            <defs>
              <radialGradient id="liquidBall" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#67e8f9" />
                <stop offset="55%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#0e7490" />
              </radialGradient>
            </defs>

            <text
              x="260"
              y="24"
              textAnchor="middle"
              fill="#a5f3fc"
              fontSize="11.5"
              fontWeight="700"
            >
              পাত্র বদলালেও মোট ১৮টি কণা (নির্দিষ্ট আয়তন) — শুধু আকার বদলায়!
            </text>

            {/* Subtle liquid fill backdrop */}
            <rect
              x={cfg.xMin - 15}
              y={cfg.surfaceY}
              width={cfg.xMax - cfg.xMin + 30}
              height={201 - cfg.surfaceY}
              rx="4"
              fill="#0891b2"
              fillOpacity="0.18"
            />
            <line
              x1={cfg.xMin - 15}
              y1={cfg.surfaceY}
              x2={cfg.xMax + 15}
              y2={cfg.surfaceY}
              stroke="#22d3ee"
              strokeWidth="1.8"
              strokeDasharray="6 4"
              strokeOpacity="0.7"
            />

            {/* Container wall */}
            <path
              d={cfg.wallPath}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Temporary weak dashed bonds */}
            {weakBonds.map((b) => (
              <line
                key={b.k}
                x1={b.x1}
                y1={b.y1}
                x2={b.x2}
                y2={b.y2}
                stroke="#67e8f9"
                strokeWidth="1.8"
                strokeDasharray="3 3"
                strokeOpacity={b.op}
              />
            ))}

            {/* Liquid particles */}
            {pts.map((p) => (
              <circle
                key={p.id}
                cx={p.x}
                cy={p.y}
                r="10.5"
                fill="url(#liquidBall)"
                stroke="#cffafe"
                strokeWidth="1"
              />
            ))}

            <text
              x="260"
              y="220"
              textAnchor="middle"
              fill="#67e8f9"
              fontSize="10.2"
              fontWeight="600"
            >
              {cfg.caption}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আকার</div>
            <div className="font-semibold text-foreground">পাত্রের মতো</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আয়তন</div>
            <div className="font-semibold text-foreground">নির্দিষ্ট</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আকর্ষণ বল</div>
            <div className="font-semibold text-cyan-600 dark:text-cyan-400">
              মাঝারি
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">প্রবাহমানতা</div>
            <div className="font-semibold text-foreground">সহজে বয়ে যায়</div>
          </div>
        </div>
      </div>
    </div>
  );
}
