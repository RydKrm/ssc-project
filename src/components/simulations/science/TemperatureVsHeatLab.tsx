"use client";

import { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function TemperatureVsHeatLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [mode, setMode] = useState<"compare" | "contact">("compare");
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
        repeatDelay: 1.4,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: mode === "compare" ? 3.5 : 5.2,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tl.timeScale(speed);
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [mode], revertOnUpdate: true }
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
    const flowT = mode === "contact" ? prog : 0;
    const cupTemp = Math.round(100 - flowT * 58); // 100°C -> 42°C
    const bucketTemp = Math.round(40 + flowT * 2); // 40°C -> 42°C (huge bucket barely warms!)

    const cupVib = 4.6 - flowT * 2.6;
    const bucketVib = 1.6 + flowT * 0.2;

    // 4 fast molecules in small cup
    const cupAtoms = [0, 1, 2, 3].map((i) => ({
      x: 112 + (i % 2) * 32 + Math.sin(prog * 70 + i * 1.4) * cupVib,
      y: 102 + Math.floor(i / 2) * 24 + Math.cos(prog * 70 + i * 1.8) * cupVib,
    }));

    // 18 slower molecules in large bucket
    const bucketAtoms = [];
    for (let i = 0; i < 18; i++) {
      const col = i % 6;
      const row = Math.floor(i / 6);
      bucketAtoms.push({
        x: 312 + col * 32 + Math.sin(prog * 45 + i * 1.1) * bucketVib,
        y: 84 + row * 24 + Math.cos(prog * 45 + i * 1.5) * bucketVib,
      });
    }

    return { cupTemp, bucketTemp, cupAtoms, bucketAtoms, flowT };
  }, [mode, prog]);

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · তাপ বনাম তাপমাত্রা
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            এক কাপ ফুটন্ত চা (১০০°C) বনাম এক বালতি কুসুম গরম পানি (৪০°C)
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

      {/* Mode Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMode("compare")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            mode === "compare"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. গড় গতি (তাপমাত্রা) বনাম মোট শক্তি (তাপ)
        </button>
        <button
          type="button"
          onClick={() => setMode("contact")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            mode === "contact"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. সংস্পর্শে আনলে তাপ কোন দিকে যায়?
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs font-semibold text-foreground">
          {mode === "compare"
            ? "চায়ের কাপে অণুর গড় গতি (তাপমাত্রা = ১০০°C) বেশি, কিন্তু বালতিতে অনেক বেশি অণু থাকায় মোট তাপ শক্তি বেশি!"
            : "সংস্পর্শে আনলে মোট তাপ বালতিতে বেশি হলেও তাপ প্রবাহিত হচ্ছে বেশি তাপমাত্রার কাপ (১০০°C) থেকে কম তাপমাত্রার বালতিতে (৪০°C)!"}
        </div>

        <svg
          viewBox="0 0 560 190"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="তাপ ও তাপমাত্রার পার্থক্যের অ্যানিমেশন"
        >
          {/* Small Hot Cup */}
          <rect x={84} y={76} width={88} height={76} rx={8} fill="#e11d48" fillOpacity={0.14} stroke="#e11d48" strokeWidth={2} />
          <text x={128} y={48} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
            ছোট চায়ের কাপ
          </text>
          <text x={128} y={64} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#e11d48">
            {toBanglaDigits(state.cupTemp)}°C
          </text>
          {state.cupAtoms.map((a, idx) => (
            <circle key={idx} cx={a.x} cy={a.y} r={5.2} fill="#e11d48" />
          ))}
          <text x={128} y={170} textAnchor="middle" fontSize={8.8} fill="currentColor" opacity={0.8}>
            অণু কম, কিন্তু প্রচণ্ড দ্রুত!
          </text>

          {/* Heat flow arrow in contact mode */}
          {mode === "contact" ? (
            <g>
              <line x1={184} y1={114} x2={272} y2={114} stroke="#f97316" strokeWidth={3} />
              <polygon points="268,109 268,119 278,114" fill="#f97316" />
              <text x={230} y={102} textAnchor="middle" fontSize={9.2} fontWeight="bold" fill="#ea580c">
                তাপ প্রবাহ →
              </text>
            </g>
          ) : (
            <text x={230} y={118} textAnchor="middle" fontSize={11} fontWeight="bold" fill="currentColor" opacity={0.55}>
              বনাম
            </text>
          )}

          {/* Large Warm Bucket */}
          <rect x={288} y={56} width={210} height={96} rx={10} fill="#0284c7" fillOpacity={0.14} stroke="#0284c7" strokeWidth={2} />
          <text x={393} y={34} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#0284c7">
            বড় পানির বালতি (অনেক বেশি পানি)
          </text>
          <text x={393} y={49} textAnchor="middle" fontSize={10.5} fontWeight="bold" fill="#0284c7">
            {toBanglaDigits(state.bucketTemp)}°C
          </text>
          {state.bucketAtoms.map((a, idx) => (
            <circle key={idx} cx={a.x} cy={a.y} r={4.8} fill="#0284c7" />
          ))}
          <text x={393} y={170} textAnchor="middle" fontSize={8.8} fill="currentColor" opacity={0.8}>
            অণু অনেক বেশি → মোট তাপ শক্তি বেশি!
          </text>
        </svg>
      </div>
    </div>
  );
}
