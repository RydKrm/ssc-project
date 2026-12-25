"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  id: number;
}

const GAS_OPTIONS = {
  light: { label: "হালকা গ্যাস (H₂, M=২)", speedMul: 1.55, color: "#22d3ee" },
  heavy: { label: "ভারী গ্যাস (CO₂, M=৪৪)", speedMul: 0.72, color: "#a78bfa" },
} as const;

type GasKind = keyof typeof GAS_OPTIONS;

function seedLeftDots(minX: number, maxX: number, minY: number, maxY: number): Dot[] {
  return Array.from({ length: 14 }, (_, i) => {
    const angle = ((i * 53 + 21) % 360) * (Math.PI / 180);
    return {
      id: i,
      x: minX + 12 + ((i * 37) % Math.max(20, Math.round(maxX - minX - 24))),
      y: minY + 12 + ((i * 43) % Math.max(20, Math.round(maxY - minY - 24))),
      vx: Math.cos(angle) * 78,
      vy: Math.sin(angle) * 78,
    };
  });
}

export function DiffusionVsEffusionAnimation() {
  const [opened, setOpened] = useState(false);
  const [gasKind, setGasKind] = useState<GasKind>("light");
  const [isPlaying, setIsPlaying] = useState(true);

  const diffRef = useRef<Dot[]>(seedLeftDots(18, 126, 46, 198));
  const effRef = useRef<Dot[]>(seedLeftDots(288, 396, 46, 198));
  const openedRef = useRef(false);
  const speedRef = useRef<number>(GAS_OPTIONS.light.speedMul);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  const [diffPts, setDiffPts] = useState<Dot[]>(() =>
    seedLeftDots(18, 126, 46, 198)
  );
  const [effPts, setEffPts] = useState<Dot[]>(() =>
    seedLeftDots(288, 396, 46, 198)
  );

  useEffect(() => {
    openedRef.current = opened;
  }, [opened]);

  useEffect(() => {
    speedRef.current = GAS_OPTIONS[gasKind].speedMul;
  }, [gasKind]);

  useEffect(() => {
    if (!isPlaying) {
      lastRef.current = null;
      return;
    }

    const loop = (now: number) => {
      if (lastRef.current === null) lastRef.current = now;
      const dt = Math.min((now - lastRef.current) / 1000, 0.04) * speedRef.current;
      lastRef.current = now;

      // 1. Update Diffusion box (x: 18..252, divider at 135 — completely removed when open)
      for (const p of diffRef.current) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const maxR = openedRef.current ? 248 : 131;
        if (p.x < 22) {
          p.x = 22;
          p.vx = Math.abs(p.vx);
        } else if (p.x > maxR) {
          p.x = maxR;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < 50) {
          p.y = 50;
          p.vy = Math.abs(p.vy);
        } else if (p.y > 194) {
          p.y = 194;
          p.vy = -Math.abs(p.vy);
        }
      }

      // 2. Update Effusion box (x: 288..522, divider wall at 405 with tiny pinhole at y: 112..132)
      for (const p of effRef.current) {
        const prevX = p.x;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const inPinhole = openedRef.current && p.y >= 111 && p.y <= 133;

        if (!inPinhole) {
          if (prevX <= 401 && p.x > 401) {
            p.x = 401;
            p.vx = -Math.abs(p.vx);
          } else if (prevX >= 409 && p.x < 409) {
            p.x = 409;
            p.vx = Math.abs(p.vx);
          }
        }

        // Slight pressure bias: once a particle escapes to right, keep moving right more freely
        if (p.x < 292) {
          p.x = 292;
          p.vx = Math.abs(p.vx);
        } else if (p.x > 518) {
          p.x = 518;
          p.vx = -Math.abs(p.vx);
        }
        if (p.y < 50) {
          p.y = 50;
          p.vy = Math.abs(p.vy);
        } else if (p.y > 194) {
          p.y = 194;
          p.vy = -Math.abs(p.vy);
        }
      }

      setDiffPts(diffRef.current.map((d) => ({ ...d })));
      setEffPts(effRef.current.map((d) => ({ ...d })));
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const diffRightCount = diffPts.filter((p) => p.x > 135).length;
  const effRightCount = effPts.filter((p) => p.x > 405).length;
  const gas = GAS_OPTIONS[gasKind];

  const handleReset = () => {
    setOpened(false);
    diffRef.current = seedLeftDots(18, 126, 46, 198);
    effRef.current = seedLeftDots(288, 396, 46, 198);
    setDiffPts(diffRef.current.map((d) => ({ ...d })));
    setEffPts(effRef.current.map((d) => ({ ...d })));
    setIsPlaying(true);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            পাশাপাশি তুলনামূলক অ্যানিমেশন · ব্যাপন বনাম নিঃসরণ
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            ঢাকনা ও ছিদ্র খুলে দিয়ে দেখো — দুটির মধ্যে আসল পার্থক্য কোথায়!
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOpened((o) => !o)}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90",
              opened ? "bg-amber-600" : "bg-accent"
            )}
          >
            {opened ? "বন্ধ করুন" : "দেয়াল / ছিদ্র খুলে দিন"}
          </button>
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
            onClick={handleReset}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Gas mass toggle */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border/70 px-4 py-2.5">
        <span className="text-[11px] font-medium text-subtle">
          গ্যাস বদলে গতি দেখো:
        </span>
        {(Object.keys(GAS_OPTIONS) as GasKind[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setGasKind(k)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
              gasKind === k
                ? "border-accent bg-accent/10 font-semibold text-accent"
                : "border-border bg-surface text-muted hover:text-foreground"
            )}
          >
            {GAS_OPTIONS[k].label}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 540 232"
            className="h-auto w-full"
            role="img"
            aria-label="ব্যাপন এবং নিঃসরণের পাশাপাশি তুলনামূলক অ্যানিমেশন"
          >
            {/* Left Chamber: DIFFUSION */}
            <text x="135" y="24" textAnchor="middle" fill="#67e8f9" fontSize="11.5" fontWeight="700">
              ব্যাপন (Diffusion)
            </text>
            <text x="135" y="38" textAnchor="middle" fill="#94a3b8" fontSize="9">
              স্বতঃস্ফূর্তভাবে চারদিকে সমান ছড়িয়ে পড়ে
            </text>
            <rect
              x="18"
              y="46"
              width="234"
              height="152"
              rx="8"
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="2.2"
            />
            {!opened ? (
              <line x1="135" y1="47" x2="135" y2="197" stroke="#fbbf24" strokeWidth="3.5" />
            ) : (
              <line x1="135" y1="47" x2="135" y2="197" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
            )}
            {diffPts.map((p) => (
              <circle key={`d-${p.id}`} cx={p.x} cy={p.y} r="4.6" fill={gas.color} />
            ))}
            <text x="135" y="216" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="600">
              ডান পাশে পৌঁছেছে: {toBanglaDigits(diffRightCount)} / ১৪টি কণা
            </text>

            {/* Right Chamber: EFFUSION */}
            <text x="405" y="24" textAnchor="middle" fill="#fda4af" fontSize="11.5" fontWeight="700">
              নিঃসরণ (Effusion)
            </text>
            <text x="405" y="38" textAnchor="middle" fill="#94a3b8" fontSize="9">
              উচ্চ চাপ থেকে সরু ছিদ্র দিয়ে সজোরে বের হয়
            </text>
            <rect
              x="288"
              y="46"
              width="234"
              height="152"
              rx="8"
              fill="#0f172a"
              stroke="#334155"
              strokeWidth="2.2"
            />
            {/* Effusion wall with pinhole */}
            {!opened ? (
              <line x1="405" y1="47" x2="405" y2="197" stroke="#fbbf24" strokeWidth="3.5" />
            ) : (
              <g>
                <line x1="405" y1="47" x2="405" y2="110" stroke="#94a3b8" strokeWidth="4" />
                <line x1="405" y1="134" x2="405" y2="197" stroke="#94a3b8" strokeWidth="4" />
                <rect x="400" y="110" width="10" height="24" fill="#f43f5e" fillOpacity="0.22" />
                <text x="405" y="103" textAnchor="middle" fill="#fda4af" fontSize="8.2" fontWeight="700">
                  সরু ছিদ্র
                </text>
              </g>
            )}
            {effPts.map((p) => (
              <circle key={`e-${p.id}`} cx={p.x} cy={p.y} r="4.6" fill="#fb7185" />
            ))}
            <text x="405" y="216" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="600">
              ছিদ্র পেরিয়েছে: {toBanglaDigits(effRightCount)} / ১৪টি কণা
            </text>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2 text-center text-xs font-medium text-muted">
          হালকা গ্যাস (যেমন H₂) ভারী গ্যাসের (যেমন CO₂) চেয়ে অনেক দ্রুত ছোটে — তাই হালকা গ্যাসের <strong>ব্যাপন ও নিঃসরণ</strong> দুটিই দ্রুত ঘটে!
        </p>
      </div>
    </div>
  );
}
