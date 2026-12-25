"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface GasParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  id: number;
}

const INITIAL_PARTICLES: GasParticle[] = [
  { id: 0, x: 140, y: 80, vx: 118, vy: 82 },
  { id: 1, x: 240, y: 120, vx: -104, vy: 96 },
  { id: 2, x: 350, y: 92, vx: 92, vy: -115 },
  { id: 3, x: 190, y: 162, vx: -130, vy: -78 },
  { id: 4, x: 310, y: 158, vx: 108, vy: -98 },
  { id: 5, x: 270, y: 74, vx: -86, vy: 124 },
  { id: 6, x: 162, y: 132, vx: 136, vy: -68 },
  { id: 7, x: 378, y: 140, vx: -116, vy: -90 },
  { id: 8, x: 222, y: 96, vx: 98, vy: 118 },
  { id: 9, x: 332, y: 112, vx: -122, vy: 84 },
];

const BOX_LEFT = 104;
const BOX_TOP = 48;
const BOX_BOTTOM = 196;
const PARTICLE_R = 8;

export function GasStructureAnimation() {
  const [compressed, setCompressed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [renderPts, setRenderPts] = useState<GasParticle[]>(INITIAL_PARTICLES);
  const [hits, setHits] = useState(0);

  const particlesRef = useRef<GasParticle[]>(
    INITIAL_PARTICLES.map((p) => ({ ...p }))
  );
  const compressedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    compressedRef.current = compressed;
  }, [compressed]);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const loop = (now: number) => {
      if (lastRef.current === null) {
        lastRef.current = now;
      }
      const dt = Math.min((now - lastRef.current) / 1000, 0.04);
      lastRef.current = now;

      const rightWall = compressedRef.current ? 278 : 416;
      const pts = particlesRef.current;
      let wallHit = 0;

      for (const p of pts) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x - PARTICLE_R < BOX_LEFT) {
          p.x = BOX_LEFT + PARTICLE_R;
          p.vx = Math.abs(p.vx);
          wallHit += 1;
        } else if (p.x + PARTICLE_R > rightWall) {
          p.x = rightWall - PARTICLE_R;
          p.vx = -Math.abs(p.vx);
          wallHit += 1;
        }

        if (p.y - PARTICLE_R < BOX_TOP) {
          p.y = BOX_TOP + PARTICLE_R;
          p.vy = Math.abs(p.vy);
          wallHit += 1;
        } else if (p.y + PARTICLE_R > BOX_BOTTOM) {
          p.y = BOX_BOTTOM - PARTICLE_R;
          p.vy = -Math.abs(p.vy);
          wallHit += 1;
        }
      }

      if (wallHit > 0) {
        setHits((prev) => prev + wallHit);
      }
      setRenderPts(pts.map((p) => ({ ...p })));
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const rightWall = compressed ? 278 : 416;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-rose-600 dark:text-rose-400">
            স্বাভাবিক অ্যানিমেশন · বায়বীয় (গ্যাসীয়) পদার্থের গঠন
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বিশাল ফাঁকা জায়গা ও অবাধ গতি: পুরো পাত্রে দ্রুত ছোটাছুটি করে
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
              particlesRef.current = INITIAL_PARTICLES.map((p) => ({ ...p }));
              setRenderPts(INITIAL_PARTICLES.map((p) => ({ ...p })));
              setCompressed(false);
              setHits(0);
              setIsPlaying(true);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCompressed(false)}
            className={cn(
              "cursor-pointer rounded-lg border px-3 py-1 text-xs transition-colors",
              !compressed
                ? "border-rose-500 bg-rose-500/10 font-semibold text-rose-600 dark:text-rose-400"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            সাধারণ আয়তন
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
            পিস্টন চেপে সংকুচিত করুন
          </button>
        </div>

        <span className="rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-muted">
          দেয়ালে ধাক্কা: {hits}
        </span>
      </div>

      <div className="space-y-3 p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 520 228"
            className="h-auto w-full"
            role="img"
            aria-label="বায়বীয় পদার্থের কণাগুলো বিশাল ফাঁকা জায়গার মধ্যে দ্রুত ছোটাছুটি করছে এবং পাত্রের দেয়ালে ধাক্কা দিয়ে চাপ সৃষ্টি করছে"
          >
            <defs>
              <radialGradient id="gasBall" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fda4af" />
                <stop offset="55%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#9f1239" />
              </radialGradient>
            </defs>

            <text
              x="260"
              y="26"
              textAnchor="middle"
              fill="#fecdd3"
              fontSize="11.5"
              fontWeight="700"
            >
              {compressed
                ? "ফাঁকা জায়গা থাকায় সহজেই চাপা যায় → দেয়ালে ধাক্কা ও চাপ অনেক বাড়ে!"
                : "কণার মাঝে বিশাল ফাঁকা স্থান ও আকর্ষণ বল প্রায় শূন্য — তাই অবাধ ছোটাছুটি!"}
            </text>

            {/* Gas chamber */}
            <rect
              x={BOX_LEFT}
              y={BOX_TOP}
              width={416 - BOX_LEFT}
              height={BOX_BOTTOM - BOX_TOP}
              rx="6"
              fill="#0f172a"
              stroke="#475569"
              strokeWidth="2.5"
            />
            <rect
              x={BOX_LEFT}
              y={BOX_TOP}
              width={rightWall - BOX_LEFT}
              height={BOX_BOTTOM - BOX_TOP}
              rx="4"
              fill="#f43f5e"
              fillOpacity="0.06"
            />

            {/* Movable piston */}
            <rect
              x={rightWall}
              y={BOX_TOP + 2}
              width="14"
              height={BOX_BOTTOM - BOX_TOP - 4}
              rx="3"
              fill={compressed ? "#f59e0b" : "#94a3b8"}
            />
            <line
              x1={rightWall + 14}
              y1="122"
              x2="458"
              y2="122"
              stroke={compressed ? "#fbbf24" : "#94a3b8"}
              strokeWidth="6"
              strokeLinecap="round"
            />
            {compressed ? (
              <polygon points="444,122 466,110 466,134" fill="#fbbf24" />
            ) : null}
            <text
              x="460"
              y="150"
              textAnchor="middle"
              fill={compressed ? "#fde68a" : "#cbd5e1"}
              fontSize="10"
              fontWeight="700"
            >
              পিস্টন
            </text>

            {/* Gas particles with short velocity direction tails */}
            {renderPts.map((p) => {
              const tailScale = 0.09;
              return (
                <g key={p.id}>
                  <line
                    x1={p.x}
                    y1={p.y}
                    x2={p.x - p.vx * tailScale}
                    y2={p.y - p.vy * tailScale}
                    stroke="#fb7185"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeOpacity="0.55"
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={PARTICLE_R}
                    fill="url(#gasBall)"
                    stroke="#ffe4e6"
                    strokeWidth="1"
                  />
                </g>
              );
            })}

            <text
              x="260"
              y="218"
              textAnchor="middle"
              fill="#fda4af"
              fontSize="10.2"
              fontWeight="600"
            >
              কণাগুলোর দেয়ালে বারবার ধাক্কা দেওয়াই হলো গ্যাসের চাপ (Gas Pressure)
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আকার ও আয়তন</div>
            <div className="font-semibold text-foreground">কোনোটিই নির্দিষ্ট নয়</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">সংকোচনশীলতা</div>
            <div className="font-semibold text-rose-600 dark:text-rose-400">
              অত্যন্ত বেশি
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আকর্ষণ বল</div>
            <div className="font-semibold text-foreground">প্রায় শূন্য</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">গতিশক্তি</div>
            <div className="font-semibold text-foreground">সবচেয়ে বেশি</div>
          </div>
        </div>
      </div>
    </div>
  );
}
