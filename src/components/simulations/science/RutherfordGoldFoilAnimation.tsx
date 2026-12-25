"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type RayFilter = "all" | "straight" | "deflect" | "bounce";

interface RayDef {
  id: number;
  kind: "straight" | "deflect" | "bounce";
  yStart: number;
  path: string;
  color: string;
  delay: number;
}

const RAYS: RayDef[] = [
  { id: 0, kind: "straight", yStart: 62, path: "M 92 62 L 420 62", color: "#22d3ee", delay: 0 },
  { id: 1, kind: "straight", yStart: 80, path: "M 92 80 L 420 80", color: "#22d3ee", delay: 0.18 },
  { id: 2, kind: "deflect", yStart: 100, path: "M 92 100 L 258 100 L 408 58", color: "#fbbf24", delay: 0.35 },
  { id: 3, kind: "bounce", yStart: 112, path: "M 92 112 L 246 112 L 106 132", color: "#f43f5e", delay: 0.55 },
  { id: 4, kind: "deflect", yStart: 124, path: "M 92 124 L 258 124 L 408 166", color: "#fbbf24", delay: 0.72 },
  { id: 5, kind: "straight", yStart: 144, path: "M 92 144 L 420 144", color: "#22d3ee", delay: 0.9 },
  { id: 6, kind: "straight", yStart: 162, path: "M 92 162 L 420 162", color: "#22d3ee", delay: 1.08 },
];

const FILTER_INFO: Record<
  RayFilter,
  { tab: string; heading: string; desc: string }
> = {
  all: {
    tab: "সব রশ্মি",
    heading: "সোনার পাতে আলফা-কণা (α²⁺) বিচ্ছুরণের ৩টি ঘটনা একসাথে",
    desc: "প্রায় ৯৯% কণা সোজা বেরিয়ে যায়, অল্প কিছু বেঁকে যায়, আর প্রায় ২০,০০০টির মধ্যে ১টি সরাসরি ফিরে আসে!",
  },
  straight: {
    tab: "সোজা যাওয়া (~৯৯%)",
    heading: "প্রায় সব আলফা-কণাই কোনো বাধা ছাড়াই সোজা পার হয়ে যায়!",
    desc: "সিদ্ধান্ত: পরমাণুর ভেতরের প্রায় পুরো জায়গাটাই আসলে ফাঁকা!",
  },
  deflect: {
    tab: "বেঁকে যাওয়া",
    heading: "অল্প কিছু ধনাত্মক আলফা-কণা নিউক্লিয়াসের পাশ দিয়ে বেঁকে যায়!",
    desc: "সিদ্ধান্ত: সমধর্মী চার্জ পরস্পরকে বিকর্ষণ করে — তাই পরমাণুর কেন্দ্রে ধনাত্মক (+) চার্জ আছে!",
  },
  bounce: {
    tab: "ফিরে আসা (১/২০,০০০)",
    heading: "খুব কম সংখ্যক কণা সরাসরি ধাক্কা খেয়ে উল্টো ফিরে আসে!",
    desc: "সিদ্ধান্ত: পরমাণুর কেন্দ্রে অত্যন্ত ক্ষুদ্র, ভারী ও দৃঢ় একটি অংশ আছে — নাম নিউক্লিয়াস!",
  },
};

export function RutherfordGoldFoilAnimation() {
  const [filter, setFilter] = useState<RayFilter>("all");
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
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const info = FILTER_INFO[filter];

  // Sample moving particle dot position along each simplified ray segment
  function getDotPos(ray: RayDef, phase: number): [number, number] {
    if (ray.kind === "straight") {
      return [92 + phase * 328, ray.yStart];
    }
    if (ray.kind === "deflect") {
      const targetY = ray.yStart < 112 ? 58 : 166;
      if (phase < 0.5) {
        const t = phase / 0.5;
        return [92 + t * 166, ray.yStart];
      }
      const t = (phase - 0.5) / 0.5;
      return [258 + t * 150, ray.yStart + t * (targetY - ray.yStart)];
    }
    // bounce
    if (phase < 0.5) {
      const t = phase / 0.5;
      return [92 + t * 154, 112];
    }
    const t = (phase - 0.5) / 0.5;
    return [246 - t * 140, 112 + t * 20];
  }

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            স্বাভাবিক অ্যানিমেশন · আলফা-কণা বিচ্ছুরণ পরীক্ষা (১৯১১)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {info.heading}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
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
              setTime(0);
              setFilter("all");
              setIsPlaying(true);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Filter buttons */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {(Object.keys(FILTER_INFO) as RayFilter[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
              filter === k
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {FILTER_INFO[k].tab}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 470 222"
            className="h-auto w-full"
            role="img"
            aria-label="রাদারফোর্ডের আলফা-কণা বিচ্ছুরণ পরীক্ষা: সোনার পাতের নিউক্লিয়াসে আলফা কণার সোজা যাওয়া, বেঁকে যাওয়া ও ফিরে আসা"
          >
            {/* Alpha particle source box */}
            <rect x="18" y="88" width="70" height="48" rx="6" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            <text x="53" y="109" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
              α-কণা উৎস
            </text>
            <text x="53" y="123" textAnchor="middle" fill="#cbd5e1" fontSize="8">
              (রেডিয়াম)
            </text>

            {/* Circular ZnS screen */}
            <path
              d="M 136 30 A 145 96 0 1 1 136 194"
              fill="none"
              stroke="#475569"
              strokeWidth="4"
              strokeDasharray="6 3"
            />
            <text x="380" y="28" textAnchor="middle" fill="#94a3b8" fontSize="9" fontWeight="700">
              ZnS পর্দা
            </text>

            {/* Thin Gold foil atom zone */}
            <line x1="258" y1="38" x2="258" y2="186" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" opacity="0.7" />
            <circle cx="258" cy="112" r="56" fill="#38bdf8" fillOpacity="0.06" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="258" y="206" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontWeight="700">
              অতি পাতলা সোনার পাত (১টি পরমাণু)
            </text>

            {/* Center Gold Nucleus */}
            <circle cx="258" cy="112" r="14" fill="#ef4444" fillOpacity="0.22" />
            <circle cx="258" cy="112" r="8.5" fill="#ef4444" stroke="#fecaca" strokeWidth="1.5" />
            <text x="258" y="115.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="900">
              +
            </text>

            {/* Ray paths + animated alpha dots */}
            {RAYS.map((ray) => {
              const dimmed = filter !== "all" && filter !== ray.kind;
              const phase = (time * 0.55 + ray.delay) % 1;
              const [dx, dy] = getDotPos(ray, phase);

              return (
                <g key={ray.id} opacity={dimmed ? 0.12 : 1}>
                  <path
                    d={ray.path}
                    fill="none"
                    stroke={ray.color}
                    strokeWidth={ray.kind === "bounce" ? 2.6 : 2}
                    strokeDasharray={ray.kind === "straight" ? "none" : "5 4"}
                    strokeOpacity="0.6"
                  />
                  <circle
                    cx={dx}
                    cy={dy}
                    r={ray.kind === "bounce" ? 5.2 : 4.2}
                    fill={ray.color}
                    stroke="#ffffff"
                    strokeWidth="1"
                  />
                </g>
              );
            })}

            {/* Right Legend */}
            <g fontSize="8.8" fontWeight="700">
              <text x="424" y="65" fill="#67e8f9">সোজা</text>
              <text x="412" y="55" fill="#fde68a">বেঁকে</text>
              <text x="128" y="150" fill="#fda4af">ফিরে আসা!</text>
            </g>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {info.desc}
        </p>
      </div>
    </div>
  );
}
