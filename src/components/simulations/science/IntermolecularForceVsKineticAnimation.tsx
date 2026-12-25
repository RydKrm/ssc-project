"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type BalanceMode = "attraction" | "balanced" | "kinetic";

const MODE_META: Record<
  BalanceMode,
  {
    tab: string;
    heading: string;
    badge: string;
    badgeClass: string;
    forceText: string;
    kineticText: string;
    spaceText: string;
    resultText: string;
    caption: string;
    accent: string;
  }
> = {
  attraction: {
    tab: "আকর্ষণ > গতিশক্তি",
    heading: "আন্তঃকণা আকর্ষণ বল জিতেছে → কণা দুটি খুব কাছে আটকে আছে",
    badge: "কঠিন অবস্থা",
    badgeClass: "bg-blue-500/12 text-blue-600 dark:text-blue-400",
    forceText: "খুব বেশি",
    kineticText: "কম",
    spaceText: "খুবই কম",
    resultText: "কঠিন পদার্থ",
    caption:
      "টেনে ধরে রাখার বল বেশি হওয়ায় কণাগুলো দূরে যেতে পারে না — কেবল কাছাকাছি থেকে কাঁপতে থাকে।",
    accent: "#3b82f6",
  },
  balanced: {
    tab: "প্রায় সমান লড়াই",
    heading: "দুই শক্তি প্রায় সমান → কণা দুটি কাছাকাছি থেকেও নড়াচড়া করে",
    badge: "তরল অবস্থা",
    badgeClass: "bg-cyan-500/12 text-cyan-600 dark:text-cyan-400",
    forceText: "মাঝারি",
    kineticText: "মাঝারি",
    spaceText: "সামান্য বেশি",
    resultText: "তরল পদার্থ",
    caption:
      "আকর্ষণ বল কণাগুলোকে পুরোপুরি ছাড়ছে না, আবার গতিশক্তিও তাদের এক জায়গায় বেঁধে রাখতে দিচ্ছে না!",
    accent: "#06b6d4",
  },
  kinetic: {
    tab: "গতিশক্তি > আকর্ষণ",
    heading: "গতিশক্তি জিতেছে → বন্ধন ছিঁড়ে কণা দুটি দূরে ছিটকে যাচ্ছে!",
    badge: "বায়বীয় অবস্থা",
    badgeClass: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
    forceText: "প্রায় শূন্য",
    kineticText: "সর্বোচ্চ",
    spaceText: "বিশাল",
    resultText: "বায়বীয় পদার্থ",
    caption:
      "তাপ বাড়ায় গতিশক্তি অনেক বেশি; ফলে আকর্ষণ বল কাটিয়ে মধ্যবর্তী ফাঁকা স্থান বিশাল হয়ে যায়।",
    accent: "#f43f5e",
  },
};

