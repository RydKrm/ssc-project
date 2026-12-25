"use client";

import { useState } from "react";
import { cn, toBanglaDigits } from "@/lib/utils";

interface SymbolItem {
  symbol: string;
  bangla: string;
  sourceName: string;
  highlightIndexes: number[];
  rule: string;
  isLatin?: boolean;
  englishName?: string;
}

const SYMBOL_EXAMPLES: SymbolItem[] = [
  { symbol: "H", bangla: "হাইড্রোজেন", sourceName: "Hydrogen", highlightIndexes: [0], rule: "নিয়ম ১: প্রথম ১টি বড় অক্ষর" },
  { symbol: "O", bangla: "অক্সিজেন", sourceName: "Oxygen", highlightIndexes: [0], rule: "নিয়ম ১: প্রথম ১টি বড় অক্ষর" },
  { symbol: "C", bangla: "কার্বন", sourceName: "Carbon", highlightIndexes: [0], rule: "নিয়ম ১: প্রথম ১টি বড় অক্ষর" },
  { symbol: "He", bangla: "হিলিয়াম", sourceName: "Helium", highlightIndexes: [0, 1], rule: "নিয়ম ২: ১মটি বড় + ২য়টি ছোট" },
  { symbol: "Ca", bangla: "ক্যালসিয়াম", sourceName: "Calcium", highlightIndexes: [0, 1], rule: "নিয়ম ২: ১মটি বড় + ২য়টি ছোট" },
  { symbol: "Cl", bangla: "ক্লোরিন", sourceName: "Chlorine", highlightIndexes: [0, 2], rule: "নিয়ম ২: ১মটি বড় + ৩য়টি ছোট" },
  { symbol: "Mg", bangla: "ম্যাগনেসিয়াম", sourceName: "Magnesium", highlightIndexes: [0, 2], rule: "নিয়ম ২: ১মটি বড় + ৩য়টি ছোট" },
  { symbol: "Na", bangla: "সোডিয়াম", sourceName: "Natrium", highlightIndexes: [0, 1], rule: "নিয়ম ৩: ল্যাটিন নাম থেকে", isLatin: true, englishName: "Sodium" },
  { symbol: "K", bangla: "পটাশিয়াম", sourceName: "Kalium", highlightIndexes: [0], rule: "নিয়ম ৩: ল্যাটিন নাম থেকে", isLatin: true, englishName: "Potassium" },
  { symbol: "Fe", bangla: "লোহা (আয়রন)", sourceName: "Ferrum", highlightIndexes: [0, 1], rule: "নিয়ম ৩: ল্যাটিন নাম থেকে", isLatin: true, englishName: "Iron" },
  { symbol: "Cu", bangla: "তামা (কপার)", sourceName: "Cuprum", highlightIndexes: [0, 1], rule: "নিয়ম ৩: ল্যাটিন নাম থেকে", isLatin: true, englishName: "Copper" },
  { symbol: "Au", bangla: "সোনা (গোল্ড)", sourceName: "Aurum", highlightIndexes: [0, 1], rule: "নিয়ম ৩: ল্যাটিন নাম থেকে", isLatin: true, englishName: "Gold" },
];

interface MoleculeAtom {
  x: number;
  y: number;
  r: number;
  color: string;
  label: string;
}

interface FormulaItem {
  formula: string;
  name: string;
  kind: "মৌলিক অণু" | "যৌগিক অণু";
  breakdown: string;
  atoms: MoleculeAtom[];
  bonds: Array<[number, number]>;
}

