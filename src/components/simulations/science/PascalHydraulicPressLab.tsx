"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function PascalHydraulicPressLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [f1, setF1] = useState(50); // N
  const [ratio, setRatio] = useState(20); // A2 / A1
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const metrics = useMemo(() => {
    const a1Cm2 = 10; // fixed 10 cm^2 = 0.001 m^2
    const a2Cm2 = a1Cm2 * ratio;
    const pressureKpa = Math.round(f1 / (a1Cm2 / 10)); // f1 / 0.001 m^2 in kPa = f1 kPa
    const f2 = f1 * ratio;
    return { a1Cm2, a2Cm2, pressureKpa, f2 };
  }, [f1, ratio]);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.3,
        yoyo: true,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 2.2,
        ease: "power1.inOut",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [f1, ratio], revertOnUpdate: true }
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

  // Left small piston moves down by 36px; right large piston moves up proportionally (scaled visibly 6..18px)
  const leftDrop = prog * 36;
  const rightLift = prog * Math.max(6, Math.min(20, 360 / ratio));

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · প্যাসকেলের সূত্র ও হাইড্রোলিক প্রেস
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সরু পিস্টনে ছোট বল (F₁) দিয়ে মোটা পিস্টনে বিশাল বল (F₂) উৎপাদন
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

      <div className="space-y-4 p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="pascal-f1" className="font-semibold text-foreground">
                সরু পিস্টনে প্রযুক্ত বল (F₁):
              </label>
              <span className="font-mono font-bold text-accent">
                {toBanglaDigits(f1)} N
              </span>
            </div>
            <input
              id="pascal-f1"
              type="range"
              min={10}
              max={200}
              step={10}
              value={f1}
              onChange={(e) => setF1(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="pascal-ratio" className="font-semibold text-foreground">
                পিস্টনের ক্ষেত্রফলের অনুপাত (A₂ / A₁):
              </label>
              <span className="font-mono font-bold text-accent">
                {toBanglaDigits(ratio)} গুণ
              </span>
            </div>
            <input
              id="pascal-ratio"
              type="range"
              min={5}
              max={50}
              step={5}
              value={ratio}
              onChange={(e) => setRatio(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>
        </div>

        <svg
          viewBox="0 0 560 215"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="প্যাসকেলের সূত্রের হাইড্রোলিক প্রেস অ্যানিমেশন"
        >
          {/* Enclosed Hydraulic Fluid (U-shaped container) */}
          <path
            d={`M 95 ${92 + leftDrop} L 95 178 L 465 178 L 465 ${112 - rightLift} L 340 ${112 - rightLift} L 340 144 L 145 144 L 145 ${92 + leftDrop} Z`}
            fill="#0284c7"
            fillOpacity={0.22}
          />

          {/* Container walls */}
          <path
            d="M 95 62 L 95 178 L 465 178 L 465 62"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.5}
            strokeWidth={2.5}
          />
          <path
            d="M 145 62 L 145 144 L 340 144 L 340 62"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.5}
            strokeWidth={2.5}
          />

          {/* Pressure transmission arrows inside fluid */}
          <g opacity={0.4 + prog * 0.6}>
            <line x1={120} y1={161} x2={220} y2={161} stroke="#0284c7" strokeWidth={2} strokeDasharray="4 3" />
            <line x1={240} y1={161} x2={380} y2={161} stroke="#0284c7" strokeWidth={2} strokeDasharray="4 3" />
            <circle cx={120 + prog * 280} cy={161} r={4} fill="#0284c7" />
            <text x={242} y={173} textAnchor="middle" fontSize={8.5} fontWeight="bold" fill="#0284c7">
              সমান চাপ P = {toBanglaDigits(metrics.pressureKpa)} kPa সব দিকে সঞ্চালিত হচ্ছে
            </text>
          </g>

          {/* Left small piston */}
          <g transform={`translate(97, ${78 + leftDrop})`}>
            <rect x={0} y={0} width={46} height={14} rx={3} fill="#475569" />
            <rect x={19} y={-28} width={8} height={28} fill="#64748b" />
            {/* Downward force F1 arrow */}
            <line x1={23} y1={-56} x2={23} y2={-32} stroke="#e11d48" strokeWidth={3} />
            <polygon points="18,-35 28,-35 23,-27" fill="#e11d48" />
            <text x={23} y={-62} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
              F₁ = {toBanglaDigits(f1)} N
            </text>
          </g>
          <text x={120} y={196} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.8}>
            সরু পিস্টন (A₁ = {toBanglaDigits(metrics.a1Cm2)} cm²)
          </text>

          {/* Right large piston + heavy load */}
          <g transform={`translate(342, ${98 - rightLift})`}>
            <rect x={0} y={0} width={121} height={14} rx={3} fill="#475569" />
            {/* Heavy weight block on large piston */}
            <rect x={22} y={-42} width={77} height={42} rx={6} fill="#10b981" fillOpacity={0.22} stroke="#10b981" strokeWidth={2} />
            <text x={60} y={-18} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#10b981">
              ভারী বস্তু
            </text>
            {/* Upward force F2 arrow */}
            <line x1={60} y1={-48} x2={60} y2={-72} stroke="#10b981" strokeWidth={3} />
            <polygon points="55,-69 65,-69 60,-78" fill="#10b981" />
            <text x={60} y={-83} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#10b981">
              F₂ = {toBanglaDigits(metrics.f2)} N
            </text>
          </g>
          <text x={402} y={196} textAnchor="middle" fontSize={9} fill="currentColor" opacity={0.8}>
            মোটা পিস্টন (A₂ = {toBanglaDigits(metrics.a2Cm2)} cm²)
          </text>
        </svg>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">আবদ্ধ তরলে সঞ্চালিত চাপ (P): </span>
            <strong className="font-mono text-accent">
              {toBanglaDigits(metrics.pressureKpa)} kPa
            </strong>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">প্রাপ্ত ঊর্ধ্বমুখী বল (F₂): </span>
            <strong className="font-mono text-emerald-600 dark:text-emerald-400">
              {toBanglaDigits(f1)} × {toBanglaDigits(ratio)} = {toBanglaDigits(metrics.f2)} N
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
