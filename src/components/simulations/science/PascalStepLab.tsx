"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";

gsap.registerPlugin(useGSAP);

type PascalStep = "create-pressure" | "transmit-pressure" | "multiply-force";

export function PascalStepLab({ step }: { step: PascalStep }) {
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
        repeatDelay: 1.3,
        onRepeat: () => {
          proxy.p = 0;
          setProg(0);
        },
      });

      tl.to(proxy, {
        p: 1,
        duration: 2.8,
        ease: "power1.inOut",
        onUpdate: () => setProg(proxy.p),
      });

      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [step], revertOnUpdate: true }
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

  const meta =
    step === "create-pressure"
      ? {
          badge: "GSAP অ্যানিমেশন · ধাপ ১",
          title: "সরু পিস্টনে বল (F₁) দিলে প্রতি একক ক্ষেত্রফলে চাপ (P = F₁ / A₁) তৈরি হয়",
        }
      : step === "transmit-pressure"
      ? {
          badge: "GSAP অ্যানিমেশন · ধাপ ২",
          title: "আবদ্ধ তরলের সব দিকে ও মোটা পিস্টনের নিচে ঠিক একই চাপ P পৌঁছে যায়",
        }
      : {
          badge: "GSAP অ্যানিমেশন · ধাপ ৩",
          title: "মোটা পিস্টনের বড় ক্ষেত্রফলে অনেকগুলো সমান চাপ যোগ হয়ে বিশাল বল (F₂) হয়",
        };

  return (
    <div
      ref={containerRef}
      className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            {meta.badge}
          </span>
          <h4 className="text-sm font-bold text-foreground">{meta.title}</h4>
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

      <div className="p-4">
        {step === "create-pressure" ? (
          <svg
            viewBox="0 0 560 175"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="সরু পিস্টনে চাপ তৈরির অ্যানিমেশন"
          >
            {/* Narrow cylinder */}
            <rect
              x={210}
              y={84 + prog * 18}
              width={60}
              height={76 - prog * 18}
              fill="#0284c7"
              fillOpacity={0.22}
            />
            <path
              d="M 210 42 L 210 160 L 270 160 L 270 42"
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.5}
              strokeWidth={2.2}
            />
            {/* Piston */}
            <g transform={`translate(212, ${70 + prog * 18})`}>
              <rect width={56} height={14} rx={3} fill="#475569" />
              <rect x={24} y={-28} width={8} height={28} fill="#64748b" />
              <line x1={28} y1={-56} x2={28} y2={-32} stroke="#e11d48" strokeWidth={3} />
              <polygon points="23,-35 33,-35 28,-27" fill="#e11d48" />
              <text x={28} y={-60} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
                বল F₁
              </text>
            </g>
            {/* Pressure pulse inside liquid */}
            <circle
              cx={240}
              cy={125}
              r={8 + prog * 18}
              fill="#0284c7"
              fillOpacity={0.35 * (1 - prog * 0.5)}
              stroke="#0284c7"
              strokeWidth={1.8}
            />
            <text x={310} y={108} fontSize={10.5} fontWeight="bold" fill="#0284c7">
              তৈরি হওয়া চাপ P = F₁ / A₁
            </text>
            <text x={310} y={126} fontSize={9.2} fill="currentColor" opacity={0.8}>
              সরু ক্ষেত্রফল A₁-এর নিচে চাপ ঘনীভূত হচ্ছে
            </text>
          </svg>
        ) : step === "transmit-pressure" ? (
          <svg
            viewBox="0 0 560 175"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="আবদ্ধ তরলে চাপ সমানভাবে সঞ্চালনের অ্যানিমেশন"
          >
            {/* U-tube fluid */}
            <path
              d="M 105 74 L 105 152 L 455 152 L 455 86 L 340 86 L 340 122 L 150 122 L 150 74 Z"
              fill="#0284c7"
              fillOpacity={0.22}
            />
            <path
              d="M 105 42 L 105 152 L 455 152 L 455 42"
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.5}
              strokeWidth={2.2}
            />
            <path
              d="M 150 42 L 150 122 L 340 122 L 340 42"
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.5}
              strokeWidth={2.2}
            />
            {/* Pistons */}
            <rect x={107} y={62} width={41} height={12} rx={2} fill="#475569" />
            <rect x={342} y={74} width={111} height={12} rx={2} fill="#475569" />

            {/* Moving pressure packet */}
            <circle
              cx={128 + prog * 270}
              cy={prog < 0.2 ? 90 + prog * 235 : prog > 0.8 ? 137 - (prog - 0.8) * 180 : 137}
              r={6}
              fill="#0284c7"
            />
            {/* Equal P labels */}
            <text x={128} y={108} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              P
            </text>
            <text x={245} y={141} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              P (একটুও কমেনি!)
            </text>
            <text x={397} y={110} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              P (একই চাপ)
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 560 185"
            className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
            role="img"
            aria-label="মোটা পিস্টনে অনেকগুলো সমান চাপ যোগ হয়ে বিশাল বল তৈরির অ্যানিমেশন"
          >
            {/* Left small unit */}
            <text x={125} y={24} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#e11d48">
              সরু পিস্টন (১টি একক ক্ষেত্রফল)
            </text>
            <rect x={100} y={78} width={50} height={14} rx={3} fill="#475569" />
            <line x1={125} y1={42} x2={125} y2={70} stroke="#e11d48" strokeWidth={3} />
            <polygon points="120,67 130,67 125,75" fill="#e11d48" />
            <text x={125} y={112} textAnchor="middle" fontSize={9.5} fontWeight="bold" fill="#0284c7">
              চাপ = P
            </text>

            {/* Equals / Arrow */}
            <text x={225} y={88} textAnchor="middle" fontSize={16} fontWeight="bold" fill="currentColor">
              →
            </text>

            {/* Right wide piston (5 unit areas) */}
            <text x={390} y={24} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#10b981">
              মোটা পিস্টন (৫টি একক ক্ষেত্রফল)
            </text>
            <rect
              x={275}
              y={78 - prog * 14}
              width={230}
              height={14}
              rx={3}
              fill="#475569"
            />
            {/* 5 equal upward pressure arrows pushing from below */}
            {[298, 344, 390, 436, 482].map((ax, idx) => (
              <g key={idx} transform={`translate(0, ${-prog * 14})`}>
                <line x1={ax} y1={132} x2={ax} y2={98} stroke="#10b981" strokeWidth={2.6} />
                <polygon points={`${ax - 4},101 ${ax + 4},101 ${ax},93`} fill="#10b981" />
                <text x={ax} y={146} textAnchor="middle" fontSize={8.5} fontWeight="bold" fill="#0284c7">
                  P
                </text>
              </g>
            ))}
            <text x={390} y={168} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#10b981">
              মোট বল F₂ = ৫ × F₁ (ক্ষেত্রফল যত গুণ, বলও তত গুণ!)
            </text>
          </svg>
        )}
      </div>
    </div>
  );
}
