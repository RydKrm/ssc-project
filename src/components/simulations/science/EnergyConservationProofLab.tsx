"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type ProofMode = "bulb" | "car" | "fan" | "solar" | "runner";

interface OutputSlice {
  label: string;
  targetJ: number;
  color: string;
  yOffset: number;
}

const MODES: Record<
  ProofMode,
  {
    tab: string;
    inputLabel: string;
    deviceLabel: string;
    outputs: OutputSlice[];
  }
> = {
  bulb: {
    tab: "১. বৈদ্যুতিক বাল্ব (১০০ J)",
    inputLabel: "বিদ্যুৎ শক্তি (১০০ J)",
    deviceLabel: "বৈদ্যুতিক বাল্ব",
    outputs: [
      { label: "আলোক শক্তি", targetJ: 15, color: "#eab308", yOffset: 54 },
      { label: "তাপ শক্তি", targetJ: 85, color: "#e11d48", yOffset: 112 },
    ],
  },
  car: {
    tab: "২. গাড়ির ইঞ্জিন (১০০ J)",
    inputLabel: "রাসায়নিক শক্তি (১০০ J)",
    deviceLabel: "গাড়ির ইঞ্জিন",
    outputs: [
      { label: "গতিশক্তি", targetJ: 30, color: "#2563eb", yOffset: 42 },
      { label: "তাপ শক্তি", targetJ: 55, color: "#e11d48", yOffset: 84 },
      { label: "শব্দ শক্তি", targetJ: 15, color: "#10b981", yOffset: 126 },
    ],
  },
  fan: {
    tab: "৩. বৈদ্যুতিক পাখা (১০০ J)",
    inputLabel: "বিদ্যুৎ শক্তি (১০০ J)",
    deviceLabel: "বৈদ্যুতিক পাখা",
    outputs: [
      { label: "গতিশক্তি", targetJ: 70, color: "#2563eb", yOffset: 42 },
      { label: "তাপ শক্তি", targetJ: 22, color: "#e11d48", yOffset: 84 },
      { label: "শব্দ শক্তি", targetJ: 8, color: "#10b981", yOffset: 126 },
    ],
  },
  solar: {
    tab: "৪. সোলার প্যানেল (১০০ J)",
    inputLabel: "আলোক শক্তি (১০০ J)",
    deviceLabel: "সোলার প্যানেল",
    outputs: [
      { label: "বিদ্যুৎ শক্তি", targetJ: 20, color: "#eab308", yOffset: 54 },
      { label: "তাপ শক্তি", targetJ: 80, color: "#e11d48", yOffset: 112 },
    ],
  },
  runner: {
    tab: "৫. মানুষের দৌড় (১০০ J)",
    inputLabel: "রাসায়নিক শক্তি (১০০ J)",
    deviceLabel: "মানবদেহ (দৌড়)",
    outputs: [
      { label: "গতিশক্তি", targetJ: 25, color: "#2563eb", yOffset: 54 },
      { label: "তাপ শক্তি", targetJ: 75, color: "#e11d48", yOffset: 112 },
    ],
  },
};

export function EnergyConservationProofLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [mode, setMode] = useState<ProofMode>("bulb");
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const spec = MODES[mode];

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.5,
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

  const state = useMemo(() => {
    // 0..0.4: 100 J enters device
    // 0.4..1.0: splits into outputs; sum of outputs + remaining in device = 100 J ALWAYS!
    const splitT = prog < 0.35 ? 0 : Math.min(1, (prog - 0.35) / 0.55);
    const outValues = spec.outputs.map((o) => o.targetJ * splitT);
    const outSum = outValues.reduce((acc, v) => acc + v, 0);
    const inSystem = 100 - outSum;
    const total = inSystem + outSum; // Always 100 J!

    return { splitT, outValues, outSum, inSystem, total };
  }, [prog, spec]);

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
            GSAP অ্যানিমেশন · শক্তির নিত্যতা নীতি
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            শক্তি ভাগ হয়ে রূপান্তরিত হলেও মোট শক্তি (১০০ J) কখনো বদলায় না
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
            মোট শক্তি = {toBanglaDigits(state.total.toFixed(0))} J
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
        {(Object.keys(MODES) as ProofMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={cn(
              "rounded-lg border px-2.5 py-1 text-xs transition-colors",
              mode === m
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {MODES[m].tab}
          </button>
        ))}
      </div>

      {/* Stage */}
      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 165"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="শক্তির নিত্যতা নীতির অ্যানিমেশন"
        >
          {/* Input box */}
          <rect x={24} y={54} width={128} height={56} rx={10} fill="#0284c7" fillOpacity={0.14} stroke="#0284c7" strokeWidth={1.8} />
          <text x={88} y={78} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
            {spec.inputLabel}
          </text>
          <text x={88} y={96} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.8}>
            অবশিষ্ট: {toBanglaDigits(state.inSystem.toFixed(0))} J
          </text>

          {/* Input flow line */}
          <line x1={152} y1={82} x2={212} y2={82} stroke="#0284c7" strokeWidth={2.5} strokeDasharray="4 3" />

          {/* Device box */}
          <rect x={212} y={50} width={114} height={64} rx={12} fill="#0f172a" fillOpacity={0.08} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.8} />
          <text x={269} y={86} textAnchor="middle" fontSize={10} fontWeight="bold" fill="currentColor">
            {spec.deviceLabel}
          </text>

          {/* Split paths & output bars */}
          {spec.outputs.map((o, i) => {
            const curVal = state.outValues[i];
            return (
              <g key={o.label}>
                <path
                  d={`M 326 82 Q 362 82 392 ${o.yOffset}`}
                  fill="none"
                  stroke={o.color}
                  strokeOpacity={0.55}
                  strokeWidth={2}
                />
                {state.splitT > 0 && state.splitT < 1 ? (
                  <circle
                    cx={326 + state.splitT * 66}
                    cy={82 + (o.yOffset - 82) * state.splitT}
                    r={4}
                    fill={o.color}
                  />
                ) : null}
                <rect
                  x={392}
                  y={o.yOffset - 15}
                  width={144}
                  height={30}
                  rx={7}
                  fill={o.color}
                  fillOpacity={0.14}
                  stroke={o.color}
                  strokeWidth={1.5}
                />
                <text x={402} y={o.yOffset + 4} fontSize={9.2} fontWeight="bold" fill={o.color}>
                  {o.label}: {toBanglaDigits(curVal.toFixed(0))} J
                </text>
              </g>
            );
          })}
        </svg>

        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">নিত্যতার সমীকরণ: </span>
          <span className="font-mono text-accent">
            শুরুর শক্তি (১০০ J) = অবশিষ্ট ({toBanglaDigits(state.inSystem.toFixed(0))} J) + রূপান্তরিত (
            {spec.outputs.map((o, i) => `${toBanglaDigits(state.outValues[i].toFixed(0))} J`).join(" + ")}) ={" "}
            <strong>১০০ J</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
