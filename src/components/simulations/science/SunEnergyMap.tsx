"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type ChainId = "solar" | "wind" | "hydro" | "fossil" | "food";

interface ChainStep {
  form: string;
  detail: string;
  color: string;
}

interface EnergyChain {
  id: ChainId;
  label: string;
  summary: string;
  steps: [ChainStep, ChainStep, ChainStep, ChainStep];
}

const CHAINS: EnergyChain[] = [
  {
    id: "solar",
    label: "১. সৌরবিদ্যুৎ",
    summary: "সূর্যের নিউক্লীয় শক্তি → আলোক শক্তি → বৈদ্যুতিক শক্তি → ঘরের আলো/পাখা",
    steps: [
      { form: "নিউক্লীয় শক্তি", detail: "সূর্যের ফিউশন", color: "#f59e0b" },
      { form: "আলোক শক্তি", detail: "সূর্যরশ্মি পৃথিবীতে আসে", color: "#eab308" },
      { form: "বিদ্যুৎ শক্তি", detail: "সোলার প্যানেল রূপান্তর", color: "#0284c7" },
      { form: "আলো ও যান্ত্রিক", detail: "বাতি জ্বলে / ফ্যান ঘোরে", color: "#10b981" },
    ],
  },
  {
    id: "wind",
    label: "২. বায়ুশক্তি",
    summary: "সূর্যের তাপ → বাতাসের গতিশক্তি → টারবাইনের যান্ত্রিক শক্তি → বিদ্যুৎ শক্তি",
    steps: [
      { form: "তাপ শক্তি", detail: "সূর্য বায়ুমণ্ডল গরম করে", color: "#f59e0b" },
      { form: "গতিশক্তি", detail: "উষ্ণ বাতাস ছুটে চলে", color: "#0ea5e9" },
      { form: "যান্ত্রিক শক্তি", detail: "উইন্ডমিলের পাখা ঘোরে", color: "#6366f1" },
      { form: "বিদ্যুৎ শক্তি", detail: "জেনারেটরে বিদ্যুৎ হয়", color: "#10b981" },
    ],
  },
  {
    id: "hydro",
    label: "৩. জলবিদ্যুৎ",
    summary: "সূর্যের তাপ (বাষ্প) → বাঁধের পানির বিভব শক্তি → স্রোতের গতিশক্তি → বিদ্যুৎ",
    steps: [
      { form: "তাপ শক্তি", detail: "পানি বাষ্প ও বৃষ্টি হয়", color: "#f59e0b" },
      { form: "বিভব শক্তি", detail: "উঁচু বাঁধে পানি জমে", color: "#0284c7" },
      { form: "গতিশক্তি", detail: "পানি স্রোতে নিচে নামে", color: "#2563eb" },
      { form: "বিদ্যুৎ শক্তি", detail: "টারবাইন ঘুরিয়ে বিদ্যুৎ", color: "#10b981" },
    ],
  },
  {
    id: "fossil",
    label: "৪. কয়লা–তেল–গ্যাস",
    summary: "সূর্যের আলো → জীবাশ্মে রাসায়নিক শক্তি → দহনে তাপ শক্তি → গাড়ির গতিশক্তি",
    steps: [
      { form: "আলোক শক্তি", detail: "কোটি বছর আগের সূর্য", color: "#f59e0b" },
      { form: "রাসায়নিক শক্তি", detail: "কয়লা, তেল, গ্যাসে জমা", color: "#e11d48" },
      { form: "তাপ শক্তি", detail: "ইঞ্জিনে জ্বালানি পোড়ে", color: "#f97316" },
      { form: "গতি ও বিদ্যুৎ", detail: "গাড়ি চলে / বিদ্যুৎ হয়", color: "#10b981" },
    ],
  },
  {
    id: "food",
    label: "৫. খাদ্য ও পেশিশক্তি",
    summary: "সূর্যের আলো → খাদ্যে রাসায়নিক শক্তি → শরীরে জৈব শক্তি → কাজের যান্ত্রিক শক্তি",
    steps: [
      { form: "আলোক শক্তি", detail: "সূর্যের আলো পাতায় পড়ে", color: "#f59e0b" },
      { form: "রাসায়নিক শক্তি", detail: "সালোকসংশ্লেষণে খাদ্য", color: "#10b981" },
      { form: "জৈবিক শক্তি", detail: "খাবার খেয়ে শক্তি পাই", color: "#0284c7" },
      { form: "যান্ত্রিক শক্তি", detail: "হাঁটা, দৌড় ও ফুটবল!", color: "#2563eb" },
    ],
  },
];

