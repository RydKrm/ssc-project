"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type FocusParticle = "all" | "electron" | "proton" | "neutron";

interface AtomPreset {
  id: string;
  label: string;
  symbol: string;
  protons: number;
  neutrons: number;
  shells: number[]; // electron counts per shell
}

const ATOM_PRESETS: AtomPreset[] = [
  { id: "he", label: "হিলিয়াম (He)", symbol: "He", protons: 2, neutrons: 2, shells: [2] },
  { id: "li", label: "লিথিয়াম (Li)", symbol: "Li", protons: 3, neutrons: 4, shells: [2, 1] },
  { id: "c", label: "কার্বন (C)", symbol: "C", protons: 6, neutrons: 6, shells: [2, 4] },
];

const PARTICLE_INFO: Record<
  FocusParticle,
  {
    tab: string;
    title: string;
    location: string;
    charge: string;
    relMass: string;
    note: string;
    accent: string;
  }
> = {
  all: {
    tab: "সবগুলো দেখুন",
    title: "পুরো পরমাণু: কেন্দ্রে নিউক্লিয়াস, বাইরে কক্ষপথে ইলেকট্রন",
    location: "কেন্দ্র (p, n) + কক্ষপথ (e⁻)",
    charge: "মোট চার্জ = ০ (নিরপেক্ষ)",
    relMass: "প্রায় সব ভরই কেন্দ্রে!",
    note: "যেকোনো স্বাভাবিক পরমাণুতে প্রোটন (+) ও ইলেকট্রন (−)-এর সংখ্যা সমান থাকে বলে পুরো পরমাণু তড়িৎ-নিরপেক্ষ হয়।",
    accent: "#3b82f6",
  },
  electron: {
    tab: "ইলেকট্রন (e⁻)",
    title: "ইলেকট্রন থাকে নিউক্লিয়াসের বাইরে — নির্দিষ্ট কক্ষপথে ঘোরে!",
    location: "নিউক্লিয়াসের বাইরে (শক্তিস্তর)",
    charge: "ঋণাত্মক (−১)",
    relMass: "প্রায় ১/১৮৩৬ (অতি নগণ্য)",
    note: "ইলেকট্রন এতই হালকা যে পরমাণুর ভর হিসাবের সময় এর ভর প্রায় বাদ দেওয়া হয় — কিন্তু রাসায়নিক বিক্রিয়ায় এর ভূমিকাই সবচেয়ে বড়!",
    accent: "#38bdf8",
  },
  proton: {
    tab: "প্রোটন (p⁺)",
    title: "প্রোটন থাকে পরমাণুর একদম কেন্দ্র বা নিউক্লিয়াসে!",
    location: "কেন্দ্রের নিউক্লিয়াসের ভেতরে",
    charge: "ধনাত্মক (+১)",
    relMass: "১ একক (ভারী কণা)",
    note: "কোনো মৌলের আসল পরিচয় নির্ধারণ করে তার প্রোটন সংখ্যা! যেমন: ৬টি প্রোটন মানেই কার্বন, ৮টি প্রোটন মানেই অক্সিজেন।",
    accent: "#ef4444",
  },
  neutron: {
    tab: "নিউট্রন (n⁰)",
    title: "নিউট্রন থাকে নিউক্লিয়াসের ভেতরে প্রোটনের সাথেই!",
    location: "কেন্দ্রের নিউক্লিয়াসের ভেতরে",
    charge: "চার্জহীন (০ / নিরপেক্ষ)",
    relMass: "১ একক (প্রায় প্রোটনের সমান)",
    note: "নিউট্রনের কোনো চার্জ নেই — এটি প্রোটনগুলোর বিকর্ষণ সামলে নিউক্লিয়াসকে স্থায়ী রাখতে সাহায্য করে এবং পরমাণুর ভরে অবদান রাখে।",
    accent: "#94a3b8",
  },
};

