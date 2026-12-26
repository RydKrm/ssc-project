"use client";

import { useState } from "react";
import { CheckCircle2, Eye, Minus, Plus, RotateCcw, Scale } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Reaction Bond Rearrangement Lab (2Na + Cl₂ → 2NaCl & 2H₂ + O₂ → 2H₂O)   */
/* -------------------------------------------------------------------------- */

type RearrangeId = "nacl" | "h2o";
type Stage = 0 | 1 | 2;

const STAGE_LABELS = [
  "১. বিক্রিয়ার আগে",
  "২. পুরোনো বন্ধন ভাঙছে",
  "৩. নতুন বন্ধন ও নতুন ধর্ম!",
];

export function ReactionBondRearrangementLab() {
  const [rxn, setRxn] = useState<RearrangeId>("nacl");
  const [stage, setStage] = useState<Stage>(0);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            ইন্টারেক্টিভ অ্যানিমেশন ১ · রাসায়নিক বিক্রিয়া আসলে কেমন করে ঘটে?
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {rxn === "nacl"
              ? "বিপজ্জনক Na ও বিষাক্ত Cl₂ → নিরাপদ খাদ্যলবণ (2Na + Cl₂ → 2NaCl)!"
              : "দাহ্য H₂ ও দহন-সহায়ক O₂ → আগুন নেভানো পানি (2H₂ + O₂ → 2H₂O)!"}
          </h4>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setRxn("nacl");
              setStage(0);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all",
              rxn === "nacl"
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            2Na + Cl₂
          </button>
          <button
            type="button"
            onClick={() => {
              setRxn("h2o");
              setStage(0);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] font-bold transition-all",
              rxn === "h2o"
                ? "border-sky-400 bg-sky-500/20 text-sky-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            2H₂ + O₂
          </button>
        </div>
      </div>

      {/* Stage Buttons */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        {STAGE_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStage(i as Stage)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              stage === i
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {rxn === "nacl" ? (
          <svg
            viewBox="0 0 460 190"
            className="mx-auto w-full max-w-[490px]"
            role="img"
            aria-label="সোডিয়াম ও ক্লোরিনের বিক্রিয়ায় NaCl গঠন"
          >
            {/* Cl-Cl bond fades during stage 1 and disappears in stage 2 */}
            <line
              x1={296}
              y1={92}
              x2={348}
              y2={92}
              stroke="#34d399"
              strokeWidth={4}
              strokeDasharray={stage === 1 ? "4 4" : undefined}
              style={{
                opacity: stage === 0 ? 1 : stage === 1 ? 0.45 : 0,
                transition: "opacity 500ms ease",
              }}
            />

            {/* Na 1 */}
            <g
              style={{
                transform:
                  stage === 0
                    ? "translate(96px, 66px)"
                    : stage === 1
                      ? "translate(154px, 66px)"
                      : "translate(174px, 68px)",
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle r={21} fill="#fb7185" stroke="#0f172a" strokeWidth={2} />
              <text y={5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                {stage === 2 ? "Na⁺" : "Na"}
              </text>
            </g>

            {/* Na 2 */}
            <g
              style={{
                transform:
                  stage === 0
                    ? "translate(96px, 122px)"
                    : stage === 1
                      ? "translate(154px, 122px)"
                      : "translate(174px, 124px)",
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle r={21} fill="#fb7185" stroke="#0f172a" strokeWidth={2} />
              <text y={5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
                {stage === 2 ? "Na⁺" : "Na"}
              </text>
            </g>

            {/* Cl 1 */}
            <g
              style={{
                transform:
                  stage === 0
                    ? "translate(296px, 92px)"
                    : stage === 1
                      ? "translate(268px, 66px)"
                      : "translate(230px, 68px)",
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle r={24} fill="#34d399" stroke="#0f172a" strokeWidth={2} />
              <text y={5} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">
                {stage === 2 ? "Cl⁻" : "Cl"}
              </text>
            </g>

            {/* Cl 2 */}
            <g
              style={{
                transform:
                  stage === 0
                    ? "translate(348px, 92px)"
                    : stage === 1
                      ? "translate(268px, 122px)"
                      : "translate(230px, 124px)",
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle r={24} fill="#34d399" stroke="#0f172a" strokeWidth={2} />
              <text y={5} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#0f172a">
                {stage === 2 ? "Cl⁻" : "Cl"}
              </text>
            </g>

            {/* New ionic bonds glow */}
            {stage === 2 && (
              <>
                <line x1={195} y1={68} x2={206} y2={68} stroke="#fde047" strokeWidth={4} />
                <line x1={195} y1={124} x2={206} y2={124} stroke="#fde047" strokeWidth={4} />
                <text x={324} y={72} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">
                  NaCl একক ১
                </text>
                <text x={324} y={128} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">
                  NaCl একক ২
                </text>
              </>
            )}

            {/* Top equation banner */}
            <text x={230} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#e2e8f0">
              {stage === 0
                ? "নরম ধাতু Na (২টি)  +  বিষাক্ত গ্যাস Cl₂ (১টি অণু)"
                : stage === 1
                  ? "Cl—Cl বন্ধন ভাঙছে ও Na থেকে e⁻ স্থানান্তর হচ্ছে!"
                  : "সম্পূর্ণ নতুন পদার্থ: ২টি নিরাপদ খাদ্যলবণ একক (2NaCl)!"}
            </text>

            {/* Atom Conservation Readout */}
            <text x={230} y={176} textAnchor="middle" fontSize="10" fill="#6ee7b7">
              মোট পরমাণু সংখ্যা সবসময় সমান: Na = ২টি, Cl = ২টি (কোনো পরমাণু সৃষ্টি বা ধ্বংস হয়নি!)
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 460 190"
            className="mx-auto w-full max-w-[490px]"
            role="img"
            aria-label="হাইড্রোজেন ও অক্সিজেনের বিক্রিয়ায় পানি গঠন"
          >
            {/* Old bonds */}
            <g style={{ opacity: stage === 0 ? 1 : stage === 1 ? 0.35 : 0, transition: "opacity 500ms ease" }}>
              <line x1={74} y1={68} x2={114} y2={68} stroke="#38bdf8" strokeWidth={3.5} />
              <line x1={74} y1={124} x2={114} y2={124} stroke="#38bdf8" strokeWidth={3.5} />
              <line x1={310} y1={88} x2={364} y2={88} stroke="#ef4444" strokeWidth={3.5} />
              <line x1={310} y1={98} x2={364} y2={98} stroke="#ef4444" strokeWidth={3.5} />
            </g>

            {/* New H-O bonds in Stage 2 */}
            {stage === 2 && (
              <g stroke="#fde047" strokeWidth={3.2}>
                <line x1={142} y1={92} x2={112} y2={120} />
                <line x1={142} y1={92} x2={172} y2={120} />
                <line x1={318} y1={92} x2={288} y2={120} />
                <line x1={318} y1={92} x2={348} y2={120} />
              </g>
            )}

            {/* 4 Hydrogen atoms */}
            {[
              { x0: 74, y0: 68, x1: 170, y1: 66, x2: 112, y2: 120 },
              { x0: 114, y0: 68, x1: 204, y1: 66, x2: 172, y2: 120 },
              { x0: 74, y0: 124, x1: 170, y1: 124, x2: 288, y2: 120 },
              { x0: 114, y0: 124, x1: 204, y1: 124, x2: 348, y2: 120 },
            ].map((h, i) => (
              <g
                key={i}
                style={{
                  transform: `translate(${stage === 0 ? h.x0 : stage === 1 ? h.x1 : h.x2}px, ${stage === 0 ? h.y0 : stage === 1 ? h.y1 : h.y2}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle r={13} fill="#38bdf8" stroke="#0f172a" strokeWidth={1.6} />
                <text y={4.5} textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
                  H
                </text>
              </g>
            ))}

            {/* 2 Oxygen atoms */}
            {[
              { x0: 310, y0: 93, x1: 266, y1: 72, x2: 142, y2: 92 },
              { x0: 364, y0: 93, x1: 266, y1: 122, x2: 318, y2: 92 },
            ].map((o, i) => (
              <g
                key={i}
                style={{
                  transform: `translate(${stage === 0 ? o.x0 : stage === 1 ? o.x1 : o.x2}px, ${stage === 0 ? o.y0 : stage === 1 ? o.y1 : o.y2}px)`,
                  transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <circle r={20} fill="#ef4444" stroke="#0f172a" strokeWidth={2} />
                <text y={5} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#fff">
                  O
                </text>
              </g>
            ))}

            <text x={230} y={24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#e2e8f0">
              {stage === 0
                ? "দাহ্য H₂ (২টি অণু)  +  দহন-সহায়ক O₂ (১টি অণু)"
                : stage === 1
                  ? "পুরোনো H—H ও O=O বন্ধন ভেঙে পরমাণুগুলো আলাদা হচ্ছে!"
                  : "সম্পূর্ণ নতুন পদার্থ: ২টি তরল পানির অণু (2H₂O)!"}
            </text>

            <text x={230} y={176} textAnchor="middle" fontSize="10" fill="#6ee7b7">
              মোট পরমাণু সংখ্যা সবসময় সমান: H = ৪টি, O = ২টি (শুধু সাজানোর ধরন বদলেছে!)
            </text>
          </svg>
        )}

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-100">
            <strong>বিক্রিয়ার আগে:</strong>{" "}
            {rxn === "nacl"
              ? "Na পানিতে আগুন ধরিয়ে দেয়; Cl₂ সবুজাভ বিষাক্ত গ্যাস!"
              : "H₂ নিজেই দাহ্য গ্যাস; O₂ আগুন জ্বলতে সাহায্য করে!"}
          </div>
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-100">
            <strong>বিক্রিয়ার পরে:</strong>{" "}
            {rxn === "nacl"
              ? "NaCl হলো সাদা, নিরাপদ, খাওয়ার উপযোগী খাদ্যলবণ!"
              : "H₂O হলো তরল পানি — যা বরং আগুন নিভিয়ে ফেলে!"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Interactive Equation Balancer Lab                                       */
/* -------------------------------------------------------------------------- */

interface TermDef {
  formula: string;
  atoms: Record<string, number>;
  color: string;
}

interface EquationChallenge {
  id: string;
  label: string;
  reactants: TermDef[];
  products: TermDef[];
  solution: number[]; // coefficients [r0, r1, ..., p0, p1, ...]
  tip: string;
}

const CHALLENGES: EquationChallenge[] = [
  {
    id: "nacl",
    label: "Na + Cl₂ → NaCl",
    reactants: [
      { formula: "Na", atoms: { Na: 1 }, color: "#fb7185" },
      { formula: "Cl₂", atoms: { Cl: 2 }, color: "#34d399" },
    ],
    products: [{ formula: "NaCl", atoms: { Na: 1, Cl: 1 }, color: "#fbbf24" }],
    solution: [2, 1, 2],
    tip: "বামে Cl ২টি কিন্তু ডানে ১টি — তাই NaCl-এর সামনে 2 বসাও, তারপর Na-এর সামনে 2!",
  },
  {
    id: "h2o",
    label: "H₂ + O₂ → H₂O",
    reactants: [
      { formula: "H₂", atoms: { H: 2 }, color: "#38bdf8" },
      { formula: "O₂", atoms: { O: 2 }, color: "#fb7185" },
    ],
    products: [{ formula: "H₂O", atoms: { H: 2, O: 1 }, color: "#a78bfa" }],
    solution: [2, 1, 2],
    tip: "বামে O ২টি কিন্তু ডানে ১টি — তাই H₂O-এর সামনে 2 বসাও। এতে H হবে ৪টি, তাই H₂-এর সামনেও 2 বসাও!",
  },
  {
    id: "nh3",
    label: "N₂ + H₂ → NH₃",
    reactants: [
      { formula: "N₂", atoms: { N: 2 }, color: "#818cf8" },
      { formula: "H₂", atoms: { H: 2 }, color: "#38bdf8" },
    ],
    products: [{ formula: "NH₃", atoms: { N: 1, H: 3 }, color: "#34d399" }],
    solution: [1, 3, 2],
    tip: "আগে N মেলাতে NH₃-এর সামনে 2 বসাও। এতে H হবে 2×3 = 6টি — তাই H₂-এর সামনে 3 বসাও!",
  },
  {
    id: "ch4",
    label: "CH₄ + O₂ → CO₂ + H₂O",
    reactants: [
      { formula: "CH₄", atoms: { C: 1, H: 4 }, color: "#a78bfa" },
      { formula: "O₂", atoms: { O: 2 }, color: "#fb7185" },
    ],
    products: [
      { formula: "CO₂", atoms: { C: 1, O: 2 }, color: "#fbbf24" },
      { formula: "H₂O", atoms: { H: 2, O: 1 }, color: "#38bdf8" },
    ],
    solution: [1, 2, 1, 2],
    tip: "C সমান (১=১)। H মেলাতে H₂O-এর সামনে 2 বসাও। এবার ডানে মোট O = 2 + 2 = 4টি — তাই O₂-এর সামনে 2!",
  },
  {
    id: "fe2o3",
    label: "Fe + O₂ → Fe₂O₃",
    reactants: [
      { formula: "Fe", atoms: { Fe: 1 }, color: "#fb923c" },
      { formula: "O₂", atoms: { O: 2 }, color: "#fb7185" },
    ],
    products: [{ formula: "Fe₂O₃", atoms: { Fe: 2, O: 3 }, color: "#f472b6" }],
    solution: [4, 3, 2],
    tip: "O-এর সংখ্যা ২ ও ৩-এর ল.সা.গু ৬! তাই O₂-এর সামনে 3 ও Fe₂O₃-এর সামনে 2 বসাও। শেষে Fe হবে 2×2 = 4!",
  },
];

export function EquationBalancerLab() {
  const [idx, setIdx] = useState(0);
  const challenge = CHALLENGES[idx] ?? CHALLENGES[0];
  const totalTerms = challenge.reactants.length + challenge.products.length;
  const [coeffs, setCoeffs] = useState<number[]>([1, 1, 1]);

  const selectChallenge = (newIdx: number) => {
    setIdx(newIdx);
    const ch = CHALLENGES[newIdx] ?? CHALLENGES[0];
    setCoeffs(Array.from({ length: ch.reactants.length + ch.products.length }, () => 1));
  };

  const adjustCoeff = (termIdx: number, delta: number) => {
    setCoeffs((prev) =>
      prev.map((val, i) => (i === termIdx ? Math.max(1, Math.min(6, val + delta)) : val))
    );
  };

  const allElements = Array.from(
    new Set(
      [...challenge.reactants, ...challenge.products].flatMap((t) =>
        Object.keys(t.atoms)
      )
    )
  );

  const countSide = (terms: TermDef[], offset: number, el: string) =>
    terms.reduce((sum, t, i) => sum + (t.atoms[el] ?? 0) * (coeffs[offset + i] ?? 1), 0);

  const comparisons = allElements.map((el) => {
    const left = countSide(challenge.reactants, 0, el);
    const right = countSide(challenge.products, challenge.reactants.length, el);
    return { el, left, right, matched: left === right };
  });

  const isBalanced = comparisons.every((c) => c.matched);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-300">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ২ · নিজে হাতে সমীকরণ সমতা করো!
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            শুধু সামনের সহগ (− / +) বদলে দুই পাশের পরমাণু সমান করো!
          </h4>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setCoeffs([...challenge.solution])}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-sky-400/60 bg-sky-500/20 px-2.5 py-1 text-[11px] font-bold text-sky-200 hover:bg-sky-500/30"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            সঠিক উত্তর
          </button>
          <button
            type="button"
            onClick={() => setCoeffs(Array.from({ length: totalTerms }, () => 1))}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-slate-300 hover:border-slate-500"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            রিসেট
          </button>
        </div>
      </div>

      {/* Challenge Selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {CHALLENGES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectChallenge(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold transition-all",
              i === idx
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Interactive Coefficient Equation Bar */}
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/75 px-3 py-4">
          {challenge.reactants.map((t, i) => (
            <div key={`r-${t.formula}`} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/80 px-2.5 py-2">
                <div className="flex items-center gap-1.5">
                  <span
                    className="rounded-md px-2 py-0.5 font-mono text-lg font-extrabold text-slate-950"
                    style={{ backgroundColor: t.color }}
                  >
                    {coeffs[i] ?? 1}
                  </span>
                  <span className="font-mono text-lg font-extrabold text-white">
                    {t.formula}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={`${t.formula} সহগ কমাও`}
                    onClick={() => adjustCoeff(i, -1)}
                    className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-400"
                  >
                    <Minus className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={`${t.formula} সহগ বাড়াও`}
                    onClick={() => adjustCoeff(i, 1)}
                    className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-400"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
              {i < challenge.reactants.length - 1 && (
                <span className="text-lg font-extrabold text-slate-400">+</span>
              )}
            </div>
          ))}

          <span className="px-2 text-2xl font-extrabold text-amber-300">→</span>

          {challenge.products.map((t, i) => {
            const cIdx = challenge.reactants.length + i;
            return (
              <div key={`p-${t.formula}`} className="flex items-center gap-2">
                <div className="flex flex-col items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/80 px-2.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="rounded-md px-2 py-0.5 font-mono text-lg font-extrabold text-slate-950"
                      style={{ backgroundColor: t.color }}
                    >
                      {coeffs[cIdx] ?? 1}
                    </span>
                    <span className="font-mono text-lg font-extrabold text-white">
                      {t.formula}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={`${t.formula} সহগ কমাও`}
                      onClick={() => adjustCoeff(cIdx, -1)}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-400"
                    >
                      <Minus className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label={`${t.formula} সহগ বাড়াও`}
                      onClick={() => adjustCoeff(cIdx, 1)}
                      className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-400"
                    >
                      <Plus className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                {i < challenge.products.length - 1 && (
                  <span className="text-lg font-extrabold text-slate-400">+</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Atom Balance Comparison Grid */}
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {comparisons.map((c) => (
            <div
              key={c.el}
              className={cn(
                "flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition-colors",
                c.matched
                  ? "border-emerald-400/60 bg-emerald-500/12 text-emerald-100"
                  : "border-amber-400/50 bg-amber-500/10 text-amber-100"
              )}
            >
              <span className="font-mono text-sm font-extrabold">{c.el}</span>
              <span className="font-mono text-xs font-bold">
                বামে: {toBanglaDigits(c.left)} {c.matched ? "=" : "≠"} ডানে:{" "}
                {toBanglaDigits(c.right)}
              </span>
              <span className="text-xs font-extrabold">
                {c.matched ? "✓ সমান" : "অসমান"}
              </span>
            </div>
          ))}
        </div>

        {/* Status / Hint */}
        {isBalanced ? (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-400/60 bg-emerald-500/15 px-3.5 py-2.5 text-xs font-bold text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            দারুণ! সমীকরণটি সম্পূর্ণ সমতাকৃত — দুপাশে প্রতিটি মৌলের পরমাণু সংখ্যা সমান!
          </div>
        ) : (
          <div className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-[11px] text-slate-300">
            💡 <strong>হিন্ট:</strong> {challenge.tip}
          </div>
        )}
      </div>
    </div>
  );
}
