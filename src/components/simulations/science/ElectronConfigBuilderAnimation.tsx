"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface ElementCfg {
  z: number;
  symbol: string;
  bangla: string;
  shells: number[]; // [K, L, M, N]
  note?: string;
}

const ELEMENTS: ElementCfg[] = [
  { z: 1, symbol: "H", bangla: "হাইড্রোজেন", shells: [1] },
  { z: 2, symbol: "He", bangla: "হিলিয়াম", shells: [2], note: "K শেল ২টি ইলেকট্রন নিয়ে সম্পূর্ণ পূর্ণ (স্থিতিশীল নিষ্ক্রিয় গ্যাস)!" },
  { z: 3, symbol: "Li", bangla: "লিথিয়াম", shells: [2, 1], note: "K পূর্ণ হওয়ায় ৩য় ইলেকট্রন নতুন L শেলে ঢুকেছে।" },
  { z: 4, symbol: "Be", bangla: "বেরিলিয়াম", shells: [2, 2] },
  { z: 5, symbol: "B", bangla: "বোরন", shells: [2, 3] },
  { z: 6, symbol: "C", bangla: "কার্বন", shells: [2, 4] },
  { z: 7, symbol: "N", bangla: "নাইট্রোজেন", shells: [2, 5] },
  { z: 8, symbol: "O", bangla: "অক্সিজেন", shells: [2, 6] },
  { z: 9, symbol: "F", bangla: "ফ্লুরিন", shells: [2, 7] },
  { z: 10, symbol: "Ne", bangla: "নিয়ন", shells: [2, 8], note: "L শেল ৮টি ইলেকট্রন নিয়ে সম্পূর্ণ পূর্ণ (অষ্টক পূর্ণ, স্থিতিশীল)!" },
  { z: 11, symbol: "Na", bangla: "সোডিয়াম", shells: [2, 8, 1], note: "K ও L পূর্ণ হওয়ায় ১১তম ইলেকট্রন নতুন M শেলে গেছে।" },
  { z: 12, symbol: "Mg", bangla: "ম্যাগনেসিয়াম", shells: [2, 8, 2] },
  { z: 13, symbol: "Al", bangla: "অ্যালুমিনিয়াম", shells: [2, 8, 3] },
  { z: 14, symbol: "Si", bangla: "সিলিকন", shells: [2, 8, 4] },
  { z: 15, symbol: "P", bangla: "ফসফরাস", shells: [2, 8, 5] },
  { z: 16, symbol: "S", bangla: "সালফার", shells: [2, 8, 6] },
  { z: 17, symbol: "Cl", bangla: "ক্লোরিন", shells: [2, 8, 7] },
  { z: 18, symbol: "Ar", bangla: "আর্গন", shells: [2, 8, 8], note: "M শেলে ৮টি হয়ে স্থিতিশীল নিষ্ক্রিয় বিন্যাস তৈরি হয়েছে।" },
  { z: 19, symbol: "K", bangla: "পটাশিয়াম", shells: [2, 8, 8, 1], note: "বিশেষ ব্যতিক্রম: M শেল ১৮টি ধরলেও 4s-এর শক্তি 3d-এর চেয়ে কম হওয়ায় ১৯তম ইলেকট্রন আগে N শেলে যায়!" },
  { z: 20, symbol: "Ca", bangla: "ক্যালসিয়াম", shells: [2, 8, 8, 2], note: "বিশেষ ব্যতিক্রম: একই কারণে ২০তম ইলেকট্রনও আগে N শেলে (4s) প্রবেশ করে!" },
];

const SHELL_STYLES = [
  { name: "K", r: 38, color: "#38bdf8", speed: 1.75 },
  { name: "L", r: 61, color: "#34d399", speed: -1.25 },
  { name: "M", r: 84, color: "#c084fc", speed: 0.9 },
  { name: "N", r: 106, color: "#fb923c", speed: -0.65 },
] as const;

