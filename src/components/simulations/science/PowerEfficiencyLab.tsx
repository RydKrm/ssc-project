"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LabTab = "power" | "efficiency";

export function PowerEfficiencyLab({
  mode,
}: {
  mode?: LabTab;
} = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeTab, setActiveTab] = useState<LabTab>(mode ?? "power");
  const tab = mode ?? activeTab;
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [efficiencyPct, setEfficiencyPct] = useState(75);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.3,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: tab === "power" ? 5.0 : 3.6,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [tab], revertOnUpdate: true }
  );

  // Power race: both do W = 1000 J. Machine A finishes in half time (p=0.5 -> 5s), Machine B finishes at p=1.0 -> 10s
  const powerState = useMemo(() => {
    const tSec = prog * 10;
    const progA = Math.min(1, prog / 0.5);
    const progB = Math.min(1, prog);
    const workA = Math.round(1000 * progA);
    const workB = Math.round(1000 * progB);
    return { tSec, progA, progB, workA, workB };
  }, [prog]);

  const effState = useMemo(() => {
    const inputW = 1000;
    const outW = Math.round((inputW * efficiencyPct) / 100);
    const lossW = inputW - outW;
    return { inputW, outW, lossW };
  }, [efficiencyPct]);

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
            {tab === "power"
              ? "GSAP অ্যানিমেশন · ক্ষমতা (Power)"
              : "GSAP অ্যানিমেশন · কর্মদক্ষতা (Efficiency)"}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {tab === "power"
              ? "সমান কাজে সময়ের পার্থক্য: কম সময়ে কাজ করলে ক্ষমতা বেশি"
              : "কর্মদক্ষতা (η): মোট প্রদত্ত ক্ষমতা বনাম কার্যকর ক্ষমতা ও অপচয়"}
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

      {/* Tabs (shown only when mode prop is not fixed) */}
      {!mode ? (
        <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
          <button
            type="button"
            onClick={() => setActiveTab("power")}
            className={cn(
              "rounded-lg border px-3 py-1 text-xs transition-colors",
              tab === "power"
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            ১. ক্ষমতা (P = W / t) তুলনা
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("efficiency")}
            className={cn(
              "rounded-lg border px-3 py-1 text-xs transition-colors",
              tab === "efficiency"
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            ২. কর্মদক্ষতা (η) ও শক্তির অপচয়
          </button>
        </div>
      ) : null}

      {tab === "power" ? (
        <div className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-foreground">
              উভয় মোটরই একই <strong>১০০০ জুল</strong> কাজ করছে — কিন্তু যন্ত্র ক অর্ধেক সময়ে কাজ শেষ করে!
            </span>
            <span className="font-mono font-bold text-accent">
              সময়: {toBanglaDigits(powerState.tSec.toFixed(1))} s
            </span>
          </div>

          <svg
            viewBox="0 0 560 190"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="ক্ষমতার তুলনামূলক অ্যানিমেশন"
          >
            {/* Ceiling & floor */}
            <line x1={30} y1={28} x2={530} y2={28} stroke="currentColor" strokeOpacity={0.25} strokeWidth={2} strokeDasharray="4 3" />
            <line x1={30} y1={162} x2={530} y2={162} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2} />

            {/* Machine A (left) */}
            <text x={150} y={18} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#10b981">
              মোটর ক (সময়: ৫ s → ক্ষমতা ২০০ W)
            </text>
            <line
              x1={150}
              y1={28}
              x2={150}
              y2={132 - powerState.progA * 82}
              stroke="#10b981"
              strokeWidth={2}
            />
            <rect
              x={124}
              y={132 - powerState.progA * 82}
              width={52}
              height={30}
              rx={6}
              fill="#10b981"
              fillOpacity={0.2}
              stroke="#10b981"
              strokeWidth={2}
            />
            <text
              x={150}
              y={151 - powerState.progA * 82}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill="#10b981"
            >
              {toBanglaDigits(powerState.workA)} J
            </text>

            {/* Divider */}
            <line x1={280} y1={20} x2={280} y2={170} stroke="currentColor" strokeOpacity={0.15} strokeWidth={1.5} />

            {/* Machine B (right) */}
            <text x={410} y={18} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#2563eb">
              মোটর খ (সময়: ১০ s → ক্ষমতা ১০০ W)
            </text>
            <line
              x1={410}
              y1={28}
              x2={410}
              y2={132 - powerState.progB * 82}
              stroke="#2563eb"
              strokeWidth={2}
            />
            <rect
              x={384}
              y={132 - powerState.progB * 82}
              width={52}
              height={30}
              rx={6}
              fill="#2563eb"
              fillOpacity={0.2}
              stroke="#2563eb"
              strokeWidth={2}
            />
            <text
              x={410}
              y={151 - powerState.progB * 82}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill="#2563eb"
            >
              {toBanglaDigits(powerState.workB)} J
            </text>
          </svg>
        </div>
      ) : (
        <div className="space-y-3 p-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="eff-slider" className="font-semibold text-foreground">
                মোটরের কর্মদক্ষতা (η) পরিবর্তন করো:
              </label>
              <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono font-bold text-accent">
                {toBanglaDigits(efficiencyPct)}%
              </span>
            </div>
            <input
              id="eff-slider"
              type="range"
              min={40}
              max={95}
              step={5}
              value={efficiencyPct}
              onChange={(e) => setEfficiencyPct(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <svg
            viewBox="0 0 560 175"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="কর্মদক্ষতা অ্যানিমেশন"
          >
            {/* Input box */}
            <rect x={24} y={58} width={128} height={58} rx={10} fill="#0284c7" fillOpacity={0.14} stroke="#0284c7" strokeWidth={1.8} />
            <text x={88} y={82} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              মোট প্রদত্ত ক্ষমতা
            </text>
            <text x={88} y={100} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor">
              {toBanglaDigits(effState.inputW)} W
            </text>

            {/* Arrow into motor */}
            <line x1={152} y1={87} x2={208} y2={87} stroke="#0284c7" strokeWidth={2.5} />
            <circle cx={152 + prog * 56} cy={87} r={4} fill="#0284c7" />

            {/* Motor box */}
            <rect x={208} y={54} width={112} height={66} rx={12} fill="#0f172a" fillOpacity={0.08} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.8} />
            <text x={264} y={83} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="currentColor">
              পানির মোটর
            </text>
            <text x={264} y={101} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              η = {toBanglaDigits(efficiencyPct)}%
            </text>

            {/* Useful output path */}
            <path d="M 320 75 Q 355 54 390 54" fill="none" stroke="#10b981" strokeWidth={2.2} />
            <circle cx={320 + prog * 70} cy={75 - prog * 21} r={4} fill="#10b981" />
            <rect x={390} y={30} width={146} height={46} rx={8} fill="#10b981" fillOpacity={0.14} stroke="#10b981" strokeWidth={1.6} />
            <text x={463} y={50} textAnchor="middle" fontSize={9.2} fontWeight="bold" fill="#10b981">
              কার্যকর ক্ষমতা (পানি তোলা)
            </text>
            <text x={463} y={66} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#10b981">
              {toBanglaDigits(effState.outW)} W
            </text>

            {/* Loss output path */}
            <path d="M 320 99 Q 355 122 390 122" fill="none" stroke="#e11d48" strokeWidth={2.2} />
            <circle cx={320 + prog * 70} cy={99 + prog * 23} r={4} fill="#e11d48" />
            <rect x={390} y={98} width={146} height={46} rx={8} fill="#e11d48" fillOpacity={0.14} stroke="#e11d48" strokeWidth={1.6} />
            <text x={463} y={118} textAnchor="middle" fontSize={9.2} fontWeight="bold" fill="#e11d48">
              অপচয় (তাপ ও শব্দ)
            </text>
            <text x={463} y={134} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#e11d48">
              {toBanglaDigits(effState.lossW)} W
            </text>
          </svg>

          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="font-semibold text-foreground">কর্মদক্ষতার হিসাব: </span>
            <span className="font-mono text-accent">
              η = ({toBanglaDigits(effState.outW)} W / {toBanglaDigits(effState.inputW)} W) × ১০০% ={" "}
              <strong>{toBanglaDigits(efficiencyPct)}%</strong>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