function buildNucleusCoords(protons: number, neutrons: number) {
  const total = protons + neutrons;
  const items: Array<{ x: number; y: number; kind: "p" | "n" }> = [];
  for (let i = 0; i < total; i++) {
    const kind: "p" | "n" = i % 2 === 0 && items.filter((it) => it.kind === "p").length < protons
      ? "p"
      : items.filter((it) => it.kind === "n").length < neutrons
        ? "n"
        : "p";

    if (total <= 4) {
      const angle = (i / total) * Math.PI * 2 + Math.PI / 4;
      items.push({
        x: 240 + Math.cos(angle) * 11,
        y: 120 + Math.sin(angle) * 11,
        kind,
      });
    } else {
      const ringR = i < 4 ? 10 : 21;
      const angle = i < 4 ? (i / 4) * Math.PI * 2 : ((i - 4) / (total - 4)) * Math.PI * 2 + 0.35;
      items.push({
        x: 240 + Math.cos(angle) * ringR,
        y: 120 + Math.sin(angle) * ringR,
        kind,
      });
    }
  }
  return items;
}

export function AtomParticlesLocationAnimation() {
  const [presetId, setPresetId] = useState("c");
  const [focus, setFocus] = useState<FocusParticle>("all");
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
      setTime((prev) => prev + dt);
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  const atom = ATOM_PRESETS.find((p) => p.id === presetId) ?? ATOM_PRESETS[2];
  const info = PARTICLE_INFO[focus];
  const nucleusDots = buildNucleusCoords(atom.protons, atom.neutrons);
  const shellRadii = [58, 94];

  const isElectronDim = focus !== "all" && focus !== "electron";
  const isProtonDim = focus !== "all" && focus !== "proton";
  const isNeutronDim = focus !== "all" && focus !== "neutron";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ অ্যানিমেশন · পরমাণুর ভেতরে কণাদের অবস্থান
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {info.title}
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

      {/* Filter & element controls */}
      <div className="space-y-2.5 border-b border-border/70 px-4 py-3">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(PARTICLE_INFO) as FocusParticle[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFocus(k)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                focus === k
                  ? "border-accent bg-accent/10 font-semibold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {PARTICLE_INFO[k].tab}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-subtle">
            মৌল বদলে দেখো:
          </span>
          {ATOM_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPresetId(p.id)}
              className={cn(
                "cursor-pointer rounded-md border px-2 py-0.5 text-[11px] transition-colors",
                presetId === p.id
                  ? "border-foreground/40 bg-surface-muted font-semibold text-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dark SVG Atom Canvas */}
      <div className="space-y-3 p-3 sm:p-4">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-2">
          <svg
            viewBox="0 0 480 242"
            className="h-auto w-full"
            role="img"
            aria-label={`${atom.label} পরমাণুর ভেতরে কেন্দ্রে নিউক্লিয়াসে প্রোটন ও নিউট্রন এবং বাইরের কক্ষপথে ঘূর্ণায়মান ইলেকট্রন`}
          >
            {/* Nucleus highlight halo */}
            <circle
              cx="240"
              cy="120"
              r={atom.protons + atom.neutrons <= 4 ? 24 : 33}
              fill="#f59e0b"
              fillOpacity={focus === "proton" || focus === "neutron" ? 0.18 : 0.08}
              stroke="#fbbf24"
              strokeWidth={focus === "proton" || focus === "neutron" ? 1.8 : 1}
              strokeDasharray="4 3"
              opacity={isElectronDim ? 0.35 : 0.9}
            />

            {/* Orbit shells */}
            {atom.shells.map((_, shellIdx) => {
              const r = shellRadii[shellIdx] ?? 94;
              return (
                <circle
                  key={shellIdx}
                  cx="240"
                  cy="120"
                  r={r}
                  fill="none"
                  stroke={focus === "electron" ? "#38bdf8" : "#475569"}
                  strokeWidth={focus === "electron" ? 2.2 : 1.4}
                  strokeDasharray="5 4"
                  opacity={isElectronDim ? 0.25 : 0.9}
                />
              );
            })}

            {/* Nucleus protons & neutrons */}
            {nucleusDots.map((d, idx) => {
              const isProton = d.kind === "p";
              const dimmed = isProton ? isProtonDim : isNeutronDim;
              return (
                <g key={idx} opacity={dimmed ? 0.18 : 1}>
                  <circle
                    cx={d.x}
                    cy={d.y}
                    r="8.5"
                    fill={isProton ? "#ef4444" : "#94a3b8"}
                    stroke={isProton ? "#fecaca" : "#e2e8f0"}
                    strokeWidth="1.2"
                  />
                  <text
                    x={d.x}
                    y={d.y + 3.5}
                    textAnchor="middle"
                    fill={isProton ? "#ffffff" : "#0f172a"}
                    fontSize="9"
                    fontWeight="800"
                  >
                    {isProton ? "+" : "0"}
                  </text>
                </g>
              );
            })}

            {/* Orbiting electrons */}
            {atom.shells.map((count, shellIdx) => {
              const r = shellRadii[shellIdx] ?? 94;
              const speed = shellIdx === 0 ? 1.55 : -1.05;
              return Array.from({ length: count }).map((_, eIdx) => {
                const angle = time * speed + (eIdx / count) * Math.PI * 2;
                const ex = 240 + Math.cos(angle) * r;
                const ey = 120 + Math.sin(angle) * r;
                return (
                  <g key={`e-${shellIdx}-${eIdx}`} opacity={isElectronDim ? 0.18 : 1}>
                    <circle cx={ex} cy={ey} r={focus === "electron" ? 11.5 : 8.5} fill="#38bdf8" fillOpacity="0.24" />
                    <circle
                      cx={ex}
                      cy={ey}
                      r={focus === "electron" ? 7.5 : 6.2}
                      fill="#38bdf8"
                      stroke="#e0f2fe"
                      strokeWidth="1.2"
                    />
                    <text
                      x={ex}
                      y={ey + 3}
                      textAnchor="middle"
                      fill="#0c4a6e"
                      fontSize="9.5"
                      fontWeight="900"
                    >
                      −
                    </text>
                  </g>
                );
              });
            })}

            {/* Left & Right Location Callouts */}
            <g fontSize="9.8" fontWeight="700">
              <line x1="274" y1="108" x2="364" y2="76" stroke="#fbbf24" strokeWidth="1.2" strokeDasharray="3 2" opacity={focus === "electron" ? 0.25 : 0.9} />
              <text x="368" y="72" fill="#fde68a">কেন্দ্র (নিউক্লিয়াস)</text>
              <text x="368" y="86" fill="#fca5a5">• প্রোটন (+): {toBanglaDigits(atom.protons)}টি</text>
              <text x="368" y="100" fill="#cbd5e1">• নিউট্রন (০): {toBanglaDigits(atom.neutrons)}টি</text>

              <text x="18" y="72" fill="#7dd3fc">বাইরের কক্ষপথ</text>
              <text x="18" y="86" fill="#bae6fd">• ইলেকট্রন (−): {toBanglaDigits(atom.protons)}টি</text>
              <text x="18" y="100" fill="#94a3b8" fontSize="8.8">নিউক্লিয়াসের চারপাশে ঘোরে</text>
            </g>

            {/* Bottom bar */}
            <text x="240" y="232" textAnchor="middle" fill="#cbd5e1" fontSize="9.8" fontWeight="600">
              মনে রাখো: প্রোটন ও নিউট্রন কেন্দ্রে · ইলেকট্রন বাইরের কক্ষপথে অবিরাম ঘূর্ণায়মান!
            </text>
          </svg>
        </div>

        {/* Info cards */}
        <div className="grid gap-2 text-center text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">অবস্থান</div>
            <div className="font-semibold text-foreground">{info.location}</div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">চার্জ (আধান)</div>
            <div className="font-semibold" style={{ color: info.accent }}>
              {info.charge}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface-muted/50 px-2.5 py-2">
            <div className="text-[10px] text-subtle">আপেক্ষিক ভর</div>
            <div className="font-semibold text-foreground">{info.relMass}</div>
          </div>
        </div>

        <p className="rounded-xl border border-border bg-surface-muted/40 px-3.5 py-2.5 text-center text-xs font-medium leading-relaxed text-muted">
          {info.note}
        </p>
      </div>
    </div>
  );
}
