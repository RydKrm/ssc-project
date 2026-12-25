"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Pause, Play, Plus, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface SubshellDef {
  id: "1s" | "2s" | "2p" | "3s" | "3p" | "4s" | "3d";
  shellIdx: number; // 0=K, 1=L, 2=M, 3=N
  cap: number;
  nPlusL: number;
  color: string;
}

// Exact Aufbau filling order (lowest energy first — note 4s before 3d!)
const SUBSHELL_ORDER: SubshellDef[] = [
  { id: "1s", shellIdx: 0, cap: 2, nPlusL: 1, color: "#38bdf8" },
  { id: "2s", shellIdx: 1, cap: 2, nPlusL: 2, color: "#34d399" },
  { id: "2p", shellIdx: 1, cap: 6, nPlusL: 3, color: "#10b981" },
  { id: "3s", shellIdx: 2, cap: 2, nPlusL: 3, color: "#c084fc" },
  { id: "3p", shellIdx: 2, cap: 6, nPlusL: 4, color: "#a855f7" },
  { id: "4s", shellIdx: 3, cap: 2, nPlusL: 4, color: "#fb923c" },
  { id: "3d", shellIdx: 2, cap: 10, nPlusL: 5, color: "#f43f5e" },
];

const SHELL_INFO = [
  { name: "K", r: 38, color: "#38bdf8", speed: 1.75 },
  { name: "L", r: 60, color: "#34d399", speed: -1.25 },
  { name: "M", r: 82, color: "#c084fc", speed: 0.9 },
  { name: "N", r: 104, color: "#fb923c", speed: -0.68 },
] as const;

const ELEMENT_NAMES = [
  { sym: "—", bn: "খালি পরমাণু" },
  { sym: "H", bn: "হাইড্রোজেন" },
  { sym: "He", bn: "হিলিয়াম" },
  { sym: "Li", bn: "লিথিয়াম" },
  { sym: "Be", bn: "বেরিলিয়াম" },
  { sym: "B", bn: "বোরন" },
  { sym: "C", bn: "কার্বন" },
  { sym: "N", bn: "নাইট্রোজেন" },
  { sym: "O", bn: "অক্সিজেন" },
  { sym: "F", bn: "ফ্লুরিন" },
  { sym: "Ne", bn: "নিয়ন" },
  { sym: "Na", bn: "সোডিয়াম" },
  { sym: "Mg", bn: "ম্যাগনেসিয়াম" },
  { sym: "Al", bn: "অ্যালুমিনিয়াম" },
  { sym: "Si", bn: "সিলিকন" },
  { sym: "P", bn: "ফসফরাস" },
  { sym: "S", bn: "সালফার" },
  { sym: "Cl", bn: "ক্লোরিন" },
  { sym: "Ar", bn: "আর্গন" },
  { sym: "K", bn: "পটাশিয়াম" },
  { sym: "Ca", bn: "ক্যালসিয়াম" },
  { sym: "Sc", bn: "স্ক্যান্ডিয়াম" },
] as const;

const SUPERSCRIPTS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
function toSup(n: number) {
  return String(n)
    .split("")
    .map((d) => SUPERSCRIPTS[Number(d)] ?? d)
    .join("");
}

function distributeElectrons(total: number) {
  let rem = total;
  const subFill: Record<string, number> = {};
  const shellFill = [0, 0, 0, 0];
  let lastSub: SubshellDef | null = null;

  for (const sub of SUBSHELL_ORDER) {
    const take = Math.min(rem, sub.cap);
    subFill[sub.id] = take;
    shellFill[sub.shellIdx] += take;
    if (take > 0) lastSub = sub;
    rem -= take;
  }

  return { subFill, shellFill, lastSub };
}

