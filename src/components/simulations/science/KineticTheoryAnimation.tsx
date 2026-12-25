"use client";

import { useEffect, useRef, useState } from "react";
import { Flame, Pause, Play, Snowflake } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type Phase = "solid" | "liquid" | "gas";

function getPhase(temp: number): Phase {
  if (temp < 0) return "solid";
  if (temp < 100) return "liquid";
  return "gas";
}

const PHASE_META: Record<
  Phase,
  { label: string; color: string; desc: string; badgeClass: string }
> = {
  solid: {
    label: "কঠিন অবস্থা (বরফ)",
    color: "#3b82f6",
    desc: "তাপ কম → গতিশক্তি কম → শক্ত আকর্ষণ বলে কণাগুলো নির্দিষ্ট স্থানে কাঁপছে।",
    badgeClass: "bg-blue-500/12 text-blue-600 dark:text-blue-400",
  },
  liquid: {
    label: "তরল অবস্থা (পানি)",
    color: "#06b6d4",
    desc: "তাপ বেড়েছে → গতিশক্তি বেড়ে আকর্ষণ বল কিছুটা ভেঙেছে → কণাগুলো গড়িয়ে চলছে।",
    badgeClass: "bg-cyan-500/12 text-cyan-600 dark:text-cyan-400",
  },
  gas: {
    label: "বায়বীয় অবস্থা (বাষ্প)",
    color: "#f43f5e",
    desc: "তাপ অনেক বেশি → সর্বোচ্চ গতিশক্তি → আকর্ষণ বল কাটিয়ে পুরো পাত্রে ছুটছে!",
    badgeClass: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
  },
};

const SEEDS = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  col: i % 5,
  row: Math.floor(i / 5),
  px: i * 1.17,
  py: i * 1.83,
  sx: 1 + (i % 4) * 0.32,
  sy: 1.15 + ((i + 1) % 3) * 0.38,
}));

