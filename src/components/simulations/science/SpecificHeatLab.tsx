"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function SpecificHeatLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0); // 0..1 (adds 0..42,000 J equally to both 1 kg blocks)
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1>(0.5);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.6,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 5.5,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tl.timeScale(speed);
      tlRef.current = tl;
    },
    { scope: containerRef, revertOnUpdate: true }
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
    const heatJ = Math.round(prog * 42000); // up to 42,000 J = 42 kJ
    // 1 kg Water: s = 4200 => dT = Q / 4200 = up to +10°C (25 -> 35°C)
    // 1 kg Copper: s = 400 => dT = Q / 400 = up to +105°C (25 -> 130°C)
    const waterTemp = +(25 + heatJ / 4200).toFixed(1);
    const copperTemp = Math.round(25 + heatJ / 400);

    const waterBar = 148 - ((waterTemp - 25) / 110) * 86;
    const copperBar = 148 - ((copperTemp - 25) / 110) * 86;

    return { heatJ, waterTemp, copperTemp, waterBar, copperBar };
  }, [prog]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · আপেক্ষিক তাপের তুলনা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সমান ১ kg পানি ও ১ kg তামায় সমান তাপ (Q) দিলে কার তাপমাত্রা দ্রুত বাড়ে?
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

      <div className="space-y-3 p-4">
        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs font-semibold text-foreground">
          উভয় পাত্রে সমান তাপ প্রদত্ত হয়েছে: <strong className="font-mono text-accent">Q = {toBanglaDigits(state.heatJ)} J</strong> (ভর m = ১ kg, শুরু ২৫°C)
        </div>

        <svg
          viewBox="0 0 560 205"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="পানি ও তামার আপেক্ষিক তাপের তুলনা অ্যানিমেশন"
        >
          {/* Center divider */}
          <line x1={280} y1={18} x2={280} y2={192} stroke="currentColor" strokeOpacity={0.16} strokeWidth={1.5} />

          {/* LEFT: 1 kg Water (s = 4200) */}
          <text x={140} y={24} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#0284c7">
            ১ kg পানি (s = ৪২০০ J kg⁻¹K⁻¹)
          </text>
          <rect x={85} y={96} width={92} height={60} rx={6} fill="#0284c7" fillOpacity={0.22} stroke="#0284c7" strokeWidth={2} />
          <text x={131} y={130} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#0284c7">
            পানি (১ kg)
          </text>

          {/* Water Thermometer */}
          <rect x={205} y={54} width={12} height={102} rx={6} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeOpacity={0.4} />
          <rect x={208} y={state.waterBar} width={6} height={156 - state.waterBar} rx={3} fill="#0284c7" />
          <text x={211} y={44} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#0284c7">
            {toBanglaDigits(state.waterTemp)}°C
          </text>

          {/* Water burner */}
          <g transform="translate(131, 188)">
            <path d="M 0 -22 Q 11 -9 6 0 L -6 0 Q -11 -9 0 -22 Z" fill="#f97316" />
            <path d="M 0 -13 Q 5 -5 3 0 L -3 0 Q -5 -5 0 -13 Z" fill="#facc15" />
          </g>

          {/* RIGHT: 1 kg Copper (s = 400) */}
          <text x={420} y={24} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#e11d48">
            ১ kg তামা (s = ৪০০ J kg⁻¹K⁻¹)
          </text>
          <rect x={365} y={96} width={92} height={60} rx={6} fill="#d97706" fillOpacity={0.22 + prog * 0.25} stroke="#d97706" strokeWidth={2} />
          <text x={411} y={130} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#92400e">
            তামা (১ kg)
          </text>

          {/* Copper Thermometer */}
          <rect x={485} y={54} width={12} height={102} rx={6} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeOpacity={0.4} />
          <rect x={488} y={state.copperBar} width={6} height={156 - state.copperBar} rx={3} fill="#e11d48" />
          <text x={491} y={44} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#e11d48">
            {toBanglaDigits(state.copperTemp)}°C
          </text>

          {/* Copper burner (identical flame) */}
          <g transform="translate(411, 188)">
            <path d="M 0 -22 Q 11 -9 6 0 L -6 0 Q -11 -9 0 -22 Z" fill="#f97316" />
            <path d="M 0 -13 Q 5 -5 3 0 L -3 0 Q -5 -5 0 -13 Z" fill="#facc15" />
          </g>
        </svg>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs text-sky-700 dark:text-sky-300">
            <strong>পানি:</strong> আপেক্ষিক তাপ বেশি হওয়ায় তাপমাত্রা ধীরে বাড়ে (+১০°C পর্যন্ত)।
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
            <strong>তামা:</strong> আপেক্ষিক তাপ কম হওয়ায় একই তাপে তাপমাত্রা অনেক দ্রুত বাড়ে (+১০৫°C পর্যন্ত)।
          </div>
        </div>
      </div>
    </div>
  );
}
