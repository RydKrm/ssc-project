"use client";

import { useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

type RuleTag = "equal" | "crisscross" | "simplify" | "radical";

interface FormulaExample {
  id: string;
  formula: string;
  nameBn: string;
  rule: RuleTag;
  ruleLabel: string;
  leftSymbol: string;
  leftValency: number;
  leftIsRadical?: boolean;
  rightSymbol: string;
  rightValency: number;
  rightIsRadical?: boolean;
  gcd?: number;
  rawStep?: string;
  note: string;
}

const SUB_DIGITS = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];

function toSub(n: number): string {
  return String(n)
    .split("")
    .map((d) => SUB_DIGITS[Number(d)] ?? d)
    .join("");
}

const EXAMPLES: FormulaExample[] = [
  {
    id: "hcl",
    formula: "HCl",
    nameBn: "হাইড্রোজেন ক্লোরাইড",
    rule: "equal",
    ruleLabel: "নিয়ম ১: সমান যোজনী",
    leftSymbol: "H",
    leftValency: 1,
    rightSymbol: "Cl",
    rightValency: 1,
    note: "দুজনেরই যোজনী ১ — সমান বলে নিচে কোনো সংখ্যা লেখা লাগে না!",
  },
  {
    id: "mgo",
    formula: "MgO",
    nameBn: "ম্যাগনেসিয়াম অক্সাইড",
    rule: "equal",
    ruleLabel: "নিয়ম ১: সমান যোজনী",
    leftSymbol: "Mg",
    leftValency: 2,
    rightSymbol: "O",
    rightValency: 2,
    gcd: 2,
    rawStep: "Mg₂O₂ → ২ দিয়ে ভাগ → MgO",
    note: "দুজনেরই যোজনী ২ — সমান বলে কাটাকাটি হয়ে MgO হয়!",
  },
  {
    id: "caco3",
    formula: "CaCO₃",
    nameBn: "ক্যালসিয়াম কার্বনেট (চুনাপাথর)",
    rule: "equal",
    ruleLabel: "নিয়ম ১: সমান যোজনী",
    leftSymbol: "Ca",
    leftValency: 2,
    rightSymbol: "CO₃",
    rightValency: 2,
    rightIsRadical: true,
    gcd: 2,
    rawStep: "Ca₂(CO₃)₂ → ২ দিয়ে ভাগ → CaCO₃",
    note: "উভয়ের যোজনী ২ — সমান হওয়ায় বন্ধনীও লাগছে না, সরাসরি CaCO₃!",
  },
  {
    id: "h2o",
    formula: "H₂O",
    nameBn: "পানি",
    rule: "crisscross",
    ruleLabel: "নিয়ম ২: আড়াআড়ি বিনিময়",
    leftSymbol: "H",
    leftValency: 1,
    rightSymbol: "O",
    rightValency: 2,
    note: "O-এর যোজনী ২ গেল H-এর নিচে, আর H-এর ১ উহ্য থাকল → H₂O!",
  },
  {
    id: "cacl2",
    formula: "CaCl₂",
    nameBn: "ক্যালসিয়াম ক্লোরাইড",
    rule: "crisscross",
    ruleLabel: "নিয়ম ২: আড়াআড়ি বিনিময়",
    leftSymbol: "Ca",
    leftValency: 2,
    rightSymbol: "Cl",
    rightValency: 1,
    note: "Ca-এর যোজনী ২ গেল Cl-এর নিচে → CaCl₂!",
  },
  {
    id: "al2o3",
    formula: "Al₂O₃",
    nameBn: "অ্যালুমিনিয়াম অক্সাইড",
    rule: "crisscross",
    ruleLabel: "নিয়ম ২: আড়াআড়ি বিনিময়",
    leftSymbol: "Al",
    leftValency: 3,
    rightSymbol: "O",
    rightValency: 2,
    note: "Al-এর ৩ গেল O-এর নিচে এবং O-এর ২ গেল Al-এর নিচে → Al₂O₃!",
  },
  {
    id: "fe2o3",
    formula: "Fe₂O₃",
    nameBn: "ফেরিক অক্সাইড (মরিচার মূল উপাদান)",
    rule: "crisscross",
    ruleLabel: "নিয়ম ২: আড়াআড়ি বিনিময়",
    leftSymbol: "Fe",
    leftValency: 3,
    rightSymbol: "O",
    rightValency: 2,
    note: "এখানে লোহার (Fe) যোজনী ৩ এবং অক্সিজেনের (O) যোজনী ২ → Fe₂O₃!",
  },
  {
    id: "co2",
    formula: "CO₂",
    nameBn: "কার্বন ডাইঅক্সাইড",
    rule: "simplify",
    ruleLabel: "নিয়ম ৩: সরলীকরণ",
    leftSymbol: "C",
    leftValency: 4,
    rightSymbol: "O",
    rightValency: 2,
    gcd: 2,
    rawStep: "C₂O₄ → উভয়কে ২ দিয়ে ভাগ → CO₂",
    note: "আড়াআড়ি বসানোর পর ২ ও ৪ দুটোই ২ দিয়ে ভাগ যায় — তাই ছোট করে CO₂ লেখা হয়!",
  },
  {
    id: "so3",
    formula: "SO₃",
    nameBn: "সালফার ট্রাইঅক্সাইড",
    rule: "simplify",
    ruleLabel: "নিয়ম ৩: সরলীকরণ",
    leftSymbol: "S",
    leftValency: 6,
    rightSymbol: "O",
    rightValency: 2,
    gcd: 2,
    rawStep: "S₂O₆ → উভয়কে ২ দিয়ে ভাগ → SO₃",
    note: "এখানে S-এর যোজনী ৬ — ২ ও ৬-কে ২ দিয়ে ভাগ করে সরল রূপ SO₃!",
  },
  {
    id: "caoh2",
    formula: "Ca(OH)₂",
    nameBn: "ক্যালসিয়াম হাইড্রোক্সাইড (চুনের পানি)",
    rule: "radical",
    ruleLabel: "নিয়ম ৪: যৌগমূলকের বন্ধনী",
    leftSymbol: "Ca",
    leftValency: 2,
    rightSymbol: "OH",
    rightValency: 1,
    rightIsRadical: true,
    note: "OH একটি যৌগমূলক এবং এর সংখ্যা ২ (১-এর বেশি) — তাই প্রথম বন্ধনী দিয়ে Ca(OH)₂!",
  },
  {
    id: "nh42so4",
    formula: "(NH₄)₂SO₄",
    nameBn: "অ্যামোনিয়াম সালফেট",
    rule: "radical",
    ruleLabel: "নিয়ম ৪: যৌগমূলকের বন্ধনী",
    leftSymbol: "NH₄",
    leftValency: 1,
    leftIsRadical: true,
    rightSymbol: "SO₄",
    rightValency: 2,
    rightIsRadical: true,
    note: "NH₄ সংখ্যায় ২টি বলে বন্ধনী লাগবে, কিন্তু SO₄ মাত্র ১টি বলে বন্ধনী লাগবে না!",
  },
  {
    id: "al2so43",
    formula: "Al₂(SO₄)₃",
    nameBn: "অ্যালুমিনিয়াম সালফেট",
    rule: "radical",
    ruleLabel: "নিয়ম ৪: যৌগমূলকের বন্ধনী",
    leftSymbol: "Al",
    leftValency: 3,
    rightSymbol: "SO₄",
    rightValency: 2,
    rightIsRadical: true,
    note: "Al-এর ৩ গেল SO₄ যৌগমূলকের বাইরে নিচে এবং SO₄-এর ২ গেল Al-এর নিচে → Al₂(SO₄)₃!",
  },
  {
    id: "ca3po42",
    formula: "Ca₃(PO₄)₂",
    nameBn: "ক্যালসিয়াম ফসফেট",
    rule: "radical",
    ruleLabel: "নিয়ম ৪: যৌগমূলকের বন্ধনী",
    leftSymbol: "Ca",
    leftValency: 2,
    rightSymbol: "PO₄",
    rightValency: 3,
    rightIsRadical: true,
    note: "PO₄ যৌগমূলকের সংখ্যা ২টি — তাই বন্ধনী দিয়ে Ca₃(PO₄)₂!",
  },
];

