"use client";

import { useState } from "react";
import { Beaker, FlaskConical, Scale } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const AVOGADRO_SSC = 6.023; // × 10²³ (NCTB SSC convention)

function formatAvogadroProduct(moles: number): string {
  const coeff = moles * AVOGADRO_SSC;
  if (coeff >= 10) {
    return `${(coeff / 10).toFixed(4).replace(/\.?0+$/, "")} × 10²⁴`;
  }
  return `${coeff.toFixed(3).replace(/\.?0+$/, "")} × 10²³`;
}

function formatNum(val: number, maxDec = 2): string {
  const rounded = Number(val.toFixed(maxDec));
  return String(rounded);
}

/* -------------------------------------------------------------------------- */
/* 1. Mole Balance & Molecular Formula Explorer                               */
/* -------------------------------------------------------------------------- */

interface SubstanceInfo {
  id: string;
  formula: string;
  nameBn: string;
  molarMass: number;
  kindLabel: string;
  color: string;
  parts: Array<{ label: string; countPerMol: number; atomicMass: number }>;
}

const SUBSTANCES: SubstanceInfo[] = [
  {
    id: "h2o",
    formula: "H₂O",
    nameBn: "পানি",
    molarMass: 18,
    kindLabel: "অণু",
    color: "#38bdf8",
    parts: [
      { label: "H পরমাণু", countPerMol: 2, atomicMass: 1 },
      { label: "O পরমাণু", countPerMol: 1, atomicMass: 16 },
    ],
  },
  {
    id: "co2",
    formula: "CO₂",
    nameBn: "কার্বন ডাইঅক্সাইড",
    molarMass: 44,
    kindLabel: "অণু",
    color: "#a78bfa",
    parts: [
      { label: "C পরমাণু", countPerMol: 1, atomicMass: 12 },
      { label: "O পরমাণু", countPerMol: 2, atomicMass: 16 },
    ],
  },
  {
    id: "o2",
    formula: "O₂",
    nameBn: "অক্সিজেন গ্যাস",
    molarMass: 32,
    kindLabel: "অণু",
    color: "#fb7185",
    parts: [{ label: "O পরমাণু", countPerMol: 2, atomicMass: 16 }],
  },
  {
    id: "nacl",
    formula: "NaCl",
    nameBn: "খাদ্যলবণ",
    molarMass: 58.5,
    kindLabel: "সংকেত একক (আয়ন জোড়া)",
    color: "#34d399",
    parts: [
      { label: "Na⁺ আয়ন", countPerMol: 1, atomicMass: 23 },
      { label: "Cl⁻ আয়ন", countPerMol: 1, atomicMass: 35.5 },
    ],
  },
  {
    id: "h2so4",
    formula: "H₂SO₄",
    nameBn: "সালফিউরিক এসিড",
    molarMass: 98,
    kindLabel: "অণু",
    color: "#fbbf24",
    parts: [
      { label: "H পরমাণু", countPerMol: 2, atomicMass: 1 },
      { label: "S পরমাণু", countPerMol: 1, atomicMass: 32 },
      { label: "O পরমাণু", countPerMol: 4, atomicMass: 16 },
    ],
  },
  {
    id: "caco3",
    formula: "CaCO₃",
    nameBn: "চুনাপাথর",
    molarMass: 100,
    kindLabel: "সংকেত একক",
    color: "#f472b6",
    parts: [
      { label: "Ca²⁺ আয়ন", countPerMol: 1, atomicMass: 40 },
      { label: "C পরমাণু", countPerMol: 1, atomicMass: 12 },
      { label: "O পরমাণু", countPerMol: 3, atomicMass: 16 },
    ],
  },
];

const DOT_POSITIONS = [
  [0, 0], [-14, -8], [14, -8], [-22, 6], [0, 12], [22, 6],
  [-10, -22], [10, -22], [-28, -14], [28, -14], [-14, 24], [14, 24],
  [-32, 18], [32, 18], [0, -34], [-22, -32], [22, -32], [0, 34],
  [-38, 2], [38, 2], [-30, 32], [30, 32], [-18, -42], [18, -42],
];