export function KineticTheoryAnimation() {
  const [temp, setTemp] = useState(40);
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

  const phase = getPhase(temp);
  const meta = PHASE_META[phase];
  const energyPct = Math.round(((temp + 40) / 200) * 100);
  const speedFactor = 0.55 + ((temp + 40) / 200) * 2.2;

  // Compute particle positions based on current temperature / phase
  const particles = SEEDS.map((s) => {
    if (phase === "solid") {
      const bx = 188 + s.col * 36;
      const by = 114 + s.row * 28;
      const vib = 1.4 + ((temp + 40) / 40) * 2.2;
      return {
        id: s.id,
        x: bx + Math.sin(time * (4.5 + speedFactor * 3) + s.px) * vib,
        y: by + Math.cos(time * (4.2 + speedFactor * 3) + s.py) * vib,
      };
    }

    if (phase === "liquid") {
      const t = time * speedFactor;
      const nx = Math.sin(t * s.sx + s.px) * 0.5 + 0.5;
      const ny = Math.cos(t * s.sy + s.py) * 0.5 + 0.5;
      return {
        id: s.id,
        x: 158 + nx * 204,
        y: 112 + ny * 68,
      };
    }

    // Gas: fast movement throughout entire closed chamber
    const t = time * (speedFactor * 1.15);
    const nx = Math.sin(t * (s.sx * 1.25) + s.px) * 0.5 + 0.5;
    const ny = Math.cos(t * (s.sy * 1.25) + s.py) * 0.5 + 0.5;
    return {
      id: s.id,
      x: 154 + nx * 212,
      y: 52 + ny * 128,
    };
  });

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ অ্যানিমেশন · কণার গতিতত্ত্ব (Kinetic Theory)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            তাপমাত্রা বদলে দেখুন কীভাবে কণার গতিশক্তি ও অবস্থা বদলায়
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-semibold",
              meta.badgeClass
            )}
          >
            {meta.label}
          </span>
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
        </div>
      </div>

      {/* Temperature slider & quick presets */}
      <div className="space-y-3 border-b border-border/70 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setTemp(-25)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition-colors",
                phase === "solid"
                  ? "border-blue-500 bg-blue-500/10 font-semibold text-blue-600 dark:text-blue-400"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              <Snowflake className="h-3 w-3" aria-hidden="true" />
              কঠিন (−২৫°C)
            </button>
            <button
              type="button"
              onClick={() => setTemp(40)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                phase === "liquid"
                  ? "border-cyan-500 bg-cyan-500/10 font-semibold text-cyan-600 dark:text-cyan-400"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              তরল (৪০°C)
            </button>
            <button
              type="button"
              onClick={() => setTemp(130)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-xs transition-colors",
                phase === "gas"
                  ? "border-rose-500 bg-rose-500/10 font-semibold text-rose-600 dark:text-rose-400"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              <Flame className="h-3 w-3" aria-hidden="true" />
              বায়বীয় (১৩০°C)
            </button>
          </div>

          <span className="font-mono text-xs font-bold text-foreground">
            তাপমাত্রা: {temp < 0 ? `−${toBanglaDigits(Math.abs(temp))}` : toBanglaDigits(temp)}°C
          </span>
        </div>

        <input
          type="range"
          min={-40}
          max={160}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          aria-label="তাপমাত্রা পরিবর্তন করুন"
          className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-blue-600"
        />
      </div>

      <div className="space-y-3 p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 520 236"
            className="h-auto w-full"
            role="img"
            aria-label="কণার গতিতত্ত্ব সিমুলেশন: তাপমাত্রা বাড়ালে কণার গতিশক্তি বাড়ে এবং পদার্থ কঠিন থেকে তরল ও বায়বীয় অবস্থায় রূপান্তরিত হয়"
          >
            {/* Closed chamber */}
            <rect
              x="136"
              y="36"
              width="248"
              height="160"
              rx="10"
              fill="#0f172a"
              stroke={meta.color}
              strokeWidth="2.4"
            />

            {/* Liquid fill glow */}
            {phase === "liquid" ? (
              <rect
                x="138"
                y="98"
                width="244"
                height="96"
                rx="4"
                fill="#06b6d4"
                fillOpacity="0.14"
              />
            ) : null}

            {/* Solid ice block frame */}
            {phase === "solid" ? (
              <rect
                x="170"
                y="96"
                width="180"
                height="92"
                rx="8"
                fill="#3b82f6"
                fillOpacity="0.14"
                stroke="#60a5fa"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
            ) : null}

            {/* Subtle particles */}
            {particles.map((p) => (
              <circle
                key={p.id}
                cx={p.x}
                cy={p.y}
                r={phase === "solid" ? 11 : phase === "liquid" ? 9.5 : 7.5}
                fill={meta.color}
                stroke="#f8fafc"
                strokeWidth="1.1"
                fillOpacity="0.92"
              />
            ))}

            {/* Burner / cooling indicator underneath */}
            {temp < 0 ? (
              <g>
                <rect x="200" y="205" width="120" height="16" rx="8" fill="#1e3a8a" />
                <text
                  x="260"
                  y="216.5"
                  textAnchor="middle"
                  fill="#bfdbfe"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  ❄ তাপ কমছে (শীতল)
                </text>
              </g>
            ) : (
              <g>
                {[215, 240, 260, 280, 305].map((fx, i) => {
                  const h = phase === "gas" ? 18 + Math.sin(time * 12 + i) * 4 : 10 + Math.sin(time * 8 + i) * 2.5;
                  return (
                    <path
                      key={fx}
                      d={`M ${fx - 6} 222 Q ${fx} ${222 - h} ${fx + 6} 222 Z`}
                      fill={phase === "gas" ? "#f97316" : "#fbbf24"}
                      fillOpacity="0.88"
                    />
                  );
                })}
                <text
                  x="260"
                  y="233"
                  textAnchor="middle"
                  fill="#fdba74"
                  fontSize="9.5"
                  fontWeight="700"
                >
                  {phase === "gas" ? "উচ্চ তাপ প্রয়োগ চলছে" : "মৃদু তাপ প্রয়োগ চলছে"}
                </text>
              </g>
            )}

            {/* Left gauge: Kinetic Energy */}
            <g>
              <text
                x="68"
                y="54"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="10"
                fontWeight="700"
              >
                কণার গতিশক্তি
              </text>
              <rect
                x="56"
                y="66"
                width="24"
                height="120"
                rx="12"
                fill="#1e293b"
                stroke="#475569"
              />
              <rect
                x="59"
                y={66 + 117 * (1 - energyPct / 100)}
                width="18"
                height={Math.max(8, 114 * (energyPct / 100))}
                rx="9"
                fill={meta.color}
              />
              <text
                x="68"
                y="206"
                textAnchor="middle"
                fill={meta.color}
                fontSize="10.5"
                fontWeight="700"
              >
                {toBanglaDigits(energyPct)}%
              </text>
            </g>

            {/* Right gauge: Intermolecular Force */}
            <g>
              <text
                x="452"
                y="54"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="10"
                fontWeight="700"
              >
                আকর্ষণ বল
              </text>
              <rect
                x="440"
                y="66"
                width="24"
                height="120"
                rx="12"
                fill="#1e293b"
                stroke="#475569"
              />
              <rect
                x="443"
                y={66 + 117 * (energyPct / 100)}
                width="18"
                height={Math.max(8, 114 * (1 - energyPct / 100))}
                rx="9"
                fill="#a78bfa"
              />
              <text
                x="452"
                y="206"
                textAnchor="middle"
                fill="#c4b5fd"
                fontSize="10.5"
                fontWeight="700"
              >
                {toBanglaDigits(100 - energyPct)}%
              </text>
            </g>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium text-muted">
          {meta.desc}
        </p>
      </div>
    </div>
  );
}
