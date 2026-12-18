"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function IceToSteamHeatingLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0); // 0..1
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
        duration: 11.0,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tl.timeScale(0.5);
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
    let tempC = -10;
    let phaseLabel = "১. বরফ (-১০°C → ০°C): তাপ দেওয়ায় অণুগুলোর কম্পন বাড়ছে";
    let iceScale = 1;
    let waterHeight = 0;
    let steamFrac = 0;
    let flameScale = 0.78;

    if (prog < 0.22) {
      const t = prog / 0.22;
      tempC = Math.round(-10 + t * 10);
      iceScale = 1;
      waterHeight = 0;
      flameScale = 0.78;
    } else if (prog < 0.48) {
      const t = (prog - 0.22) / 0.26;
      tempC = 0;
      iceScale = Math.max(0, 1 - t);
      waterHeight = t * 62;
      flameScale = 0.92;
      phaseLabel = "২. গলন (০°C): বরফ গলে তরল পানিতে পরিণত হচ্ছে — অণুগুলো মুক্ত হচ্ছে!";
    } else if (prog < 0.72) {
      const t = (prog - 0.48) / 0.24;
      tempC = Math.round(t * 100);
      iceScale = 0;
      waterHeight = 62;
      flameScale = 1.12;
      phaseLabel = "৩. তরল উত্তপ্ত হচ্ছে (০°C → ১০০°C): পানির অণুগুলোর গতিশক্তি বাড়ছে!";
    } else {
      const t = (prog - 0.72) / 0.28;
      tempC = 100;
      iceScale = 0;
      waterHeight = Math.max(14, 62 - t * 46);
      steamFrac = t;
      flameScale = 1.28;
      phaseLabel = "৪. বাষ্পীভবন (১০০°C): পানি ফুটে ধীরে ধীরে জলীয়বাষ্প হয়ে উড়ে যাচ্ছে!";
    }

    // 24 molecules transitioning from 6x4 ice crystal -> swirling liquid -> rising steam
    const molecules: { x: number; y: number; mode: "solid" | "liquid" | "gas" }[] = [];
    for (let i = 0; i < 24; i++) {
      if (prog < 0.22) {
        const col = i % 6;
        const row = Math.floor(i / 6);
        const vib = (prog / 0.22) * 2.4;
        molecules.push({
          x: 215 + col * 26 + Math.sin(prog * 65 + i * 1.1) * vib,
          y: 108 + row * 14 + Math.cos(prog * 65 + i * 1.5) * vib,
          mode: "solid",
        });
      } else if (prog < 0.72) {
        const speed = prog < 0.48 ? 15 : 28;
        const bx = 202 + ((i * 29) % 156);
        const by = 108 + ((i * 19) % 44);
        molecules.push({
          x: bx + Math.sin(prog * speed + i * 0.9) * 14,
          y: by + Math.cos(prog * speed * 1.25 + i * 1.3) * 6.5,
          mode: "liquid",
        });
      } else {
        const escapeThreshold = (i / 24) * 0.85;
        if (steamFrac > escapeThreshold) {
          const riseT = Math.min(1, (steamFrac - escapeThreshold) / 0.35);
          molecules.push({
            x: 204 + ((i * 31) % 152) + Math.sin(prog * 36 + i) * 14,
            y: 122 - riseT * 106,
            mode: "gas",
          });
        } else {
          molecules.push({
            x: 202 + ((i * 29) % 156) + Math.sin(prog * 36 + i) * 16,
            y: 132 + Math.cos(prog * 40 + i) * 10,
            mode: "liquid",
          });
        }
      }
    }

    // Boiling bubbles when temp >= 85°C
    const bubbles =
      prog >= 0.65
        ? [0, 1, 2, 3, 4].map((b) => ({
            cx: 214 + b * 32 + Math.sin(prog * 40 + b) * 4,
            cy: 156 - (((prog * 6 + b * 0.23) % 1) * Math.max(12, waterHeight - 4)),
            r: 2.2 + (b % 2) * 1.1,
          }))
        : [];

    return { tempC, phaseLabel, iceScale, waterHeight, flameScale, molecules, bubbles };
  }, [prog]);

  const thermoY = 148 - ((state.tempC + 10) / 110) * 96;
  const waterTopY = 160 - state.waterHeight;

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · তাপ প্রয়োগে অবস্থার পরিবর্তন
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            বরফে তাপ দিলে কীভাবে প্রথমে তরল পানি এবং পরে জলীয়বাষ্পে পরিণত হয়?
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
          {state.phaseLabel}
        </div>

        <svg
          viewBox="0 0 560 225"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="বরফ গলে পানি ও বাষ্প হওয়ার অ্যানিমেশন"
        >
          <defs>
            <clipPath id="lab-beaker-clip">
              <path d="M 188 54 L 188 150 Q 188 160 198 160 L 362 160 Q 372 160 372 150 L 372 54 Z" />
            </clipPath>
          </defs>

          {/* Thermometer on left */}
          <rect
            x={82}
            y={38}
            width={14}
            height={116}
            rx={7}
            fill="currentColor"
            fillOpacity={0.12}
            stroke="currentColor"
            strokeOpacity={0.4}
            strokeWidth={1.6}
          />
          <circle cx={89} cy={156} r={10} fill="#e11d48" />
          <rect x={86} y={thermoY} width={6} height={156 - thermoY} rx={3} fill="#e11d48" />
          <text x={89} y={28} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
            {toBanglaDigits(state.tempC)}°C
          </text>

          {/* Beaker interior (clipped nicely to curved glass bottom) */}
          <g clipPath="url(#lab-beaker-clip)">
            {/* Subtle glass tint */}
            <rect x={188} y={54} width={184} height={106} fill="#ffffff" fillOpacity={0.05} />

            {/* Liquid water with slight wavy top */}
            {state.waterHeight > 0 ? (
              <path
                d={`M 188 ${waterTopY} Q 234 ${waterTopY - 3 * Math.sin(prog * 28)} 280 ${waterTopY} T 372 ${waterTopY} L 372 162 L 188 162 Z`}
                fill="#0284c7"
                fillOpacity={0.24}
              />
            ) : null}

            {/* Ice block shrinking */}
            {state.iceScale > 0.05 ? (
              <g transform={`translate(280, 128) scale(${state.iceScale})`}>
                <rect
                  x={-76}
                  y={-28}
                  width={152}
                  height={56}
                  rx={8}
                  fill="#38bdf8"
                  fillOpacity={0.26}
                  stroke="#0284c7"
                  strokeWidth={2}
                />
              </g>
            ) : null}

            {/* Boiling bubbles */}
            {state.bubbles.map((b, idx) => (
              <circle
                key={idx}
                cx={b.cx}
                cy={b.cy}
                r={b.r}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={1.3}
              />
            ))}

            {/* Glass reflection highlight */}
            <rect x={196} y={62} width={5} height={88} rx={2.5} fill="#ffffff" fillOpacity={0.22} />
          </g>

          {/* Realistic flared glass beaker outline */}
          <path
            d="M 178 48 Q 186 48 188 58 L 188 150 Q 188 162 200 162 L 360 162 Q 372 162 372 150 L 372 58 Q 374 48 382 48"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.55}
            strokeWidth={2.4}
            strokeLinecap="round"
          />

          {/* Graduation marks on beaker */}
          {[84, 110, 136].map((gy) => (
            <line
              key={gy}
              x1={356}
              y1={gy}
              x2={370}
              y2={gy}
              stroke="currentColor"
              strokeOpacity={0.35}
              strokeWidth={1.4}
            />
          ))}

          {/* Wire gauze & Tripod stand */}
          <line x1={174} y1={165} x2={386} y2={165} stroke="currentColor" strokeOpacity={0.6} strokeWidth={3} />
          <line x1={194} y1={166} x2={176} y2={214} stroke="currentColor" strokeOpacity={0.45} strokeWidth={2.6} />
          <line x1={366} y1={166} x2={384} y2={214} stroke="currentColor" strokeOpacity={0.45} strokeWidth={2.6} />

          {/* Bunsen Burner + Flame */}
          <rect x={273} y={196} width={14} height={18} rx={2} fill="#475569" />
          <rect x={262} y={211} width={36} height={5} rx={2} fill="#334155" />
          <g transform={`translate(280, 196) scale(${state.flameScale})`}>
            <path d="M 0 -24 Q 13 -10 7 0 L -7 0 Q -13 -10 0 -24 Z" fill="#f97316" />
            <path d="M 0 -15 Q 6 -6 3.5 0 L -3.5 0 Q -6 -6 0 -15 Z" fill="#facc15" />
          </g>
          <text x={312} y={204} fontSize={9.5} fontWeight="bold" fill="#ea580c">
            তাপ দেওয়া হচ্ছে
          </text>

          {/* Animated 24 molecules */}
          {state.molecules.map((m, idx) => (
            <circle
              key={idx}
              cx={m.x}
              cy={m.y}
              r={m.mode === "gas" ? 4.2 : 4.8}
              fill={
                m.mode === "solid"
                  ? "#2563eb"
                  : m.mode === "liquid"
                  ? "#0284c7"
                  : "#e11d48"
              }
              fillOpacity={m.mode === "gas" ? 0.68 : 0.88}
            />
          ))}

          {/* Legend on right */}
          <text x={412} y={70} fontSize={9.5} fontWeight="bold" fill="#2563eb">
            ● কঠিন (বরফ)
          </text>
          <text x={412} y={92} fontSize={9.5} fontWeight="bold" fill="#0284c7">
            ● তরল (পানি)
          </text>
          <text x={412} y={114} fontSize={9.5} fontWeight="bold" fill="#e11d48">
            ● গ্যাস (জলীয়বাষ্প)
          </text>
        </svg>
      </div>
    </div>
  );
}
