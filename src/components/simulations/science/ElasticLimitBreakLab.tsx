"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LimitMode = "elastic" | "plastic" | "break";

export function ElasticLimitBreakLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [mode, setMode] = useState<LimitMode>("plastic");
  const [prog, setProg] = useState(0); // 0..1
  const [isPlaying, setIsPlaying] = useState(true);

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
        duration: 3.4,
        ease: "none",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [mode], revertOnUpdate: true }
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

  // Timeline phases:
  // 0.00..0.45: pulling
  // 0.45..0.60: hold at max pull
  // 0.60..1.00: release
  let stretch = 0;
  let released = false;
  if (prog < 0.45) {
    stretch = prog / 0.45;
  } else if (prog < 0.6) {
    stretch = 1;
  } else {
    released = true;
    const rt = (prog - 0.6) / 0.4;
    if (mode === "elastic") {
      stretch = 1 - rt; // returns completely to 0
    } else if (mode === "plastic") {
      stretch = 1 - rt * 0.35; // permanent ~65% deformation remains!
    } else {
      stretch = 1; // snapped!
    }
  }

  const maxPullPx = mode === "elastic" ? 36 : mode === "plastic" ? 68 : 78;
  const currentShift = stretch * maxPullPx;
  const broken = mode === "break" && prog >= 0.48;
  const slipped = mode === "plastic" && prog >= 0.42;

  const statusText =
    mode === "elastic"
      ? released
        ? "বল সরানো হলো → বন্ধন অটুট থাকায় বস্তু সম্পূর্ণ আগের আকারে ফিরে এসেছে!"
        : "সীমার ভেতরে টানা হচ্ছে → পরমাণুর বন্ধন অটুট আছে।"
      : mode === "plastic"
      ? slipped
        ? released
          ? "বল সরানো হলো → নতুন বন্ধন তৈরি হয়ে যাওয়ায় স্থায়ী বিকৃতি রয়ে গেল!"
          : "সীমা ছাড়িয়েছে! পরমাণুর স্তর পিছলে নতুন প্রতিবেশীর সাথে বন্ধন তৈরি করছে..."
        : "জোরে টানা হচ্ছে → পরমাণুগুলো সীমার বাইরে সরে যাচ্ছে..."
      : broken
      ? "অসহ পীড়ন! রাসায়নিক বন্ধন পুরোপুরি ভেঙে বস্তু ছিঁড়ে গেছে!"
      : "অতিরিক্ত বলে টানা হচ্ছে → বন্ধন ছিঁড়ে যাওয়ার পথে...";

  // 4 atoms: left two fixed/slightly shifted, right two shift more (or snap apart)
  const a1 = 105;
  const a2 = 165 + currentShift * 0.25;
  const a3 = broken ? 245 + currentShift * 0.85 : 225 + currentShift * 0.65;
  const a4 = broken ? 305 + currentShift * 1.05 : 285 + currentShift;

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · স্থিতিস্থাপক সীমা ও ধর্ম নষ্ট হওয়া
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            সীমার বেশি টানলে ভেতরের পরমাণুতে কী ঘটে এবং কেন আগের আকারে ফেরে না?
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

      {/* Mode tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMode("elastic")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            mode === "elastic"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ১. সীমার ভেতরে (আগের আকারে ফেরে)
        </button>
        <button
          type="button"
          onClick={() => setMode("plastic")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            mode === "plastic"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ২. সীমার বাইরে (স্থায়ী বিকৃতি!)
        </button>
        <button
          type="button"
          onClick={() => setMode("break")}
          className={cn(
            "rounded-lg border px-3 py-1 text-xs transition-colors",
            mode === "break"
              ? "border-accent bg-accent/10 font-semibold text-accent"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          ৩. অসহ পীড়ন (ছিঁড়ে যাওয়া)
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div
          className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
            mode === "elastic"
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : mode === "plastic"
              ? "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300"
          }`}
        >
          {statusText}
        </div>

        <svg
          viewBox="0 0 560 175"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="স্থিতিস্থাপক সীমা অতিক্রম করার অ্যানিমেশন"
        >
          {/* Fixed wall */}
          <rect x={44} y={40} width={16} height={95} rx={3} fill="currentColor" opacity={0.35} />
          <line x1={60} y1={88} x2={a1 - 14} y2={88} stroke="currentColor" strokeOpacity={0.5} strokeWidth={3} />

          {/* Initial length marker */}
          <line x1={285} y1={34} x2={285} y2={142} stroke="currentColor" strokeOpacity={0.25} strokeDasharray="4 3" />
          <text x={285} y={26} textAnchor="middle" fontSize={8.5} fill="currentColor" opacity={0.7}>
            আদি শেষ প্রান্ত (L)
          </text>

          {/* Bonds between atoms */}
          <line
            x1={a1 + 14}
            y1={88}
            x2={a2 - 14}
            y2={88}
            stroke={slipped ? "#d97706" : "#0284c7"}
            strokeWidth={3}
          />
          {!broken ? (
            <line
              x1={a2 + 14}
              y1={88}
              x2={a3 - 14}
              y2={88}
              stroke={slipped ? "#d97706" : "#0284c7"}
              strokeWidth={3}
              strokeDasharray={slipped ? "5 3" : undefined}
            />
          ) : (
            <text x={(a2 + a3) / 2} y={76} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
              ✕ বন্ধন ছিন্ন!
            </text>
          )}
          <line
            x1={a3 + 14}
            y1={88}
            x2={a4 - 14}
            y2={88}
            stroke={slipped ? "#d97706" : "#0284c7"}
            strokeWidth={3}
          />

          {/* Atoms */}
          {[a1, a2, a3, a4].map((ax, idx) => (
            <g
              key={idx}
              transform={`translate(${ax}, ${
                slipped && idx >= 2 ? 96 : 88
              })`}
            >
              <circle
                r={14}
                fill={
                  broken && idx >= 2
                    ? "#e11d48"
                    : slipped && idx >= 2
                    ? "#d97706"
                    : "#2563eb"
                }
                fillOpacity={0.22}
                stroke={
                  broken && idx >= 2
                    ? "#e11d48"
                    : slipped && idx >= 2
                    ? "#d97706"
                    : "#2563eb"
                }
                strokeWidth={2}
              />
              <text y={4} textAnchor="middle" fontSize={8.5} fontWeight="bold" fill="currentColor">
                পরমাণু
              </text>
            </g>
          ))}

          {/* Pull arrow when pulling */}
          {!released && !broken ? (
            <g transform={`translate(${a4 + 18}, 88)`}>
              <line x1={0} y1={0} x2={34} y2={0} stroke="#e11d48" strokeWidth={3} />
              <polygon points="31,-5 31,5 40,0" fill="#e11d48" />
              <text x={18} y={-12} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#e11d48">
                টান (F)
              </text>
            </g>
          ) : null}

          <text x={280} y={162} textAnchor="middle" fontSize={9.2} fill="currentColor" opacity={0.8}>
            {mode === "plastic" && slipped
              ? "পরমাণুর স্তর সরে নতুন জায়গায় স্থায়ী বন্ধন গড়েছে — তাই আর আগের জায়গায় ফিরতে পারছে না"
              : mode === "break" && broken
              ? "অসহ ভারে বন্ধন ভেঙে দুটি আলাদা টুকরো হয়ে গেছে"
              : "সীমার ভেতরে থাকলে পরমাণুর বন্ধন অটুট থাকে"}
          </text>
        </svg>
      </div>
    </div>
  );
}
