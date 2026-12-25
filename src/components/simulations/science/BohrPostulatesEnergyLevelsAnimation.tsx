"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface ShellDef {
  n: number;
  name: string;
  r: number;
  maxE: number;
  demoE: number; // compact visual count shown orbiting
  color: string;
  speed: number;
  energyNote: string;
}

const SHELLS: ShellDef[] = [
  { n: 1, name: "K শেল", r: 42, maxE: 2, demoE: 2, color: "#38bdf8", speed: 1.9, energyNote: "সবচেয়ে কম শক্তি (নিউক্লিয়াসের সবচেয়ে কাছে)" },
  { n: 2, name: "L শেল", r: 66, maxE: 8, demoE: 4, color: "#34d399", speed: -1.35, energyNote: "K-এর চেয়ে বেশি শক্তি" },
  { n: 3, name: "M শেল", r: 88, maxE: 18, demoE: 6, color: "#c084fc", speed: 0.95, energyNote: "L-এর চেয়ে বেশি শক্তি" },
  { n: 4, name: "N শেল", r: 108, maxE: 32, demoE: 6, color: "#fb923c", speed: -0.7, energyNote: "সবচেয়ে বেশি শক্তি (নিউক্লিয়াস থেকে সবচেয়ে দূরে)" },
];

export function BohrPostulatesEnergyLevelsAnimation() {
  const [selectedN, setSelectedN] = useState(1);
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
      setTime((p) => p + dt);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const active = SHELLS.find((s) => s.n === selectedN) ?? SHELLS[0];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            স্বীকার্য (a) · স্থির কক্ষপথ ও শক্তিস্তর (K, L, M, N)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            নিজ কক্ষপথে ঘুরলে ইলেকট্রন শক্তি হারায় না বা শোষণ করে না!
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "থামান" : "চালান"}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Shell selector buttons */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {SHELLS.map((sh) => (
          <button
            key={sh.n}
            type="button"
            onClick={() => setSelectedN(sh.n)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
              selectedN === sh.n
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {sh.name} (n={toBanglaDigits(sh.n)})
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg viewBox="0 0 480 246" className="h-auto w-full" role="img" aria-label="বোর পরমাণু মডেলের চারটি স্থির শক্তিস্তর K, L, M, N ও প্রতিটিতে সর্বোচ্চ 2n² ইলেকট্রন ধারণক্ষমতা">
            {/* Concentric shells */}
            {SHELLS.map((sh) => {
              const isSelected = sh.n === selectedN;
              return (
                <g key={sh.n} opacity={isSelected ? 1 : 0.42}>
                  <circle
                    cx="188"
                    cy="122"
                    r={sh.r}
                    fill="none"
                    stroke={sh.color}
                    strokeWidth={isSelected ? 2.8 : 1.5}
                    strokeDasharray={isSelected ? "none" : "4 3"}
                  />
                  {/* Orbiting electrons */}
                  {Array.from({ length: sh.demoE }).map((_, i) => {
                    const a = time * sh.speed + (i / sh.demoE) * Math.PI * 2;
                    return (
                      <circle
                        key={i}
                        cx={188 + Math.cos(a) * sh.r}
                        cy={122 + Math.sin(a) * sh.r}
                        r={isSelected ? 5.8 : 4.2}
                        fill={sh.color}
                        stroke="#ffffff"
                        strokeWidth={isSelected ? 1.2 : 0.6}
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* Nucleus */}
            <circle cx="188" cy="122" r="17" fill="#ef4444" fillOpacity="0.24" />
            <circle cx="188" cy="122" r="11" fill="#ef4444" stroke="#fecaca" strokeWidth="1.4" />
            <text x="188" y="126" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="900">+</text>

            {/* Right side Energy Staircase / 2n² guide */}
            <text x="392" y="34" textAnchor="middle" fill="#e2e8f0" fontSize="10.8" fontWeight="700">
              শক্তির ক্রম ও ২n² নিয়ম
            </text>
            {[...SHELLS].reverse().map((sh, idx) => {
              const y = 56 + idx * 42;
              const isSelected = sh.n === selectedN;
              return (
                <g key={sh.n}>
                  <rect
                    x="324"
                    y={y}
                    width="136"
                    height="32"
                    rx="8"
                    fill={isSelected ? sh.color : "#0f172a"}
                    fillOpacity={isSelected ? 0.22 : 1}
                    stroke={sh.color}
                    strokeWidth={isSelected ? 2.2 : 1.1}
                  />
                  <text x="336" y={y + 20} fill={sh.color} fontSize="10.2" fontWeight="800">
                    {sh.name} (n={toBanglaDigits(sh.n)})
                  </text>
                  <text x="450" y={y + 20} textAnchor="end" fill="#e2e8f0" fontSize="9.8" fontWeight="700">
                    সর্বোচ্চ {toBanglaDigits(sh.maxE)}টি
                  </text>
                </g>
              );
            })}
            <text x="392" y="232" textAnchor="middle" fill="#94a3b8" fontSize="9.2">
              ওপরে গেলে শক্তি বাড়ে: K &lt; L &lt; M &lt; N
            </text>
          </svg>
        </div>

        <div className="grid gap-2 text-center text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">নির্বাচিত শক্তিস্তর</div>
            <div className="font-semibold" style={{ color: active.color }}>
              {active.name} (n = {toBanglaDigits(active.n)})
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">সর্বোচ্চ ইলেকট্রন (2n²)</div>
            <div className="font-semibold text-foreground">
              {toBanglaDigits(active.maxE)}টি
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">শক্তির অবস্থা</div>
            <div className="font-semibold text-foreground">{active.energyNote}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
