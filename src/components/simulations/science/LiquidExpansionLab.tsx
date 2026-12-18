"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function LiquidExpansionLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1>(0.25);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.8,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 6.5,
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

  // Stem positions: A = y 78, B = y 100 (below A), C = y 34 (high above A)
  const yA = 78;
  const yB = 100;
  const yC = 34;

  const state = useMemo(() => {
    // 0.00..0.15: Start at A
    // 0.15..0.42: Glass bulb heats up first & expands slightly -> liquid drops from A to B
    // 0.42..0.90: Liquid heats up & expands more -> liquid rises from B past A up to C
    // 0.90..1.00: Hold at C
    let liquidY = yA;
    let bulbScale = 1;
    let phaseLabel = "শুরু: সরু নলযুক্ত বাল্বে তরল A দাগ পর্যন্ত পূর্ণ আছে";
    let showB = false;
    let showC = false;

    if (prog < 0.15) {
      liquidY = yA;
      bulbScale = 1;
    } else if (prog < 0.42) {
      const t = (prog - 0.15) / 0.27;
      const ease = t * (2 - t);
      liquidY = yA + ease * (yB - yA);
      bulbScale = 1 + ease * 0.07;
      showB = t > 0.5;
      phaseLabel = "ধাপ ১: পাত্র আগে গরম হয়ে প্রসারিত হওয়ায় তরল A থেকে নিচে B দাগে নেমে আসছে!";
    } else {
      const t = Math.min(1, (prog - 0.42) / 0.48);
      const ease = t * (2 - t);
      liquidY = yB - ease * (yB - yC);
      bulbScale = 1.07;
      showB = true;
      showC = t > 0.75;
      phaseLabel =
        t < 0.45
          ? "ধাপ ২: এবার তরল গরম হয়ে দ্রুত প্রসারিত হয়ে B থেকে ওপরে উঠছে..."
          : "ধাপ ৩: তরলের প্রসারণ বেশি হওয়ায় A পেরিয়ে C দাগে পৌঁছেছে! (BC = প্রকৃত প্রসারণ)";
    }

    return { liquidY, bulbScale, phaseLabel, showB, showC };
  }, [prog]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · তরলের প্রকৃত ও আপাত প্রসারণ
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            তাপ দিলে তরল প্রথমে A থেকে B-তে নামে, তারপর কেন C-তে ওঠে?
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
          viewBox="0 0 560 215"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="তরলের প্রকৃত ও আপাত প্রসারণ পরীক্ষার অ্যানিমেশন"
        >
          {/* Left labels for C, A, B marks */}
          <line x1={170} y1={yC} x2={228} y2={yC} stroke="#10b981" strokeDasharray="3 2" strokeWidth={1.4} />
          <text x={164} y={yC + 3} textAnchor="end" fontSize={10} fontWeight="bold" fill="#10b981">
            C (চূড়ান্ত উচ্চতা)
          </text>

          <line x1={170} y1={yA} x2={228} y2={yA} stroke="#0284c7" strokeDasharray="3 2" strokeWidth={1.4} />
          <text x={164} y={yA + 3} textAnchor="end" fontSize={10} fontWeight="bold" fill="#0284c7">
            A (আদি উচ্চতা)
          </text>

          <line x1={170} y1={yB} x2={228} y2={yB} stroke="#d97706" strokeDasharray="3 2" strokeWidth={1.4} />
          <text x={164} y={yB + 3} textAnchor="end" fontSize={10} fontWeight="bold" fill="#d97706">
            B (পাত্র বড় হওয়ায় নামা)
          </text>

          {/* Narrow neck tube */}
          <rect
            x={208}
            y={22}
            width={16}
            height={102}
            fill="#ffffff"
            fillOpacity={0.14}
            stroke="currentColor"
            strokeOpacity={0.5}
            strokeWidth={2}
          />

          {/* Liquid column inside narrow neck */}
          <rect
            x={210}
            y={state.liquidY}
            width={12}
            height={128 - state.liquidY}
            fill="#0284c7"
            fillOpacity={0.78}
          />

          {/* Glass bulb (scales subtly as vessel expands!) */}
          <g transform={`translate(216, 146) scale(${state.bulbScale})`}>
            <circle
              r={28}
              fill="#0284c7"
              fillOpacity={0.42}
              stroke="currentColor"
              strokeOpacity={0.55}
              strokeWidth={2}
            />
          </g>

          {/* Flame underneath bulb */}
          <g transform="translate(216, 206)">
            <path d="M 0 -22 Q 11 -9 6 0 L -6 0 Q -11 -9 0 -22 Z" fill="#f97316" />
            <path d="M 0 -13 Q 5 -5 3 0 L -3 0 Q -5 -5 0 -13 Z" fill="#facc15" />
          </g>

          {/* Right side comparison brackets once B and C appear */}
          {state.showB ? (
            <g>
              {/* AB = Vp (পাত্রের প্রসারণ) */}
              <line x1={250} y1={yA} x2={250} y2={yB} stroke="#d97706" strokeWidth={2.2} />
              <line x1={246} y1={yA} x2={254} y2={yA} stroke="#d97706" strokeWidth={2} />
              <line x1={246} y1={yB} x2={254} y2={yB} stroke="#d97706" strokeWidth={2} />
              <text x={260} y={(yA + yB) / 2 + 3} fontSize={9.2} fontWeight="bold" fill="#d97706">
                AB = পাত্রের প্রসারণ (Vp)
              </text>
            </g>
          ) : null}

          {state.showC ? (
            <g>
              {/* AC = Va (আপাত প্রসারণ) */}
              <line x1={250} y1={yC} x2={250} y2={yA} stroke="#2563eb" strokeWidth={2.2} />
              <line x1={246} y1={yC} x2={254} y2={yC} stroke="#2563eb" strokeWidth={2} />
              <text x={260} y={(yC + yA) / 2 + 3} fontSize={9.2} fontWeight="bold" fill="#2563eb">
                AC = আপাত প্রসারণ (Va)
              </text>

              {/* BC = Vr (প্রকৃত প্রসারণ) */}
              <line x1={405} y1={yC} x2={405} y2={yB} stroke="#10b981" strokeWidth={2.5} />
              <line x1={400} y1={yC} x2={410} y2={yC} stroke="#10b981" strokeWidth={2} />
              <line x1={400} y1={yB} x2={410} y2={yB} stroke="#10b981" strokeWidth={2} />
              <text x={416} y={(yC + yB) / 2} fontSize={9.5} fontWeight="bold" fill="#10b981">
                BC = প্রকৃত প্রসারণ (Vr)
              </text>
              <text x={416} y={(yC + yB) / 2 + 14} fontSize={9} fontWeight="bold" fill="#10b981">
                Vr = Va + Vp
              </text>
            </g>
          ) : null}
        </svg>
      </div>
    </div>
  );
}
