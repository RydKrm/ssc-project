"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type CompareMode = "mass" | "velocity";

export function MomentumLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [mode, setMode] = useState<CompareMode>("mass");
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.4,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 4.0,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [mode], revertOnUpdate: true }
  );

  const data = useMemo(() => {
    if (mode === "mass") {
      // Top: Light football (m=0.5 kg, v=10 m/s => p=5)
      // Bottom: Heavy iron ball (m=5 kg, v=10 m/s => p=50)
      const travelT = Math.min(1, prog / 0.65);
      const hitT = Math.max(0, (prog - 0.65) / 0.35);

      const topX = 60 + travelT * 310;
      const botX = 60 + travelT * 310;
      // Target block pushes proportionally to momentum
      const topTargetPush = hitT * 18;
      const botTargetPush = hitT * 115;

      return {
        topLabel: "হালকা ফুটবল: ভর m = ০.৫ kg, বেগ v = ১০ m/s → ভরবেগ p = ৫ kg·m/s",
        botLabel: "ভারী লোহার বল: ভর m = ৫ kg, বেগ v = ১০ m/s → ভরবেগ p = ৫০ kg·m/s",
        topX: topX + topTargetPush * 0.2,
        botX: botX + botTargetPush * 0.25,
        topTargetX: 390 + topTargetPush,
        botTargetX: 390 + botTargetPush,
        topColor: "#0284c7",
        botColor: "#e11d48",
        topRadius: 12,
        botRadius: 16,
        hit: prog >= 0.65,
      };
    }

    // mode === "velocity"
    // Top: Slow kick (m=0.5 kg, v=4 m/s => p=2)
    // Bottom: Fast kick (m=0.5 kg, v=16 m/s => p=8)
    const topTravel = Math.min(1, prog / 0.78);
    const botTravel = Math.min(1, prog / 0.45);
    const topHit = Math.max(0, (prog - 0.78) / 0.22);
    const botHit = Math.max(0, (prog - 0.45) / 0.55);

    const topTargetPush = topHit * 16;
    const botTargetPush = Math.min(1, botHit * 1.4) * 95;

    return {
      topLabel: "আস্তে কিক: ভর m = ০.৫ kg, বেগ v = ৪ m/s → ভরবেগ p = ২ kg·m/s",
      botLabel: "জোরে কিক: ভর m = ০.৫ kg, বেগ v = ১৬ m/s → ভরবেগ p = ৮ kg·m/s",
      topX: 60 + topTravel * 310 + topTargetPush * 0.2,
      botX: 60 + botTravel * 310 + botTargetPush * 0.25,
      topTargetX: 390 + topTargetPush,
      botTargetX: 390 + botTargetPush,
      topColor: "#10b981",
      botColor: "#f59e0b",
      topRadius: 12,
      botRadius: 12,
      hit: prog >= 0.45,
    };
  }, [mode, prog]);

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
    const tl = tlRef.current;
    if (!tl) return;
    setProg(0);
    tl.restart();
    setIsPlaying(true);
  }

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · ভরবেগ (p = mv)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            ভর ও বেগ বাড়লে ভরবেগ এবং ধাক্কার ক্ষমতা কীভাবে বাড়ে
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            {mode === "mass" ? `p₁=${toBanglaDigits(5)} · p₂=${toBanglaDigits(50)}` : `p₁=${toBanglaDigits(2)} · p₂=${toBanglaDigits(8)}`} kg·m/s
          </span>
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

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMode("mass")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            mode === "mass"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. একই বেগে ভিন্ন ভর (হালকা বনাম ভারী বল)
        </button>
        <button
          type="button"
          onClick={() => setMode("velocity")}
          className={cn(
            "rounded-lg border px-2.5 py-1 text-xs transition-colors",
            mode === "velocity"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. একই ভরে ভিন্ন বেগ (আস্তে বনাম জোরে কিক)
        </button>
      </div>

      {/* Stage */}
      <div className="p-4">
        <svg
          viewBox="0 0 560 180"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="ভর ও বেগের পরিবর্তনে ভরবেগের তুলনা"
        >
          {/* Top lane */}
          <text x={32} y={28} fontSize={10.5} fontWeight="bold" fill={data.topColor}>
            {data.topLabel}
          </text>
          <line x1={32} y1={72} x2={528} y2={72} stroke="currentColor" strokeOpacity={0.25} strokeWidth={2} />
          <circle cx={data.topX} cy={58} r={data.topRadius} fill={data.topColor} />
          <rect x={data.topTargetX} y={42} width={22} height={28} rx={3} fill="#64748b" />

          {/* Bottom lane */}
          <text x={32} y={110} fontSize={10.5} fontWeight="bold" fill={data.botColor}>
            {data.botLabel}
          </text>
          <line x1={32} y1={156} x2={528} y2={156} stroke="currentColor" strokeOpacity={0.25} strokeWidth={2} />
          <circle cx={data.botX} cy={140} r={data.botRadius} fill={data.botColor} />
          <rect x={data.botTargetX} y={126} width={22} height={28} rx={3} fill="#64748b" />
        </svg>
      </div>
    </div>
  );
}
