"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function PlasmaIonizationLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);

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
        duration: 7.5,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, revertOnUpdate: true }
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

  const state = useMemo(() => {
    // 0.00..0.32: Normal neutral gas atoms (electrons orbit tightly around nuclei)
    // 0.32..0.62: Intense heat / voltage applied -> atoms collide fast, electrons break free!
    // 0.62..1.00: Full Plasma state -> glowing purple/cyan soup of free (-) electrons & (+) ions!
    let phase: "gas" | "ionizing" | "plasma" = "gas";
    let phaseText = "১. সাধারণ গ্যাস: প্রতিটি পরমাণু নিরপেক্ষ — ইলেকট্রন (-) নিউক্লিয়াসের (+) সাথে বাঁধা আছে";
    let ionizeT = 0;

    if (prog >= 0.32 && prog < 0.62) {
      phase = "ionizing";
      ionizeT = (prog - 0.32) / 0.3;
      phaseText = "২. অতি উচ্চ তাপ/ভোল্টেজ → প্রচণ্ড সংঘর্ষে ইলেকট্রনগুলো পরমাণু থেকে ছিটকে বের হচ্ছে!";
    } else if (prog >= 0.62) {
      phase = "plasma";
      ionizeT = 1;
      phaseText = "৩. প্লাজমা অবস্থা! মুক্ত ইলেকট্রন (-) ও ধনাত্মক আয়ন (+) মিলে উজ্জ্বল ও বিদ্যুৎ পরিবাহী অবস্থা তৈরি করেছে!";
    }

    // 8 atoms/ions + their 8 electrons
    const atoms = [];
    for (let i = 0; i < 8; i++) {
      const speed = 10 + ionizeT * 22;
      const ax = 155 + ((i * 58) % 245) + Math.sin(prog * speed + i * 1.4) * (14 + ionizeT * 16);
      const ay = 64 + ((i * 37) % 86) + Math.cos(prog * speed * 1.2 + i * 1.9) * (10 + ionizeT * 12);

      // Electron position: orbits closely when ionizeT=0, breaks free & zips around when ionizeT=1
      const orbitAngle = prog * 28 + i * 0.9;
      const orbitX = ax + Math.cos(orbitAngle) * 18;
      const orbitY = ay + Math.sin(orbitAngle) * 18;

      const freeX = 140 + ((i * 73 + 25) % 280) + Math.cos(prog * 42 + i * 2.3) * 28;
      const freeY = 56 + ((i * 47 + 15) % 102) + Math.sin(prog * 46 + i * 1.7) * 22;

      const ex = orbitX * (1 - ionizeT) + freeX * ionizeT;
      const ey = orbitY * (1 - ionizeT) + freeY * ionizeT;

      atoms.push({ ax, ay, ex, ey });
    }

    return { phase, phaseText, ionizeT, atoms };
  }, [prog]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · পদার্থের চতুর্থ অবস্থা (প্লাজমা)
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সাধারণ গ্যাস কীভাবে আয়নীকরণের মাধ্যমে প্লাজমায় পরিণত হয়?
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
        <div
          className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
            state.phase === "plasma"
              ? "border-purple-500/40 bg-purple-500/10 text-purple-700 dark:text-purple-300"
              : state.phase === "ionizing"
              ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "border-border bg-surface-muted/40 text-foreground"
          }`}
        >
          {state.phaseText}
        </div>

        <svg
          viewBox="0 0 560 195"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="গ্যাস থেকে প্লাজমা তৈরির অ্যানিমেশন"
        >
          {/* Chamber */}
          <rect
            x={115}
            y={32}
            width={330}
            height={142}
            rx={14}
            fill={state.phase === "plasma" ? "#9333ea" : "#0284c7"}
            fillOpacity={0.07 + state.ionizeT * 0.14}
            stroke={state.phase === "plasma" ? "#9333ea" : "currentColor"}
            strokeOpacity={state.phase === "plasma" ? 0.7 : 0.4}
            strokeWidth={2.2}
          />

          {/* Orbit rings when neutral gas */}
          {state.ionizeT < 0.75
            ? state.atoms.map((a, idx) => (
                <circle
                  key={`orb-${idx}`}
                  cx={a.ax}
                  cy={a.ay}
                  r={18}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity={(1 - state.ionizeT) * 0.25}
                  strokeDasharray="3 2"
                />
              ))
            : null}

          {/* Positive ions / nuclei (+) */}
          {state.atoms.map((a, idx) => (
            <g key={`ion-${idx}`} transform={`translate(${a.ax}, ${a.ay})`}>
              <circle
                r={9.5}
                fill={state.ionizeT > 0.3 ? "#e11d48" : "#64748b"}
                fillOpacity={0.25}
                stroke={state.ionizeT > 0.3 ? "#e11d48" : "#64748b"}
                strokeWidth={1.8}
              />
              <text
                y={3.5}
                textAnchor="middle"
                fontSize={10}
                fontWeight="bold"
                fill={state.ionizeT > 0.3 ? "#e11d48" : "currentColor"}
              >
                +
              </text>
            </g>
          ))}

          {/* Electrons (-) */}
          {state.atoms.map((a, idx) => (
            <g key={`elec-${idx}`} transform={`translate(${a.ex}, ${a.ey})`}>
              <circle r={4.8} fill="#0ea5e9" />
              <text y={3} textAnchor="middle" fontSize={8} fontWeight="bold" fill="#ffffff">
                -
              </text>
            </g>
          ))}

          {/* Energy / Heat badge on bottom */}
          <text
            x={280}
            y={188}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight="bold"
            fill={state.phase === "plasma" ? "#9333ea" : "currentColor"}
            opacity={0.85}
          >
            {state.phase === "gas"
              ? "স্বাভাবিক তাপমাত্রা: নিরপেক্ষ পরমাণু"
              : state.phase === "ionizing"
              ? "অতি উচ্চ তাপ / ভোল্টেজ → ইলেকট্রন ছিটকে যাচ্ছে!"
              : "আয়নিত প্লাজমা: মুক্ত ইলেকট্রন (-) + ধনাত্মক আয়ন (+)"}
          </text>
        </svg>
      </div>
    </div>
  );
}
