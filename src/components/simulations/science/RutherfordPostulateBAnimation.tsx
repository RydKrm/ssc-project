"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function RutherfordPostulateBAnimation() {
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

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
            স্বীকার্য (b) · ক্ষুদ্র নিউক্লিয়াস ও বিশাল ফাঁকা স্থান
          </span>
          <h4 className="text-sm font-bold text-foreground">
            পুরো পরমাণু যেন একটি স্টেডিয়াম, আর নিউক্লিয়াস মাঝখানের ছোট্ট মার্বেল!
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

      <div className="p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg viewBox="0 0 470 214" className="h-auto w-full" role="img" aria-label="পরমাণুর বিশাল ফাঁকা জায়গার মধ্য দিয়ে প্রায় সব আলফা-কণা সোজা পার হয়ে যাচ্ছে এবং কেন্দ্রে অতি ক্ষুদ্র নিউক্লিয়াস">
            {/* Giant empty atom stadium circle */}
            <circle cx="235" cy="108" r="84" fill="#0ea5e9" fillOpacity="0.06" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="6 4" />
            <text x="235" y="42" textAnchor="middle" fill="#7dd3fc" fontSize="9.8" fontWeight="700">
              বিশাল ফাঁকা স্থান (≈ ৯৯.৯% জায়গাই ফাঁকা!)
            </text>

            {/* Alpha rays passing straight through empty space */}
            {[56, 76, 138, 158].map((ry, i) => {
              const px = 44 + ((time * 135 + i * 70) % 382);
              return (
                <g key={ry}>
                  <line x1="44" y1={ry} x2="426" y2={ry} stroke="#22d3ee" strokeWidth="1.4" strokeDasharray="5 5" opacity="0.45" />
                  <circle cx={px} cy={ry} r="4.2" fill="#22d3ee" stroke="#cffafe" strokeWidth="0.9" />
                </g>
              );
            })}

            {/* Tiny nucleus dot in the dead center */}
            <circle cx="235" cy="108" r="10" fill="#ef4444" fillOpacity="0.24" />
            <circle cx="235" cy="108" r="5" fill="#ef4444" stroke="#fecaca" strokeWidth="1.2" />
            <line x1="242" y1="108" x2="342" y2="108" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 2" />
            <text x="346" y="106" fill="#fde68a" fontSize="9.2" fontWeight="700">অতি ক্ষুদ্র নিউক্লিয়াস</text>
            <text x="346" y="118" fill="#cbd5e1" fontSize="8.3">(ব্যাস ≈ ১/১০০,০০০ ভাগ!)</text>

            <text x="235" y="205" textAnchor="middle" fill="#67e8f9" fontSize="9.8" fontWeight="600">
              মাঝখানে প্রায় কোনো বাধা নেই বলেই ~৯৯% আলফা-কণা সোজা বেরিয়ে গিয়েছিল!
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
