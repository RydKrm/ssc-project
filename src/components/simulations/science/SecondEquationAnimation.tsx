"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const TOTAL_T = 5;
const MAX_V_AXIS = 48;

export function SecondEquationAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [u, setU] = useState(5);
  const [a, setA] = useState(5);
  const [tNow, setTNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setTNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.2,
        onRepeat: () => {
          proxy.t = 0;
          setTNow(0);
        },
      });

      tl.to(proxy, {
        t: TOTAL_T,
        duration: 5.0,
        ease: "none",
        onUpdate: () => setTNow(proxy.t),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [u, a], revertOnUpdate: true }
  );

  const curT = Math.min(TOTAL_T, Math.max(0, tNow));
  const curV = u + a * curT;
  const distRect = u * curT;
  const distTri = 0.5 * a * curT * curT;
  const totalS = distRect + distTri;

  const maxS = Math.max(10, u * TOTAL_T + 0.5 * a * TOTAL_T * TOTAL_T);
  const bikeX = 48 + (totalS / maxS) * 480;
  const wheelAngle = totalS * 14;

  // Graph coordinates (left=68, right=540, top=108, bottom=210)
  const gLeft = 68;
  const gRight = 540;
  const gTop = 108;
  const gBot = 210;
  const toGx = (t: number) => gLeft + (t / TOTAL_T) * (gRight - gLeft);
  const toGy = (v: number) =>
    gBot - (Math.min(MAX_V_AXIS, v) / MAX_V_AXIS) * (gBot - gTop);

  const curGx = toGx(curT);
  const y0 = toGy(0);
  const yU = toGy(u);
  const yV = toGy(curV);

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
            GSAP সূত্র অ্যানিমেশন · s = ut + ½at²
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            আয়তক্ষেত্র (ut) + ত্রিভুজ (½at²) = মোট দূরত্ব (s)
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            t = {toBanglaDigits(curT.toFixed(1))}s · s = {toBanglaDigits(totalS.toFixed(0))} m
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

      {/* Stage */}
      <div className="space-y-4 p-4">
        <svg
          viewBox="0 0 600 258"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="s = ut + 1/2 at^2 ক্ষেত্রফল ও গড় বেগ অ্যানিমেশন"
        >
          {/* Top track: Riyad's bike */}
          <line
            x1={28}
            y1={76}
            x2={572}
            y2={76}
            stroke="currentColor"
            strokeOpacity={0.3}
            strokeWidth={2}
          />
          <g transform={`translate(${bikeX}, 60)`}>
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

          {/* v-t Graph Axes */}
          <line x1={gLeft} y1={gBot} x2={gRight} y2={gBot} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.5} />
          <line x1={gLeft} y1={gTop - 8} x2={gLeft} y2={gBot} stroke="currentColor" strokeOpacity={0.35} strokeWidth={1.5} />
          <text x={gLeft - 8} y={yU + 3} textAnchor="end" fontSize={9.5} fill="#2563eb" fontWeight={700}>
            u={toBanglaDigits(u)}
          </text>
          <text x={gLeft - 8} y={gTop} textAnchor="end" fontSize={9} fill="currentColor" opacity={0.65}>
            বেগ (v)
          </text>

          {/* Blue Rectangle Area = u * t */}
          {curT > 0.02 ? (
            <rect
              x={gLeft}
              y={yU}
              width={curGx - gLeft}
              height={y0 - yU}
              fill="#2563eb"
              fillOpacity={0.22}
              stroke="#2563eb"
              strokeWidth={1.5}
            />
          ) : null}

          {/* Green Triangle Area = 1/2 * a * t^2 */}
          {curT > 0.02 ? (
            <polygon
              points={`${gLeft},${yU} ${curGx},${yU} ${curGx},${yV}`}
              fill="#10b981"
              fillOpacity={0.28}
              stroke="#10b981"
              strokeWidth={1.5}
            />
          ) : null}

          {/* Area labels inside shapes once wide enough */}
          {curT > 1.2 ? (
            <>
              <text
                x={(gLeft + curGx) / 2}
                y={(yU + y0) / 2 + 3}
                textAnchor="middle"
                fontSize={10}
                fill="#2563eb"
                fontWeight={700}
              >
                ut = {toBanglaDigits(distRect.toFixed(0))} m
              </text>
              <text
                x={gLeft + (curGx - gLeft) * 0.68}
                y={yU - Math.max(8, (yU - yV) * 0.32)}
                textAnchor="middle"
                fontSize={10}
                fill="#10b981"
                fontWeight={700}
              >
                ½at² = {toBanglaDigits(distTri.toFixed(0))} m
              </text>
            </>
          ) : null}

          {/* Live equation readout at bottom */}
          <text
            x={300}
            y={240}
            textAnchor="middle"
            fontSize={12}
            fill="currentColor"
            fontWeight={700}
          >
            s = ut ({toBanglaDigits(distRect.toFixed(0))}) + ½at² ({toBanglaDigits(distTri.toFixed(0))}) ={" "}
            {toBanglaDigits(totalS.toFixed(0))} m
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
              min={2}
              max={16}
              step={1}
              value={u}
              onChange={(e) => setU(Number(e.target.value))}
              aria-label="আদিবেগ u"
              className="w-full accent-accent"
            />
          </div>
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">ত্বরণ (a)</span>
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
