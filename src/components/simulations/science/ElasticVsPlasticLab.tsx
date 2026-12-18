"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type ConceptTab = "elastic" | "plastic" | "limit";

export function ElasticVsPlasticLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [tab, setTab] = useState<ConceptTab>("elastic");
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
        duration: 3.4,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [tab], revertOnUpdate: true }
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
    setProg(0);
    setIsPlaying(true);
    tlRef.current?.restart();
  }

  // Timeline:
  // 0.00..0.40: force applied (compression/stretch increases 0 -> 1)
  // 0.40..0.55: hold
  // 0.55..1.00: force removed (recovery depends on tab)
  let deform = 0; // 0..1
  let forceApplied = true;
  if (prog < 0.4) {
    deform = prog / 0.4;
  } else if (prog < 0.55) {
    deform = 1;
  } else {
    forceApplied = false;
    const rt = (prog - 0.55) / 0.45;
    if (tab === "elastic") {
      deform = Math.max(0, 1 - rt * 1.15); // 100% full recovery
    } else if (tab === "plastic") {
      deform = 1 - rt * 0.2; // only 20% partial elastic recovery, 80% stays deformed!
    } else {
      deform = 1 - rt * 0.25; // exceeded elastic limit -> permanent deformation
    }
  }

  const baseHeight = 76;
  const maxCompress = tab === "limit" ? 46 : 36;
  const currentHeight = baseHeight - deform * maxCompress;
  const currentWidth = 96 + deform * (tab === "limit" ? 44 : 30);
  const blockY = 158 - currentHeight;
  const blockX = 280 - currentWidth / 2;
  const recoveryPct = Math.round((1 - deform) * 100);

  const statusText =
    tab === "elastic"
      ? forceApplied
        ? "বল প্রয়োগ করা হচ্ছে → আকার বদলাচ্ছে"
        : "বল সরানো হলো → সম্পূর্ণভাবে (১০০%) আগের আকারে ফিরে এসেছে!"
      : tab === "plastic"
      ? forceApplied
        ? "কাদামাটিতে বল প্রয়োগ → সহজেই চ্যাপ্টা হয়ে যাচ্ছে"
        : "বল সরানো হলো → সামান্য (আংশিক) ফিরেছে, কিন্তু সম্পূর্ণ আগের আকারে ফেরেনি!"
      : forceApplied
      ? "স্থিতিস্থাপক সীমার চেয়ে বেশি বল দেওয়া হচ্ছে!"
      : "সীমা ছাড়িয়ে যাওয়ায় বল সরালেও স্থায়ী বিকৃতি রয়ে গেল!";

  return (
    <div
      ref={containerRef}
      className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · স্থিতিস্থাপক, প্লাস্টিক ও সীমা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বল প্রয়োগ ও অপসারণের পর কোন বস্তু কেমন আচরণ করে?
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

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setTab("elastic")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            tab === "elastic"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. স্থিতিস্থাপক বস্তু
        </button>
        <button
          type="button"
          onClick={() => setTab("plastic")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            tab === "plastic"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. প্লাস্টিক বস্তু (কাদামাটি)
        </button>
        <button
          type="button"
          onClick={() => setTab("limit")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            tab === "limit"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ৩. স্থিতিস্থাপক সীমা অতিক্রম
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div
          className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
            tab === "elastic"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : tab === "plastic"
              ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {statusText}
        </div>

        <svg
          viewBox="0 0 560 185"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="স্থিতিস্থাপক বনাম প্লাস্টিক বস্তুর আচরণের অ্যানিমেশন"
        >
          {/* Floor */}
          <line x1={80} y1={158} x2={480} y2={158} stroke="currentColor" strokeOpacity={0.4} strokeWidth={2} />

          {/* Original shape dashed outline */}
          <rect
            x={280 - 96 / 2}
            y={158 - baseHeight}
            width={96}
            height={baseHeight}
            rx={8}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={1.6}
            strokeDasharray="5 3"
          />
          <text x={344} y={96} fontSize={8.5} fill="currentColor" opacity={0.7}>
            আদি আকার (দাগ)
          </text>

          {/* Deforming object */}
          <rect
            x={blockX}
            y={blockY}
            width={currentWidth}
            height={currentHeight}
            rx={8}
            fill={
              tab === "elastic"
                ? "#10b981"
                : tab === "plastic"
                ? "#d97706"
                : "#e11d48"
            }
            fillOpacity={0.25}
            stroke={
              tab === "elastic"
                ? "#10b981"
                : tab === "plastic"
                ? "#d97706"
                : "#e11d48"
            }
            strokeWidth={2.2}
          />
          <text
            x={280}
            y={blockY + currentHeight / 2 + 4}
            textAnchor="middle"
            fontSize={10}
            fontWeight="bold"
            fill="currentColor"
          >
            {tab === "elastic"
              ? "স্থিতিস্থাপক"
              : tab === "plastic"
              ? "কাদামাটি / মোম"
              : "সীমা অতিক্রান্ত"}
          </text>

          {/* Pressing force arrow & plate when forceApplied */}
          {forceApplied ? (
            <g>
              <rect
                x={224}
                y={blockY - 8}
                width={112}
                height={7}
                rx={2}
                fill="#475569"
              />
              <line
                x1={280}
                y1={blockY - 40}
                x2={280}
                y2={blockY - 12}
                stroke="#e11d48"
                strokeWidth={3}
              />
              <polygon
                points={`274,${blockY - 15} 286,${blockY - 15} 280,${blockY - 7}`}
                fill="#e11d48"
              />
              <text
                x={294}
                y={blockY - 24}
                fontSize={9.5}
                fontWeight="bold"
                fill="#e11d48"
              >
                {tab === "limit" ? "অতিরিক্ত বল!" : "প্রযুক্ত বল (F)"}
              </text>
            </g>
          ) : (
            <text
              x={280}
              y={36}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill="#0284c7"
            >
              বল সরিয়ে নেওয়া হয়েছে · আগের আকারে ফিরেছে: {toBanglaDigits(recoveryPct)}%
            </text>
          )}
        </svg>
      </div>
    </div>
  );
}
