"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function NailHammerPressureLab() {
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
        repeatDelay: 1.5,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 2.8,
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

  // Timeline:
  // 0.00..0.35: hammers lift HIGH above the nails (+58deg clockwise lifts left head UP!)
  // 0.35..0.52: hammers swing fast DOWN to strike (58deg -> 0deg)
  // 0.52..1.00: left nail drives deep (+26px) with hammer following; right nail resists & hammer rebounds slightly (+10deg)
  let leftHammerAngle = 58;
  let rightHammerAngle = 58;

  if (prog < 0.35) {
    // Pause/cocked high up with slight wind-up
    const t = prog / 0.35;
    leftHammerAngle = 18 + t * 40;
    rightHammerAngle = 18 + t * 40;
  } else if (prog < 0.52) {
    const t = (prog - 0.35) / 0.17;
    const eased = t * t; // accelerating strike
    leftHammerAngle = 58 * (1 - eased);
    rightHammerAngle = 58 * (1 - eased);
  } else {
    leftHammerAngle = 0;
    // Slight rebound on hard unyielding inverted nail
    const rt = Math.min(1, (prog - 0.52) / 0.25);
    rightHammerAngle = Math.sin(rt * Math.PI) * 14;
  }

  const strikeT = prog < 0.52 ? 0 : Math.min(1, (prog - 0.52) / 0.32);
  const leftNailSink = strikeT * 26;
  const rightNailSink =
    prog >= 0.52 && prog < 0.66
      ? Math.sin(((prog - 0.52) / 0.14) * Math.PI) * 2
      : 0;

  // Impact flash visibility right around prog = 0.52..0.64
  const impactOpacity =
    prog >= 0.52 && prog <= 0.66
      ? Math.max(0, 1 - (prog - 0.52) / 0.14)
      : 0;

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · পেরেক ও হাতুড়ির পরীক্ষা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            একই বল (F) দিয়ে হাতুড়ি মারলেও চোখা মাথা ঢোকে, কিন্তু চওড়া মাথা ঢোকে না কেন?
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
        <svg
          viewBox="0 0 560 220"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="হাতুড়ি দিয়ে পেরেক ঠোকার চাপ অ্যানিমেশন"
        >
          {/* Center divider */}
          <line
            x1={280}
            y1={14}
            x2={280}
            y2={206}
            stroke="currentColor"
            strokeOpacity={0.15}
            strokeWidth={1.5}
          />

          {/* LEFT SIDE: Sharp tip down */}
          <text
            x={140}
            y={22}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight="bold"
            fill="#10b981"
          >
            ১. চোখা মাথা নিচে (ক্ষেত্রফল A খুব কম)
          </text>

          {/* Left Wood block */}
          <rect
            x={45}
            y={148}
            width={190}
            height={44}
            rx={6}
            fill="#b45309"
            fillOpacity={0.22}
            stroke="#b45309"
            strokeWidth={1.8}
          />
          <text
            x={140}
            y={180}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight="bold"
            fill="#92400e"
          >
            কাঠের তক্তা
          </text>

          {/* Left Nail (sharp tip down, head up) */}
          <g transform={`translate(140, ${leftNailSink})`}>
            <rect x={-11} y={94} width={22} height={5} rx={1.5} fill="#475569" />
            <rect x={-3} y={99} width={6} height={36} fill="#64748b" />
            <polygon points="-3,135 3,135 0,148" fill="#334155" />
          </g>

          {/* Left Impact Spark */}
          {impactOpacity > 0 ? (
            <g opacity={impactOpacity} transform={`translate(140, ${94 + leftNailSink})`}>
              <line x1={-18} y1={-6} x2={-26} y2={-12} stroke="#eab308" strokeWidth={2} />
              <line x1={18} y1={-6} x2={26} y2={-12} stroke="#eab308" strokeWidth={2} />
              <line x1={0} y1={-10} x2={0} y2={-18} stroke="#eab308" strokeWidth={2} />
            </g>
          ) : null}

          {/* Left Hammer (pivots on right, head lands cleanly on nail top at x=140, y=94) */}
          <g
            transform={`translate(194, ${80 + leftNailSink}) rotate(${leftHammerAngle})`}
          >
            <rect x={-56} y={-4} width={56} height={8} rx={3} fill="#d97706" />
            <rect x={-66} y={-14} width={24} height={28} rx={3} fill="#334155" />
          </g>

          {strikeT > 0.2 ? (
            <text
              x={140}
              y={209}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill="#10b981"
            >
              চাপ অনেক বেশি → কাঠে ঢুকে গেছে!
            </text>
          ) : null}

          {/* RIGHT SIDE: Flat wide head down */}
          <text
            x={420}
            y={22}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight="bold"
            fill="#e11d48"
          >
            ২. উল্টো পেরেক (ক্ষেত্রফল A অনেক বেশি)
          </text>

          {/* Right Wood block */}
          <rect
            x={325}
            y={148}
            width={190}
            height={44}
            rx={6}
            fill="#b45309"
            fillOpacity={0.22}
            stroke="#b45309"
            strokeWidth={1.8}
          />
          <text
            x={420}
            y={180}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight="bold"
            fill="#92400e"
          >
            কাঠের তক্তা
          </text>

          {/* Right Nail (inverted: wide head on wood, sharp tip up) */}
          <g transform={`translate(420, ${rightNailSink})`}>
            <polygon points="-3,107 3,107 0,94" fill="#334155" />
            <rect x={-3} y={107} width={6} height={36} fill="#64748b" />
            <rect x={-11} y={143} width={22} height={5} rx={1.5} fill="#475569" />
          </g>

          {/* Right Impact Spark */}
          {impactOpacity > 0 ? (
            <g opacity={impactOpacity} transform="translate(420, 94)">
              <line x1={-16} y1={-6} x2={-24} y2={-12} stroke="#e11d48" strokeWidth={2} />
              <line x1={16} y1={-6} x2={24} y2={-12} stroke="#e11d48" strokeWidth={2} />
            </g>
          ) : null}

          {/* Right Hammer */}
          <g
            transform={`translate(474, ${80 + rightNailSink}) rotate(${rightHammerAngle})`}
          >
            <rect x={-56} y={-4} width={56} height={8} rx={3} fill="#d97706" />
            <rect x={-66} y={-14} width={24} height={28} rx={3} fill="#334155" />
          </g>

          {prog >= 0.6 ? (
            <text
              x={420}
              y={209}
              textAnchor="middle"
              fontSize={9.5}
              fontWeight="bold"
              fill="#e11d48"
            >
              চাপ খুব কম → কাঠের ভেতর ঢুকল না!
            </text>
          ) : null}
        </svg>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
            <strong>চোখা মাথা:</strong> ক্ষেত্রফল (A) অতি ক্ষুদ্র হওয়ায় চাপ (P = F/A) বিশাল হয় — তাই সহজেই কাঠে ঢুকে যায়।
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
            <strong>চওড়া মাথা:</strong> একই বল (F) বড় ক্ষেত্রফলে (A) ছড়িয়ে পড়ায় চাপ কমে যায় — তাই কাঠে ঢোকে না।
          </div>
        </div>
      </div>
    </div>
  );
}