export function ElectronConfigBuilderAnimation() {
  const [selectedZ, setSelectedZ] = useState(11); // Sodium default (shows 3 crisp shells)
  const [isPlaying, setIsPlaying] = useState(true);
  const [time, setTime] = useState(0);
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
      setTime((p) => p + dt);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const el = ELEMENTS.find((item) => item.z === selectedZ) ?? ELEMENTS[10];
  const isSpecial = el.z === 19 || el.z === 20;
  const configText = el.shells.map((c) => toBanglaDigits(c)).join(", ");

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ অ্যানিমেশন · ইলেকট্রন বিন্যাস (১ থেকে ২০ নম্বর মৌল)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {el.bangla} ({el.symbol}) · পারমাণবিক সংখ্যা {toBanglaDigits(el.z)} → বিন্যাস:{" "}
            <span className="text-accent">{configText}</span>
          </h4>
        </div>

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
      </div>

      {/* 1..20 element selector grid */}
      <div className="border-b border-border/70 px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap gap-1.5">
          {ELEMENTS.map((item) => {
            const active = item.z === selectedZ;
            const special = item.z === 19 || item.z === 20;
            return (
              <button
                key={item.z}
                type="button"
                onClick={() => setSelectedZ(item.z)}
                className={cn(
                  "cursor-pointer rounded-lg border px-2 py-1 text-center font-mono text-[11px] transition-colors",
                  active
                    ? special
                      ? "border-amber-500 bg-amber-500/15 font-bold text-amber-600 dark:text-amber-400"
                      : "border-accent bg-accent/12 font-bold text-accent"
                    : special
                      ? "border-amber-500/40 bg-amber-500/5 text-amber-700 hover:bg-amber-500/10 dark:text-amber-300"
                      : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                <span className="text-[9.5px] opacity-75">
                  {toBanglaDigits(item.z)}
                </span>{" "}
                <span>{item.symbol}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Canvas + Shell breakdown */}
      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 480 242"
            className="h-auto w-full"
            role="img"
            aria-label={`${el.bangla} (${el.symbol}) পরমাণুর শক্তিস্তরে ইলেকট্রন বিন্যাস: ${configText}`}
          >
            {/* Concentric shells */}
            {el.shells.map((count, sIdx) => {
              const st = SHELL_STYLES[sIdx] ?? SHELL_STYLES[3];
              return (
                <g key={st.name}>
                  <circle
                    cx="176"
                    cy="121"
                    r={st.r}
                    fill="none"
                    stroke={st.color}
                    strokeWidth="1.8"
                    strokeDasharray="5 3"
                    opacity="0.82"
                  />
                  {Array.from({ length: count }).map((_, eIdx) => {
                    const a = time * st.speed + (eIdx / count) * Math.PI * 2;
                    return (
                      <circle
                        key={eIdx}
                        cx={176 + Math.cos(a) * st.r}
                        cy={121 + Math.sin(a) * st.r}
                        r="5.2"
                        fill={st.color}
                        stroke="#ffffff"
                        strokeWidth="1.1"
                      />
                    );
                  })}
                </g>
              );
            })}

            {/* Nucleus */}
            <circle cx="176" cy="121" r="19" fill="#ef4444" fillOpacity="0.24" />
            <circle cx="176" cy="121" r="13.5" fill="#ef4444" stroke="#fecaca" strokeWidth="1.4" />
            <text x="176" y="125" textAnchor="middle" fill="#fff" fontSize="9.8" fontWeight="800">
              +{toBanglaDigits(el.z)}
            </text>

            {/* Right panel: Live shell counts */}
            <text x="386" y="34" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
              শক্তিস্তরভিত্তিক ইলেকট্রন
            </text>
            {SHELL_STYLES.map((st, idx) => {
              const count = el.shells[idx] ?? 0;
              const y = 56 + idx * 40;
              return (
                <g key={st.name} opacity={count > 0 ? 1 : 0.35}>
                  <rect
                    x="320"
                    y={y}
                    width="132"
                    height="30"
                    rx="8"
                    fill="#0f172a"
                    stroke={st.color}
                    strokeWidth={count > 0 ? 1.8 : 1}
                  />
                  <text x="334" y={y + 19} fill={st.color} fontSize="10.2" fontWeight="800">
                    {st.name} শেল (n={toBanglaDigits(idx + 1)})
                  </text>
                  <text x="440" y={y + 19} textAnchor="end" fill="#ffffff" fontSize="11" fontWeight="800">
                    {toBanglaDigits(count)}টি
                  </text>
                </g>
              );
            })}
            <text x="386" y="228" textAnchor="middle" fill="#94a3b8" fontSize="9.2">
              মোট ইলেকট্রন = {toBanglaDigits(el.z)}টি
            </text>
          </svg>
        </div>

        <p
          className={cn(
            "rounded-xl border px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed",
            isSpecial
              ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200"
              : "border-border bg-surface-muted/50 text-muted"
          )}
        >
          {el.note ??
            `ইলেকট্রনগুলো ভেতরের কম শক্তির স্তর থেকে বাইরের বেশি শক্তির স্তরে (${el.shells.map((c, i) => `${SHELL_STYLES[i].name}=${toBanglaDigits(c)}`).join(", ")}) সাজানো থাকে।`}
        </p>
      </div>
    </div>
  );
}
