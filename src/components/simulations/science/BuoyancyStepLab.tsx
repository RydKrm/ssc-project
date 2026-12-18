"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function BuoyancyStepLab({
  step,
}: {
  step: "displacement" | "upthrust";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.4,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 3.4,
        ease: "power1.inOut",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [step], revertOnUpdate: true }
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

  // Step 1: Block drops into brim-full beaker (0..0.6) -> water overflows into side cup (0.3..1.0)
  const dropT = Math.min(1, prog / 0.65);
  const overflowT = prog < 0.25 ? 0 : Math.min(1, (prog - 0.25) / 0.7);
  const blockY = 18 + dropT * 84; // enters water at y=74, settles at y=102
  const cupWaterH = overflowT * 46;

  // Step 2: Displaced water weight transfers into upward buoyancy push arrows
  const pushT = Math.min(1, prog / 0.75);
  const bounceY = Math.sin(prog * Math.PI * 2) * 3;

  return (
    <div
      ref={containerRef}
      className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            {step === "displacement"
              ? "GSAP অ্যানিমেশন · ধাপ ১ (আয়তন দখল)"
              : "GSAP অ্যানিমেশন · ধাপ ২ (প্লবতা বা ঊর্ধ্বমুখী ধাক্কা)"}
          </span>
          <h4 className="text-sm font-bold text-foreground">
            {step === "displacement"
              ? "বস্তুর আয়তন (V) = সরে যাওয়া পানির আয়তন (V)"
              : "সরে যাওয়া পানির ওজনের সমান বলেই পানি উপরের দিকে ধাক্কা দেয় (U = ρ₂Vg)"}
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

      <div className="p-4">
        {step === "displacement" ? (
          <svg
            viewBox="0 0 560 180"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="বস্তু পানিতে নামলে সমান আয়তনের পানি সরে যাওয়ার অ্যানিমেশন"
          >
            {/* Main brim-full beaker */}
            <rect x={95} y={76} width={175} height={90} fill="#0284c7" fillOpacity={0.2} />
            <line x1={95} y1={76} x2={270} y2={76} stroke="#0284c7" strokeWidth={1.8} />
            {/* Spout */}
            <path d="M 270 76 L 312 94" stroke="#0284c7" strokeWidth={3} strokeOpacity={overflowT > 0 && overflowT < 1 ? 0.85 : 0.25} />
            {/* Beaker walls */}
            <path
              d="M 95 45 L 95 166 L 270 166 L 270 84"
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.45}
              strokeWidth={2}
            />
            <line x1={270} y1={45} x2={270} y2={72} stroke="currentColor" strokeOpacity={0.45} strokeWidth={2} />

            {/* Falling block of volume V */}
            <g transform={`translate(157, ${blockY})`}>
              <rect
                width={50}
                height={50}
                rx={6}
                fill="#7c3aed"
                fillOpacity={0.25}
                stroke="#7c3aed"
                strokeWidth={2}
              />
              <text x={25} y={29} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#7c3aed">
                আয়তন V
              </text>
            </g>

            {/* Overflow stream */}
            {overflowT > 0.05 && overflowT < 0.95 ? (
              <line
                x1={312}
                y1={94}
                x2={342}
                y2={156}
                stroke="#0284c7"
                strokeWidth={3}
                strokeDasharray="4 3"
              />
            ) : null}

            {/* Measuring cup on right */}
            <rect
              x={315}
              y={166 - cupWaterH}
              width={74}
              height={cupWaterH}
              fill="#0284c7"
              fillOpacity={0.28}
            />
            <path
              d="M 315 102 L 315 166 L 389 166 L 389 102"
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.45}
              strokeWidth={2}
            />
            <text x={352} y={94} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              সরে যাওয়া পানি
            </text>
            <text x={412} y={136} fontSize={10} fontWeight="bold" fill="currentColor">
              আয়তন = {toBanglaDigits((overflowT * 1).toFixed(1))} V
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 560 180"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="সরে যাওয়া পানির ওজনের সমান প্লবতা কাজ করার অ্যানিমেশন"
          >
            {/* Left: Displaced water weight */}
            <rect x={42} y={66} width={118} height={74} rx={8} fill="#0284c7" fillOpacity={0.14} stroke="#0284c7" strokeWidth={1.8} />
            <text x={101} y={92} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              সরে যাওয়া পানি (V)
            </text>
            <text x={101} y={110} textAnchor="middle" fontSize={10} fontWeight="bold" fill="currentColor">
              ওজন = ρ₂ V g
            </text>
            <text x={101} y={126} textAnchor="middle" fontSize={8.5} fill="currentColor" opacity={0.75}>
              (যেমন: ৯৮০০ N)
            </text>

            {/* Transfer arrow */}
            <line x1={160} y1={103} x2={252} y2={103} stroke="#10b981" strokeWidth={2.5} strokeDasharray="4 3" />
            <circle cx={160 + pushT * 92} cy={103} r={4.5} fill="#10b981" />
            <text x={206} y={92} textAnchor="middle" fontSize={8.8} fontWeight="bold" fill="#10b981">
              সমান বল →
            </text>

            {/* Right: Water tank with upward buoyancy arrows */}
            <rect x={265} y={48} width={250} height={116} rx={8} fill="#0284c7" fillOpacity={0.16} stroke="#0284c7" strokeOpacity={0.4} strokeWidth={1.8} />

            {/* Submerged block */}
            <g transform={`translate(365, ${66 + bounceY})`}>
              <rect width={50} height={50} rx={6} fill="#7c3aed" fillOpacity={0.22} stroke="#7c3aed" strokeWidth={2} />
              <text x={25} y={29} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#7c3aed">
                বস্তু (V)
              </text>
            </g>

            {/* Three upward buoyancy arrows pushing from below */}
            {[372, 390, 408].map((ax, idx) => (
              <g key={idx} transform={`translate(0, ${-pushT * 6 + bounceY})`}>
                <line x1={ax} y1={154} x2={ax} y2={125} stroke="#10b981" strokeWidth={2.6} />
                <polygon points={`${ax - 4},128 ${ax + 4},128 ${ax},120`} fill="#10b981" />
              </g>
            ))}

            <text x={390} y={36} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#10b981">
              পানির ঊর্ধ্বমুখী ধাক্কা (প্লবতা U = ρ₂ V g)
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
