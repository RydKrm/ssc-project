"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const TOTAL_T = 5;
const MAX_POSSIBLE_V = 16 + 6 * TOTAL_T; // max u=16, max a=6 => 46 m/s

export function FirstEquationAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [u, setU] = useState(10);
  const [a, setA] = useState(4);
  const [tNow, setTNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const currentSec = Math.min(TOTAL_T, Math.floor(tNow + 0.0001));

  // Scale bars cleanly to fit 536px max width even at u=16, a=6
  const barTrackWidth = 520;
  const gap = 4;
  const scaleWidth = barTrackWidth - gap * TOTAL_T;
  const uWidth = Math.max(36, (u / MAX_POSSIBLE_V) * scaleWidth);
  const aBlockWidth = Math.max(24, (a / MAX_POSSIBLE_V) * scaleWidth);

  // Max distance at t=5 for current u, a so bike always spans track cleanly
  const maxDist = useMemo(
    () => Math.max(10, u * TOTAL_T + 0.5 * a * TOTAL_T * TOTAL_T),
    [u, a]
  );

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setTNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.1,
        onRepeat: () => {
          proxy.t = 0;
          setTNow(0);
        },
      });

      tl.to(proxy, {
        t: TOTAL_T,
        duration: 5.0,
        ease: "none",
        onUpdate: () => {
          setTNow(proxy.t);
        },
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [u, a], revertOnUpdate: true }
  );

  const curDist = u * tNow + 0.5 * a * tNow * tNow;
  const bikeX = 46 + (curDist / maxDist) * 485;
  const wheelAngle = curDist * 14;

  const addedV = a * currentSec;
  const finalV = u + addedV;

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
    const tl = tlRef.current;
    if (!tl) return;
    setTNow(0);
    tl.restart();
    setIsPlaying(true);
  }

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP সূত্র অ্যানিমেশন · v = u + at
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            প্রতি সেকেন্ডে কীভাবে u-এর সাথে +a যোগ হয়ে v তৈরি হয়
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            t = {toBanglaDigits(currentSec)}s · v = {toBanglaDigits(finalV)} m/s
          </span>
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

      {/* Visual Stage */}
      <div className="space-y-4 p-4">
        <svg
          viewBox="0 0 600 225"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="v = u + at সূত্রের ভিজ্যুয়াল ব্লক ও বাইক অ্যানিমেশন"
        >
          {/* Top track: Riyad's bike */}
          <line
            x1={28}
            y1={84}
            x2={572}
            y2={84}
            stroke="currentColor"
            strokeOpacity={0.3}
            strokeWidth={2}
          />
          <g transform={`translate(${bikeX}, 68)`}>
            <g transform={`translate(-12, 9) rotate(${wheelAngle})`}>
              <circle r={6} fill="none" stroke="currentColor" strokeWidth={2} />
              <line x1={-4} y1={0} x2={4} y2={0} stroke="currentColor" strokeWidth={1} />
            </g>
            <g transform={`translate(12, 9) rotate(${wheelAngle})`}>
              <circle r={6} fill="none" stroke="currentColor" strokeWidth={2} />
              <line x1={-4} y1={0} x2={4} y2={0} stroke="currentColor" strokeWidth={1} />
            </g>
            <path d="M -15 4 L -5 -4 L 8 -4 L 14 5 L 8 7 L -12 7 Z" fill="#2563eb" />
            <circle cx={-1} cy={-14} r={4.2} fill="#f59e0b" />
            <path d="M -4 -9 L 3 -9 L 5 -3 L -4 -2 Z" fill="#1e293b" />
          </g>

          {/* Velocity Bar Assembly: [ u ] + [ a ] + [ a ] + ... */}
          <text x={32} y={118} fontSize={10.5} fill="currentColor" opacity={0.8} fontWeight={600}>
            বেগের গঠন: শুরুর বেগ (u) + প্রতি সেকেন্ডে বেগ বৃদ্ধি (+a)
          </text>

          <g transform="translate(32, 130)">
            {/* Base u block */}
            <rect
              x={0}
              y={0}
              width={uWidth}
              height={34}
              rx={6}
              fill="#2563eb"
            />
            <text
              x={uWidth / 2}
              y={21}
              textAnchor="middle"
              fontSize={11}
              fill="#ffffff"
              fontWeight={700}
            >
              u={toBanglaDigits(u)}
            </text>

            {/* Stacked +a blocks for t = 1..5 */}
            {[1, 2, 3, 4, 5].map((sec) => {
              const bx = uWidth + (sec - 1) * (aBlockWidth + gap) + gap;
              const isVisible = currentSec >= sec;
              return (
                <g
                  key={sec}
                  transform={`translate(${bx}, 0)`}
                  opacity={isVisible ? 1 : 0.14}
                >
                  <rect
                    x={0}
                    y={0}
                    width={aBlockWidth}
                    height={34}
                    rx={6}
                    fill={isVisible ? "#10b981" : "currentColor"}
                  />
                  <text
                    x={aBlockWidth / 2}
                    y={21}
                    textAnchor="middle"
                    fontSize={10}
                    fill="#ffffff"
                    fontWeight={700}
                  >
                    +{toBanglaDigits(a)}
                  </text>
                  <text
                    x={aBlockWidth / 2}
                    y={48}
                    textAnchor="middle"
                    fontSize={9}
                    fill="currentColor"
                    opacity={isVisible ? 0.85 : 0.4}
                  >
                    {toBanglaDigits(sec)}s
                  </text>
                </g>
              );
            })}
          </g>

          {/* Live equation readout at bottom */}
          <text
            x={300}
            y={208}
            textAnchor="middle"
            fontSize={12.5}
            fill="currentColor"
            fontWeight={700}
          >
            v = u ({toBanglaDigits(u)}) + a·t ({toBanglaDigits(a)} × {toBanglaDigits(currentSec)}) ={" "}
            {toBanglaDigits(u)} + {toBanglaDigits(addedV)} = {toBanglaDigits(finalV)} m/s
          </text>
        </svg>

        {/* Interactive u and a sliders */}
        <div className="grid gap-4 rounded-xl border border-border bg-surface-muted/40 p-3.5 sm:grid-cols-2">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">আদিবেগ (u)</span>
              <span className="font-mono text-accent">{toBanglaDigits(u)} m/s</span>
            </div>
            <input
              type="range"
              min={4}
              max={16}
              step={2}
              value={u}
              onChange={(e) => setU(Number(e.target.value))}
              aria-label="আদিবেগ u"
              className="w-full accent-accent"
            />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">প্রতি সেকেন্ডে বৃদ্ধি (a)</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                +{toBanglaDigits(a)} m/s²
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              aria-label="ত্বরণ a"
              className="w-full accent-emerald-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