const RULE_COLOR: Record<RuleTag, string> = {
  equal: "border-emerald-400/50 bg-emerald-500/20 text-emerald-200",
  crisscross: "border-sky-400/50 bg-sky-500/20 text-sky-200",
  simplify: "border-amber-400/50 bg-amber-500/20 text-amber-200",
  radical: "border-purple-400/50 bg-purple-500/20 text-purple-200",
};

export function ChemicalFormulaCrissCrossLab() {
  const [idx, setIdx] = useState(11); // Al₂(SO₄)₃ shows radical + criss-cross immediately!
  const [crossed, setCrossed] = useState(true);

  const ex = EXAMPLES[idx] ?? EXAMPLES[0];
  const gcd = ex.gcd ?? 1;
  const finalLeftCount = ex.rightValency / gcd;
  const finalRightCount = ex.leftValency / gcd;

  const formattedLeft =
    ex.leftIsRadical && finalLeftCount > 1
      ? `(${ex.leftSymbol})`
      : ex.leftSymbol;
  const formattedRight =
    ex.rightIsRadical && finalRightCount > 1
      ? `(${ex.rightSymbol})`
      : ex.rightSymbol;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন · ক্রিস-ক্রস (আড়াআড়ি) সংকেত নির্মাতা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            যেকোনো যৌগ বেছে নাও — যোজনী আড়াআড়ি বসে কীভাবে সংকেত তৈরি হয় দেখো!
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setCrossed((c) => !c)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/20 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
        >
          {crossed ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              আগের ধাপ
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              আড়াআড়ি বসাও!
            </>
          )}
        </button>
      </div>

      {/* Compound Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {EXAMPLES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setIdx(i);
              setCrossed(false);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition-all",
              i === idx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.formula}
          </button>
        ))}
      </div>

      {/* Criss-Cross SVG Stage */}
      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.15fr_1fr]">
        <svg
          viewBox="0 0 320 180"
          className="mx-auto w-full max-w-[340px]"
          role="img"
          aria-label={`${ex.nameBn} এর সংকেত গঠনের আড়াআড়ি নিয়ম`}
        >
          {/* Labels */}
          <text x={92} y={24} textAnchor="middle" fontSize="9.5" fill="#94a3b8">
            ১ম অংশ {ex.leftIsRadical ? "(যৌগমূলক)" : "(মৌল)"}
          </text>
          <text x={228} y={24} textAnchor="middle" fontSize="9.5" fill="#94a3b8">
            ২য় অংশ {ex.rightIsRadical ? "(যৌগমূলক)" : "(মৌল)"}
          </text>

          {/* Criss-cross arrows */}
          {crossed && (
            <>
              <path
                d="M 100 58 Q 160 88 214 114"
                fill="none"
                stroke="#38bdf8"
                strokeWidth={2}
                strokeDasharray="5 4"
              />
              <path
                d="M 220 58 Q 160 88 106 114"
                fill="none"
                stroke="#fbbf24"
                strokeWidth={2}
                strokeDasharray="5 4"
              />
            </>
          )}

          {/* Left Symbol Box */}
          <rect
            x={50}
            y={72}
            width={84}
            height={40}
            rx={10}
            fill="rgba(56,189,248,0.14)"
            stroke="#38bdf8"
            strokeWidth={1.6}
          />
          <text x={92} y={98} textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">
            {ex.leftSymbol}
          </text>

          {/* Right Symbol Box */}
          <rect
            x={186}
            y={72}
            width={84}
            height={40}
            rx={10}
            fill="rgba(251,191,36,0.14)"
            stroke="#fbbf24"
            strokeWidth={1.6}
          />
          <text x={228} y={98} textAnchor="middle" fontSize="20" fontWeight="800" fill="#fff">
            {ex.rightSymbol}
          </text>

          {/* Left Valency Badge -> moves to bottom-right */}
          <g
            style={{
              transform: crossed
                ? "translate(136px, 84px)"
                : "translate(0px, 0px)",
              transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={92} cy={48} r={14} fill="#0ea5e9" stroke="#fff" strokeWidth={1.4} />
            <text x={92} y={53} textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
              {toBanglaDigits(ex.leftValency)}
            </text>
          </g>

          {/* Right Valency Badge -> moves to bottom-left */}
          <g
            style={{
              transform: crossed
                ? "translate(-136px, 84px)"
                : "translate(0px, 0px)",
              transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <circle cx={228} cy={48} r={14} fill="#f59e0b" stroke="#fff" strokeWidth={1.4} />
            <text x={228} y={53} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              {toBanglaDigits(ex.rightValency)}
            </text>
          </g>

          <text x={160} y={168} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {crossed
              ? `আড়াআড়ি: ${ex.leftSymbol} এর নিচে ${toBanglaDigits(ex.rightValency)}, ${ex.rightSymbol} এর নিচে ${toBanglaDigits(ex.leftValency)}`
              : "‘আড়াআড়ি বসাও!’ বাটনে ক্লিক করে যোজনী অদলবদল দেখো"}
          </text>
        </svg>

        {/* Live Result Card */}
        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold",
                RULE_COLOR[ex.rule]
              )}
            >
              {ex.ruleLabel}
            </span>
          </div>

          <div>
            <div className="text-[10.5px] text-slate-400">চূড়ান্ত সংকেত:</div>
            <div className="font-mono text-2xl font-extrabold tracking-tight text-white">
              {formattedLeft}
              {finalLeftCount > 1 ? toSub(finalLeftCount) : ""}
              {formattedRight}
              {finalRightCount > 1 ? toSub(finalRightCount) : ""}
            </div>
            <div className="text-xs font-semibold text-sky-200">{ex.nameBn}</div>
          </div>

          {ex.rawStep && (
            <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-1.5 font-mono text-[11px] font-semibold text-amber-200">
              সরলীকরণ: {ex.rawStep}
            </div>
          )}

          <p className="text-xs leading-relaxed text-slate-300">{ex.note}</p>
        </div>
      </div>
    </div>
  );
}