const FORMULA_EXAMPLES: FormulaItem[] = [
  {
    formula: "H₂",
    name: "হাইড্রোজেন গ্যাস",
    kind: "মৌলিক অণু",
    breakdown: "২টি হাইড্রোজেন পরমাণু একসাথে যুক্ত",
    atoms: [
      { x: 185, y: 108, r: 24, color: "#cbd5e1", label: "H" },
      { x: 255, y: 108, r: 24, color: "#cbd5e1", label: "H" },
    ],
    bonds: [[0, 1]],
  },
  {
    formula: "O₂",
    name: "অক্সিজেন গ্যাস",
    kind: "মৌলিক অণু",
    breakdown: "২টি অক্সিজেন পরমাণু একসাথে যুক্ত",
    atoms: [
      { x: 180, y: 108, r: 28, color: "#ef4444", label: "O" },
      { x: 260, y: 108, r: 28, color: "#ef4444", label: "O" },
    ],
    bonds: [[0, 1]],
  },
  {
    formula: "O₃",
    name: "ওজোন গ্যাস",
    kind: "মৌলিক অণু",
    breakdown: "৩টি অক্সিজেন পরমাণু একসাথে যুক্ত",
    atoms: [
      { x: 220, y: 74, r: 24, color: "#ef4444", label: "O" },
      { x: 162, y: 130, r: 24, color: "#ef4444", label: "O" },
      { x: 278, y: 130, r: 24, color: "#ef4444", label: "O" },
    ],
    bonds: [
      [0, 1],
      [0, 2],
    ],
  },
  {
    formula: "H₂O",
    name: "পানি",
    kind: "যৌগিক অণু",
    breakdown: "২টি হাইড্রোজেন (H) + ১টি অক্সিজেন (O)",
    atoms: [
      { x: 220, y: 112, r: 28, color: "#ef4444", label: "O" },
      { x: 166, y: 76, r: 19, color: "#cbd5e1", label: "H" },
      { x: 274, y: 76, r: 19, color: "#cbd5e1", label: "H" },
    ],
    bonds: [
      [0, 1],
      [0, 2],
    ],
  },
  {
    formula: "CO₂",
    name: "কার্বন ডাই-অক্সাইড",
    kind: "যৌগিক অণু",
    breakdown: "১টি কার্বন (C) + ২টি অক্সিজেন (O)",
    atoms: [
      { x: 220, y: 108, r: 25, color: "#64748b", label: "C" },
      { x: 146, y: 108, r: 24, color: "#ef4444", label: "O" },
      { x: 294, y: 108, r: 24, color: "#ef4444", label: "O" },
    ],
    bonds: [
      [0, 1],
      [0, 2],
    ],
  },
  {
    formula: "NH₃",
    name: "অ্যামোনিয়া",
    kind: "যৌগিক অণু",
    breakdown: "১টি নাইট্রোজেন (N) + ৩টি হাইড্রোজেন (H)",
    atoms: [
      { x: 220, y: 84, r: 26, color: "#3b82f6", label: "N" },
      { x: 160, y: 136, r: 18, color: "#cbd5e1", label: "H" },
      { x: 220, y: 146, r: 18, color: "#cbd5e1", label: "H" },
      { x: 280, y: 136, r: 18, color: "#cbd5e1", label: "H" },
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
  },
  {
    formula: "CH₄",
    name: "মিথেন (প্রাকৃতিক গ্যাস)",
    kind: "যৌগিক অণু",
    breakdown: "১টি কার্বন (C) + ৪টি হাইড্রোজেন (H)",
    atoms: [
      { x: 220, y: 108, r: 25, color: "#64748b", label: "C" },
      { x: 220, y: 48, r: 17, color: "#cbd5e1", label: "H" },
      { x: 162, y: 134, r: 17, color: "#cbd5e1", label: "H" },
      { x: 278, y: 134, r: 17, color: "#cbd5e1", label: "H" },
      { x: 220, y: 166, r: 17, color: "#cbd5e1", label: "H" },
    ],
    bonds: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
    ],
  },
  {
    formula: "NaCl",
    name: "খাবার লবণ (একক জোড়া)",
    kind: "যৌগিক অণু",
    breakdown: "১টি সোডিয়াম (Na) + ১টি ক্লোরিন (Cl)",
    atoms: [
      { x: 178, y: 108, r: 24, color: "#a855f7", label: "Na" },
      { x: 262, y: 108, r: 28, color: "#22c55e", label: "Cl" },
    ],
    bonds: [[0, 1]],
  },
];

