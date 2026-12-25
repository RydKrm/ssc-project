"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface MassPreset {
  id: string;
  label: string;
  protons: number;
  neutrons: number;
  shells: number[];
}

const PRESETS: MassPreset[] = [
  { id: "he", label: "হিলিয়াম (He)", protons: 2, neutrons: 2, shells: [2] },
  { id: "c", label: "কার্বন (C)", protons: 6, neutrons: 6, shells: [2, 4] },
  { id: "na", label: "সোডিয়াম (Na)", protons: 11, neutrons: 12, shells: [2, 8, 1] },
];

const MP = 1.67262; // × 10^-24 g
const MN = 1.67493; // × 10^-24 g
const ME = 0.000911; // × 10^-24 g

function buildNucleusDots(protons: number, neutrons: number) {
  const total = protons + neutrons;
  const dots: Array<{ x: number; y: number; isP: boolean }> = [];
  let pLeft = protons;
  let nLeft = neutrons;

  for (let i = 0; i < total; i++) {
    const isP = (i % 2 === 0 && pLeft > 0) || nLeft === 0;
    if (isP) pLeft -= 1;
    else nLeft -= 1;

    const ring = i < 1 ? 0 : i < 7 ? 11 : i < 16 ? 20 : 28;
    const angle =
      i < 1
        ? 0
        : i < 7
          ? ((i - 1) / 6) * Math.PI * 2
          : i < 16
            ? ((i - 7) / 9) * Math.PI * 2 + 0.3
            : ((i - 16) / Math.max(1, total - 16)) * Math.PI * 2 + 0.5;
    dots.push({
      x: 162 + Math.cos(angle) * ring,
      y: 112 + Math.sin(angle) * ring,
      isP,
    });
  }
  return dots;
}

