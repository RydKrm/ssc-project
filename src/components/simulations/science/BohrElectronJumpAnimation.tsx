"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type JumpMode = "absorb" | "emit-red" | "emit-cyan";

const JUMP_META: Record<
  JumpMode,
  {
    tab: string;
    heading: string;
    fromR: number;
    toR: number;
    photonColor: string;
    isEmit: boolean;
    desc: string;
  }
> = {
  absorb: {
    tab: "শোষণ: n=১ → n=২",
    heading: "বাইরে থেকে শক্তি শোষণ করলে ইলেকট্রন ওপরের শক্তিস্তরে লাফ দেয়!",
    fromR: 46,
    toR: 78,
    photonColor: "#fbbf24",
    isEmit: false,
    desc: "নিম্ন শক্তিস্তর (K) থেকে উচ্চ শক্তিস্তরে (L) যেতে ইলেকট্রন ঠিক দুই স্তরের শক্তির পার্থক্যের সমান ফোটন শোষণ করে!",
  },
  "emit-red": {
    tab: "বিকিরণ: n=৩ → n=২ (লাল)",
    heading: "ওপরের স্তর থেকে নিচে নামলে নির্দিষ্ট রঙের আলো (ফোটন) নির্গত হয়!",
    fromR: 106,
    toR: 78,
    photonColor: "#ef4444",
    isEmit: true,
    desc: "n=৩ থেকে n=২ স্তরে নামার সময় যে শক্তি ছাড়ে, তার তরঙ্গদৈর্ঘ্য পড়ে লাল আলোর ভেতর — এ থেকেই জন্ম হয় হাইড্রোজেনের লাল রেখা বর্ণালির!",
  },
  "emit-cyan": {
    tab: "বিকিরণ: n=৪ → n=২ (সবুজ-নীল)",
    heading: "বেশি উঁচু থেকে নামলে বেশি শক্তির সবুজ-নীল আলো বের হয়!",
    fromR: 106,
    toR: 46,
    photonColor: "#22d3ee",
    isEmit: true,
    desc: "দুই স্তরের পার্থক্য যত বড়, নির্গত ফোটনের শক্তিও তত বেশি এবং আলোর রঙও তত বেশি শক্তির দিকে (সবুজ-নীল / বেগুনি) সরে যায়!",
  },
};

export function BohrElectronJumpAnimation() {
  const [mode, setMode] = useState<JumpMode>("emit-red");
  const [phase, setPhase] = useState(0); // 0..1 repeating jump cycle
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
    const loop = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      setPhase((p) => (p + dt * 0.34) % 1);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const meta = JUMP_META[mode];
  const angle = phase * Math.PI * 2;

  // Smooth jump transition occurs between phase 0.35 and 0.58
  const jumpT = Math.max(0, Math.min(1, (phase - 0.35) / 0.23));
  const currentR = meta.fromR + (meta.toR - meta.fromR) * jumpT;
  const ex = 235 + Math.cos(angle) * currentR;
  const ey = 114 + Math.sin(angle) * currentR * 0.85;

  // Photon wave position:
  // Absorption: flies in toward electron during phase 0.08..0.35
  // Emission: flies outward away from electron during phase 0.52..0.92
  const showPhoton = meta.isEmit
    ? phase >= 0.5 && phase <= 0.96
    : phase >= 0.05 && phase <= 0.38;

  let px = 235;
  let py = 114;
  if (meta.isEmit) {
    const pt = (phase - 0.5) / 0.46;
    px = 235 + currentR * 0.7 + pt * 140;
    py = 82 - pt * 44;
  } else {
    const pt = (phase - 0.05) / 0.33;
    px = 398 - pt * 122;
    py = 46 + pt * 52;
  }

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            স্বীকার্য (c) · শক্তির শোষণ ও বিকিরণ (কোয়ান্টাম লাফ)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {meta.heading}
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setPhase(0)}
          aria-label="আবার দেখান"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Mode buttons */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {(Object.keys(JUMP_META) as JumpMode[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setMode(k);
              setPhase(0);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
              mode === k
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {JUMP_META[k].tab}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg viewBox="0 0 470 228" className="h-auto w-full" role="img" aria-label="বোর পরমাণু মডেলে ইলেকট্রনের শক্তি শোষণ ও বিকিরণ করে কক্ষপথ পরিবর্তনের অ্যানিমেশন">
            {/* Three stationary energy levels */}
            {[
              { r: 46, c: "#38bdf8", l: "n=১ (K)" },
              { r: 78, c: "#34d399", l: "n=২ (L)" },
              { r: 106, c: "#c084fc", l: "n=৩ (M)" },
            ].map((s) => (
              <g key={s.l}>
                <ellipse
                  cx="235"
                  cy="114"
                  rx={s.r}
                  ry={s.r * 0.85}
                  fill="none"
                  stroke={s.c}
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                  opacity="0.72"
                />
                <text x={235 - s.r - 6} y="117" textAnchor="end" fill={s.c} fontSize="8.8" fontWeight="700">
                  {s.l}
                </text>
              </g>
            ))}

            {/* Nucleus */}
            <circle cx="235" cy="114" r="15" fill="#ef4444" fillOpacity="0.24" />
            <circle cx="235" cy="114" r="10" fill="#ef4444" stroke="#fecaca" strokeWidth="1.4" />
            <text x="235" y="117.5" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="900">+</text>

            {/* Jumping electron */}
            <circle cx={ex} cy={ey} r="9" fill="#38bdf8" fillOpacity="0.28" />
            <circle cx={ex} cy={ey} r="6.2" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.4" />

            {/* Photon energy wave / packet */}
            {showPhoton ? (
              <g>
                <circle cx={px} cy={py} r="12" fill={meta.photonColor} fillOpacity="0.25" />
                <circle cx={px} cy={py} r="6" fill={meta.photonColor} stroke="#ffffff" strokeWidth="1.2" />
                <text x={px} y={py - 16} textAnchor="middle" fill={meta.photonColor} fontSize="9.8" fontWeight="700">
                  {meta.isEmit ? "ফোটন নির্গত (আলো)!" : "ফোটন শোষিত!"}
                </text>
              </g>
            ) : null}

            <text x="235" y="218" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="700">
              {meta.isEmit
                ? "উচ্চ স্তর → নিম্ন স্তর = শক্তি (আলো) বিকিরণ ✓"
                : "নিম্ন স্তর → উচ্চ স্তর = শক্তি শোষণ ✓"}
            </text>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {meta.desc}
        </p>
      </div>
    </div>
  );
}