export function SymbolAndFormulaBuilderAnimation() {
  const [tab, setTab] = useState<"symbol" | "formula">("symbol");
  const [symbolIdx, setSymbolIdx] = useState(0);
  const [formulaIdx, setFormulaIdx] = useState(3); // H2O default

  const activeSym = SYMBOL_EXAMPLES[symbolIdx];
  const activeForm = FORMULA_EXAMPLES[formulaIdx];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            ইন্টারেক্টিভ ল্যাব · প্রতীক ও সংকেত তৈরির নিয়ম
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-foreground sm:text-base">
            {tab === "symbol"
              ? "কোন অক্ষরগুলো নিয়ে মৌলের প্রতীক তৈরি হয়েছে দেখো!"
              : "সংকেতের নিচের সংখ্যাগুলো ঠিক কয়টি পরমাণু বোঝায় দেখো!"}
          </h4>
        </div>

        <div className="flex gap-1 rounded-xl border border-border bg-surface p-1">
          <button
            type="button"
            onClick={() => setTab("symbol")}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors",
              tab === "symbol"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            প্রতীক (Symbol)
          </button>
          <button
            type="button"
            onClick={() => setTab("formula")}
            className={cn(
              "cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-colors",
              tab === "formula"
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            সংকেত (Formula)
          </button>
        </div>
      </div>

      {tab === "symbol" ? (
        <div className="space-y-4 p-4">
          {/* Element chip picker */}
          <div className="flex flex-wrap gap-1.5">
            {SYMBOL_EXAMPLES.map((item, idx) => (
              <button
                key={item.symbol}
                type="button"
                onClick={() => setSymbolIdx(idx)}
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                  symbolIdx === idx
                    ? "border-accent bg-accent/10 font-semibold text-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                <span className="font-mono font-bold">{item.symbol}</span> ·{" "}
                {item.bangla}
              </button>
            ))}
          </div>

          {/* Visual breakdown stage */}
          <div className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-7 text-center text-white">
            <div className="inline-block rounded-full border border-blue-400/40 bg-blue-500/15 px-3 py-0.5 text-[11px] font-semibold text-blue-300">
              {activeSym.rule}
            </div>

            {activeSym.isLatin && activeSym.englishName ? (
              <p className="mt-2 text-xs text-slate-400">
                ইংরেজি নাম: {activeSym.englishName} → ল্যাটিন নাম থেকে নেওয়া
              </p>
            ) : (
              <p className="mt-2 text-xs text-slate-400">
                বাংলা নাম: {activeSym.bangla}
              </p>
            )}

            {/* Source word with highlighted letters */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1">
              {activeSym.sourceName.split("").map((ch, i) => {
                const picked = activeSym.highlightIndexes.includes(i);
                return (
                  <span
                    key={i}
                    className={cn(
                      "inline-flex h-10 w-8 items-center justify-center rounded-lg font-mono text-xl font-bold transition-all sm:h-12 sm:w-10 sm:text-2xl",
                      picked
                        ? "scale-105 bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/30"
                        : "bg-slate-800/80 text-slate-400"
                    )}
                  >
                    {ch}
                  </span>
                );
              })}
            </div>

            <div className="my-3 text-lg text-amber-400">↓</div>

            {/* Resulting Symbol Card */}
            <div className="mx-auto inline-flex min-w-[110px] flex-col items-center rounded-2xl border-2 border-amber-400/80 bg-slate-900 px-6 py-3 shadow-lg">
              <span className="font-mono text-4xl font-extrabold tracking-wide text-amber-300">
                {activeSym.symbol}
              </span>
              <span className="mt-1 text-[11px] text-slate-300">
                {activeSym.bangla}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 p-4">
          {/* Formula picker */}
          <div className="flex flex-wrap gap-1.5">
            {FORMULA_EXAMPLES.map((item, idx) => (
              <button
                key={item.formula}
                type="button"
                onClick={() => setFormulaIdx(idx)}
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-1 text-xs transition-colors",
                  formulaIdx === idx
                    ? "border-accent bg-accent/10 font-semibold text-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                )}
              >
                <span className="font-mono font-bold">{item.formula}</span> ·{" "}
                {item.name}
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-3">
            <svg
              viewBox="0 0 440 212"
              className="h-auto w-full"
              role="img"
              aria-label={`${activeForm.name} এর রাসায়নিক সংকেত ${activeForm.formula} ও এর অণু গঠন`}
            >
              <text
                x="220"
                y="24"
                textAnchor="middle"
                fill="#fde68a"
                fontSize="12"
                fontWeight="700"
              >
                {activeForm.name} ({activeForm.kind})
              </text>

              {/* Bonds */}
              {activeForm.bonds.map(([a, b], i) => (
                <line
                  key={i}
                  x1={activeForm.atoms[a].x}
                  y1={activeForm.atoms[a].y}
                  x2={activeForm.atoms[b].x}
                  y2={activeForm.atoms[b].y}
                  stroke="#94a3b8"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              ))}

              {/* Atoms */}
              {activeForm.atoms.map((atom, i) => (
                <g key={i}>
                  <circle
                    cx={atom.x}
                    cy={atom.y}
                    r={atom.r}
                    fill={atom.color}
                    stroke="#f8fafc"
                    strokeWidth="1.6"
                  />
                  <text
                    x={atom.x}
                    y={atom.y + 4.5}
                    textAnchor="middle"
                    fill={atom.color === "#cbd5e1" ? "#0f172a" : "#ffffff"}
                    fontSize={atom.r >= 24 ? "13" : "11"}
                    fontWeight="800"
                  >
                    {atom.label}
                  </text>
                </g>
              ))}

              {/* Bottom summary */}
              <text
                x="220"
                y="198"
                textAnchor="middle"
                fill="#7dd3fc"
                fontSize="10.8"
                fontWeight="700"
              >
                সংকেত: {activeForm.formula} → {activeForm.breakdown} (মোট{" "}
                {toBanglaDigits(activeForm.atoms.length)}টি পরমাণু)
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
