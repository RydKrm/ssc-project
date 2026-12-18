"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LawType = "first" | "second" | "third";

interface NewtonsThreeLawsLabProps {
  law: LawType;
}

const LAW_META: Record<LawType, { badge: string; title: string; subtitle: string }> = {
  first: {
    badge: "GSAP অ্যানিমেশন · নিউটনের ১ম সূত্র",
    title: "বল ছাড়া স্থির বস্তু স্থির থাকে এবং চলন্ত বস্তু সমবেগে চলতে থাকে",
    subtitle: "ওপরে ঘর্ষণ আছে (থেমে যায়), নিচে ঘর্ষণ নেই (অনন্তকাল সমবেগে চলে)",
  },
  second: {
    badge: "GSAP অ্যানিমেশন · নিউটনের ২য় সূত্র (F = ma)",
    title: "সমান বল (১২ N) দিলে হালকা বস্তুর ত্বরণ বেশি, ভারী বস্তুর ত্বরণ কম",
    subtitle: "m₁ = ২ kg (a₁ = ৬ m/s²) বনাম m₂ = ৬ kg (a₂ = ২ m/s²)",
  },
  third: {
    badge: "GSAP অ্যানিমেশন · নিউটনের ৩য় সূত্র (ক্রিয়া = −প্রতিক্রিয়া)",
    title: "নৌকা থেকে লাফ দিলে নৌকা কেন পেছনের দিকে সরে যায়?",
    subtitle: "তীরের দিকে লাফ (ক্রিয়া বল) ↔ নৌকার ওপর বিপরীত ধাক্কা (প্রতিক্রিয়া বল)",
  },
};