export function MoleBalanceExplorerLab() {
  const [subIdx, setSubIdx] = useState(0);
  const [moles, setMoles] = useState(1);

  const sub = SUBSTANCES[subIdx] ?? SUBSTANCES[0];
  const mass = moles * sub.molarMass;
  const visibleDots = Math.min(DOT_POSITIONS.length, Math.max(3, Math.round(moles * 6)));
  const totalAtomMolesPerMol = sub.parts.reduce((acc, p) => acc + p.countPerMol, 0);

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-sky-300">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ১ · মোল, ভর ও কণা সংখ্যার সম্পর্ক
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            পদার্থ ও মোল সংখ্যা বদলে দেখো — ভর ও কণার হিসাব কীভাবে একসাথে চলে!
          </h4>
        </div>

        <span className="rounded-lg border border-sky-400/50 bg-sky-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-sky-200">
          n = {toBanglaDigits(formatNum(moles, 1))} মোল
        </span>
      </div>

      {/* Substance Pills */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {SUBSTANCES.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSubIdx(i)}
            className={cn(
              "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold transition-all",
              i === subIdx
                ? "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            <span className="font-mono">{item.formula}</span> ({item.nameBn})
          </button>
        ))}
      </div>

      {/* Mole Slider */}
      <div className="space-y-1.5 border-b border-slate-800/80 px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
          <span>মোল সংখ্যা (n) নির্বাচন করো:</span>
          <div className="flex gap-1.5">
            {[0.5, 1, 2, 3, 4].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setMoles(preset)}
                className={cn(
                  "cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px] font-bold transition-colors",
                  moles === preset
                    ? "border-sky-400 bg-sky-500/25 text-sky-100"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
                )}
              >
                {preset} mol
              </button>
            ))}
          </div>
        </div>
        <input
          type="range"
          min={0.5}
          max={4}
          step={0.5}
          value={moles}
          onChange={(e) => setMoles(Number(e.target.value))}
          aria-label="মোল সংখ্যা পরিবর্তন করুন"
          className="w-full cursor-pointer accent-sky-400"
        />
      </div>

      {/* Visual Balance Stage */}
      <div className="grid items-center gap-4 p-4 lg:grid-cols-[1.2fr_1fr]">
        <svg
          viewBox="0 0 420 206"
          className="mx-auto w-full max-w-[440px]"
          role="img"
          aria-label={`${sub.nameBn} এর ${formatNum(moles, 1)} মোল ভর ও কণার তুলনা`}
        >
          {/* Equal bridge */}
          <line x1={164} y1={104} x2={256} y2={104} stroke="#fde047" strokeWidth={3} strokeDasharray="6 4" />
          <circle cx={210} cy={104} r={16} fill="#0f172a" stroke="#fde047" strokeWidth={2} />
          <text x={210} y={109} textAnchor="middle" fontSize="16" fontWeight="800" fill="#fde047">
            =
          </text>

          {/* Left: Digital Scale showing Mass */}
          <rect x={28} y={48} width={136} height={114} rx={14} fill="rgba(30,41,59,0.9)" stroke={sub.color} strokeWidth={2} />
          <text x={96} y={70} textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
            ওজন / ভর (w = n × M)
          </text>
          <rect x={44} y={84} width={104} height={42} rx={8} fill="#020617" stroke="#334155" strokeWidth={1.5} />
          <text x={96} y={111} textAnchor="middle" fontSize="20" fontWeight="800" fill={sub.color}>
            {formatNum(mass, 2)} g
          </text>
          <text x={96} y={146} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
            মোলার ভর M = {sub.molarMass} g/mol
          </text>

          {/* Right: Particle Jar showing Avogadro Count */}
          <rect x={256} y={48} width={136} height={114} rx={14} fill="rgba(30,41,59,0.9)" stroke={sub.color} strokeWidth={2} />
          <text x={324} y={66} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
            কণা সংখ্যা (প্রতিনিধি চিত্র)
          </text>
          <g transform="translate(324, 108)">
            {DOT_POSITIONS.slice(0, visibleDots).map(([dx, dy], idx) => (
              <circle
                key={idx}
                cx={dx}
                cy={dy * 0.72}
                r={5.2}
                fill={sub.color}
                stroke="#0f172a"
                strokeWidth={1.1}
                className="transition-all duration-300"
              />
            ))}
          </g>
          <text x={324} y={152} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
            {formatAvogadroProduct(moles)} টি
          </text>

          <text x={210} y={188} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {formatNum(moles, 1)} মোল {sub.formula} ≡ {formatNum(mass, 2)} গ্রাম ≡ {formatAvogadroProduct(moles)} টি {sub.kindLabel}
          </text>
        </svg>

        {/* Molecular Formula Breakdown Card */}
        <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-white">
              আণবিক সংকেতের তাৎপর্য ({sub.formula})
            </span>
            <span
              className="rounded px-2 py-0.5 font-mono text-[10.5px] font-bold text-slate-950"
              style={{ backgroundColor: sub.color }}
            >
              {formatNum(moles * totalAtomMolesPerMol, 1)} মোল কণা
            </span>
          </div>

          <div className="space-y-1.5">
            {sub.parts.map((part) => {
              const partMoles = moles * part.countPerMol;
              const partMass = partMoles * part.atomicMass;
              return (
                <div
                  key={part.label}
                  className="flex flex-wrap items-center justify-between gap-1 rounded-lg border border-slate-800 bg-slate-950/75 px-2.5 py-1.5"
                >
                  <span className="font-semibold text-slate-200">{part.label}:</span>
                  <span className="font-mono text-[11px] font-bold text-sky-300">
                    {formatNum(partMoles, 2)} মোল ({formatNum(partMass, 2)} g)
                  </span>
                </div>
              );
            })}
          </div>

          <div className="rounded-lg border border-slate-800 bg-slate-950/60 px-2.5 py-1.5 font-mono text-[10.5px] text-amber-200">
            n = w / M = {formatNum(mass, 2)} ÷ {sub.molarMass} = {formatNum(moles, 1)} mol
          </div>
          <p className="text-[10.5px] leading-relaxed text-slate-400">
            মনে রাখো: ছবির প্রতিটি রঙিন বিন্দু সরাসরি ১টি অণু নয় — এটি কেবল মোল সংখ্যা বাড়ার সাথে সাথে কণা বৃদ্ধির অনুপাত বোঝাচ্ছে!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Molar Volume of Gas Lab (STP 22.4 L!)                                   */
