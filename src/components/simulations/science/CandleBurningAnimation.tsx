"use client";

import { useEffect, useRef, useState } from "react";
import { Flame, Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type CandlePhase = "unlit" | "lighting" | "melting" | "burning";

function getPhase(progress: number): CandlePhase {
  if (progress < 8) return "unlit";
  if (progress < 28) return "lighting";
  if (progress < 62) return "melting";
  return "burning";
}

const PHASE_META: Record<
  CandlePhase,
  {
    badge: string;
    title: string;
    desc: string;
    changeType: string;
    changeClass: string;
  }
> = {
  unlit: {
    badge: "ধাপ ১: শুরুতে",
    title: "পুরো মোমবাতিটি এখন কঠিন অবস্থায়",
    desc: "আগুন জ্বালানোর আগে মোমের সব কণা কাছাকাছি ও শক্তভাবে সাজানো আছে — তারা শুধু নিজ স্থানে সামান্য কাঁপছে।",
    changeType: "অবস্থা: শুধু কঠিন",
    changeClass: "bg-blue-500/12 text-blue-600 dark:text-blue-400",
  },
  lighting: {
    badge: "ধাপ ২: প্রজ্বলন",
    title: "ম্যাচের কাঠি দিয়ে সলতেয় আগুন জ্বালানো হলো!",
    desc: "আগুনের তাপে সলতের একদম উপরের সামান্য মোম দ্রুত গলতে ও বাষ্প হতে শুরু করে — উজ্জ্বল শিখা তৈরি হয়।",
    changeType: "তাপ দেওয়া শুরু",
    changeClass: "bg-amber-500/12 text-amber-600 dark:text-amber-400",
  },
  melting: {
    badge: "ধাপ ৩: গলন (কঠিন → তরল)",
    title: "তাপে কঠিন মোম গলে তরল মোমের পুল তৈরি হচ্ছে!",
    desc: "সলতের গোড়ায় জমে থাকা তরল মোমের কিছুটা পাশ দিয়ে গড়িয়ে নিচে নেমে ঠান্ডা হয়ে আবার কঠিন মোম হয়ে যায় — এটি ভৌত পরিবর্তন।",
    changeType: "ভৌত পরিবর্তন (গলন ও জমাট)",
    changeClass: "bg-cyan-500/12 text-cyan-600 dark:text-cyan-400",
  },
  burning: {
    badge: "ধাপ ৪: তিন অবস্থা একসাথে!",
    title: "কঠিন → তরল → বায়বীয় মোম জ্বলে আলো ও তাপ দিচ্ছে!",
    desc: "সলতে বেয়ে তরল মোম ওপরে উঠে বায়বীয় হয় এবং অক্সিজেনের (O₂) সাথে বিক্রিয়া করে CO₂, H₂O, আলো ও তাপ তৈরি করে — এটিই রাসায়নিক পরিবর্তন!",
    changeType: "ভৌত + রাসায়নিক পরিবর্তন",
    changeClass: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
  },
};

export function CandleBurningAnimation() {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const loop = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;

      setTime((prev) => prev + dt);
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return Math.min(100, prev + dt * 11.5);
      });

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const phase = getPhase(progress);
  const meta = PHASE_META[phase];

  // Derived visual geometry based on progress (0..100)
  const meltFactor = Math.max(0, Math.min(1, (progress - 18) / 82));
  const candleTopY = 104 + meltFactor * 36;
  const candleHeight = 224 - candleTopY;
  const isLit = progress >= 14;
  const flameScale = isLit
    ? Math.min(1, (progress - 14) / 18) *
      (0.95 + Math.sin(time * 13) * 0.06)
    : 0;
  const flickerX = Math.sin(time * 9.5) * 2.2;
  const dripY =
    progress >= 32
      ? candleTopY + 8 + ((progress - 32) / 68) * (candleHeight - 24)
      : candleTopY;
  const solidActive = true;
  const liquidActive = progress >= 28;
  const gasActive = progress >= 56;

  // Matchstick comes in during lighting phase (progress 5..26)
  const showMatch = progress >= 4 && progress <= 28;
  const matchSlide =
    progress < 16
      ? (progress - 4) / 12
      : 1 - Math.max(0, (progress - 18) / 10);
  const matchX = 236 - matchSlide * 56;

  const handleRestart = () => {
    setProgress(0);
    setTime(0);
    setIsPlaying(true);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span>স্বাভাবিক অ্যানিমেশন · মোমবাতির প্রজ্বলন ও তিন অবস্থা</span>
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {meta.title}
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={cn(
              "rounded-lg px-2.5 py-1 text-[11px] font-semibold",
              meta.changeClass
            )}
          >
            {meta.changeType}
          </span>
          <button
            type="button"
            onClick={() => {
              if (progress >= 100 && !isPlaying) {
                handleRestart();
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={handleRestart}
            aria-label="আবার জ্বালান"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Controls & scrubber */}
      <div className="space-y-2.5 border-b border-border/70 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { label: "১. কঠিন মোম", val: 0, active: phase === "unlit" },
            { label: "২. আগুন জ্বালান", val: 16, active: phase === "lighting" },
            { label: "৩. মোম গলন", val: 48, active: phase === "melting" },
            { label: "৪. তিন অবস্থা", val: 88, active: phase === "burning" },
          ].map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => {
                setProgress(btn.val);
                setIsPlaying(true);
              }}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                btn.active
                  ? "border-amber-500 bg-amber-500/10 font-semibold text-amber-600 dark:text-amber-400"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="shrink-0 text-[11px] font-medium text-subtle">
            সময়:
          </span>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={progress}
            onChange={(e) => {
              setProgress(Number(e.target.value));
              setIsPlaying(false);
            }}
            aria-label="মোমবাতির প্রজ্বলন ধাপ পরিবর্তন করুন"
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-muted accent-amber-500"
          />
          <span className="w-10 shrink-0 text-right font-mono text-xs font-bold text-foreground">
            {toBanglaDigits(Math.round(progress))}%
          </span>
        </div>
      </div>

      {/* Main SVG Stage: Left Candle + Right 3 Live Particle Boxes */}
      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 560 250"
            className="h-auto w-full"
            role="img"
            aria-label="মোমবাতি জ্বালানো, মোম গলে তরল হওয়া এবং কঠিন, তরল ও বায়বীয় মোমের কণার অবস্থার পরিবর্তন"
          >
            <defs>
              <radialGradient id="flameGlow" cx="50%" cy="60%" r="55%">
                <stop offset="0%" stopColor="#fde047" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#f97316" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="waxBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="35%" stopColor="#f8fafc" />
                <stop offset="80%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </linearGradient>
            </defs>

            {/* Left plate / stand */}
            <ellipse cx="146" cy="226" rx="76" ry="9" fill="#334155" />
            <ellipse cx="146" cy="224" rx="68" ry="6" fill="#475569" />

            {/* Soft outer flame halo */}
            {isLit ? (
              <circle
                cx={146 + flickerX * 0.4}
                cy={candleTopY - 38}
                r={58 * flameScale}
                fill="url(#flameGlow)"
              />
            ) : null}

            {/* Solid wax cylinder body */}
            <rect
              x="114"
              y={candleTopY}
              width="64"
              height={candleHeight}
              rx="4"
              fill="url(#waxBody)"
            />

            {/* Liquid wax pool on top of candle */}
            <ellipse
              cx="146"
              cy={candleTopY + 2}
              rx="32"
              ry={liquidActive ? 8.5 : 5}
              fill={liquidActive ? "#7dd3fc" : "#e2e8f0"}
              fillOpacity={liquidActive ? 0.72 : 1}
              stroke={liquidActive ? "#38bdf8" : "#cbd5e1"}
              strokeWidth="1.2"
            />

            {/* Melting wax drip sliding down and re-solidifying */}
            {progress >= 30 ? (
              <g>
                <path
                  d={`M 174 ${candleTopY + 3} Q 181 ${candleTopY + 12} 178 ${dripY}`}
                  fill="none"
                  stroke="#e0f2fe"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <circle
                  cx="178"
                  cy={dripY}
                  r="4.8"
                  fill={dripY < 208 ? "#38bdf8" : "#f1f5f9"}
                />
              </g>
            ) : null}

            {/* Bottom hardened wax puddle after dripping */}
            {progress >= 65 ? (
              <ellipse
                cx="182"
                cy="223"
                rx={(progress - 65) * 0.48}
                ry="4"
                fill="#e2e8f0"
              />
            ) : null}

            {/* Candle wick */}
            <line
              x1="146"
              y1={candleTopY + 1}
              x2="146"
              y2={candleTopY - 14}
              stroke={isLit ? "#f97316" : "#1e293b"}
              strokeWidth="3.2"
              strokeLinecap="round"
            />

            {/* Candle flame (Outer orange + inner yellow + core blue) */}
            {isLit ? (
              <g
                transform={`translate(${146}, ${candleTopY - 12}) scale(${flameScale})`}
              >
                {/* Outer orange flame */}
                <path
                  d={`M 0 0 C -17 -16 -14 -40 ${flickerX} -58 C ${14 + flickerX * 0.5} -40 17 -16 0 0 Z`}
                  fill="#f97316"
                />
                {/* Middle bright yellow */}
                <path
                  d={`M 0 -2 C -10 -14 -8 -30 ${flickerX * 0.6} -44 C ${8 + flickerX * 0.3} -30 10 -14 0 -2 Z`}
                  fill="#fde047"
                />
                {/* Inner blue gaseous wax zone */}
                <path
                  d="M 0 -2 C -5 -8 -5 -16 0 -21 C 5 -16 5 -8 0 -2 Z"
                  fill="#38bdf8"
                />
              </g>
            ) : null}

            {/* Rising vaporized wax & CO₂/H₂O gas puffs */}
            {gasActive
              ? [0, 1, 2, 3].map((i) => {
                  const cycle = (time * 0.8 + i * 0.25) % 1;
                  const gx = 146 + Math.sin(cycle * 6 + i * 2) * 14;
                  const gy = candleTopY - 68 - cycle * 36;
                  return (
                    <circle
                      key={i}
                      cx={gx}
                      cy={gy}
                      r={3.5 + cycle * 2.5}
                      fill="#fda4af"
                      fillOpacity={(1 - cycle) * 0.65}
                    />
                  );
                })
              : null}

            {/* Animated matchstick coming to light the candle */}
            {showMatch ? (
              <g transform={`translate(${matchX}, ${candleTopY - 22})`}>
                <line
                  x1="0"
                  y1="0"
                  x2="58"
                  y2="-20"
                  stroke="#d97706"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <circle cx="0" cy="0" r="5" fill="#ef4444" />
                <circle cx="-1" cy="-3" r="6" fill="#fde047" fillOpacity="0.8" />
              </g>
            ) : null}

            {/* Callout leader lines on the candle */}
            <g fontSize="9.8" fontWeight="700">
              {gasActive ? (
                <>
                  <line x1="166" y1={candleTopY - 40} x2="218" y2={candleTopY - 40} stroke="#fb7185" strokeWidth="1.2" strokeDasharray="3 2" />
                  <text x="223" y={candleTopY - 37} fill="#fda4af">বায়বীয় মোম</text>
                </>
              ) : null}
              {liquidActive ? (
                <>
                  <line x1="180" y1={candleTopY + 3} x2="218" y2={candleTopY + 3} stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 2" />
                  <text x="223" y={candleTopY + 6} fill="#7dd3fc">তরল মোম</text>
                </>
              ) : null}
              <line x1="180" y1="188" x2="218" y2="188" stroke="#93c5fd" strokeWidth="1.2" strokeDasharray="3 2" />
              <text x="223" y="191" fill="#bfdbfe">কঠিন মোম</text>
            </g>

            {/* Right column: 3 Live Microscopic State Boxes */}
            {/* Box 1: Gas */}
            <g opacity={gasActive ? 1 : 0.35}>
              <rect x="304" y="18" width="236" height="62" rx="10" fill="#0f172a" stroke="#f43f5e" strokeWidth={gasActive ? 2.2 : 1.2} />
              <text x="316" y="36" fill="#fda4af" fontSize="10.2" fontWeight="700">
                ৩. বায়বীয় মোম (Gas) {gasActive ? "● সক্রিয়" : ""}
              </text>
              <text x="316" y="51" fill="#cbd5e1" fontSize="8.8">
                তাপে বাষ্প হয়ে O₂-এর সাথে জ্বলে
              </text>
              <text x="316" y="65" fill="#fdba74" fontSize="8.5" fontWeight="600">
                রাসায়নিক পরিবর্তন (CO₂ + H₂O)
              </text>
              {[0, 1, 2, 3, 4].map((i) => {
                const px = 472 + Math.sin(time * (4.5 + i) + i * 2) * 26;
                const py = 48 + Math.cos(time * (3.8 + i) + i * 1.4) * 18;
                return <circle key={`g-${i}`} cx={px} cy={py} r="4.5" fill="#f43f5e" />;
              })}
            </g>

            {/* Box 2: Liquid */}
            <g opacity={liquidActive ? 1 : 0.35}>
              <rect x="304" y="94" width="236" height="62" rx="10" fill="#0f172a" stroke="#06b6d4" strokeWidth={liquidActive ? 2.2 : 1.2} />
              <text x="316" y="112" fill="#67e8f9" fontSize="10.2" fontWeight="700">
                ২. তরল মোম (Liquid) {liquidActive ? "● সক্রিয়" : ""}
              </text>
              <text x="316" y="127" fill="#cbd5e1" fontSize="8.8">
                গলে গিয়ে একে অপরের পাশ দিয়ে গড়ায়
              </text>
              <text x="316" y="141" fill="#7dd3fc" fontSize="8.5" fontWeight="600">
                ভৌত পরিবর্তন (কঠিন ⇄ তরল)
              </text>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const px = 456 + col * 18 + Math.sin(time * 2.4 + i * 1.3) * 7;
                const py = 122 + row * 16 + Math.cos(time * 2.1 + i) * 3;
                return <circle key={`l-${i}`} cx={px} cy={py} r="5.5" fill="#06b6d4" />;
              })}
            </g>

            {/* Box 3: Solid */}
            <g opacity={solidActive ? 1 : 0.35}>
              <rect x="304" y="170" width="236" height="62" rx="10" fill="#0f172a" stroke="#3b82f6" strokeWidth={2.2} />
              <text x="316" y="188" fill="#93c5fd" fontSize="10.2" fontWeight="700">
                ১. কঠিন মোম (Solid) ● সক্রিয়
              </text>
              <text x="316" y="203" fill="#cbd5e1" fontSize="8.8">
                শক্ত আকর্ষণে নিজ স্থানে কাঁপছে
              </text>
              <text x="316" y="217" fill="#bfdbfe" fontSize="8.5" fontWeight="600">
                নির্দিষ্ট আকার ও আয়তন
              </text>
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const px = 456 + col * 16 + Math.sin(time * 7 + i) * 1.5;
                const py = 196 + row * 15 + Math.cos(time * 6.5 + i) * 1.5;
                return <circle key={`s-${i}`} cx={px} cy={py} r="5.5" fill="#3b82f6" />;
              })}
            </g>

            {/* Connecting arrows between states */}
            <text x="422" y="90" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontWeight="700">
              ↑ আরও তাপ (বাষ্পীভবন)
            </text>
            <text x="422" y="166" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontWeight="700">
              ↑ তাপ (গলন) · ↓ শীতল (জমাট)
            </text>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {meta.desc}
        </p>
      </div>
    </div>
  );
}
