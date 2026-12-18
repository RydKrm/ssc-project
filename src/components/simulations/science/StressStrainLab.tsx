"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function StressStrainLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [forceN, setForceN] = useState(60); // 20..100 N
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);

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
        duration: 2.4,
        ease: "power1.inOut",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [forceN], revertOnUpdate: true }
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

  // Initial bar: x=90 to x=310 (L = 220px representing 100 cm)
  // Max extension proportional to forceN
  const maxExtPx = (forceN / 100) * 90;
  const curExtPx = prog * maxExtPx;
  const curForceN = Math.round(prog * forceN);
  // Area A = 2 cm^2 = 0.0002 m^2 => Stress in kPa = curForceN * 5
  const curStressKpa = curForceN * 5;
  const deltaLCm = +(prog * (forceN / 100) * 18).toFixed(1); // out of 100 cm
  const strain = +(deltaLCm / 100).toFixed(3);

  const barEndX = 310 + curExtPx;

  return (
    <div
      ref={containerRef}
      className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · পীড়ন (Stress) ও বিকৃতি (Strain)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            টানার ফলে ভেতরের বিপরীত বল (পীড়ন) এবং দৈর্ঘ্যের পরিবর্তন (বিকৃতি)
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

      <div className="space-y-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="stress-force-slider" className="font-semibold text-foreground">
              সর্বোচ্চ প্রযুক্ত টান (F):
            </label>
            <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono font-bold text-accent">
              {toBanglaDigits(forceN)} N
            </span>
          </div>
          <input
            id="stress-force-slider"
            type="range"
            min={20}
            max={100}
            step={10}
            value={forceN}
            onChange={(e) => setForceN(Number(e.target.value))}
            className="w-full accent-accent"
          />
        </div>

        <svg
          viewBox="0 0 560 190"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="পীড়ন ও বিকৃতির GSAP অ্যানিমেশন"
        >
          {/* Fixed wall */}
          <rect x={70} y={48} width={18} height={92} rx={3} fill="currentColor" opacity={0.35} />

          {/* Initial length L bracket at top */}
          <line x1={88} y1={42} x2={310} y2={42} stroke="currentColor" strokeOpacity={0.4} strokeWidth={1.5} />
          <line x1={88} y1={37} x2={88} y2={47} stroke="currentColor" strokeOpacity={0.4} strokeWidth={1.5} />
          <line x1={310} y1={37} x2={310} y2={145} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 3" />
          <text x={199} y={33} textAnchor="middle" fontSize={9.2} fontWeight="bold" fill="currentColor" opacity={0.75}>
            আদি দৈর্ঘ্য (L = ১০০ cm)
          </text>

          {/* Elastic rod / strip */}
          <rect
            x={88}
            y={74}
            width={barEndX - 88}
            height={38}
            rx={4}
            fill="#2563eb"
            fillOpacity={0.18}
            stroke="#2563eb"
            strokeWidth={2}
          />

          {/* Internal opposing restoring stress arrows inside rod */}
          {prog > 0.08 ? (
            <g opacity={Math.min(1, prog * 1.4)}>
              {[155, 225].map((ax) => (
                <g key={ax}>
                  <line
                    x1={ax + 24}
                    y1={93}
                    x2={ax}
                    y2={93}
                    stroke="#10b981"
                    strokeWidth={2.5}
                  />
                  <polygon points={`${ax + 5},89 ${ax + 5},97 ${ax - 2},93`} fill="#10b981" />
                </g>
              ))}
              <text x={199} y={130} textAnchor="middle" fontSize={9.2} fontWeight="bold" fill="#10b981">
                ← ভেতরের বিপরীত প্রতিরোধ বল / ক্ষেত্রফল = পীড়ন (σ)
              </text>
            </g>
          ) : null}

          {/* External applied pull arrow on right */}
          {prog > 0.05 ? (
            <g>
              <line
                x1={barEndX + 4}
                y1={93}
                x2={barEndX + 26 + prog * 30}
                y2={93}
                stroke="#e11d48"
                strokeWidth={3}
              />
              <polygon
                points={`${barEndX + 23 + prog * 30},88 ${barEndX + 23 + prog * 30},98 ${barEndX + 32 + prog * 30},93`}
                fill="#e11d48"
              />
              <text
                x={barEndX + 22 + prog * 15}
                y={78}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight="bold"
                fill="#e11d48"
              >
                টান F = {toBanglaDigits(curForceN)} N
              </text>
            </g>
          ) : null}

          {/* Extension ΔL bracket at bottom */}
          {curExtPx > 5 ? (
            <g>
              <line x1={310} y1={152} x2={barEndX} y2={152} stroke="#d97706" strokeWidth={2.2} />
              <line x1={310} y1={146} x2={310} y2={158} stroke="#d97706" strokeWidth={2} />
              <line x1={barEndX} y1={146} x2={barEndX} y2={158} stroke="#d97706" strokeWidth={2} />
              <text
                x={(310 + barEndX) / 2}
                y={172}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight="bold"
                fill="#d97706"
              >
                পরিবর্তন ΔL = {toBanglaDigits(deltaLCm)} cm → বিকৃতি!
              </text>
            </g>
          ) : null}
        </svg>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">পীড়ন (σ = F / A): </span>
            <strong className="font-mono text-emerald-600 dark:text-emerald-400">
              {toBanglaDigits(curStressKpa)} kPa
            </strong>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">বিকৃতি (ε = ΔL / L): </span>
            <strong className="font-mono text-amber-600 dark:text-amber-400">
              {toBanglaDigits(strain)} (একক নেই)
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