export function NewtonsThreeLawsLab({ law }: NewtonsThreeLawsLabProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const meta = LAW_META[law] ?? LAW_META.first;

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
    { scope: containerRef, dependencies: [law], revertOnUpdate: true }
  );

  const state = useMemo(() => {
    if (law === "first") {
      const roughT = Math.min(1, prog / 0.65);
      const roughX = 70 + (1 - Math.pow(1 - roughT, 2)) * 220;
      const smoothX = 70 + prog * 430;
      return { roughX, smoothX, roughStopped: prog >= 0.65 };
    }

    if (law === "second") {
      // F = 12 N; t = 0..4s -> s1 = 0.5 * 6 * t^2 (clamped), s2 = 0.5 * 2 * t^2
      // Map nicely onto track
      const t = prog * 3.2; // 0..3.2s
      const v1 = 6 * t;
      const v2 = 2 * t;
      const x1 = 70 + Math.min(430, 0.5 * 6 * t * t * 14);
      const x2 = 70 + Math.min(430, 0.5 * 2 * t * t * 14);
      return { x1, x2, v1, v2 };
    }

    // third: boat & person jumping
    const jumpStart = 0.25;
    const jumped = prog >= jumpStart;
    const t = jumped ? Math.min(1, (prog - jumpStart) / (1 - jumpStart)) : 0;
    const boatX = 270 - t * 95;
    const personX = 285 + t * 135;
    const personY = jumped ? 86 - Math.sin(t * Math.PI) * 42 : 86;
    const showArrows = prog >= jumpStart && prog <= jumpStart + 0.35;
    return { jumped, boatX, personX, personY, showArrows };
  }, [law, prog]);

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
            {meta.badge}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {meta.title}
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

      {/* Stage */}
      <div className="space-y-2 p-4">
        {law === "first" ? (
          <svg viewBox="0 0 560 165" className="h-auto w-full rounded-xl border border-border bg-surface-muted/40">
            <text x={36} y={26} fontSize={10.5} fontWeight="bold" fill="#e11d48">
              ১. ঘর্ষণযুক্ত রাস্তা (বিপরীত বল আছে) → কিছুদূর গিয়ে থেমে যায়
            </text>
            <line x1={36} y1={66} x2={524} y2={66} stroke="#e11d48" strokeOpacity={0.4} strokeWidth={3} strokeDasharray="4 3" />
            <rect x={(state.roughX ?? 70) - 18} y={44} width={36} height={20} rx={4} fill="#e11d48" />
            {state.roughStopped ? (
              <text x={state.roughX} y={38} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#e11d48">
                ঘর্ষণে থেমে গেছে
              </text>
            ) : null}

            <text x={36} y={106} fontSize={10.5} fontWeight="bold" fill="#10b981">
              ২. ঘর্ষণহীন তল (বাহ্যিক বল = ০) → সমবেগে চলতেই থাকে
            </text>
            <line x1={36} y1={144} x2={524} y2={144} stroke="#10b981" strokeOpacity={0.45} strokeWidth={2.5} />
            <rect x={(state.smoothX ?? 70) - 18} y={122} width={36} height={20} rx={4} fill="#10b981" />
          </svg>
        ) : law === "second" ? (
          <svg viewBox="0 0 560 165" className="h-auto w-full rounded-xl border border-border bg-surface-muted/40">
            {/* Lane 1: light mass */}
            <text x={36} y={26} fontSize={10.5} fontWeight="bold" fill="#2563eb">
              হালকা বস্তু (m₁ = ২ kg, F = ১২ N) → ত্বরণ a₁ = ৬ m/s² · বেগ {toBanglaDigits((state.v1 ?? 0).toFixed(1))} m/s
            </text>
            <line x1={36} y1={66} x2={524} y2={66} stroke="currentColor" strokeOpacity={0.25} strokeWidth={2} />
            <rect x={(state.x1 ?? 70) - 16} y={44} width={32} height={20} rx={4} fill="#2563eb" />

            {/* Lane 2: heavy mass */}
            <text x={36} y={106} fontSize={10.5} fontWeight="bold" fill="#f59e0b">
              ভারী বস্তু (m₂ = ৬ kg, F = ১২ N) → ত্বরণ a₂ = ২ m/s² · বেগ {toBanglaDigits((state.v2 ?? 0).toFixed(1))} m/s
            </text>
            <line x1={36} y1={144} x2={524} y2={144} stroke="currentColor" strokeOpacity={0.25} strokeWidth={2} />
            <rect x={(state.x2 ?? 70) - 24} y={116} width={48} height={26} rx={4} fill="#f59e0b" />
          </svg>
        ) : (
          <svg viewBox="0 0 560 165" className="h-auto w-full rounded-xl border border-border bg-surface-muted/40">
            {/* Water */}
            <rect x={24} y={116} width={380} height={30} rx={4} fill="#0284c7" fillOpacity={0.18} />
            {/* Shore */}
            <rect x={400} y={102} width={136} height={44} rx={4} fill="#10b981" fillOpacity={0.25} />
            <text x={468} y={130} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#059669">
              তীর (স্থল)
            </text>

            {/* Boat */}
            <g transform={`translate(${state.boatX ?? 270}, 110)`}>
              <path d="M -38 -6 L 38 -6 L 26 10 L -26 10 Z" fill="#78350f" />
              <text x={0} y={24} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#78350f">
                নৌকা (পেছনে সরে)
              </text>
            </g>

            {/* Person */}
            <g transform={`translate(${state.personX ?? 285}, ${state.personY ?? 86})`}>
              <circle cx={0} cy={-12} r={7} fill="#f59e0b" />
              <line x1={0} y1={-5} x2={0} y2={12} stroke="#1e293b" strokeWidth={4} strokeLinecap="round" />
              <line x1={0} y1={12} x2={-6} y2={22} stroke="#1e293b" strokeWidth={3} strokeLinecap="round" />
              <line x1={0} y1={12} x2={6} y2={22} stroke="#1e293b" strokeWidth={3} strokeLinecap="round" />
            </g>

            {/* Action & Reaction Arrows */}
            {state.showArrows ? (
              <g>
                <line x1={295} y1={72} x2={345} y2={72} stroke="#10b981" strokeWidth={3} />
                <polygon points="345,67 355,72 345,77" fill="#10b981" />
                <text x={325} y={63} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#059669">
                  ক্রিয়া (F)
                </text>

                <line x1={255} y1={72} x2={205} y2={72} stroke="#e11d48" strokeWidth={3} />
                <polygon points="205,67 195,72 205,77" fill="#e11d48" />
                <text x={225} y={63} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                  প্রতিক্রিয়া (−F)
                </text>
              </g>
            ) : null}
          </svg>
        )}
        <p className="text-xs text-muted">{meta.subtitle}</p>
      </div>
    </div>
  );
}