function getReasonText(count: number, lastSub: SubshellDef | null) {
  if (count === 0) {
    return "শুরু করতে “+ ১টি ইলেকট্রন” বাটনে ক্লিক করো — দেখো ইলেকট্রনটি সবার আগে কোন উপশক্তিস্তরে ঢোকে!";
  }
  if (!lastSub) return "";
  if (count === 19) {
    return "দারুণ মুহূর্ত! ১৯তম ইলেকট্রনটি 3d (n+l = ৫)-এ না গিয়ে আগে কম শক্তির 4s (n+l = ৪, N শেল)-এ ঢুকল!";
  }
  if (count === 20) {
    return "২০তম ইলেকট্রনটিও 3d-এর আগে কম শক্তির 4s (N শেল) পূর্ণ করল!";
  }
  if (count === 21) {
    return "4s পূর্ণ হওয়ার পর ২১তম ইলেকট্রনটি এবার 3d (n+l = ৫, M শেল)-এ প্রবেশ করল!";
  }
  return `${toBanglaDigits(count)}তম ইলেকট্রনটি সবচেয়ে কম শক্তির খালি উপশক্তিস্তর ${lastSub.id} (n+l = ${toBanglaDigits(lastSub.nPlusL)})-এ প্রবেশ করেছে (${SHELL_INFO[lastSub.shellIdx].name} শেল)।`;
}

