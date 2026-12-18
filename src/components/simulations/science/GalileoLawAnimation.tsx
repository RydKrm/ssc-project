"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const G = 9.8;

interface GalileoLawAnimationProps {
  law?: 1 | 2 | 3 | "1" | "2" | "3";
}

const META: Record<
  1 | 2 | 3,
  { badge: string; title: string; subtitle: string }
> = {
  1: {
    badge: "১ম সূত্র · সমান সময়ে সমান পথ",
    title: "শূন্যস্থানে ভারী পাথর ও হালকা পালকের পতন",
    subtitle: "বাতাসের বাধা না থাকলে ভর ভিন্ন হলেও উভয় বস্তু প্রতি মুহূর্তে সমান উচ্চতায় থাকে।",
  },
  2: {
    badge: "২য় সূত্র · v ∝ t",
    title: "সময়ের সাথে সাথে বেগ সমানুপাতে বাড়ে (১ : ২ : ৩)",
    subtitle: "১ সেকেন্ডে ৯.৮ m/s, ২ সেকেন্ডে দ্বিগুণ (১৯.৬ m/s) এবং ৩ সেকেন্ডে তিনগুণ (২৯.৪ m/s)।",
  },
  3: {
    badge: "৩য় সূত্র · h ∝ t²",
    title: "অতিক্রান্ত দূরত্ব সময়ের বর্গের সমানুপাতিক (১ : ৪ : ৯)",
    subtitle: "১ সেকেন্ডে ৪.৯ m, ২ সেকেন্ডে ৪ গুণ (১৯.৬ m) এবং ৩ সেকেন্ডে ৯ গুণ (৪৪.১ m)।",
  },
};