export function RutherfordPostulateAAnimation() {
  const [presetId, setPresetId] = useState("c");
  const [focusCenter, setFocusCenter] = useState(false);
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

  const atom = PRESETS.find((p) => p.id === presetId) ?? PRESETS[1];
  const electrons = atom.protons;
  const nucMass = atom.protons * MP + atom.neutrons * MN;
  const elecMass = electrons * ME;
  const totalMass = nucMass + elecMass;
  const nucPct = ((nucMass / totalMass) * 100).toFixed(2);
  const elecPct = ((elecMass / totalMass) * 100).toFixed(2);

  const nucleusDots = buildNucleusDots(atom.protons, atom.neutrons);
  const shellRadii = [52, 74, 94];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-2.5">
        <div>
          <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
            স্বীকার্য (a) · নিউক্লিয়াস ও পরমাণুর ভর
          </span>
          <h4 className="text-sm font-bold text-foreground">
            পরমাণুর প্রায় পুরো ভরই কেন্দ্রে (নিউক্লিয়াসে) জমা থাকে!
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

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 px-4 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-subtle">মৌল:</span>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                presetId === p.id
                  ? "border-blue-500 bg-blue-500/10 font-semibold text-blue-600 dark:text-blue-400"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setFocusCenter((f) => !f)}
          className={cn(
            "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
            focusCenter
              ? "border-red-500 bg-red-500/10 font-semibold text-red-600 dark:text-red-400"
              : "border-border bg-surface text-muted hover:text-foreground"
          )}
        >
          {focusCenter ? "সবগুলো দেখাও" : "শুধু ভারী কেন্দ্র হাইলাইট"}
        </button>
      </div>

      {/* Atom + Mass Comparison Bar */}
      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 490 226"
            className="h-auto w-full"
            role="img"
            aria-label={`${atom.label} পরমাণুর কেন্দ্রে নিউক্লিয়াসে প্রোটন ও নিউট্রন মিলে পরমাণুর প্রায় ৯৯.৯৭ শতাংশ ভর ধারণ করে এবং বাইরের ইলেকট্রনগুলো প্রায় ভরহীন`}
          >
            {/* Left: Real Atom */}
            <text
              x="162"
              y="20"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="10.8"
              fontWeight="700"
            >
              {atom.label} পরমাণু
            </text>

            {/* Glowing mass aura around center nucleus */}
            <circle
              cx="162"
              cy="112"
              r={focusCenter ? 40 + Math.sin(time * 5) * 3 : 33}
              fill="#ef4444"
              fillOpacity={focusCenter ? 0.25 : 0.14}
              stroke="#fbbf24"
              strokeWidth={focusCenter ? 2 : 1.2}
              strokeDasharray="4 3"
            />

            {/* Orbit rings */}
            {atom.shells.map((_, sIdx) => (
              <circle
                key={sIdx}
                cx="162"
                cy="112"
                r={shellRadii[sIdx] ?? 94}
                fill="none"
                stroke="#475569"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                opacity={focusCenter ? 0.22 : 0.72}
              />
            ))}

            {/* Heavy Nucleus (Protons + Neutrons) */}
            {nucleusDots.map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y}
                r={atom.protons + atom.neutrons > 14 ? 6.5 : 8}
                fill={d.isP ? "#ef4444" : "#94a3b8"}
                stroke={d.isP ? "#fecaca" : "#e2e8f0"}
                strokeWidth="1"
              />
            ))}

            {/* Tiny almost-massless electrons */}
            {atom.shells.map((count, sIdx) => {
              const r = shellRadii[sIdx] ?? 94;
              const spd = sIdx === 0 ? 1.7 : sIdx === 1 ? -1.1 : 0.8;
              return Array.from({ length: count }).map((_, eIdx) => {
                const a = time * spd + (eIdx / count) * Math.PI * 2;
                const ex = 162 + Math.cos(a) * r;
                const ey = 112 + Math.sin(a) * r;
                return (
                  <circle
                    key={`e-${sIdx}-${eIdx}`}
                    cx={ex}
                    cy={ey}
                    r="3.8"
                    fill="#38bdf8"
                    stroke="#e0f2fe"
                    strokeWidth="0.9"
                    opacity={focusCenter ? 0.2 : 1}
                  />
                );
              });
            })}

            {/* Atom labels */}
            <text x="162" y="216" textAnchor="middle" fill="#fde68a" fontSize="9.2" fontWeight="700">
              কেন্দ্র: {toBanglaDigits(atom.protons)}টি প্রোটন +{" "}
              {toBanglaDigits(atom.neutrons)}টি নিউট্রন (ভারী!)
            </text>

            {/* Right: Exact Mass Distribution Comparison Bar */}
            <line
              x1="288"
              y1="26"
              x2="288"
              y2="200"
              stroke="#1e293b"
              strokeWidth="1.5"
            />
            <text
              x="388"
              y="22"
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="10.8"
              fontWeight="700"
            >
              মোট ভরের বণ্টন (%)
            </text>

            {/* Bar container */}
            <rect
              x="318"
              y="40"
              width="48"
              height="148"
              rx="8"
              fill="#1e293b"
              stroke="#475569"
              strokeWidth="1.4"
            />
            {/* Hair-thin electron sliver at very top */}
            <rect
              x="320"
              y="42"
              width="44"
              height="3.5"
              rx="1"
              fill="#38bdf8"
            />
            {/* Huge nucleus bar filling ~99.97% */}
            <rect
              x="320"
              y="46"
              width="44"
              height="140"
              rx="6"
              fill="#ef4444"
            />
            <text
              x="342"
              y="122"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10"
              fontWeight="800"
            >
              {toBanglaDigits(nucPct)}%
            </text>

            {/* Callouts to bar */}
            <line x1="366" y1="43" x2="380" y2="43" stroke="#38bdf8" strokeWidth="1.4" />
            <text x="384" y="42" fill="#7dd3fc" fontSize="9.2" fontWeight="700">
              ইলেকট্রন ({toBanglaDigits(electrons)}টি)
            </text>
            <text x="384" y="54" fill="#bae6fd" fontSize="8.8">
              মাত্র {toBanglaDigits(elecPct)}% ভর (প্রায় ০!)
            </text>

            <line x1="366" y1="118" x2="380" y2="118" stroke="#ef4444" strokeWidth="1.4" />
            <text x="384" y="112" fill="#fca5a5" fontSize="9.4" fontWeight="700">
              নিউক্লিয়াস (কেন্দ্র)
            </text>
            <text x="384" y="126" fill="#fecaca" fontSize="8.8">
              {toBanglaDigits(atom.protons)}p + {toBanglaDigits(atom.neutrons)}n
            </text>
            <text x="384" y="140" fill="#fde68a" fontSize="8.8" fontWeight="700">
              প্রায় পুরো ভরই এখানে!
            </text>
          </svg>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/50 px-3.5 py-2 text-center text-xs font-medium text-muted">
          প্রতিটি ইলেকট্রন একটি প্রোটনের তুলনায় <strong>১,৮৩৬ গুণ হালকা</strong>। তাই পুরো পরমাণুর প্রায় <strong>{toBanglaDigits(nucPct)}% ভরই</strong> কেন্দ্রের নিউক্লিয়াসে জমা থাকে!
        </p>
      </div>
    </div>
  );
}