export function AufbauAtomFillerAnimation() {
  const [count, setCount] = useState(0);
  const [autoFill, setAutoFill] = useState(false);
  const [time, setTime] = useState(0);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number | null>(null);

  useEffect(() => {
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
  }, []);

  useEffect(() => {
    if (!autoFill) return;
    const id = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= 21) {
          setAutoFill(false);
          return 21;
        }
        return prev + 1;
      });
    }, 850);
    return () => window.clearInterval(id);
  }, [autoFill]);

  const { subFill, shellFill, lastSub } = distributeElectrons(count);
  const el = ELEMENT_NAMES[count] ?? ELEMENT_NAMES[0];
  const configString = SUBSHELL_ORDER.filter((s) => (subFill[s.id] ?? 0) > 0)
    .map((s) => `${s.id}${toSup(subFill[s.id])}`)
    .join(" ");

  const isSpecial = count === 19 || count === 20 || count === 21;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            হাতে-কলমে অ্যানিমেশন · একটা একটা করে ইলেকট্রন ঢুকিয়ে দেখো!
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {el.bn} {count > 0 ? `(${el.sym})` : ""} · ইলেকট্রন:{" "}
            <span className="text-accent">{toBanglaDigits(count)}</span> / ২১
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={count <= 0}
            onClick={() => {
              setAutoFill(false);
              setCount((c) => Math.max(0, c - 1));
            }}
            aria-label="১টি ইলেকট্রন কমান"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong disabled:opacity-40"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={count >= 21}
            onClick={() => {
              setAutoFill(false);
              setCount((c) => Math.min(21, c + 1));
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>১টি ইলেকট্রন</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (count >= 21 && !autoFill) {
                setCount(0);
                setAutoFill(true);
              } else {
                setAutoFill((p) => !p);
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-foreground hover:border-border-strong"
          >
            {autoFill ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>থামান</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>অটো ভরাও</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setAutoFill(false);
              setCount(0);
            }}
            aria-label="রিসেট করুন"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Split Visual: Left Atom Shells + Right Real-Energy Subshell Ladder */}
      <div className="grid gap-4 p-3 sm:p-4 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
        {/* Left: Atom */}
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 280 236"
            className="h-auto w-full"
            role="img"
            aria-label={`পরমাণুতে ${toBanglaDigits(count)}টি ইলেকট্রনের K, L, M, N শক্তিস্তরে বিন্যাস`}
          >
            <text x="140" y="18" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="700">
              পরমাণুর কক্ষপথ (K, L, M, N)
            </text>

            {/* Concentric shells */}
            {SHELL_INFO.map((sh, sIdx) => {
              const eCount = shellFill[sIdx];
              const isLastShell = lastSub?.shellIdx === sIdx && count > 0;
              return (
                <g key={sh.name}>
                  <circle
                    cx="140"
                    cy="126"
                    r={sh.r}
                    fill="none"
                    stroke={sh.color}
                    strokeWidth={isLastShell ? 2.2 : 1.1}
                    strokeDasharray={eCount > 0 ? "none" : "4 4"}
                    opacity={eCount > 0 ? 0.85 : 0.25}
                  />
                  {/* Orbiting electrons */}
                  {Array.from({ length: eCount }).map((_, eIdx) => {
                    const a = time * sh.speed + (eIdx / eCount) * Math.PI * 2;
                    const ex = 140 + Math.cos(a) * sh.r;
                    const ey = 126 + Math.sin(a) * sh.r;
                    const isNewest = isLastShell && eIdx === eCount - 1;
                    return (
                      <g key={eIdx}>
                        {isNewest ? (
                          <circle cx={ex} cy={ey} r="9" fill="#fbbf24" fillOpacity="0.32" />
                        ) : null}
                        <circle
                          cx={ex}
                          cy={ey}
                          r={isNewest ? 5.6 : 4.2}
                          fill={isNewest ? "#fbbf24" : sh.color}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {/* Nucleus */}
            <circle cx="140" cy="126" r="16" fill="#ef4444" fillOpacity="0.24" />
            <circle cx="140" cy="126" r="11" fill="#ef4444" stroke="#fecaca" strokeWidth="1.2" />
            <text x="140" y="129.5" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="800">
              +{toBanglaDigits(count || 1)}
            </text>
          </svg>
        </div>

        {/* Right: Subshell Energy Ladder (lowest energy at bottom!) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950 p-3 text-white">
          <div className="mb-2 flex items-center justify-between text-[10.5px] text-slate-400">
            <span>↑ বেশি শক্তি</span>
            <span className="font-semibold text-amber-300">আউফবাউ পূরণের ক্রম</span>
          </div>

          <div className="flex flex-col-reverse gap-1.5">
            {SUBSHELL_ORDER.map((sub) => {
              const filled = subFill[sub.id] ?? 0;
              const isActive = lastSub?.id === sub.id && count > 0;
              return (
                <div
                  key={sub.id}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 transition-all",
                    isActive
                      ? "border-amber-400 bg-amber-500/15"
                      : filled > 0
                        ? "border-slate-700 bg-slate-900"
                        : "border-slate-800/80 bg-slate-900/40"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: isActive ? "#fde047" : sub.color }}
                    >
                      {sub.id}
                    </span>
                    <span className="font-mono text-[9.5px] text-slate-400">
                      (n+l={toBanglaDigits(sub.nPlusL)})
                    </span>
                  </div>

                  {/* Electron dots */}
                  <div className="flex flex-wrap justify-end gap-1">
                    {Array.from({ length: sub.cap }).map((_, i) => (
                      <span
                        key={i}
                        className={cn(
                          "h-2.5 w-2.5 rounded-full border transition-all",
                          i < filled
                            ? isActive && i === filled - 1
                              ? "border-white bg-amber-400 shadow-sm shadow-amber-400"
                              : "border-white/70 bg-sky-400"
                            : "border-slate-700 bg-slate-800/60"
                        )}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Live Configuration + Reason */}
      <div className="space-y-2 border-t border-border/70 bg-surface-muted/35 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-subtle">বর্তমান বিন্যাস:</span>
          <span className="rounded-md bg-surface px-2.5 py-1 font-mono font-bold text-foreground">
            {configString || "এখনো কোনো ইলেকট্রন নেই"}
          </span>
        </div>
        <p
          className={cn(
            "rounded-lg border px-3 py-2 text-center text-xs font-medium leading-relaxed",
            isSpecial
              ? "border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200"
              : "border-border bg-surface text-muted"
          )}
        >
          {getReasonText(count, lastSub)}
        </p>
      </div>
    </div>
  );
}
