"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function ThirdEquationAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [u, setU] = useState(5);
  const [a, setA] = useState(5);
  const [targetS, setTargetS] = useState(60);
  const [prog, setProg] = useState(0); // 0..1 across distance 0..targetS
  const [isPlaying, setIsPlaying] = useState(true);

  useGSAP(
    () => {
      const proxy = { p: 0 };
      setProg(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.2,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      // Use slight ease-in to reflect accelerating speed along distance
      tl.to(proxy, {
        p: 1,
        duration: 4.4,
        ease: "power1.in",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [u, a, targetS], revertOnUpdate: true }
  );

  const curS = prog * targetS;
  const uSq = u * u;
  const twoAS = 2 * a * curS;
  const vSq = uSq + twoAS;
  const curV = Math.sqrt(vSq);

  const bikeX = 48 + prog * 480;
  const wheelAngle = curS * 14;

  // Bar widths for u^2 + 2as = v^2
  const maxPossibleVSq = 12 * 12 + 2 * 6 * 100; // 1344
  const barMaxW = 500;
  const uSqW = Math.max(24, (uSq / maxPossibleVSq) * barMaxW);
  const twoASW = (twoAS / maxPossibleVSq) * barMaxW;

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
    setProg(0);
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
            GSAP সূত্র অ্যানিমেশন · v² = u² + 2as
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সময় (t) ছাড়াই দূরত্ব (s) অতিক্রমে কীভাবে v² = u² + 2as হয়
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            s = {toBanglaDigits(curS.toFixed(0))}m · v = {toBanglaDigits(curV.toFixed(1))} m/s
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
          viewBox="0 0 600 225"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="v² = u² + 2as অ্যানিমেশন"
        >
          {/* No clock / time badge */}
          <text x={32} y={24} fontSize={10.5} fill="#f59e0b" fontWeight={700}>
            সময় (t) মাপা হয়নি — শুধু দূরত্ব s = {toBanglaDigits(targetS)} m জানা আছে
          </text>

          {/* Top track: Riyad's bike */}
          <line
            x1={48}
            y1={86}
            x2={528}
            y2={86}
            stroke="currentColor"
            strokeOpacity={0.3}
            strokeWidth={2}
          />
          {/* Covered distance highlight */}
          <line
            x1={48}
            y1={86}
            x2={bikeX}
            y2={86}
            stroke="#10b981"
            strokeWidth={3.5}
          />
          <circle cx={48} cy={86} r={4} fill="#2563eb" />
          <text x={48} y={102} textAnchor="middle" fontSize={9.5} fill="currentColor" opacity={0.7}>
            ০ m
          </text>
          <circle cx={528} cy={86} r={4} fill="#10b981" />
          <text x={528} y={102} textAnchor="middle" fontSize={9.5} fill="#10b981" fontWeight={700}>
            {toBanglaDigits(targetS)} m
          </text>

          <g transform={`translate(${bikeX}, 70)`}>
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

          {/* Bar representation of v^2 = u^2 + 2as */}
          <text x={32} y={128} fontSize={10.5} fill="currentColor" opacity={0.8} fontWeight={600}>
            বেগের বর্গ (v²) = শুরুর বর্গ (u²) + দূরত্বের কারণে বৃদ্ধি (2as)
          </text>

          <g transform="translate(32, 138)">
            {/* u^2 base */}
            <rect x={0} y={0} width={uSqW} height={34} rx={6} fill="#2563eb" />
            <text x={uSqW / 2} y={21} textAnchor="middle" fontSize={10} fill="#ffffff" fontWeight={700}>
              u²={toBanglaDigits(uSq)}
            </text>

            {/* +2as dynamic bar */}
            {twoASW > 2 ? (
              <rect
                x={uSqW + 4}
                y={0}
                width={twoASW}
                height={34}
                rx={6}
                fill="#10b981"
              />
            ) : null}
            {twoASW > 52 ? (
              <text
                x={uSqW + 4 + twoASW / 2}
                y={21}
                textAnchor="middle"
                fontSize={10}
                fill="#ffffff"
                fontWeight={700}
              >
                +2as = {toBanglaDigits(twoAS.toFixed(0))}
              </text>
            ) : null}
          </g>

          {/* Live equation readout */}
          <text
            x={300}
            y={206}
            textAnchor="middle"
            fontSize={12}
            fill="currentColor"
            fontWeight={700}
          >
            v² = {toBanglaDigits(uSq)} + 2×{toBanglaDigits(a)}×{toBanglaDigits(curS.toFixed(0))} ={" "}
            {toBanglaDigits(vSq.toFixed(0))}  ⇒  v = √{toBanglaDigits(vSq.toFixed(0))} ={" "}
            {toBanglaDigits(curV.toFixed(1))} m/s
          </text>
        </svg>

        {/* Interactive u, a, s sliders */}
        <div className="grid gap-3 rounded-xl border border-border bg-surface-muted/40 p-3.5 sm:grid-cols-3">
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">আদিবেগ (u)</span>
              <span className="font-mono text-accent">{toBanglaDigits(u)} m/s</span>
            </div>
            <input
              type="range"
              min={2}
              max={12}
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
          <div>
            <div className="mb-1 flex justify-between text-xs">
              <span className="font-medium text-foreground">দূরত্ব (s)</span>
              <span className="font-mono text-amber-600 dark:text-amber-400">
                {toBanglaDigits(targetS)} m
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={100}
              step={10}
              value={targetS}
              onChange={(e) => setTargetS(Number(e.target.value))}
              aria-label="দূরত্ব s"
              className="w-full accent-amber-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
