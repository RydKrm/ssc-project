"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function BuoyancyBattleLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blockGroupRef = useRef<SVGGElement>(null);
  const upArrowRef = useRef<SVGGElement>(null);
  const downArrowRef = useRef<SVGGElement>(null);
  const waterSurfaceRef = useRef<SVGPathElement>(null);
  const splashRef = useRef<SVGEllipseElement>(null);
  const mainTlRef = useRef<gsap.core.Timeline | null>(null);

  const [rho1, setRho1] = useState(600);
  const [isPlaying, setIsPlaying] = useState(true);

  const rho2 = 1000;
  const g = 9.8;

  const physics = useMemo(() => {
    const upwardU = Math.round(rho2 * g); // 9800 N (always fixed)
    const downwardW = Math.round(rho1 * g);

    const upArrowLen = 44;
    const downArrowLen = Math.min(76, Math.max(12, Math.round((rho1 / rho2) * 44)));

    let targetY = 134; // sink to bottom (184 - 50)
    let status: "float" | "neutral" | "sink" = "sink";
    let statusText = "নিচের বল জয়ী (W > U) → বস্তু ডুবে যাবে!";

    if (rho1 < rho2) {
      status = "float";
      statusText = "উপরের বল জয়ী (U > W) → বস্তু ভেসে থাকবে!";
      const submergedPx = (rho1 / rho2) * 50;
      targetY = 84 - (50 - submergedPx);
    } else if (rho1 === rho2) {
      status = "neutral";
      statusText = "দুই বল সমান (W = U) → পানির ভেতর স্থির থাকবে!";
      targetY = 104;
    }

    return {
      upwardU,
      downwardW,
      upArrowLen,
      downArrowLen,
      targetY,
      status,
      statusText,
    };
  }, [rho1]);

  useGSAP(
    () => {
      setIsPlaying(true);

      const tl = gsap.timeline();

      // 1. Block drop & settle into equilibrium
      if (blockGroupRef.current) {
        tl.fromTo(
          blockGroupRef.current,
          { y: 26, rotation: -3, transformOrigin: "25px 25px" },
          {
            y: physics.targetY,
            rotation: 0,
            duration: physics.status === "sink" ? 1.05 : 1.35,
            ease: physics.status === "sink" ? "power2.in" : "elastic.out(1, 0.45)",
          },
          0
        );

        // Continuous gentle bobbing if floating or neutral
        if (physics.status !== "sink") {
          tl.to(
            blockGroupRef.current,
            {
              y: physics.targetY - 4.5,
              rotation: 1.4,
              duration: 1.35,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            },
            1.35
          );
        }
      }

      // 2. Water splash ripple when block hits surface (y = 84)
      if (splashRef.current) {
        tl.fromTo(
          splashRef.current,
          { rx: 10, ry: 2, opacity: 0.9 },
          {
            rx: 72,
            ry: 7,
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
          },
          0.32
        );
      }

      // 3. Continuous water wave ripple
      if (waterSurfaceRef.current) {
        tl.to(
          waterSurfaceRef.current,
          {
            x: -24,
            duration: 1.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          0
        );
      }

      // 4. Pulsing winning force arrow(s)
      if (upArrowRef.current && (physics.status === "float" || physics.status === "neutral")) {
        tl.to(
          upArrowRef.current,
          {
            y: -5,
            duration: 0.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          0
        );
      }
      if (downArrowRef.current && (physics.status === "sink" || physics.status === "neutral")) {
        tl.to(
          downArrowRef.current,
          {
            y: 5,
            duration: 0.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          0
        );
      }

      mainTlRef.current = tl;
    },
    { scope: containerRef, dependencies: [rho1, physics.targetY, physics.status], revertOnUpdate: true }
  );

  function togglePlay() {
    const tl = mainTlRef.current;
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
    setIsPlaying(true);
    mainTlRef.current?.restart();
  }

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · ওজন বনাম প্লবতার লড়াই
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বস্তুর ঘনত্ব (ρ₁) বদলে দেখো — স্থির প্লবতা (U) বনাম পরিবর্তনশীল ওজন (W)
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
        {/* Density Slider */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="buoyancy-rho" className="font-semibold text-foreground">
              বস্তুর ঘনত্ব (ρ₁) ইচ্ছামতো পরিবর্তন করো:
            </label>
            <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono font-bold text-accent">
              {toBanglaDigits(rho1)} kg/m³
            </span>
          </div>
          <input
            id="buoyancy-rho"
            type="range"
            min={200}
            max={2500}
            step={50}
            value={rho1}
            onChange={(e) => setRho1(Number(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-[10.5px] text-muted">
            <span>২০০ (খুব হালকা)</span>
            <span>১০০০ (পানির সমান)</span>
            <span>২৫০০ (অনেক ভারী)</span>
          </div>
        </div>

        {/* Status Banner */}
        <div
          className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
            physics.status === "float"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : physics.status === "neutral"
              ? "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300"
              : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {physics.statusText}
        </div>

        <svg
          viewBox="0 0 560 210"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="পানির প্লবতা ও বস্তুর ওজনের লড়াইয়ের অ্যানিমেশন"
        >
          <defs>
            <clipPath id="tank-water-clip">
              <rect x={90} y={76} width={380} height={108} />
            </clipPath>
          </defs>

          {/* Water body */}
          <rect
            x={90}
            y={84}
            width={380}
            height={100}
            fill="#0284c7"
            fillOpacity={0.18}
          />

          {/* Animated wavy water surface */}
          <g clipPath="url(#tank-water-clip)">
            <path
              ref={waterSurfaceRef}
              d="M 80 84 Q 105 80 130 84 T 180 84 T 230 84 T 280 84 T 330 84 T 380 84 T 430 84 T 480 84 T 530 84"
              fill="none"
              stroke="#0284c7"
              strokeWidth={2.2}
            />
          </g>

          {/* Splash ripple */}
          <ellipse
            ref={splashRef}
            cx={280}
            cy={84}
            rx={10}
            ry={2}
            fill="none"
            stroke="#0284c7"
            strokeWidth={1.8}
            opacity={0}
          />

          {/* Tank walls */}
          <path
            d="M 90 30 L 90 184 L 470 184 L 470 30"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.4}
            strokeWidth={2}
          />
          <text x={460} y={102} textAnchor="end" fontSize={9.5} fontWeight="bold" fill="#0284c7">
            পানি (ρ₂ = ১০০০ kg/m³)
          </text>

          {/* Animated Block + Force Battle Arrows */}
          <g ref={blockGroupRef} transform={`translate(255, ${physics.targetY})`}>
            <rect
              x={0}
              y={0}
              width={50}
              height={50}
              rx={6}
              fill={
                physics.status === "float"
                  ? "#10b981"
                  : physics.status === "neutral"
                  ? "#0284c7"
                  : "#e11d48"
              }
              fillOpacity={0.22}
              stroke={
                physics.status === "float"
                  ? "#10b981"
                  : physics.status === "neutral"
                  ? "#0284c7"
                  : "#e11d48"
              }
              strokeWidth={2.2}
            />
            <text
              x={25}
              y={29}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill="currentColor"
            >
              {toBanglaDigits(rho1)}
            </text>

            {/* Fixed Upward Buoyancy Arrow (U) */}
            <g ref={upArrowRef}>
              <line
                x1={12}
                y1={25}
                x2={12}
                y2={25 - physics.upArrowLen}
                stroke="#10b981"
                strokeWidth={3.2}
              />
              <polygon
                points={`6,${25 - physics.upArrowLen + 6} 18,${25 - physics.upArrowLen + 6} 12,${25 - physics.upArrowLen - 3}`}
                fill="#10b981"
              />
              <text
                x={-8}
                y={25 - physics.upArrowLen - 6}
                textAnchor="end"
                fontSize={9.5}
                fontWeight="bold"
                fill="#10b981"
              >
                উপরের ধাক্কা U = {toBanglaDigits(physics.upwardU)} N (স্থির)
              </text>
            </g>

            {/* Variable Downward Weight Arrow (W) */}
            <g ref={downArrowRef}>
              <line
                x1={38}
                y1={25}
                x2={38}
                y2={25 + physics.downArrowLen}
                stroke="#e11d48"
                strokeWidth={3.2}
              />
              <polygon
                points={`32,${25 + physics.downArrowLen - 6} 44,${25 + physics.downArrowLen - 6} 38,${25 + physics.downArrowLen + 3}`}
                fill="#e11d48"
              />
              <text
                x={58}
                y={25 + Math.min(48, physics.downArrowLen)}
                textAnchor="start"
                fontSize={9.5}
                fontWeight="bold"
                fill="#e11d48"
              >
                নিচের ওজন W = {toBanglaDigits(physics.downwardW)} N
              </text>
            </g>
          </g>
        </svg>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">পানির ঊর্ধ্বমুখী প্লবতা (U): </span>
            <strong className="font-mono text-emerald-600 dark:text-emerald-400">
              {toBanglaDigits(physics.upwardU)} N (সবসময় স্থির)
            </strong>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
            <span className="text-muted">বস্তুর নিম্নমুখী ওজন (W): </span>
            <strong className="font-mono text-rose-600 dark:text-rose-400">
              {toBanglaDigits(physics.downwardW)} N (ঘনত্বের সাথে বদলায়)
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
