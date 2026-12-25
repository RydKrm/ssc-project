"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

export function RutherfordLimitationAnimation() {
  const [progress, setProgress] = useState(0); // 0..100 spiral fall into nucleus
  const [isPlaying, setIsPlaying] = useState(true);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const loop = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      setProgress((prev) => (prev >= 100 ? 0 : Math.min(100, prev + dt * 22)));
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const t = progress / 100;
  const maxR = 88;
  const r = Math.max(12, maxR * (1 - t * 0.88));
  const angle = t * Math.PI * 8.5;
  const ex = 235 + Math.cos(angle) * r;
  const ey = 110 + Math.sin(angle) * r * 0.86;
  const crashed = progress >= 95;

  // Build faint spiral path preview
  const spiralPts = Array.from({ length: 120 }, (_, i) => {
    const s = i / 119;
    const sr = Math.max(12, maxR * (1 - s * 0.88));
    const sa = s * Math.PI * 8.5;
    return `${(235 + Math.cos(sa) * sr).toFixed(1)},${(110 + Math.sin(sa) * sr * 0.86).toFixed(1)}`;
  }).join(" ");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-rose-500/35 bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-rose-500/6 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-rose-600 dark:text-rose-400">
            স্বাভাবিক অ্যানিমেশন · রাদারফোর্ড মডেলের সবচেয়ে বড় সীমাবদ্ধতা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            ম্যাক্সওয়েলের তত্ত্ব অনুযায়ী ইলেকট্রন শক্তি হারিয়ে নিউক্লিয়াসে পড়ে যাওয়ার কথা!
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setProgress(0);
              setIsPlaying(true);
            }}
            aria-label="আবার দেখান"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 470 220"
            className="h-auto w-full"
            role="img"
            aria-label="ম্যাক্সওয়েলের তত্ত্ব অনুযায়ী ঘূর্ণায়মান ইলেকট্রন শক্তি বিকিরণ করতে করতে সর্পিল পথে নিউক্লিয়াসে আছড়ে পড়ছে"
          >
            <text x="235" y="24" textAnchor="middle" fill="#fecdd3" fontSize="11.4" fontWeight="700">
              {crashed
                ? "পরমাণু ধ্বংস হওয়ার কথা! কিন্তু বাস্তবে তা হয় না!"
                : "ইলেকট্রন ক্রমাগত শক্তি হারাচ্ছে → কক্ষপথ ছোট হয়ে সর্পিল পতন!"}
            </text>

            {/* Spiral track */}
            <polyline
              points={spiralPts}
              fill="none"
              stroke="#fb7185"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              opacity="0.5"
            />

            {/* Radiating energy ripples */}
            <circle
              cx={ex}
              cy={ey}
              r={12 + (progress % 20) * 1.1}
              fill="none"
              stroke="#fde047"
              strokeWidth="1.6"
              opacity={Math.max(0.08, 1 - (progress % 20) / 20)}
            />

            {/* Nucleus */}
            <circle cx="235" cy="110" r={crashed ? 22 : 13} fill="#ef4444" fillOpacity={crashed ? 0.45 : 0.22} />
            <circle cx="235" cy="110" r="10" fill="#ef4444" stroke="#fecaca" strokeWidth="1.5" />
            <text x="235" y="113.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="900">
              +
            </text>

            {/* Spiraling electron */}
            <circle cx={ex} cy={ey} r="7" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.4" />
            <text x={ex} y={ey + 3.2} textAnchor="middle" fill="#0c4a6e" fontSize="9.5" fontWeight="900">
              −
            </text>

            {/* Bottom note */}
            <text x="235" y="206" textAnchor="middle" fill="#fde68a" fontSize="10" fontWeight="700">
              ম্যাক্সওয়েলের তত্ত্ব মতে মাত্র ~১০⁻¹¹ সেকেন্ডে ইলেকট্রন নিউক্লিয়াসে পড়ে যাওয়ার কথা!
            </text>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          কিন্তু বাস্তবে আমাদের চারপাশের সব পরমাণু শত শত কোটি বছর ধরে স্থায়ী! রাদারফোর্ড এই বড় রহস্যের সমাধান দিতে পারেননি — পরবর্তীতে <strong>নীলস বোর</strong> এর দারুণ সমাধান দেন।
        </p>
      </div>
    </div>
  );
}