/* -------------------------------------------------------------------------- */

type GasScenario = "stp-1mol" | "room-1mol" | "stp-2mol";

const GASES = [
  { formula: "H₂", nameBn: "হাইড্রোজেন", molarMass: 2, color: "#38bdf8", dotR: 3.5 },
  { formula: "O₂", nameBn: "অক্সিজেন", molarMass: 32, color: "#fb7185", dotR: 5.5 },
  { formula: "CO₂", nameBn: "কার্বন ডাইঅক্সাইড", molarMass: 44, color: "#a78bfa", dotR: 6.5 },
];

const SCENARIOS: Record<
  GasScenario,
  {
    label: string;
    tempLabel: string;
    pressureLabel: string;
    moles: number;
    volumeL: number;
    boxHeight: number;
    summary: string;
  }
> = {
  "stp-1mol": {
    label: "১ মোল · STP (0°C, 1 atm)",
    tempLabel: "0°C (273 K)",
    pressureLabel: "1 atm",
    moles: 1,
    volumeL: 22.4,
    boxHeight: 74,
    summary:
      "ভর সম্পূর্ণ আলাদা (2 g, 32 g, 44 g) — তবুও STP-তে তিনটি গ্যাসেরই আয়তন ঠিক ২২.৪ লিটার! কারণ গ্যাসের অণুগুলোর নিজেদের আকারের চেয়ে মাঝখানের ফাঁকা জায়গা অনেক বিশাল!",
  },
  "room-1mol": {
    label: "১ মোল · কক্ষ তাপমাত্রা (25°C, 1 atm)",
    tempLabel: "25°C (298 K)",
    pressureLabel: "1 atm",
    moles: 1,
    volumeL: 24.47,
    boxHeight: 82,
    summary:
      "তাপমাত্রা 0°C থেকে 25°C-এ বাড়লে গ্যাসের অণুগুলো বেশি জোরে ছোটাছুটি করে — তাই একই ১ মোল গ্যাসের আয়তন ২২.৪ L থেকে বেড়ে প্রায় ২৪.৪৭ L হয়ে যায়!",
  },
  "stp-2mol": {
    label: "২ মোল · STP (0°C, 1 atm)",
    tempLabel: "0°C (273 K)",
    pressureLabel: "1 atm",
    moles: 2,
    volumeL: 44.8,
    boxHeight: 112,
    summary:
      "মোল সংখ্যা দ্বিগুণ করলে (n = 2) STP-তে প্রতিটি গ্যাসের আয়তনও ঠিক দ্বিগুণ হয়: V = 2 × 22.4 = 44.8 লিটার!",
  },
};

