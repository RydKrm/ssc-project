"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function GasExpansionLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [t1K, setT1K] = useState<200 | 400>(200);
  const [prog, setProg] = useState(0); // 0..1 (adds +100 K)
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1>(0.5);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        repeatDelay: 1.4,
      });

      tl.to(proxy, {
        p: 1,
        duration: 4.5,
        ease: "power1.inOut",
        onUpdate: () => setProg(proxy.p),
      });

      tl.timeScale(speed);
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [t1K], revertOnUpdate: true }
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

  const state = useMemo(() => {
    // At constant pressure: V2 / V1 = T2 / T1
    // Adding dT = +100 K:
    // If T1 = 200 K -> T2 = 300 K => volume grows by +50%! (gamma_p = 1/200 = 0.005 /K)
    // If T1 = 400 K -> T2 = 500 K => volume grows by +25%! (gamma_p = 1/400 = 0.0025 /K)
    const dT = Math.round(prog * 100);
    const curT = t1K + dT;
    const expansionFrac = dT / t1K; // up to 0.50 at 200K, 0.25 at 400K
    const pctIncrease = Math.round(expansionFrac * 100);

    // Cylinder floor y=164; initial gas height = 64px (y=100..164)
    const gasHeight = 64 * (1 + expansionFrac);
    const pistonY = 164 - gasHeight;

    // 10 gas particles bouncing inside (x: 205..335, y: pistonY+8..156)
    const molecules = [];
    for (let i = 0; i < 10; i++) {
      const freq = 14 + (curT / 500) * 26;
      const mx = 270 + Math.sin(prog * freq + i * 1.3) * 58;
      const my =
        pistonY +
        10 +
        ((Math.cos(prog * freq * 1.15 + i * 1.9) + 1) / 2) * (gasHeight - 18);
      molecules.push({ x: mx, y: my });
    }

    return {
      curT,
      pctIncrease,
      pistonY,
      gasHeight,
      molecules,
      gammaStr: t1K === 200 ? "০.০০৫ K⁻¹" : "০.০০২৫ K⁻¹",
    };
  }, [t1K, prog]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · স্থির চাপে গ্যাসের প্রসারণ
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            পিস্টন ও স্থির চাপে গ্যাসের প্রসারণ (γₚ = ১ / T₁)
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

      {/* Initial temperature T1 selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setT1K(200)}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            t1K === 200
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          কম আদি তাপমাত্রা (T₁ = ২০০ K) → প্রসারণ বেশি!
        </button>
        <button
          type="button"
          onClick={() => setT1K(400)}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            t1K === 400
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          বেশি আদি তাপমাত্রা (T₁ = ৪০০ K) → প্রসারণ কম!
        </button>
      </div>

      <div className="space-y-3 p-4">
        <svg
          viewBox="0 0 560 215"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="স্থির চাপে পিস্টনযুক্ত সিলিন্ডারে গ্যাসের প্রসারণ অ্যানিমেশন"
        >
          {/* Gas fill inside cylinder */}
          <rect
            x={196}
            y={state.pistonY}
            width={148}
            height={state.gasHeight}
            fill="#0284c7"
            fillOpacity={0.14}
          />

          {/* Initial volume dashed line at y=100 */}
          <line x1={182} y1={100} x2={358} y2={100} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 3" />
          <text x={176} y={103} textAnchor="end" fontSize={8.8} fill="currentColor" opacity={0.75}>
            আদি আয়তন V₁
          </text>

          {/* Cylinder walls */}
          <path
            d="M 196 34 L 196 164 L 344 164 L 344 34"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.5}
            strokeWidth={2.4}
          />

          {/* Movable Piston + Constant Weight on top */}
          <g transform={`translate(198, ${state.pistonY - 12})`}>
            <rect width={144} height={12} rx={2} fill="#475569" />
            <rect x={68} y={-22} width={8} height={22} fill="#64748b" />
            <rect x={44} y={-38} width={56} height={16} rx={3} fill="#d97706" fillOpacity={0.85} />
            <text x={72} y={-27} textAnchor="middle" fontSize={8.2} fontWeight="bold" fill="#ffffff">
              স্থির ওজন (চাপ P)
            </text>
          </g>

          {/* Gas molecules */}
          {state.molecules.map((m, idx) => (
            <circle key={idx} cx={m.x} cy={m.y} r={4.5} fill="#0284c7" />
          ))}

          {/* Burner flame underneath */}
          <g transform="translate(270, 202)">
            <path d="M 0 -24 Q 12 -10 7 0 L -7 0 Q -12 -10 0 -24 Z" fill="#f97316" />
            <path d="M 0 -15 Q 6 -6 3.5 0 L -3.5 0 Q -6 -6 0 -15 Z" fill="#facc15" />
          </g>

          {/* Live Readout panel on right */}
          <rect x={372} y={48} width={166} height={110} rx={10} fill="currentColor" fillOpacity={0.05} stroke="currentColor" strokeOpacity={0.18} />
          <text x={386} y={70} fontSize={9.5} fontWeight="bold" fill="currentColor">
            তাপমাত্রা: {toBanglaDigits(state.curT)} K
          </text>
          <text x={386} y={90} fontSize={9.5} fill="currentColor" opacity={0.85}>
            তাপমাত্রা বৃদ্ধি: +{toBanglaDigits(state.curT - t1K)} K
          </text>
          <text x={386} y={114} fontSize={10} fontWeight="bold" fill="#10b981">
            আয়তন বেড়েছে: +{toBanglaDigits(state.pctIncrease)}%
          </text>
          <text x={386} y={136} fontSize={9.5} fontWeight="bold" fill="#0284c7">
            γₚ = ১/T₁ = {state.gammaStr}
          </text>
        </svg>
      </div>
    </div>
  );
}
