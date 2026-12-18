"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type MatterState = "solid" | "liquid" | "gas";

const STATE_INFO: Record<
  MatterState,
  {
    tab: string;
    title: string;
    color: string;
    summary: string;
    shape: string;
    volume: string;
    force: string;
  }
> = {
  solid: {
    tab: "১. কঠিন (Solid)",
    title: "কঠিন অবস্থায় কণাগুলো নিজ জায়গায় সাজানো থেকে শুধু কাঁপে",
    color: "#2563eb",
    summary: "কণাগুলোর দূরত্ব খুব কম, আকর্ষণ বল সবচেয়ে বেশি।",
    shape: "নির্দিষ্ট আকার আছে",
    volume: "নির্দিষ্ট আয়তন আছে",
    force: "সবচেয়ে বেশি",
  },
  liquid: {
    tab: "২. তরল (Liquid)",
    title: "তরল অবস্থায় কণাগুলো একে অপরের পাশ দিয়ে গড়িয়ে চলে",
    color: "#0284c7",
    summary: "কণাগুলো কাছাকাছি থাকলেও পাত্রের আকার নেয় ও প্রবাহিত হয়।",
    shape: "নির্দিষ্ট আকার নেই",
    volume: "নির্দিষ্ট আয়তন আছে",
    force: "মাঝারি",
  },
  gas: {
    tab: "৩. গ্যাস (Gas)",
    title: "গ্যাসীয় অবস্থায় কণাগুলো পুরো পাত্রে দ্রুত ছোটাছুটি করে",
    color: "#e11d48",
    summary: "কণাগুলোর মাঝে প্রচুর ফাঁকা জায়গা এবং আকর্ষণ বল প্রায় নেই।",
    shape: "নির্দিষ্ট আকার নেই",
    volume: "নির্দিষ্ট আয়তন নেই",
    force: "অত্যন্ত কম (প্রায় শূন্য)",
  },
};

export function StatesOfMatterLab({
  mode,
}: {
  mode?: MatterState;
} = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeState, setActiveState] = useState<MatterState>(mode ?? "solid");
  const state = mode ?? activeState;
  const [tick, setTick] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setTick(0);
      setIsPlaying(true);

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(proxy, {
        t: Math.PI * 2,
        duration: state === "solid" ? 1.6 : state === "liquid" ? 3.2 : 2.2,
        ease: "none",
        onUpdate: () => setTick(proxy.t),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [state], revertOnUpdate: true }
  );

  function togglePlay() {
    const tl = tlRef.current;
    if (!tl) return;
    if (tl.paused()) {
      tl.resume();
      setIsPlaying(true);
    } else {
      tl.pause();
      setIsPlaying(false);
    }
  }

  function replay() {
    setTick(0);
    setIsPlaying(true);
    tlRef.current?.restart();
  }

  // Compute 12 deterministic particles inside beaker (x: 170..390, y: 38..178)
  const particles = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i < 12; i++) {
      if (state === "solid") {
        // Neat 4x3 crystal lattice at bottom center
        const col = i % 4;
        const row = Math.floor(i / 4);
        const bx = 232 + col * 32;
        const by = 104 + row * 28;
        pts.push({
          x: bx + Math.sin(tick * 3 + i * 1.3) * 2.2,
          y: by + Math.cos(tick * 3 + i * 1.7) * 2.2,
        });
      } else if (state === "liquid") {
        // Flowing freely in bottom half (x: 185..375, y: 112..166)
        const bx = 192 + ((i * 53) % 172);
        const by = 116 + ((i * 37) % 48);
        pts.push({
          x: bx + Math.sin(tick + i * 0.9) * 18,
          y: by + Math.cos(tick * 1.5 + i * 1.1) * 7,
        });
      } else {
        // Fast bouncing across the whole container (x: 184..376, y: 50..164)
        const px = 280 + Math.sin(tick * (1 + (i % 3) * 0.5) + i * 1.4) * 92;
        const py = 107 + Math.cos(tick * (1 + ((i + 1) % 3) * 0.5) + i * 2.1) * 55;
        pts.push({ x: px, y: py });
      }
    }
    return pts;
  }, [state, tick]);

  const info = STATE_INFO[state];

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · পদার্থের তিন অবস্থা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {info.title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="আবার দেখান"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* State Tabs (only when mode prop is not fixed) */}
      {!mode ? (
        <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
          {(Object.keys(STATE_INFO) as MatterState[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setActiveState(s)}
              className={cn(
                "rounded-lg border px-3 py-1 text-xs transition-colors",
                state === s
                  ? "border-accent bg-accent/10 font-semibold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {STATE_INFO[s].tab}
            </button>
          ))}
        </div>
      ) : null}

      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 195"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="পদার্থের কঠিন, তরল ও গ্যাসীয় অবস্থার কণা অ্যানিমেশন"
        >
          {/* Container box */}
          <rect
            x={170}
            y={36}
            width={220}
            height={144}
            rx={8}
            fill={info.color}
            fillOpacity={0.06}
            stroke="currentColor"
            strokeOpacity={0.45}
            strokeWidth={2.2}
          />

          {/* Liquid level hint */}
          {state === "liquid" ? (
            <line
              x1={172}
              y1={104}
              x2={388}
              y2={104}
              stroke="#0284c7"
              strokeOpacity={0.45}
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
          ) : null}

          {/* Lid on container for gas */}
          {state === "gas" ? (
            <rect x={166} y={30} width={228} height={8} rx={3} fill="#475569" />
          ) : null}

          {/* Particles */}
          {particles.map((pt, idx) => (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={9.5}
              fill={info.color}
              fillOpacity={0.28}
              stroke={info.color}
              strokeWidth={2}
            />
          ))}

          <text x={280} y={24} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill={info.color}>
            {info.summary}
          </text>
        </svg>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">আকার: </span>
            <strong className="text-foreground">{info.shape}</strong>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">আয়তন: </span>
            <strong className="text-foreground">{info.volume}</strong>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">আন্তঃআণবিক আকর্ষণ: </span>
            <strong className="text-accent">{info.force}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