export function IntermolecularForceVsKineticAnimation() {
  const [mode, setMode] = useState<BalanceMode>("attraction");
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

  const meta = MODE_META[mode];

  // Compute the two interacting particles' positions
  let x1 = 226;
  let y1 = 112;
  let x2 = 294;
  let y2 = 112;

  if (mode === "attraction") {
    x1 = 224 + Math.sin(time * 7.5) * 4;
    y1 = 112 + Math.cos(time * 6.8) * 3;
    x2 = 296 - Math.sin(time * 7.5 + 0.5) * 4;
    y2 = 112 - Math.cos(time * 6.8 + 0.5) * 3;
  } else if (mode === "balanced") {
    x1 = 196 + Math.sin(time * 2.4) * 28;
    y1 = 112 + Math.cos(time * 2.4) * 18;
    x2 = 324 - Math.sin(time * 2.4) * 28;
    y2 = 112 - Math.cos(time * 2.4) * 18;
  } else {
    const spread = 0.5 + 0.5 * Math.sin(time * 2.1);
    x1 = 148 - spread * 54;
    y1 = 112 + Math.sin(time * 3.7) * 24;
    x2 = 372 + spread * 54;
    y2 = 112 - Math.sin(time * 3.7) * 24;
  }

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;

  // Dynamic spring/attraction line path
  const springPoints = (() => {
    const steps = 8;
    const pts: string[] = [];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.max(1, Math.hypot(dx, dy));
    const nx = -dy / len;
    const ny = dx / len;
    const amp = mode === "attraction" ? 7 : mode === "balanced" ? 5 : 2;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const offset =
        i === 0 || i === steps ? 0 : (i % 2 === 0 ? 1 : -1) * amp;
      pts.push(
        `${(x1 + dx * t + nx * offset).toFixed(1)},${(y1 + dy * t + ny * offset).toFixed(1)}`
      );
    }
    return pts.join(" ");
  })();

  const forceArrowLen = mode === "attraction" ? 30 : mode === "balanced" ? 20 : 8;
  const kineticArrowLen = mode === "attraction" ? 12 : mode === "balanced" ? 24 : 38;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            স্বাভাবিক অ্যানিমেশন · দুটি মূল শক্তির দড়ি-টানাটানি
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {meta.heading}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "rounded-lg px-2.5 py-1 text-xs font-semibold",
              meta.badgeClass
            )}
          >
            {meta.badge}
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
          <button
            type="button"
            onClick={() => {
              setTime(0);
              setMode("attraction");
              setIsPlaying(true);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mode tabs */}
      <div className="flex flex-wrap gap-2 border-b border-border/70 px-4 py-2.5">
        {(Object.keys(MODE_META) as BalanceMode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            className={cn(
              "cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition-colors",
              mode === k
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {MODE_META[k].tab}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 520 225"
            className="h-auto w-full"
            role="img"
            aria-label="আন্তঃকণা আকর্ষণ বল ও কণার গতিশক্তির মধ্যে দড়ি-টানাটানি এবং এর ফলে সৃষ্ট মধ্যবর্তী ফাঁকা স্থান"
          >
            <defs>
              <radialGradient id="forceBall" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="45%" stopColor={meta.accent} />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
            </defs>

            {/* Legend at top */}
            <g fontSize="10.2" fontWeight="700">
              <circle cx="96" cy="22" r="4.5" fill="#60a5fa" />
              <text x="106" y="25.5" fill="#bfdbfe">
                আকর্ষণ বল (কাছে টানে)
              </text>

              <circle cx="256" cy="22" r="4.5" fill="#fb923c" />
              <text x="266" y="25.5" fill="#fed7aa">
                গতিশক্তি (দূরে ছুটতে চায়)
              </text>

              <line
                x1="408"
                y1="22"
                x2="424"
                y2="22"
                stroke="#a78bfa"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
              <text x="430" y="25.5" fill="#ddd6fe">
                ফাঁকা স্থান
              </text>
            </g>

            {/* Dashed distance caliper underneath particles */}
            <g>
              <line
                x1={x1}
                y1="172"
                x2={x2}
                y2="172"
                stroke="#a78bfa"
                strokeWidth="2"
                strokeDasharray={mode === "kinetic" ? "6 4" : "4 3"}
              />
              <line
                x1={x1}
                y1="164"
                x2={x1}
                y2="180"
                stroke="#a78bfa"
                strokeWidth="2"
              />
              <line
                x1={x2}
                y1="164"
                x2={x2}
                y2="180"
                stroke="#a78bfa"
                strokeWidth="2"
              />
              <text
                x={midX}
                y="194"
                textAnchor="middle"
                fill="#ddd6fe"
                fontSize="10.5"
                fontWeight="700"
              >
                মধ্যবর্তী ফাঁকা স্থান: {meta.spaceText}
              </text>
            </g>

            {/* Intermolecular attraction spring / dashed faint pull */}
            <polyline
              points={springPoints}
              fill="none"
              stroke="#60a5fa"
              strokeWidth={mode === "attraction" ? 3.5 : mode === "balanced" ? 2.4 : 1.4}
              strokeDasharray={mode === "kinetic" ? "4 7" : "none"}
              strokeOpacity={mode === "attraction" ? 0.92 : mode === "balanced" ? 0.72 : 0.35}
              strokeLinejoin="round"
            />
            <text
              x={midX}
              y={midY - 22}
              textAnchor="middle"
              fill="#93c5fd"
              fontSize="10"
              fontWeight="700"
              opacity={mode === "kinetic" ? 0.6 : 1}
            >
              {mode === "attraction"
                ? "শক্ত আকর্ষণ বল"
                : mode === "balanced"
                  ? "মাঝারি আকর্ষণ"
                  : "অতি দুর্বল আকর্ষণ"}
            </text>

            {/* Inward Attraction Force Arrows */}
            {mode !== "kinetic" ? (
              <g>
                <line
                  x1={x1 + 24}
                  y1={y1}
                  x2={x1 + 24 + forceArrowLen * 0.45}
                  y2={y1}
                  stroke="#60a5fa"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <line
                  x1={x2 - 24}
                  y1={y2}
                  x2={x2 - 24 - forceArrowLen * 0.45}
                  y2={y2}
                  stroke="#60a5fa"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            ) : null}

            {/* Outward Kinetic Energy Arrows */}
            <g>
              <line
                x1={x1 - 24}
                y1={y1}
                x2={x1 - 24 - kineticArrowLen}
                y2={y1}
                stroke="#fb923c"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <polygon
                points={`${x1 - 24 - kineticArrowLen - 7},${y1} ${x1 - 24 - kineticArrowLen + 3},${y1 - 5.5} ${x1 - 24 - kineticArrowLen + 3},${y1 + 5.5}`}
                fill="#fb923c"
              />
              <line
                x1={x2 + 24}
                y1={y2}
                x2={x2 + 24 + kineticArrowLen}
                y2={y2}
                stroke="#fb923c"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <polygon
                points={`${x2 + 24 + kineticArrowLen + 7},${y2} ${x2 + 24 + kineticArrowLen - 3},${y2 - 5.5} ${x2 + 24 + kineticArrowLen - 3},${y2 + 5.5}`}
                fill="#fb923c"
              />
            </g>

            {/* The two particles */}
            <g>
              <circle
                cx={x1}
                cy={y1}
                r="22"
                fill="url(#forceBall)"
                stroke="#f8fafc"
                strokeWidth="1.6"
              />
              <text
                x={x1}
                y={y1 + 4}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="10.5"
                fontWeight="700"
              >
                কণা ১
              </text>
            </g>
            <g>
              <circle
                cx={x2}
                cy={y2}
                r="22"
                fill="url(#forceBall)"
                stroke="#f8fafc"
                strokeWidth="1.6"
              />
              <text
                x={x2}
                y={y2 + 4}
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="10.5"
                fontWeight="700"
              >
                কণা ২
              </text>
            </g>

            {/* Kinetic label below arrows */}
            <text
              x={Math.max(54, x1 - 28 - kineticArrowLen * 0.5)}
              y={y1 - 14}
              textAnchor="middle"
              fill="#fdba74"
              fontSize="9.4"
              fontWeight="700"
            >
              গতি
            </text>
            <text
              x={Math.min(466, x2 + 28 + kineticArrowLen * 0.5)}
              y={y2 - 14}
              textAnchor="middle"
              fill="#fdba74"
              fontSize="9.4"
              fontWeight="700"
            >
              গতি
            </text>

            <text
              x="260"
              y="214"
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="10.2"
              fontWeight="600"
            >
              ট্যাবগুলো বদলে দেখো — কোন শক্তি জিতলে পদার্থ কোন অবস্থা পায়!
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আকর্ষণ বল</div>
            <div className="font-semibold text-blue-600 dark:text-blue-400">
              {meta.forceText}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">গতিশক্তি</div>
            <div className="font-semibold text-orange-600 dark:text-orange-400">
              {meta.kineticText}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">ফাঁকা স্থান</div>
            <div className="font-semibold text-foreground">
              {meta.spaceText}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">ফলাফল</div>
            <div className="font-semibold" style={{ color: meta.accent }}>
              {meta.resultText}
            </div>
          </div>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-center text-xs font-medium text-muted">
          {meta.caption}
        </p>
      </div>
    </div>
  );
}
