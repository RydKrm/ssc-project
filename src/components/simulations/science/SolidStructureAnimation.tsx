"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface LatticeNode {
  bx: number;
  by: number;
  phaseX: number;
  phaseY: number;
}

const COLS = 5;
const ROWS = 3;
const START_X = 164;
const START_Y = 78;
const GAP_X = 48;
const GAP_Y = 42;

const NODES: LatticeNode[] = Array.from({ length: ROWS * COLS }, (_, idx) => {
  const col = idx % COLS;
  const row = Math.floor(idx / COLS);
  return {
    bx: START_X + col * GAP_X,
    by: START_Y + row * GAP_Y,
    phaseX: col * 1.15 + row * 0.7,
    phaseY: row * 1.35 + col * 0.85,
  };
});

export function SolidStructureAnimation() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [compressed, setCompressed] = useState(false);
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

  const points = NODES.map((n, i) => {
    const amp = compressed ? 3.2 : 2.3;
    const speed = compressed ? 10.5 : 6.2;
    return {
      x: n.bx + Math.sin(time * speed + n.phaseX) * amp,
      y: n.by + Math.cos(time * (speed * 0.92) + n.phaseY) * amp,
      id: i,
    };
  });

  // Neighbor bond pairs (horizontal & vertical)
  const bonds: Array<[number, number]> = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const idx = r * COLS + c;
      if (c < COLS - 1) bonds.push([idx, idx + 1]);
      if (r < ROWS - 1) bonds.push([idx, idx + COLS]);
    }
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-blue-600 dark:text-blue-400">
            স্বাভাবিক অ্যানিমেশন · কঠিন পদার্থের আণবিক গঠন
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            দৃঢ় কেলাসাকার সাজসজ্জা: কণাগুলো নিজ স্থানে থেকেই শুধু কাঁপে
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
              setCompressed(false);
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
        <button
          type="button"
          onClick={() => setCompressed(false)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
            !compressed
              ? "border-blue-500 bg-blue-500/10 font-semibold text-blue-600 dark:text-blue-400"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          স্বাভাবিক অবস্থা
        </button>
        <button
          type="button"
          onClick={() => setCompressed(true)}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
            compressed
              ? "border-amber-500 bg-amber-500/10 font-semibold text-amber-600 dark:text-amber-400"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          বাইরে থেকে চাপ প্রয়োগ করে দেখুন
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 520 225"
            className="h-auto w-full"
            role="img"
            aria-label="কঠিন পদার্থের কণাগুলো শক্ত আন্তঃকণা আকর্ষণ বলে নিজ জায়গায় সাজানো থেকে কাঁপছে"
          >
            <defs>
              <radialGradient id="solidBall" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="55%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </radialGradient>
            </defs>

            <text
              x="260"
              y="26"
              textAnchor="middle"
              fill="#bfdbfe"
              fontSize="12"
              fontWeight="700"
            >
              {compressed
                ? "চাপ দিলেও ফাঁকা জায়গা না থাকায় আকার প্রায় বদলায় না!"
                : "শক্তিশালী আন্তঃকণা আকর্ষণ বল — কণাগুলো নির্দিষ্ট জায়গায় আটকে আছে"}
            </text>

            {/* Fixed crystalline container block */}
            <rect
              x="124"
              y="46"
              width="272"
              height="148"
              rx="14"
              fill="#0f172a"
              stroke={compressed ? "#f59e0b" : "#3b82f6"}
              strokeWidth="2.5"
              strokeDasharray={compressed ? "none" : "6 4"}
              opacity="0.9"
            />

            {/* Force arrows when compressed */}
            {compressed ? (
              <g>
                {[78, 120, 162].map((ay) => (
                  <g key={`left-${ay}`}>
                    <line
                      x1="68"
                      y1={ay}
                      x2="112"
                      y2={ay}
                      stroke="#fbbf24"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <polygon
                      points={`118,${ay} 106,${ay - 5} 106,${ay + 5}`}
                      fill="#fbbf24"
                    />
                  </g>
                ))}
                {[78, 120, 162].map((ay) => (
                  <g key={`right-${ay}`}>
                    <line
                      x1="452"
                      y1={ay}
                      x2="408"
                      y2={ay}
                      stroke="#fbbf24"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <polygon
                      points={`402,${ay} 414,${ay - 5} 414,${ay + 5}`}
                      fill="#fbbf24"
                    />
                  </g>
                ))}
                <text
                  x="64"
                  y="192"
                  textAnchor="middle"
                  fill="#fde68a"
                  fontSize="10"
                  fontWeight="700"
                >
                  বাইরের চাপ
                </text>
                <text
                  x="456"
                  y="192"
                  textAnchor="middle"
                  fill="#fde68a"
                  fontSize="10"
                  fontWeight="700"
                >
                  বাইরের চাপ
                </text>
              </g>
            ) : null}

            {/* Strong intermolecular bonds */}
            {bonds.map(([a, b]) => (
              <line
                key={`${a}-${b}`}
                x1={points[a].x}
                y1={points[a].y}
                x2={points[b].x}
                y2={points[b].y}
                stroke="#60a5fa"
                strokeWidth="3"
                strokeOpacity="0.55"
              />
            ))}

            {/* Solid particles */}
            {points.map((p) => (
              <g key={p.id}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="13.5"
                  fill="url(#solidBall)"
                  stroke="#dbeafe"
                  strokeWidth="1.2"
                />
                <circle
                  cx={NODES[p.id].bx}
                  cy={NODES[p.id].by}
                  r="2.2"
                  fill="#ffffff"
                  fillOpacity="0.32"
                />
              </g>
            ))}

            <text
              x="260"
              y="214"
              textAnchor="middle"
              fill="#93c5fd"
              fontSize="10.5"
              fontWeight="600"
            >
              প্রতিটি কণা কেবল নিজ অবস্থানে সামনে-পেছনে ও উপর-নিচে কাঁপছে (স্থান ত্যাগ করে না)
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আকার</div>
            <div className="font-semibold text-foreground">নির্দিষ্ট</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আয়তন</div>
            <div className="font-semibold text-foreground">নির্দিষ্ট</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আকর্ষণ বল</div>
            <div className="font-semibold text-blue-600 dark:text-blue-400">
              সবচেয়ে বেশি
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">ফাঁকা স্থান</div>
            <div className="font-semibold text-foreground">অত্যন্ত কম</div>
          </div>
        </div>
      </div>
    </div>
  );
}
