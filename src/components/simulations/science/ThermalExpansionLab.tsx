"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type ExpTab = "spring-model" | "macro-expansion";

export function ThermalExpansionLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [tab, setTab] = useState<ExpTab>("spring-model");
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1>(0.5);
  const [tempC, setTempC] = useState(120); // 20..300 °C for macro tab

  useGSAP(
    () => {
      if (tab !== "spring-model") return;
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        repeatDelay: 1.0,
      });

      tl.to(proxy, {
        p: 1,
        duration: 4.8,
        ease: "power1.inOut",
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

  // Tab 1: Asymmetric spring oscillation -> equilibrium shifts outward as temperature rises!
  const springState = useMemo(() => {
    const heat = prog; // 0 (cold) -> 1 (hot)
    const curTemp = Math.round(25 + heat * 275);
    // Asymmetric oscillation: compresses very little (-4), stretches much more (+22)
    const rawSin = Math.sin(prog * Math.PI * 10);
    const amp = 3 + heat * 16;
    const asymOffset = rawSin < 0 ? rawSin * (amp * 0.25) : rawSin * amp;
    // Equilibrium spacing shifts outward as heat increases
    const eqShift = heat * 26;

    const a1 = 165;
    const a2 = 265 + eqShift + asymOffset;
    const a3 = 365 + eqShift * 2 + asymOffset * 1.4;
    return { curTemp, eqShift, a1, a2, a3 };
  }, [prog]);

  // Tab 2: Macro expansion of a metal rod (L1 = 1.000 m at 20°C, exaggerated alpha for visibility)
  const macroState = useMemo(() => {
    const dT = tempC - 20;
    const alpha = 0.000012; // iron-like
    const deltaL = +(1 * alpha * dT * 1000).toFixed(2); // mm
    const visualGrow = (dT / 280) * 56;
    return { dT, deltaL, visualGrow };
  }, [tempC]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · কঠিন পদার্থের প্রসারণ
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            অণুগুলোর কম্পন ও দূরত্ব বৃদ্ধি এবং দৈর্ঘ্য-আয়তন প্রসারণ
          </h4>
        </div>

        {tab === "spring-model" ? (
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
        ) : null}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setTab("spring-model")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            tab === "spring-model"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. অণুগুলোর কম্পন ও দূরত্ব বৃদ্ধি
        </button>
        <button
          type="button"
          onClick={() => setTab("macro-expansion")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            tab === "macro-expansion"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. তাপমাত্রা ও প্রসারণের হিসাব
        </button>
      </div>

      {tab === "spring-model" ? (
        <div className="space-y-3 p-4">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs font-semibold text-foreground">
            তাপমাত্রা: <span className="text-rose-600 dark:text-rose-400">{toBanglaDigits(springState.curTemp)}°C</span> — অণুগুলো কাছে কম যায়, কিন্তু দূরে বেশি সরে যাওয়ায় সাম্যাবস্থা ডানদিকে সরে যাচ্ছে!
          </div>

          <svg
            viewBox="0 0 560 175"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="কঠিন পদার্থের প্রসারণের বিশেষ স্প্রিং মডেল"
          >
            {/* Initial equilibrium reference lines */}
            <line x1={265} y1={35} x2={265} y2={135} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="4 3" />
            <line x1={365} y1={35} x2={365} y2={135} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="4 3" />
            <text x={365} y={26} textAnchor="middle" fontSize={8.5} fill="currentColor" opacity={0.7}>
              আদি সাম্যাবস্থা
            </text>

            {/* Asymmetric springs */}
            {[
              [springState.a1, springState.a2],
              [springState.a2, springState.a3],
            ].map(([xLeft, xRight], idx) => {
              const s = xLeft + 14;
              const e = xRight - 14;
              const seg = (e - s) / 6;
              const d = `M ${s} 88 L ${s + seg} 80 L ${s + seg * 2} 96 L ${s + seg * 3} 80 L ${s + seg * 4} 96 L ${s + seg * 5} 80 L ${e} 88`;
              return (
                <path
                  key={idx}
                  d={d}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth={2.2}
                  strokeLinejoin="round"
                />
              );
            })}

            {/* 3 Molecules */}
            {[springState.a1, springState.a2, springState.a3].map((mx, idx) => (
              <g key={idx} transform={`translate(${mx}, 88)`}>
                <circle r={14} fill="#e11d48" fillOpacity={0.22} stroke="#e11d48" strokeWidth={2} />
                <text y={3.5} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#e11d48">
                  অণু
                </text>
              </g>
            ))}

            <text x={280} y={158} textAnchor="middle" fontSize={9.2} fill="currentColor" opacity={0.8}>
              সংকুচিত করতে বেশি বল লাগে, প্রসারিত করতে কম → তাই গড় দূরত্ব বেড়ে বস্তু প্রসারিত হয়!
            </text>
          </svg>
        </div>
      ) : (
        <div className="space-y-3 p-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="exp-temp-slider" className="font-semibold text-foreground">
                তাপমাত্রা (T₂) পরিবর্তন করো (আদি T₁ = ২০°C):
              </label>
              <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono font-bold text-accent">
                {toBanglaDigits(tempC)}°C (ΔT = {toBanglaDigits(macroState.dT)}°C)
              </span>
            </div>
            <input
              id="exp-temp-slider"
              type="range"
              min={20}
              max={300}
              step={10}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <svg
            viewBox="0 0 560 165"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="তাপমাত্রা বৃদ্ধিতে ধাতব দণ্ডের দৈর্ঘ্য ও আয়তন প্রসারণ"
          >
            {/* Initial length marker */}
            <line x1={90} y1={42} x2={340} y2={42} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.5} />
            <line x1={340} y1={36} x2={340} y2={132} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 3" />
            <text x={215} y={33} textAnchor="middle" fontSize={9.2} fill="currentColor" opacity={0.75}>
              আদি দৈর্ঘ্য L₁ = ১.০০০ m (২০°C)
            </text>

            {/* Expanding metal rod */}
            <rect
              x={90}
              y={66 - macroState.visualGrow * 0.08}
              width={250 + macroState.visualGrow}
              height={34 + macroState.visualGrow * 0.16}
              rx={5}
              fill="#ea580c"
              fillOpacity={0.18 + (macroState.dT / 280) * 0.28}
              stroke="#ea580c"
              strokeWidth={2}
            />
            <text x={215} y={87} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#ea580c">
              লোহার দণ্ড (L₂ = L₁ + ΔL)
            </text>

            {/* ΔL bracket */}
            {macroState.visualGrow > 2 ? (
              <g>
                <line x1={340} y1={124} x2={340 + macroState.visualGrow} y2={124} stroke="#10b981" strokeWidth={2.2} />
                <text
                  x={340 + macroState.visualGrow / 2}
                  y={144}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontWeight="bold"
                  fill="#10b981"
                >
                  ΔL = {toBanglaDigits(macroState.deltaL)} mm
                </text>
              </g>
            ) : null}
          </svg>
        </div>
      )}
    </div>
  );
}
