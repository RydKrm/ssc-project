"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Play, Pause, RotateCcw, ChevronRight } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function ChainReactionAnimation() {
  const [gen, setGen] = useState(0);
  const [playing, setPlaying] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const countThisGen = Math.pow(3, gen); // 1, 3, 9, 27
  const totalFissions = (Math.pow(3, gen + 1) - 1) / 2; // 1, 4, 13, 40

  useEffect(() => {
    if (!playing) return;
    if (gen >= 3) {
      const stopId = window.setTimeout(() => setPlaying(false), 0);
      return () => window.clearTimeout(stopId);
    }
    const timerId = window.setTimeout(() => {
      setGen((g) => Math.min(3, g + 1));
    }, 1050);
    return () => window.clearTimeout(timerId);
  }, [playing, gen]);

  useGSAP(
    () => {
      if (gen === 0) {
        gsap.fromTo(
          ".cr-n0",
          { x: -14, opacity: 1 },
          { x: 4, opacity: 1, duration: 0.75, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
      } else if (gen === 1) {
        gsap.fromTo(
          ".cr-g1-link",
          { opacity: 0 },
          { opacity: 1, duration: 0.4, stagger: 0.08 }
        );
        gsap.fromTo(
          ".cr-g1-node",
          { opacity: 0 },
          { opacity: 1, duration: 0.35, stagger: 0.08, ease: "power2.out" }
        );
      } else if (gen === 2) {
        gsap.fromTo(
          ".cr-g2-link",
          { opacity: 0 },
          { opacity: 1, duration: 0.3, stagger: 0.03 }
        );
        gsap.fromTo(
          ".cr-g2-node",
          { opacity: 0 },
          { opacity: 1, duration: 0.28, stagger: 0.03 }
        );
      } else if (gen === 3) {
        gsap.fromTo(
          ".cr-g3-link",
          { opacity: 0 },
          { opacity: 0.85, duration: 0.25, stagger: 0.012 }
        );
        gsap.fromTo(
          ".cr-g3-node",
          { opacity: 0 },
          { opacity: 1, duration: 0.25, stagger: 0.012 }
        );
      }
    },
    { scope: stageRef, dependencies: [gen], revertOnUpdate: true }
  );

  const handlePlayToggle = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (gen >= 3) {
      setGen(0);
    }
    setPlaying(true);
  };

  return (
    <div ref={stageRef} className="my-6 rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-accent uppercase">
            GSAP অ্যানিমেশন · নিউক্লিয়ার চেইন বিক্রিয়া
          </div>
          <div className="text-sm font-bold text-foreground sm:text-base">
            একটি সামান্য নিউট্রন থেকে চেইন বিক্রিয়া কীভাবে ছড়িয়ে পড়ে?
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-accent/90"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "থামাও" : gen >= 3 ? "আবার চালাও" : "চালাও"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setGen((g) => (g < 3 ? g + 1 : 3));
            }}
            disabled={gen >= 3}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-accent/40 disabled:cursor-not-allowed disabled:opacity-45"
          >
            পরের ধাপ
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setGen(0);
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted hover:text-foreground"
            aria-label="রিসেট"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl bg-surface-muted px-3 py-2 text-xs font-semibold text-foreground">
        <span>
          ধাপ: <span className="text-accent">{toBanglaDigits(gen + 1)} / ৪</span>
        </span>
        <span>
          এই ধাপে ভাঙা নিউক্লিয়াস: <span className="text-amber-600 dark:text-amber-400">{toBanglaDigits(countThisGen)}টি</span>
        </span>
        <span>
          মোট ফিশন: <span className="text-accent">{toBanglaDigits(totalFissions)}টি</span>
        </span>
        <span className="text-muted">ধারা: ১ → ৩ → ৯ → ২৭ ...</span>
      </div>

      <div className="overflow-hidden rounded-xl bg-slate-950 p-2 sm:p-3">
        <svg viewBox="0 0 470 220" className="w-full" role="img" aria-label="একটি নিউট্রন থেকে ১→৩→৯→২৭ আকারে চেইন বিক্রিয়ার বিস্তার">
          {/* Gen 0: single neutron hitting 1st U-235 */}
          <g className="cr-n0">
            <circle cx="24" cy="110" r="6.5" fill="#cbd5e1" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="24" y="95" textAnchor="middle" fill="#7dd3fc" fontSize="8.2" fontWeight="700">¹n</text>
            <line x1="30" y1="110" x2="58" y2="110" stroke="#38bdf8" strokeWidth="1.8" />
          </g>

          <g className="cr-u0">
            <circle cx="74" cy="110" r="15" fill="#f59e0b" stroke="#fde047" strokeWidth="2" />
            <text x="74" y="113" textAnchor="middle" fill="#0f172a" fontSize="7.4" fontWeight="800">U-235</text>
          </g>
          <text x="74" y="140" textAnchor="middle" fill="#fde68a" fontSize="8" fontWeight="700">১টি</text>

          {/* Gen 1: 3 neutrons -> 3 U-235 */}
          {gen >= 1 &&
            [44, 110, 176].map((y, idx) => (
              <g key={`g1-${idx}`}>
                <line className="cr-g1-link" x1="89" y1="110" x2="170" y2={y} stroke="#fbbf24" strokeWidth="1.6" strokeDasharray="3 2" />
                <circle className="cr-g1-link" cx="128" cy={110 + (y - 110) * 0.48} r="3.5" fill="#7dd3fc" />
                <g className="cr-g1-node">
                  <circle cx="184" cy={y} r="13.5" fill="#ea580c" stroke="#fde047" strokeWidth="1.7" />
                  <text x="184" y={y + 3} textAnchor="middle" fill="#fff7ed" fontSize="6.8" fontWeight="800">U-235</text>
                </g>
              </g>
            ))}
          {gen >= 1 && (
            <text x="184" y="206" textAnchor="middle" fill="#fdba74" fontSize="8.2" fontWeight="700">৩টি</text>
          )}

          {/* Gen 2: 9 neutrons -> 9 U-235 */}
          {gen >= 2 &&
            [44, 110, 176].map((parentY, pIdx) =>
              [-22, 0, 22].map((dy, cIdx) => {
                const y = parentY + dy;
                return (
                  <g key={`g2-${pIdx}-${cIdx}`}>
                    <line className="cr-g2-link" x1="197" y1={parentY} x2="294" y2={y} stroke="#fb923c" strokeWidth="1.15" />
                    <circle className="cr-g2-node" cx="302" cy={y} r="8.2" fill="#dc2626" stroke="#fecaca" strokeWidth="1.1" />
                  </g>
                );
              })
            )}
          {gen >= 2 && (
            <text x="302" y="206" textAnchor="middle" fill="#fca5a5" fontSize="8.2" fontWeight="700">৯টি</text>
          )}

          {/* Gen 3: 27 neutrons -> 27 U-235 */}
          {gen >= 3 &&
            Array.from({ length: 27 }).map((_, idx) => {
              const y = 14 + idx * 7.1;
              const parentY = 22 + Math.floor(idx / 3) * 22;
              return (
                <g key={`g3-${idx}`}>
                  <line className="cr-g3-link" x1="310" y1={parentY} x2="404" y2={y} stroke="#ef4444" strokeWidth="0.75" />
                  <circle className="cr-g3-node" cx="410" cy={y} r="3.4" fill="#fde047" />
                </g>
              );
            })}
          {gen >= 3 && (
            <>
              <text x="410" y="213" textAnchor="middle" fill="#fef08a" fontSize="8.2" fontWeight="700">২৭টি</text>
              <text x="444" y="106" textAnchor="middle" fill="#fde047" fontSize="8.5" fontWeight="800">→ ৮১</text>
              <text x="444" y="119" textAnchor="middle" fill="#fca5a5" fontSize="8.2" fontWeight="700">→ ২৪৩...</text>
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