const NODE_X = [76, 212, 348, 484] as const;

export function SunEnergyMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [chainId, setChainId] = useState<ChainId>("hydro");
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const chain = CHAINS.find((c) => c.id === chainId) ?? CHAINS[2];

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
        duration: 4.4,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [chainId], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    // Packet travels smoothly from NODE_X[0] (76) to NODE_X[3] (484)
    const packetX = NODE_X[0] + prog * (NODE_X[3] - NODE_X[0]);
    const activeIndex = Math.min(3, Math.floor(prog * 3.99));
    return { packetX, activeIndex };
  }, [prog]);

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
            GSAP অ্যানিমেশন · শক্তির রূপান্তর ম্যাপিং গ্রাফ
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সূর্য থেকে কীভাবে এক শক্তি ধাপে ধাপে অন্য শক্তিতে বদলে যায়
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

      {/* Pathway Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {CHAINS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setChainId(c.id)}
            className={cn(
              "rounded-lg border px-2.5 py-1 text-xs transition-colors",
              chain.id === c.id
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Stage */}
      <div className="space-y-2 p-4">
        <svg
          viewBox="0 0 560 165"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="এক শক্তি থেকে অন্য শক্তিতে রূপান্তরের অ্যানিমেশন"
        >
          {/* Connectors */}
          {[0, 1, 2].map((idx) => (
            <g key={`conn-${idx}`}>
              <line
                x1={NODE_X[idx] + 54}
                y1={86}
                x2={NODE_X[idx + 1] - 58}
                y2={86}
                stroke="currentColor"
                strokeOpacity={0.35}
                strokeWidth={2.2}
              />
              <polygon
                points={`${NODE_X[idx + 1] - 58},82 ${NODE_X[idx + 1] - 51},86 ${NODE_X[idx + 1] - 58},90`}
                fill="currentColor"
                opacity={0.45}
              />
            </g>
          ))}

          {/* Moving energy packet */}
          <circle cx={state.packetX} cy={38} r={7} fill={chain.steps[state.activeIndex].color} />
          <line
            x1={state.packetX}
            y1={45}
            x2={state.packetX}
            y2={56}
            stroke={chain.steps[state.activeIndex].color}
            strokeWidth={2}
            strokeDasharray="2 2"
          />

          {/* 4 Transformation Nodes */}
          {chain.steps.map((step, idx) => {
            const x = NODE_X[idx];
            const reached = idx <= state.activeIndex;
            const current = idx === state.activeIndex;
            return (
              <g key={step.form} transform={`translate(${x}, 86)`}>
                <rect
                  x={-52}
                  y={-28}
                  width={104}
                  height={64}
                  rx={10}
                  fill={step.color}
                  fillOpacity={current ? 0.22 : reached ? 0.12 : 0.04}
                  stroke={step.color}
                  strokeOpacity={reached ? 1 : 0.35}
                  strokeWidth={current ? 2.4 : 1.4}
                />
                <text y={-6} textAnchor="middle" fontSize={10} fontWeight="bold" fill={step.color}>
                  {step.form}
                </text>
                <text y={12} textAnchor="middle" fontSize={7.8} fill="currentColor" opacity={reached ? 0.9 : 0.5}>
                  {step.detail}
                </text>
              </g>
            );
          })}

          <text x={280} y={148} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="currentColor" opacity={0.8}>
            মোট শক্তি কখনো নষ্ট হয় না — শুধু রূপ বদলায়!
          </text>
        </svg>

        <p className="text-xs text-muted">{chain.summary}</p>
      </div>
    </div>
  );
}