export function GalileoLawAnimation({ law = 1 }: GalileoLawAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const normalizedLaw: 1 | 2 | 3 =
    Number(law) === 2 ? 2 : Number(law) === 3 ? 3 : 1;

  const [hasAir, setHasAir] = useState(false); // Law 1 defaults to vacuum
  const [tNow, setTNow] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const maxT = normalizedLaw === 1 ? 2.0 : 3.0;
  const meta = META[normalizedLaw];

  useGSAP(
    () => {
      const proxy = { t: 0 };
      setTNow(0);
      setIsPlaying(true);

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.25,
        onRepeat: () => {
          proxy.t = 0;
          setTNow(0);
        },
      });

      tl.to(proxy, {
        t: maxT,
        duration: normalizedLaw === 1 ? 2.6 : 3.8,
        ease: "none",
        onUpdate: () => setTNow(proxy.t),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [normalizedLaw, hasAir, maxT], revertOnUpdate: true }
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
    const tl = tlRef.current;
    if (!tl) return;
    setTNow(0);
    tl.restart();
    setIsPlaying(true);
  }

  // Law 1 math
  const tubeTop = 36;
  const tubeBot = 198;
  const maxH1 = 0.5 * G * 2 * 2; // 19.6m
  const stoneFrac = Math.min(1, (0.5 * G * tNow * tNow) / maxH1);
  const stoneY = tubeTop + stoneFrac * (tubeBot - tubeTop);
  const featherFrac = hasAir ? Math.min(1, tNow / (2.0 * 1.45)) : stoneFrac;
  const featherY = tubeTop + featherFrac * (tubeBot - tubeTop);
  const swayX = hasAir && featherFrac < 0.99 ? Math.sin(tNow * 6) * 7 : 0;

  // Law 2 & 3 math
  const curV = G * tNow;
  const curH = 0.5 * G * tNow * tNow;
  const maxH3 = 0.5 * G * 3 * 3; // 44.1m
  const dropTop = 26;
  const dropBot = 196;
  const toDropY = (h: number) => dropTop + (h / maxH3) * (dropBot - dropTop);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            {meta.badge}
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            {meta.title}
          </h4>
          <p className="text-xs text-muted">{meta.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-semibold text-accent">
            t = {toBanglaDigits(tNow.toFixed(1))}s
            {normalizedLaw === 2
              ? ` · v = ${toBanglaDigits(curV.toFixed(1))} m/s`
              : normalizedLaw === 3
                ? ` · h = ${toBanglaDigits(curH.toFixed(1))} m`
                : ""}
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

      {/* Body */}
      <div className="space-y-3 p-4">
        {normalizedLaw === 1 ? (
          <>
            <div className="flex justify-end">
              <div className="inline-flex rounded-xl border border-border bg-surface-muted/60 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setHasAir(false)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 font-medium transition-colors",
                    !hasAir
                      ? "bg-emerald-600 text-white"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  শূন্যস্থান (বিনা বাধায়)
                </button>
                <button
                  type="button"
                  onClick={() => setHasAir(true)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 font-medium transition-colors",
                    hasAir
                      ? "bg-amber-500 text-white"
                      : "text-muted hover:text-foreground"
                  )}
                >
                  বাতাস আছে
                </button>
              </div>
            </div>

            <svg
              viewBox="0 0 600 225"
              className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
              role="img"
              aria-label="গ্যালিলিওর ১ম সূত্র: সমান সময়ে সমান পথ"
            >
              {/* Tubes */}
              <rect x={150} y={24} width={86} height={186} rx={12} fill="none" stroke="currentColor" strokeOpacity={0.3} strokeWidth={2} />
              <text x={193} y={16} textAnchor="middle" fontSize={10} fill="currentColor" fontWeight={700}>
                পাথর (৫ kg)
              </text>

              <rect x={364} y={24} width={86} height={186} rx={12} fill="none" stroke="currentColor" strokeOpacity={0.3} strokeWidth={2} />
              <text x={407} y={16} textAnchor="middle" fontSize={10} fill="currentColor" fontWeight={700}>
                পালক (০.০১ kg)
              </text>

              {/* Alignment line in vacuum */}
              {!hasAir ? (
                <line
                  x1={193}
                  y1={stoneY}
                  x2={407}
                  y2={featherY}
                  stroke="#10b981"
                  strokeWidth={1.75}
                  strokeDasharray="4 3"
                />
              ) : null}

              <circle cx={193} cy={stoneY} r={10} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />

              <g transform={`translate(${407 + swayX}, ${featherY}) rotate(-20)`}>
                <path
                  d="M -10 2 Q 0 -10 12 -4 Q 4 6 -10 2 Z"
                  fill="#10b981"
                  fillOpacity={0.85}
                  stroke="#059669"
                  strokeWidth={1.2}
                />
                <line x1={-12} y1={4} x2={10} y2={-4} stroke="#ffffff" strokeWidth={1.2} />
              </g>

              <text
                x={300}
                y={220}
                textAnchor="middle"
                fontSize={10.5}
                fill={hasAir ? "#d97706" : "#059669"}
                fontWeight={700}
              >
                {hasAir
                  ? "বাতাসের বাধার কারণে পালকটি দেরিতে পড়ছে"
                  : "সমান সময়ে উভয় বস্তুই ঠিক একই দূরত্ব অতিক্রম করছে!"}
              </text>
            </svg>
          </>
        ) : normalizedLaw === 2 ? (
          <svg
            viewBox="0 0 600 225"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="গ্যালিলিওর ২য় সূত্র: v সমানুপাতিক t"
          >
            {/* Drop track */}
            <line x1={82} y1={dropTop} x2={82} y2={dropBot} stroke="currentColor" strokeOpacity={0.3} strokeWidth={2} />
            <circle cx={82} cy={toDropY(curH)} r={8.5} fill="#2563eb" stroke="#ffffff" strokeWidth={2} />
            <text x={82} y={214} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.75}>
              পড়ন্ত বস্তু
            </text>

            {/* Velocity bars for t = 1s, 2s, 3s */}
            <text x={155} y={26} fontSize={10.5} fill="currentColor" fontWeight={700}>
              প্রতি সেকেন্ডে প্রাপ্ত বেগ (v = g·t) → অনুপাত ১ : ২ : ৩
            </text>
            {[1, 2, 3].map((sec) => {
              const rowY = 46 + (sec - 1) * 48;
              const targetV = G * sec; // 9.8, 19.6, 29.4
              const maxBarW = 330;
              const fullW = (sec / 3) * maxBarW;
              const active = tNow >= sec - 0.02;
              const liveFill =
                tNow >= sec
                  ? fullW
                  : tNow > sec - 1
                    ? ((tNow - (sec - 1)) / 1) * (fullW / sec) + ((sec - 1) / 3) * maxBarW
                    : 0;
              const shownW = active ? fullW : Math.min(fullW, liveFill);

              return (
                <g key={sec} transform={`translate(155, ${rowY})`}>
                  <text x={0} y={20} fontSize={10.5} fill="currentColor" fontWeight={700}>
                    t = {toBanglaDigits(sec)}s
                  </text>
                  <rect x={54} y={4} width={maxBarW} height={24} rx={6} fill="currentColor" fillOpacity={0.07} />
                  {shownW > 2 ? (
                    <rect x={54} y={4} width={shownW} height={24} rx={6} fill="#2563eb" fillOpacity={active ? 0.9 : 0.45} />
                  ) : null}
                  <text x={64} y={20} fontSize={10} fill={shownW > 95 ? "#ffffff" : "currentColor"} fontWeight={700}>
                    v = {toBanglaDigits(targetV.toFixed(1))} m/s ({toBanglaDigits(sec)}×)
                  </text>
                </g>
              );
            })}
          </svg>
        ) : (
          <svg
            viewBox="0 0 600 225"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="গ্যালিলিওর ৩য় সূত্র: h সমানুপাতিক t²"
          >
            {/* Drop track */}
            <line x1={82} y1={dropTop} x2={82} y2={dropBot} stroke="currentColor" strokeOpacity={0.3} strokeWidth={2} />
            <circle cx={82} cy={toDropY(curH)} r={8.5} fill="#10b981" stroke="#ffffff" strokeWidth={2} />
            <text x={82} y={214} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.75}>
              পড়ন্ত বস্তু
            </text>

            {/* Distance bars for t = 1s (1x), 2s (4x), 3s (9x) */}
            <text x={155} y={26} fontSize={10.5} fill="currentColor" fontWeight={700}>
              অতিক্রান্ত দূরত্ব (h = ½gt²) → অনুপাত ১ : ৪ : ৯
            </text>
            {[1, 2, 3].map((sec) => {
              const rowY = 46 + (sec - 1) * 48;
              const targetH = 0.5 * G * sec * sec; // 4.9, 19.6, 44.1
              const ratio = sec * sec; // 1, 4, 9
              const maxBarW = 330;
              const fullW = (ratio / 9) * maxBarW;
              const active = tNow >= sec - 0.02;
              const curRatioW = Math.min(fullW, (curH / maxH3) * maxBarW);

              return (
                <g key={sec} transform={`translate(155, ${rowY})`}>
                  <text x={0} y={20} fontSize={10.5} fill="currentColor" fontWeight={700}>
                    t = {toBanglaDigits(sec)}s
                  </text>
                  <rect x={54} y={4} width={maxBarW} height={24} rx={6} fill="currentColor" fillOpacity={0.07} />
                  {curRatioW > 2 ? (
                    <rect
                      x={54}
                      y={4}
                      width={active ? fullW : curRatioW}
                      height={24}
                      rx={6}
                      fill="#10b981"
                      fillOpacity={active ? 0.9 : 0.4}
                    />
                  ) : null}
                  <text x={64} y={20} fontSize={10} fill={active && fullW > 110 ? "#ffffff" : "currentColor"} fontWeight={700}>
                    h = {toBanglaDigits(targetH.toFixed(1))} m ({toBanglaDigits(ratio)}×)
                  </text>
                </g>
              );
            })}
          </svg>
        )}
      </div>
    </div>
  );
}
