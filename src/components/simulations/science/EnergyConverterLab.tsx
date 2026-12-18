"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type EnergyId = "electric" | "chemical" | "thermal" | "mechanical" | "light";

interface ConversionSpec {
  id: EnergyId;
  label: string;
  from: string;
  device: string;
  to: string;
  fromColor: string;
  toColor: string;
  desc: string;
}

const CONVERSIONS: ConversionSpec[] = [
  {
    id: "electric",
    label: "১. বিদ্যুৎ শক্তি",
    from: "বিদ্যুৎ শক্তি",
    device: "বাল্ব ও ফ্যান",
    to: "আলোক + যান্ত্রিক শক্তি",
    fromColor: "#0284c7",
    toColor: "#f59e0b",
    desc: "বিদ্যুৎ শক্তি বাল্বে আলো-তাপ এবং ফ্যানে পাখা ঘোরানোর যান্ত্রিক শক্তিতে রূপান্তরিত হয়।",
  },
  {
    id: "chemical",
    label: "২. রাসায়নিক শক্তি",
    from: "রাসায়নিক শক্তি",
    device: "ব্যাটারি / পেট্রোল ইঞ্জিন",
    to: "বিদ্যুৎ / যান্ত্রিক শক্তি",
    fromColor: "#10b981",
    toColor: "#2563eb",
    desc: "ব্যাটারির রাসায়নিক শক্তি বিদ্যুতে এবং পেট্রোলের রাসায়নিক শক্তি গাড়ি চালানোর যান্ত্রিক শক্তিতে বদলায়।",
  },
  {
    id: "thermal",
    label: "৩. তাপ শক্তি",
    from: "তাপ শক্তি",
    device: "বাষ্পীয় টারবাইন",
    to: "যান্ত্রিক → বিদ্যুৎ শক্তি",
    fromColor: "#e11d48",
    toColor: "#0284c7",
    desc: "কয়লা বা গ্যাসের তাপ শক্তিতে পানি বাষ্প হয়ে টারবাইন ঘোরায় (যান্ত্রিক) এবং বিদ্যুৎ তৈরি হয়।",
  },
  {
    id: "mechanical",
    label: "৪. যান্ত্রিক শক্তি",
    from: "যান্ত্রিক শক্তি",
    device: "ডায়নামো / হাত ঘষা",
    to: "বিদ্যুৎ / তাপ শক্তি",
    fromColor: "#6366f1",
    toColor: "#e11d48",
    desc: "ডায়নামো ঘুরিয়ে যান্ত্রিক শক্তি থেকে বিদ্যুৎ পাওয়া যায়, আবার হাত ঘষলে যান্ত্রিক শক্তি তাপে বদলায়।",
  },
  {
    id: "light",
    label: "৫. আলোক শক্তি",
    from: "আলোক শক্তি",
    device: "সোলার প্যানেল / পাতা",
    to: "বিদ্যুৎ / রাসায়নিক শক্তি",
    fromColor: "#eab308",
    toColor: "#10b981",
    desc: "সোলার প্যানেল আলোক শক্তিকে বিদ্যুতে এবং গাছের পাতা সালোকসংশ্লেষণে রাসায়নিক শক্তিতে বদলায়।",
  },
];

export function EnergyConverterLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [selected, setSelected] = useState<EnergyId>("electric");
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const spec = CONVERSIONS.find((c) => c.id === selected) ?? CONVERSIONS[0];

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 2.8,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [selected], revertOnUpdate: true }
  );

  const anim = useMemo(() => {
    // Packet moves left (100) -> converter (280) -> right (460)
    const packetX = 100 + prog * 360;
    const isOutput = prog >= 0.5;
    const packetColor = isOutput ? spec.toColor : spec.fromColor;
    const gearAngle = prog * 360;
    return { packetX, isOutput, packetColor, gearAngle };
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
            GSAP অ্যানিমেশন · শক্তির রূপান্তর ল্যাব
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            একটি শক্তি কীভাবে যন্ত্রের মাধ্যমে অন্য শক্তিতে রূপান্তরিত হয়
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
        {CONVERSIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelected(c.id)}
            className={cn(
              "rounded-lg border px-2.5 py-1 text-xs transition-colors",
              spec.id === c.id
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
          viewBox="0 0 560 155"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="শক্তির রূপান্তর অ্যানিমেশন"
        >
          {/* Flow line */}
          <line x1={140} y1={78} x2={420} y2={78} stroke="currentColor" strokeOpacity={0.28} strokeWidth={3} strokeDasharray="5 3" />

          {/* Moving Energy Packet */}
          <circle cx={anim.packetX} cy={78} r={7.5} fill={anim.packetColor} />

          {/* Input Energy Box */}
          <g transform="translate(86, 78)">
            <rect x={-56} y={-28} width={112} height={56} rx={10} fill={spec.fromColor} fillOpacity={0.14} stroke={spec.fromColor} strokeWidth={1.8} />
            <text y={-4} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.7}>
              প্রাথমিক শক্তি
            </text>
            <text y={13} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill={spec.fromColor}>
              {spec.from}
            </text>
          </g>

          {/* Converter Device (Center) */}
          <g transform="translate(280, 78)">
            <rect x={-64} y={-34} width={128} height={68} rx={12} fill="#0f172a" fillOpacity={0.08} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.8} />
            <g transform={`translate(0, -10) rotate(${anim.gearAngle})`}>
              <circle r={11} fill="none" stroke="currentColor" strokeOpacity={0.65} strokeWidth={2} strokeDasharray="4 3" />
            </g>
            <text y={16} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="currentColor" opacity={0.9}>
              {spec.device}
            </text>
          </g>

          {/* Output Energy Box */}
          <g transform="translate(474, 78)">
            <rect
              x={-62}
              y={-28}
              width={124}
              height={56}
              rx={10}
              fill={spec.toColor}
              fillOpacity={anim.isOutput ? 0.22 : 0.1}
              stroke={spec.toColor}
              strokeWidth={anim.isOutput ? 2.4 : 1.6}
            />
            <text y={-4} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.7}>
              রূপান্তরিত শক্তি
            </text>
            <text y={13} textAnchor="middle" fontSize={10} fontWeight="bold" fill={spec.toColor}>
              {spec.to}
            </text>
          </g>
        </svg>

        <p className="text-xs text-muted">{spec.desc}</p>
      </div>
    </div>
  );
}