const GAS_DOTS = [
  [18, 22], [58, 18], [96, 26], [34, 52], [78, 56], [22, 74], [64, 78], [94, 68],
];

export function MolarVolumeGasLab() {
  const [scenario, setScenario] = useState<GasScenario>("stp-1mol");
  const info = SCENARIOS[scenario];
  const particleCount = info.moles === 2 ? 8 : 4;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-purple-300">
            <Beaker className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ২ · গ্যাসের মোলার আয়তন (STP-তে ২২.৪ L)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ভর আলাদা (2 g, 32 g, 44 g) — তবুও তিনটি গ্যাসের আয়তন সমান কেন?
          </h4>
        </div>

        <span className="rounded-lg border border-purple-400/50 bg-purple-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-purple-200">
          V = {info.volumeL} L
        </span>
      </div>

      {/* Scenario Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 px-4 py-2.5">
        {(Object.keys(SCENARIOS) as GasScenario[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setScenario(key)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              scenario === key
                ? "border-purple-400 bg-purple-500/20 text-purple-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {SCENARIOS[key].label}
          </button>
        ))}
        <span className="ml-auto font-mono text-[10.5px] text-slate-400">
          T = {info.tempLabel} · P = {info.pressureLabel}
        </span>
      </div>

      {/* 3 Gas Cylinders Side-by-Side */}
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {GASES.map((gas) => {
          const massG = gas.molarMass * info.moles;
          return (
            <div
              key={gas.formula}
              className="flex flex-col items-center rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center"
            >
              <div className="text-sm font-extrabold text-white">
                {gas.nameBn} ({gas.formula})
              </div>
              <div className="mt-0.5 text-[10.5px] text-slate-400">
                {toBanglaDigits(info.moles)} মোল · {formatAvogadroProduct(info.moles)} টি অণু
              </div>

              {/* Dynamic volume container */}
              <div className="mt-3 flex h-[132px] w-full items-end justify-center">
                <svg
                  viewBox="0 0 116 126"
                  className="h-full w-[124px]"
                  role="img"
                  aria-label={`${gas.nameBn} গ্যাসের আয়তন ${info.volumeL} লিটার`}
                >
                  <rect
                    x={4}
                    y={124 - info.boxHeight}
                    width={108}
                    height={info.boxHeight}
                    rx={10}
                    fill={`${gas.color}1C`}
                    stroke={gas.color}
                    strokeWidth={2}
                    className="transition-all duration-700"
                  />
                  {/* Piston cap */}
                  <rect
                    x={8}
                    y={120 - info.boxHeight}
                    width={100}
                    height={5}
                    rx={2.5}
                    fill={gas.color}
                    className="transition-all duration-700"
                  />
                  {/* Molecules floating in huge empty space */}
                  {GAS_DOTS.slice(0, particleCount).map(([dx, dy], i) => {
                    const yPos = 124 - info.boxHeight + Math.min(info.boxHeight - 12, Math.max(14, (dy / 92) * info.boxHeight));
                    return (
                      <circle
                        key={i}
                        cx={dx + 2}
                        cy={yPos}
                        r={gas.dotR}
                        fill={gas.color}
                        stroke="#0f172a"
                        strokeWidth={1.1}
                        className="transition-all duration-700"
                      />
                    );
                  })}
                </svg>
              </div>

              <div className="mt-2 grid w-full grid-cols-2 gap-1.5 text-[10.5px]">
                <div className="rounded-lg bg-slate-950/80 px-2 py-1.5">
                  <div className="text-slate-400">ভর (আলাদা!)</div>
                  <div className="font-mono font-extrabold text-amber-300">
                    {massG} g
                  </div>
                </div>
                <div className="rounded-lg bg-slate-950/80 px-2 py-1.5">
                  <div className="text-slate-400">আয়তন (সমান!)</div>
                  <div className="font-mono font-extrabold text-emerald-300">
                    {info.volumeL} L
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-800 bg-slate-900/75 px-4 py-3 text-xs leading-relaxed text-slate-300">
        💡 {info.summary}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Molar Solution Preparation & Molarity Lab                               */
/* -------------------------------------------------------------------------- */

const SOLUTES = [
  { formula: "NaCl", nameBn: "খাদ্যলবণ", molarMass: 58.5, color: "#38bdf8" },
  { formula: "NaOH", nameBn: "কস্টিক সোডা", molarMass: 40, color: "#fb7185" },
  { formula: "Na₂CO₃", nameBn: "সোডিয়াম কার্বনেট", molarMass: 106, color: "#34d399" },
  { formula: "H₂SO₄", nameBn: "সালফিউরিক এসিড", molarMass: 98, color: "#fbbf24" },
];

const MOLARITIES = [
  { value: 1, label: "1 M (মোলার)" },
  { value: 0.5, label: "0.5 M (সেমিমোলার)" },
  { value: 0.1, label: "0.1 M (ডেসিমোলার)" },
  { value: 0.01, label: "0.01 M (সেন্টিমোলার)" },
];

const VOLUMES_ML = [1000, 500, 250];

const PREP_STEPS = [
  {
    id: 0,
    label: "১. দ্রব ওজন করো",
    desc: "নিক্তিতে ঠিক হিসাব করা পরিমাণ (w গ্রাম) দ্রব মেপে নাও।",
  },
  {
    id: 1,
    label: "২. অল্প পানিতে গোলাও",
    desc: "আয়তনমিতিক ফ্লাস্কে দ্রবটি ঢেলে অর্ধেকের মতো পাতিত পানি দিয়ে ভালো করে নাড়িয়ে পুরোপুরি গুলিয়ে নাও।",
  },
  {
    id: 2,
    label: "৩. দাগ পর্যন্ত পানি দাও!",
    desc: "সতর্কতা: ১ লিটার পানির ওপর লবণ ঢাললে মোট আয়তন ১ L-এর বেশি হয়ে যাবে! তাই ফ্লাস্কের নির্ধারিত দাগ পর্যন্ত পানি যোগ করে মোট দ্রবণের আয়তন ঠিক V mL করো!",
  },
];

export function MolarSolutionLab() {
  const [soluteIdx, setSoluteIdx] = useState(0);
  const [molarity, setMolarity] = useState(1);
  const [volumeMl, setVolumeMl] = useState(1000);
  const [prepStep, setPrepStep] = useState(2);

  const solute = SOLUTES[soluteIdx] ?? SOLUTES[0];
  const requiredMass = (molarity * solute.molarMass * volumeMl) / 1000;
  const moles = (molarity * volumeMl) / 1000;

  const liquidHeight = prepStep === 0 ? 10 : prepStep === 1 ? 48 : 88;
  const particleCount =
    molarity === 1 ? 16 : molarity === 0.5 ? 10 : molarity === 0.1 ? 5 : 2;
  const fillOpacity =
    molarity === 1 ? 0.52 : molarity === 0.5 ? 0.36 : molarity === 0.1 ? 0.22 : 0.12;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-300">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব ৩ · মোলার দ্রবণ প্রস্তুতি (w = SMV / 1000)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ঠিক কত গ্রাম দ্রব লাগবে এবং ল্যাবে কীভাবে তৈরি করবে — নিজেই হিসাব করো!
          </h4>
        </div>

        <span className="rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-emerald-200">
          w = {formatNum(requiredMass, 3)} g
        </span>
      </div>

      {/* Controls */}
      <div className="space-y-2 border-b border-slate-800/80 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[10.5px] text-slate-400">দ্রব:</span>
          {SOLUTES.map((item, i) => (
            <button
              key={item.formula}
              type="button"
              onClick={() => setSoluteIdx(i)}
              className={cn(
                "cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-all",
                i === soluteIdx
                  ? "border-white bg-white/15 text-white"
                  : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
              )}
            >
              <span className="font-mono">{item.formula}</span> ({item.molarMass})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[10.5px] text-slate-400">ঘনমাত্রা:</span>
          {MOLARITIES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMolarity(m.value)}
              className={cn(
                "cursor-pointer rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-all",
                molarity === m.value
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                  : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
              )}
            >
              {m.label}
            </button>
          ))}

          <span className="mx-1 hidden h-3.5 w-px bg-slate-700 sm:inline-block" />

          <span className="text-[10.5px] text-slate-400">আয়তন:</span>
          {VOLUMES_ML.map((vol) => (
            <button
              key={vol}
              type="button"
              onClick={() => setVolumeMl(vol)}
              className={cn(
                "cursor-pointer rounded border px-2 py-0.5 font-mono text-[10.5px] font-bold transition-colors",
                volumeMl === vol
                  ? "border-sky-400 bg-sky-500/20 text-sky-100"
                  : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
              )}
            >
              {vol === 1000 ? "1 L" : `${vol} mL`}
            </button>
          ))}
        </div>
      </div>

      {/* Volumetric Flask Visual + Formula Breakdown */}
      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.05fr_1.15fr]">
        <svg
          viewBox="0 0 260 206"
          className="mx-auto w-full max-w-[270px]"
          role="img"
          aria-label={`${volumeMl} মিলিলিটার ${molarity} মোলার ${solute.nameBn} দ্রবণ`}
        >
          <defs>
            <clipPath id="flaskClip">
              <path d="M 110 26 L 150 26 L 150 78 L 204 166 Q 208 178 194 180 L 66 180 Q 52 178 56 166 L 110 78 Z" />
            </clipPath>
          </defs>

          {/* Liquid fill clipped to volumetric flask */}
          <g clipPath="url(#flaskClip)">
            <rect
              x={44}
              y={180 - liquidHeight}
              width={172}
              height={liquidHeight}
              fill={solute.color}
              fillOpacity={prepStep === 0 ? 0.15 : fillOpacity}
              className="transition-all duration-700"
            />

            {/* Solute particles inside liquid or resting at bottom in Step 1 */}
            {Array.from({ length: particleCount }, (_, i) => {
              const px = 84 + ((i * 23) % 92);
              const py =
                prepStep === 0
                  ? 172 - (i % 2) * 6
                  : 170 - ((i * 19) % Math.max(12, liquidHeight - 14));
              return (
                <circle
                  key={i}
                  cx={px}
                  cy={py}
                  r={4.2}
                  fill={solute.color}
                  stroke="#0f172a"
                  strokeWidth={1}
                  className="transition-all duration-700"
                />
              );
            })}
          </g>

          {/* Flask outline */}
          <path
            d="M 110 26 L 150 26 L 150 78 L 204 166 Q 208 178 194 180 L 66 180 Q 52 178 56 166 L 110 78 Z"
            fill="none"
            stroke="#94a3b8"
            strokeWidth={2.4}
          />

          {/* Calibration mark line */}
          <line x1={96} y1={92} x2={164} y2={92} stroke="#fde047" strokeWidth={2} strokeDasharray="4 3" />
          <text x={170} y={96} fontSize="9.5" fontWeight="800" fill="#fde047">
            দাগ ({volumeMl === 1000 ? "1 L" : `${volumeMl} mL`})
          </text>

          <text x={130} y={198} textAnchor="middle" fontSize="10" fill="#cbd5e1">
            {solute.formula} দ্রবণ · {molarity} M · মোট আয়তন {volumeMl} mL
          </text>
        </svg>

        <div className="space-y-3">
          {/* Live formula calculation */}
          <div className="space-y-1.5 rounded-xl border border-slate-800 bg-slate-900/75 p-3 font-mono text-[11px]">
            <div className="text-[10.5px] font-sans font-bold text-emerald-300">
              লাইভ গাণিতিক হিসাব:
            </div>
            <div className="text-slate-200">
              n = S × V(L) = {molarity} × {formatNum(volumeMl / 1000, 3)} ={" "}
              <strong className="text-white">{formatNum(moles, 4)} mol</strong>
            </div>
            <div className="text-slate-200">
              w = (S × M × V) ÷ 1000
            </div>
            <div className="text-amber-300">
              = ({molarity} × {solute.molarMass} × {volumeMl}) ÷ 1000 ={" "}
              <strong className="text-white">{formatNum(requiredMass, 3)} g</strong>
            </div>
          </div>

          {/* 3 Lab Preparation Steps */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap gap-1.5">
              {PREP_STEPS.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setPrepStep(st.id)}
                  className={cn(
                    "cursor-pointer rounded-md border px-2 py-1 text-[10.5px] font-bold transition-colors",
                    prepStep === st.id
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                      : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
                  )}
                >
                  {st.label}
                </button>
              ))}
            </div>
            <p className="rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 text-[11px] leading-relaxed text-slate-300">
              {PREP_STEPS[prepStep]?.desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
