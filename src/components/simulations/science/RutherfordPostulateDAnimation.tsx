"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type ForceMode = "balanced" | "attract-wins" | "escape-wins";

const MODE_META: Record<
  ForceMode,
  { tab: string; heading: string; desc: string; color: string }
> = {
  balanced: {
    tab: "সমান ও বিপরীত (সঠিক ✓)",
    heading: "কেন্দ্রমুখী বল = কেন্দ্রবিমুখী বল → স্থির বৃত্তাকার কক্ষপথ!",
    desc: "ভেতরের টান ও বাইরের দিকে ছিটকে যাওয়ার প্রবণতা পরস্পর সমান ও বিপরীতমুখী হওয়ায় ইলেকট্রনটি নিরাপদে কক্ষপথে ঘুরতে থাকে!",
    color: "#10b981",
  },
  "attract-wins": {
    tab: "আকর্ষণ বেশি হলে",
    heading: "কেন্দ্রমুখী আকর্ষণ বেশি → ইলেকট্রন ভেতরে পড়ে যায়!",
    desc: "যদি ঘূর্ণনের গতি কম হয় (কেন্দ্রবিমুখী বল কম), তবে নিউক্লিয়াসের টানে ইলেকট্রনটি ভেতরের দিকে ধেয়ে গিয়ে আছড়ে পড়ত!",
    color: "#ef4444",
  },
  "escape-wins": {
    tab: "গতি বেশি হলে",
    heading: "বাইরের প্রবণতা বেশি → ইলেকট্রন ছিটকে বেরিয়ে যায়!",
    desc: "যদি ঘূর্ণনের গতি অতিরিক্ত বেশি হয়, তবে নিউক্লিয়াসের আকর্ষণ বল তাকে আর ধরে রাখতে না পেরে বাইরে ছিটকে বেরিয়ে যেত!",
    color: "#f59e0b",
  },
};

export function RutherfordPostulateDAnimation() {
  const [mode, setMode] = useState<ForceMode>("balanced");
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

  const meta = MODE_META[mode];
  const cycle = (time * 0.45) % 1;
  const cx = 235;
  const cy = 110;
  let r = 74;
  let angle = time * 1.65;

  if (mode === "attract-wins") {
    r = 74 - cycle * 58;
    angle = cycle * Math.PI * 3.5;
  } else if (mode === "escape-wins") {
    r = 74 + cycle * 66;
    angle = cycle * Math.PI * 1.25;
  }

  const ex = cx + Math.cos(angle) * r;
  const ey = cy + Math.sin(angle) * r;
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);

  // Vector lengths showing balance or imbalance
  const inLen = mode === "attract-wins" ? 42 : mode === "escape-wins" ? 18 : 30;
  const outLen = mode === "escape-wins" ? 44 : mode === "attract-wins" ? 16 : 30;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400">
            স্বীকার্য (d) · কেন্দ্রমুখী ও কেন্দ্রবিমুখী বলের ভারসাম্য
          </span>
          <h4 className="text-sm font-bold text-foreground">{meta.heading}</h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setTime(0);
              setMode("balanced");
              setIsPlaying(true);
            }}
            aria-label="রিসেট"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2">
        {(Object.keys(MODE_META) as ForceMode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setTime(0);
              setMode(k);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
              mode === k
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {MODE_META[k].tab}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg viewBox="0 0 470 220" className="h-auto w-full" role="img" aria-label="ঘূর্ণায়মান ইলেকট্রনের ওপর কেন্দ্রমুখী আকর্ষণ বল এবং বিপরীতমুখী কেন্দ্রবিমুখী বলের সমতা ও ভারসাম্য">
            {/* Reference circular orbit */}
            <circle cx={cx} cy={cy} r="74" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 4" />

            {/* Nucleus */}
            <circle cx={cx} cy={cy} r="18" fill="#ef4444" fillOpacity="0.22" />
            <circle cx={cx} cy={cy} r="12" fill="#ef4444" stroke="#fecaca" strokeWidth="1.4" />
            <text x={cx} y={cy + 4} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="900">
              +
            </text>

            {/* Inward Centripetal Force Vector (blue) */}
            <line
              x1={ex}
              y1={ey}
              x2={ex - ux * inLen}
              y2={ey - uy * inLen}
              stroke="#38bdf8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx={ex - ux * inLen} cy={ey - uy * inLen} r="3.5" fill="#38bdf8" />

            {/* Outward Centrifugal Tendency Vector (amber) */}
            <line
              x1={ex}
              y1={ey}
              x2={ex + ux * outLen}
              y2={ey + uy * outLen}
              stroke="#fbbf24"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx={ex + ux * outLen} cy={ey + uy * outLen} r="3.5" fill="#fbbf24" />

            {/* Electron */}
            <circle cx={ex} cy={ey} r="9" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.6" />
            <text x={ex} y={ey + 3.5} textAnchor="middle" fill="#0c4a6e" fontSize="10.5" fontWeight="900">
              −
            </text>

            {/* Clear legend at bottom */}
            <g fontSize="9.8" fontWeight="700">
              <circle cx="98" cy="204" r="4" fill="#38bdf8" />
              <text x="108" y="207.5" fill="#7dd3fc">
                কেন্দ্রমুখী আকর্ষণ বল (ভেতরে টানে)
              </text>
              <circle cx="290" cy="204" r="4" fill="#fbbf24" />
              <text x="300" y="207.5" fill="#fde68a">
                কেন্দ্রবিমুখী বল (বাইরে যেতে চায়)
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
