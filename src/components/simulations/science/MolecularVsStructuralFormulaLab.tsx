"use client";

import { useState } from "react";
import { Expand, Minimize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface AtomNode {
  id: string;
  symbol: string;
  x: number;
  y: number;
  color: string;
  valencyText: string;
}

interface BondLine {
  from: string;
  to: string;
  order: 1 | 2 | 3;
}

interface MoleculeDemo {
  id: string;
  formula: string;
  nameBn: string;
  atomsCountText: string;
  structuralText: string;
  bondSummary: string;
  atoms: AtomNode[];
  bonds: BondLine[];
}

const MOLECULES: MoleculeDemo[] = [
  {
    id: "h2o",
    formula: "H₂O",
    nameBn: "পানি",
    atomsCountText: "২টি হাইড্রোজেন (H) + ১টি অক্সিজেন (O)",
    structuralText: "H—O—H (কোণী / বাঁকা)",
    bondSummary: "O-এর ২টি হাত · প্রতিটি H-এর ১টি হাত (২টি একক বন্ধন)",
    atoms: [
      { id: "o", symbol: "O", x: 160, y: 76, color: "#ef4444", valencyText: "যোজনী ২" },
      { id: "h1", symbol: "H", x: 94, y: 128, color: "#38bdf8", valencyText: "যোজনী ১" },
      { id: "h2", symbol: "H", x: 226, y: 128, color: "#38bdf8", valencyText: "যোজনী ১" },
    ],
    bonds: [
      { from: "o", to: "h1", order: 1 },
      { from: "o", to: "h2", order: 1 },
    ],
  },
  {
    id: "ch4",
    formula: "CH₄",
    nameBn: "মিথেন",
    atomsCountText: "১টি কার্বন (C) + ৪টি হাইড্রোজেন (H)",
    structuralText: "চারদিকে ৪টি একক বন্ধনসহ C",
    bondSummary: "C-এর ৪টি হাত · প্রতিটি H-এর ১টি হাত (৪টি একক বন্ধন)",
    atoms: [
      { id: "c", symbol: "C", x: 160, y: 92, color: "#64748b", valencyText: "যোজনী ৪" },
      { id: "h1", symbol: "H", x: 160, y: 30, color: "#38bdf8", valencyText: "১" },
      { id: "h2", symbol: "H", x: 160, y: 154, color: "#38bdf8", valencyText: "১" },
      { id: "h3", symbol: "H", x: 94, y: 92, color: "#38bdf8", valencyText: "১" },
      { id: "h4", symbol: "H", x: 226, y: 92, color: "#38bdf8", valencyText: "১" },
    ],
    bonds: [
      { from: "c", to: "h1", order: 1 },
      { from: "c", to: "h2", order: 1 },
      { from: "c", to: "h3", order: 1 },
      { from: "c", to: "h4", order: 1 },
    ],
  },
  {
    id: "co2",
    formula: "CO₂",
    nameBn: "কার্বন ডাইঅক্সাইড",
    atomsCountText: "১টি কার্বন (C) + ২টি অক্সিজেন (O)",
    structuralText: "O=C=O (সরলরৈখিক)",
    bondSummary: "C-এর ৪টি হাত (২ + ২) · প্রতিটি O-এর ২টি হাত (দ্বি-বন্ধন!)",
    atoms: [
      { id: "c", symbol: "C", x: 160, y: 92, color: "#64748b", valencyText: "যোজনী ৪" },
      { id: "o1", symbol: "O", x: 76, y: 92, color: "#ef4444", valencyText: "যোজনী ২" },
      { id: "o2", symbol: "O", x: 244, y: 92, color: "#ef4444", valencyText: "যোজনী ২" },
    ],
    bonds: [
      { from: "c", to: "o1", order: 2 },
      { from: "c", to: "o2", order: 2 },
    ],
  },
  {
    id: "nh3",
    formula: "NH₃",
    nameBn: "অ্যামোনিয়া",
    atomsCountText: "১টি নাইট্রোজেন (N) + ৩টি হাইড্রোজেন (H)",
    structuralText: "৩টি একক বন্ধনসহ N",
    bondSummary: "N-এর ৩টি হাত · প্রতিটি H-এর ১টি হাত (৩টি একক বন্ধন)",
    atoms: [
      { id: "n", symbol: "N", x: 160, y: 68, color: "#6366f1", valencyText: "যোজনী ৩" },
      { id: "h1", symbol: "H", x: 96, y: 126, color: "#38bdf8", valencyText: "১" },
      { id: "h2", symbol: "H", x: 160, y: 144, color: "#38bdf8", valencyText: "১" },
      { id: "h3", symbol: "H", x: 224, y: 126, color: "#38bdf8", valencyText: "১" },
    ],
    bonds: [
      { from: "n", to: "h1", order: 1 },
      { from: "n", to: "h2", order: 1 },
      { from: "n", to: "h3", order: 1 },
    ],
  },
  {
    id: "n2",
    formula: "N₂",
    nameBn: "নাইট্রোজেন গ্যাস",
    atomsCountText: "২টি নাইট্রোজেন (N) পরমাণু",
    structuralText: "N≡N (ত্রি-বন্ধন)",
    bondSummary: "প্রতিটি N-এর ৩টি করে হাত — মাঝখানে ৩টি দাগ (ত্রি-বন্ধন!)",
    atoms: [
      { id: "n1", symbol: "N", x: 108, y: 92, color: "#6366f1", valencyText: "যোজনী ৩" },
      { id: "n2", symbol: "N", x: 212, y: 92, color: "#6366f1", valencyText: "যোজনী ৩" },
    ],
    bonds: [{ from: "n1", to: "n2", order: 3 }],
  },
];

function renderBondLines(a: AtomNode, b: AtomNode, order: 1 | 2 | 3) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const offsets = order === 1 ? [0] : order === 2 ? [-4.5, 4.5] : [-7, 0, 7];

  return offsets.map((off, i) => (
    <line
      key={i}
      x1={a.x + nx * off}
      y1={a.y + ny * off}
      x2={b.x + nx * off}
      y2={b.y + ny * off}
      stroke="#fde047"
      strokeWidth={2.8}
      strokeLinecap="round"
    />
  ));
}

