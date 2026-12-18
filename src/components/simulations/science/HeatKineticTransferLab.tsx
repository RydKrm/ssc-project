"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type HeatTab = "kinetic-to-heat" | "heat-flow";

export function HeatKineticTransferLab({
  mode,
}: {
  mode?: HeatTab;
} = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeTab, setActiveTab] = useState<HeatTab>(mode ?? "kinetic-to-heat");
  const tab = mode ?? activeTab;
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1>(0.25);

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
        duration: 4.8,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tl.timeScale(speed);
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [tab], revertOnUpdate: true }
  );

  function changeSpeed(newSpeed: 0.25 | 0.5 | 1) {
    setSpeed(newSpeed);
    tlRef.current?.timeScale(newSpeed);
  }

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

  // Tab 1: Moving block slides (0..0.4) -> hits metal plate -> stops, molecules vibrate fast (heat!)
  const kineticState = useMemo(() => {
    const hitT = 0.42;
    const blockX = prog < hitT ? 58 + (prog / hitT) * 162 : 220;
    const impact = prog >= hitT;
    const heatT = impact ? Math.min(1, (prog - hitT) / 0.4) : 0;
    const tempC = Math.round(25 + heatT * 45);
    const vibAmp = 0.8 + heatT * 3.8;

    const atoms = [];
    for (let i = 0; i < 12; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      atoms.push({
        x: 278 + col * 26 + Math.sin(prog * 70 + i * 1.3) * vibAmp,
        y: 82 + row * 22 + Math.cos(prog * 70 + i * 1.7) * vibAmp,
      });
    }
    return { blockX, impact, heatT, tempC, atoms };
  }, [prog]);

  // Tab 2: Hot body (80°C) on left touches Cold body (20°C) on right at x=280 -> both reach 50°C
  const flowState = useMemo(() => {
    const leftTemp = Math.round(80 - prog * 30);
    const rightTemp = Math.round(20 + prog * 30);
    const leftVib = 5.0 - prog * 2.5;
    const rightVib = 0.6 + prog * 1.9;
    const leftSpeedPct = Math.round(100 - prog * 45);
    const rightSpeedPct = Math.round(15 + prog * 40);

    const leftAtoms = [];
    const rightAtoms = [];
    for (let i = 0; i < 9; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      // Rightmost hot column (col=2) sits at x=266, leftmost cold column (col=0) sits at x=294
      leftAtoms.push({
        x: 190 + col * 38 + Math.sin(prog * 55 + i * 1.2) * leftVib,
        y: 78 + row * 24 + Math.cos(prog * 55 + i * 1.6) * leftVib,
      });
      rightAtoms.push({
        x: 294 + col * 38 + Math.sin(prog * 55 + i * 1.5) * rightVib,
        y: 78 + row * 24 + Math.cos(prog * 55 + i * 1.1) * rightVib,
      });
    }

    // Periodic collision flash right at contact surface x=280 while heat flows (prog < 0.9)
    const pulse = prog < 0.9 ? Math.max(0, Math.sin(prog * Math.PI * 10)) : 0;

    return {
      leftTemp,
      rightTemp,
      leftVib,
      rightVib,
      leftSpeedPct,
      rightSpeedPct,
      leftAtoms,
      rightAtoms,
      pulse,
    };
  }, [prog]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            {tab === "heat-flow"
              ? "GSAP অ্যানিমেশন · তাপ পরিবহন (গরম → ঠান্ডা)"
              : "GSAP অ্যানিমেশন · গতিশক্তি থেকে তাপ শক্তি"}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {tab === "heat-flow"
              ? "অণুগুলোর ধাক্কায় গরম বস্তু থেকে ঠান্ডা বস্তুতে কীভাবে তাপ প্রবাহিত হয়?"
              : "বস্তুর যান্ত্রিক গতিশক্তি কীভাবে কণার তাপ শক্তিতে রূপান্তরিত হয়?"}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {([0.25, 0.5, 1] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => changeSpeed(s)}
              className={`rounded-lg border px-2 py-1 text-[11px] font-mono transition-colors ${
                speed === s
                  ? "border-accent bg-accent/10 font-bold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {toBanglaDigits(s)}x
            </button>
          ))}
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
            onClick={() => setActiveTab("kinetic-to-heat")}
            className={cn(
              "rounded-lg border px-3 py-1 text-xs transition-colors",
              tab === "kinetic-to-heat"
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            ১. বস্তুর গতিশক্তি → কণার তাপ শক্তি
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("heat-flow")}
            className={cn(
              "rounded-lg border px-3 py-1 text-xs transition-colors",
              tab === "heat-flow"
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            ২. তাপ প্রবাহ (উচ্চ → নিম্ন তাপমাত্রা)
          </button>
        </div>
      ) : null}

      <div className="space-y-3 p-4">
        {tab === "kinetic-to-heat" ? (
          <>
            <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs font-semibold text-foreground">
              {kineticState.impact
                ? `ধাক্কা লাগার পর বস্তুর যান্ত্রিক গতিশক্তি কণাগুলোর এলোমেলো কম্পনে (তাপে) বদলে গেছে! (তাপমাত্রা: ${toBanglaDigits(kineticState.tempC)}°C)`
                : "বস্তুটি গতিশক্তি নিয়ে ছুটে আসছে (সব কণা একসাথে একই দিকে চলছে)..."}
            </div>
            <svg
              viewBox="0 0 560 180"
              className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
              role="img"
              aria-label="যান্ত্রিক গতিশক্তি তাপ শক্তিতে রূপান্তরের অ্যানিমেশন"
            >
              <line x1={30} y1={146} x2={530} y2={146} stroke="currentColor" strokeOpacity={0.35} strokeWidth={2} />

              {/* Moving block */}
              <rect
                x={kineticState.blockX}
                y={96}
                width={46}
                height={48}
                rx={6}
                fill="#2563eb"
                fillOpacity={0.22}
                stroke="#2563eb"
                strokeWidth={2}
              />
              <text x={kineticState.blockX + 23} y={124} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#2563eb">
                বস্তু
              </text>

              {!kineticState.impact ? (
                <g>
                  <line x1={kineticState.blockX - 28} y1={120} x2={kineticState.blockX - 6} y2={120} stroke="#2563eb" strokeWidth={2.5} />
                  <polygon points={`${kineticState.blockX - 9},116 ${kineticState.blockX - 9},124 ${kineticState.blockX - 2},120`} fill="#2563eb" />
                </g>
              ) : null}

              {/* Target metal block */}
              <rect
                x={266}
                y={64}
                width={116}
                height={82}
                rx={8}
                fill={kineticState.impact ? "#e11d48" : "#64748b"}
                fillOpacity={0.1 + kineticState.heatT * 0.18}
                stroke={kineticState.impact ? "#e11d48" : "currentColor"}
                strokeOpacity={kineticState.impact ? 0.8 : 0.45}
                strokeWidth={2}
              />

              {/* Vibrating atoms inside target */}
              {kineticState.atoms.map((a, idx) => (
                <circle
                  key={idx}
                  cx={a.x}
                  cy={a.y}
                  r={5.5}
                  fill={kineticState.impact ? "#e11d48" : "#64748b"}
                />
              ))}

              <text x={455} y={96} textAnchor="middle" fontSize={10} fontWeight="bold" fill={kineticState.impact ? "#e11d48" : "currentColor"}>
                {toBanglaDigits(kineticState.tempC)}°C
              </text>
              <text x={455} y={114} textAnchor="middle" fontSize={8.8} fill="currentColor" opacity={0.8}>
                {kineticState.impact ? "কণাগুলো দ্রুত কাঁপছে (তাপ!)" : "স্বাভাবিক অবস্থা"}
              </text>
            </svg>
          </>
        ) : (
          <>
            <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs font-semibold text-foreground">
              বেশি তাপমাত্রার (গরম) কণাগুলো ধাক্কা দিয়ে কম তাপমাত্রার (ঠান্ডা) কণাগুলোর গতি বাড়িয়ে দিচ্ছে — তাপ বাম থেকে ডানে প্রবাহিত হচ্ছে!
            </div>
            <svg
              viewBox="0 0 560 180"
              className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
              role="img"
              aria-label="উচ্চ থেকে নিম্ন তাপমাত্রায় তাপ প্রবাহের অ্যানিমেশন"
            >
              {/* Left Hot Body & Right Cold Body touching at x = 280 */}
              <rect x={164} y={56} width={116} height={92} rx={6} fill="#e11d48" fillOpacity={0.22 - prog * 0.08} stroke="#e11d48" strokeWidth={2} />
              <text x={222} y={44} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
                গরম বস্তু ({toBanglaDigits(flowState.leftTemp)}°C)
              </text>
              {flowState.leftAtoms.map((a, idx) => (
                <g key={idx}>
                  <circle cx={a.x} cy={a.y} r={5.5 + flowState.leftVib * 0.9} fill="none" stroke="#e11d48" strokeOpacity={0.3} strokeWidth={1} />
                  <circle cx={a.x} cy={a.y} r={5.5} fill="#e11d48" />
                </g>
              ))}

              <rect x={280} y={56} width={116} height={92} rx={6} fill="#0284c7" fillOpacity={0.22 - prog * 0.08} stroke="#0284c7" strokeWidth={2} />
              <text x={338} y={44} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#0284c7">
                ঠান্ডা বস্তু ({toBanglaDigits(flowState.rightTemp)}°C)
              </text>
              {flowState.rightAtoms.map((a, idx) => (
                <g key={idx}>
                  <circle cx={a.x} cy={a.y} r={5.5 + flowState.rightVib * 0.9} fill="none" stroke="#0284c7" strokeOpacity={0.3} strokeWidth={1} />
                  <circle cx={a.x} cy={a.y} r={5.5} fill="#0284c7" />
                </g>
              ))}

              {/* Collision sparks right at the contact surface x=280 */}
              {flowState.pulse > 0.15 ? (
                <g opacity={flowState.pulse}>
                  {[78, 102, 126].map((cy, idx) => (
                    <g key={idx} transform={`translate(280, ${cy})`}>
                      <circle r={6 + flowState.pulse * 4} fill="#facc15" fillOpacity={0.45} />
                      <line x1={-6} y1={-4} x2={-11} y2={-8} stroke="#f97316" strokeWidth={1.6} />
                      <line x1={6} y1={-4} x2={11} y2={-8} stroke="#f97316" strokeWidth={1.6} />
                    </g>
                  ))}
                  <text x={280} y={24} textAnchor="middle" fontSize={9.2} fontWeight="bold" fill="#ea580c">
                    সংস্পর্শ তলে অণুগুলোর ধাক্কা!
                  </text>
                </g>
              ) : null}

              {/* Heat flow arrow across the touching boundary */}
              <line x1={244} y1={165} x2={312} y2={165} stroke="#f97316" strokeWidth={3} />
              <polygon points="308,160 308,170 318,165" fill="#f97316" />
              <text x={280} y={177} textAnchor="middle" fontSize={9.2} fontWeight="bold" fill="#ea580c">
                তাপ প্রবাহ →
              </text>
            </svg>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs">
                <div className="flex items-center justify-between text-rose-700 dark:text-rose-300">
                  <span>গরম বস্তুর অণুর গতি (কমছে):</span>
                  <strong className="font-mono">{toBanglaDigits(flowState.leftSpeedPct)}%</strong>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-rose-500/20">
                  <div className="h-full bg-rose-500" style={{ width: `${flowState.leftSpeedPct}%` }} />
                </div>
              </div>
              <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs">
                <div className="flex items-center justify-between text-sky-700 dark:text-sky-300">
                  <span>ঠান্ডা বস্তুর অণুর গতি (বাড়ছে):</span>
                  <strong className="font-mono">{toBanglaDigits(flowState.rightSpeedPct)}%</strong>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-sky-500/20">
                  <div className="h-full bg-sky-500" style={{ width: `${flowState.rightSpeedPct}%` }} />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