export function MolecularVsStructuralFormulaLab() {
  const [idx, setIdx] = useState(2); // CO₂ highlights double bond nicely!
  const [expanded, setExpanded] = useState(true);

  const mol = MOLECULES[idx] ?? MOLECULES[0];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন · আণবিক সংকেত বনাম গাঠনিক সংকেত
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            একই অণুর সংক্ষিপ্ত রূপ (আণবিক) বনাম বন্ধন খোলা রূপ (গাঠনিক)!
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
        >
          {expanded ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              সংকুচিত করো (আণবিক)
            </>
          ) : (
            <>
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              খুলে দেখাও (গাঠনিক)
            </>
          )}
        </button>
      </div>

      {/* Molecule selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {MOLECULES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setIdx(i);
              setExpanded(true);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === idx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            <span className="font-mono">{item.formula}</span> ({item.nameBn})
          </button>
        ))}
      </div>

      {/* Side-by-side comparison */}
      <div className="grid gap-4 p-4 sm:grid-cols-2">
        {/* Left: Molecular Formula Card */}
        <div
          className={cn(
            "flex flex-col items-center justify-center rounded-xl border p-5 text-center transition-all",
            !expanded
              ? "border-sky-400 bg-sky-500/15 ring-1 ring-sky-400/40"
              : "border-slate-800 bg-slate-900/60"
          )}
        >
          <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 text-[10.5px] font-bold text-sky-300">
            আণবিক সংকেত (সংক্ষিপ্ত)
          </span>
          <div className="mt-3 font-mono text-5xl font-extrabold tracking-tight text-white">
            {mol.formula}
          </div>
          <div className="mt-2 text-xs font-semibold text-sky-200">
            {mol.nameBn}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-300">
            এটি শুধু বলে দেয় অণুটিতে <strong>কী কী মৌল ও কয়টি পরমাণু</strong> আছে:
            <br />
            <span className="text-slate-100">{mol.atomsCountText}</span>
          </p>
        </div>

        {/* Right: Structural Formula SVG */}
        <div
          className={cn(
            "flex flex-col items-center justify-between rounded-xl border p-3 text-center transition-all",
            expanded
              ? "border-amber-400 bg-amber-500/10 ring-1 ring-amber-400/40"
              : "border-slate-800 bg-slate-900/60"
          )}
        >
          <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10.5px] font-bold text-amber-300">
            গাঠনিক সংকেত (বন্ধনসহ খোলা রূপ)
          </span>

          <svg
            viewBox="0 0 320 184"
            className="mx-auto w-full max-w-[320px]"
            role="img"
            aria-label={`${mol.nameBn} এর গাঠনিক সংকেত`}
          >
            {/* Bond lines appear smoothly when expanded */}
            <g
              style={{
                opacity: expanded ? 1 : 0,
                transition: "opacity 450ms ease",
              }}
            >
              {mol.bonds.map((b, i) => {
                const a = mol.atoms.find((n) => n.id === b.from);
                const c = mol.atoms.find((n) => n.id === b.to);
                if (!a || !c) return null;
                return <g key={i}>{renderBondLines(a, c, b.order)}</g>;
              })}
            </g>

            {/* Atoms smoothly expand from center when toggled */}
            {mol.atoms.map((atom) => {
              const targetX = expanded ? atom.x : 160;
              const targetY = expanded ? atom.y : 92;
              return (
                <g
                  key={atom.id}
                  style={{
                    transform: `translate(${targetX}px, ${targetY}px)`,
                    transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <circle
                    cx={0}
                    cy={0}
                    r={expanded ? 20 : 14}
                    fill={atom.color}
                    stroke="#0f172a"
                    strokeWidth={2}
                    className="transition-all duration-500"
                  />
                  <text
                    x={0}
                    y={5}
                    textAnchor="middle"
                    fontSize={expanded ? "14" : "10"}
                    fontWeight="800"
                    fill="#fff"
                  >
                    {atom.symbol}
                  </text>
                </g>
              );
            })}

            {/* Overlay formula when collapsed */}
            {!expanded && (
              <text
                x={160}
                y={152}
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#94a3b8"
              >
                বন্ধনগুলো দেখতে ‘খুলে দেখাও (গাঠনিক)’ ক্লিক করো!
              </text>
            )}
          </svg>

          <div className="w-full space-y-0.5 text-[11px]">
            <div className="font-mono font-bold text-amber-200">
              {mol.structuralText}
            </div>
            <div className="text-slate-300">{mol.bondSummary}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
