"use client";

import { useState } from "react";
import { ArrowRight, Calculator, CheckCircle2, Scale } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Side-by-Side: Method 1 (E₂ − E₁) vs Method 2 (B₁ − B₂)                  */
/* -------------------------------------------------------------------------- */

export function InternalVsBondFormulaLab() {
  const [e1, setE1] = useState(140);
  const [e2, setE2] = useState(70);

  const dh = e2 - e1;
  const isExo = dh < 0;
  const isEndo = dh > 0;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          ইন্টারেক্টিভ ল্যাব ১ · পদ্ধতি ১: অভ্যন্তরীণ শক্তি (ΔH = E₂ − E₁)
        </span>
        <h4 className="mt-0.5 text-sm font-bold text-white">
          বিক্রিয়কের (E₁) ও উৎপাদের (E₂) শক্তি স্লাইডার সরিয়ে দেখো ΔH-এর চিহ্ন কীভাবে বদলায়!
        </h4>
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-[1.15fr_1fr]">
        {/* Sliders + Presets */}
        <div className="space-y-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setE1(160);
                setE2(68);
              }}
              className="cursor-pointer rounded-full border border-orange-400/60 bg-orange-500/15 px-2.5 py-1 text-[10.5px] font-bold text-orange-100 hover:bg-orange-500/25"
            >
              তাপোৎপাদী (−92 kJ)
            </button>
            <button
              type="button"
              onClick={() => {
                setE1(60);
                setE2(240);
              }}
              className="cursor-pointer rounded-full border border-sky-400/60 bg-sky-500/15 px-2.5 py-1 text-[10.5px] font-bold text-sky-100 hover:bg-sky-500/25"
            >
              তাপহারী (+180 kJ)
            </button>
          </div>

          <div>
            <div className="mb-1 flex justify-between font-bold text-sky-200">
              <span>বিক্রিয়কের অভ্যন্তরীণ শক্তি (E₁)</span>
              <span className="font-mono">{toBanglaDigits(e1)} kJ</span>
            </div>
            <input
              type="range"
              min={20}
              max={260}
              step={2}
              value={e1}
              onChange={(e) => setE1(Number(e.target.value))}
              className="w-full accent-sky-400"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between font-bold text-emerald-200">
              <span>উৎপাদের অভ্যন্তরীণ শক্তি (E₂)</span>
              <span className="font-mono">{toBanglaDigits(e2)} kJ</span>
            </div>
            <input
              type="range"
              min={20}
              max={260}
              step={2}
              value={e2}
              onChange={(e) => setE2(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
          </div>

          <div
            className={cn(
              "rounded-xl border p-3 text-center",
              isExo
                ? "border-orange-500/40 bg-orange-500/10"
                : isEndo
                  ? "border-sky-500/40 bg-sky-500/10"
                  : "border-slate-700 bg-slate-900"
            )}
          >
            <div className="font-mono text-sm font-black text-white">
              ΔH = E₂ − E₁ = {toBanglaDigits(e2)} − {toBanglaDigits(e1)} ={" "}
              <span className={isExo ? "text-orange-300" : isEndo ? "text-sky-300" : "text-slate-200"}>
                {dh > 0 ? `+${toBanglaDigits(dh)}` : dh < 0 ? `−${toBanglaDigits(Math.abs(dh))}` : "0"} kJ
              </span>
            </div>
            <div className="mt-1 text-[11px] font-bold text-slate-200">
              {isExo
                ? "E₂ < E₁ ⇒ তাপোৎপাদী! বাড়তি শক্তি তাপ হয়ে বাইরে বেরোয়।"
                : isEndo
                  ? "E₂ > E₁ ⇒ তাপহারী! ঘাটতি শক্তি পরিবেশ থেকে শোষিত হয়।"
                  : "E₂ = E₁ ⇒ কোনো নিট তাপ পরিবর্তন নেই।"}
            </div>
          </div>
        </div>

        {/* Live Bar Diagram */}
        <svg viewBox="0 0 240 168" className="mx-auto w-full max-w-[260px]" role="img" aria-label="E₁ ও E₂ অভ্যন্তরীণ শক্তির স্তম্ভ তুলনা">
          <line x1={26} y1={18} x2={26} y2={142} stroke="#64748b" strokeWidth={1.6} />
          <line x1={26} y1={142} x2={224} y2={142} stroke="#64748b" strokeWidth={1.6} />

          {/* E₁ Bar */}
          <rect
            x={54}
            y={142 - (e1 / 260) * 116}
            width={52}
            height={(e1 / 260) * 116}
            rx={6}
            fill="#38bdf8"
            style={{ transition: "all 220ms ease" }}
          />
          <text x={80} y={157} textAnchor="middle" fontSize="10" fontWeight="800" fill="#bae6fd">
            E₁ ({toBanglaDigits(e1)})
          </text>

          {/* E₂ Bar */}
          <rect
            x={142}
            y={142 - (e2 / 260) * 116}
            width={52}
            height={(e2 / 260) * 116}
            rx={6}
            fill={isExo ? "#fb923c" : "#34d399"}
            style={{ transition: "all 220ms ease" }}
          />
          <text x={168} y={157} textAnchor="middle" fontSize="10" fontWeight="800" fill={isExo ? "#fed7aa" : "#a7f3d0"}>
            E₂ ({toBanglaDigits(e2)})
          </text>

          <text x={126} y={16} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde68a">
            অভ্যন্তরীণ শক্তির তুলনা
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Step-by-Step Bond Energy ΔH Solver (5 Classic Board Problems)           */
/* -------------------------------------------------------------------------- */

interface SolverItem {
  id: string;
  label: string;
  eq: string;
  b1List: string;
  b2List: string;
  step3: string;
  verdict: string;
  isExo: boolean;
}

const SOLVERS: SolverItem[] = [
  {
    id: "ch4",
    label: "CH₄ + 2O₂ (দহন)",
    eq: "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)",
    b1List: "ভাঙতে লাগা বন্ধন (B₁): 4(C–H) + 2(O=O) = 4×413 + 2×498 = 1652 + 996 = 2648 kJ",
    b2List: "নতুন গঠিত বন্ধন (B₂): 2(C=O) + 4(O–H) = 2×799 + 4×463 = 1598 + 1852 = 3450 kJ",
    step3: "ΔH = B₁ − B₂ = 2648 − 3450 = −802 kJ/mol",
    verdict: "তাপোৎপাদী বিক্রিয়া! (জলীয় বাষ্প তরল হলে আরও ~88 kJ মুক্ত → −890 kJ/mol)",
    isExo: true,
  },
  {
    id: "nh3",
    label: "N₂ + 3H₂ ⇌ 2NH₃",
    eq: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)",
    b1List: "ভাঙতে লাগা বন্ধন (B₁): 1(N≡N) + 3(H–H) = 945 + 3×436 = 945 + 1308 = 2253 kJ",
    b2List: "নতুন গঠিত বন্ধন (B₂): 6(N–H) [২টি NH₃ × ৩টি বন্ধন] = 6×391 = 2346 kJ",
    step3: "ΔH = B₁ − B₂ = 2253 − 2346 = −93 kJ (পাঠ্যবইয়ে −92 kJ)",
    verdict: "তাপোৎপাদী বিক্রিয়া! (সাবধান: ২টি NH₃ অণুতে ৩টি নয়, মোট ৬টি N–H বন্ধন!)",
    isExo: true,
  },
  {
    id: "hcl",
    label: "H₂ + Cl₂ → 2HCl",
    eq: "H₂(g) + Cl₂(g) → 2HCl(g)",
    b1List: "ভাঙতে লাগা বন্ধন (B₁): 1(H–H) + 1(Cl–Cl) = 436 + 242 = 678 kJ",
    b2List: "নতুন গঠিত বন্ধন (B₂): 2(H–Cl) = 2×432 = 864 kJ",
    step3: "ΔH = B₁ − B₂ = 678 − 864 = −186 kJ (পরীক্ষালব্ধ ≈ −185 kJ)",
    verdict: "তাপোৎপাদী বিক্রিয়া!",
    isExo: true,
  },
  {
    id: "no",
    label: "N₂ + O₂ ⇌ 2NO",
    eq: "N₂(g) + O₂(g) ⇌ 2NO(g)",
    b1List: "ভাঙতে লাগা বন্ধন (B₁): 1(N≡N) + 1(O=O) = 945 + 498 = 1443 kJ",
    b2List: "নতুন গঠিত বন্ধন (B₂): 2(N–O) = 2×631 = 1262 kJ",
    step3: "ΔH = B₁ − B₂ = 1443 − 1262 = +181 kJ (পাঠ্যবইয়ে +180 kJ)",
    verdict: "তাপহারী বিক্রিয়া! (B₁ > B₂ হওয়ায় ΔH ধনাত্মক)",
    isExo: false,
  },
  {
    id: "ccl",
    label: "অজানা C–Cl বের করো!",
    eq: "CH₄ + Cl₂ → CH₃Cl + HCl  (ΔH = −104 kJ)",
    b1List: "B₁: 4(C–H) + 1(Cl–Cl) = 4×413 + 242 = 1894 kJ",
    b2List: "B₂: 3(C–H) + 1(C–Cl) + 1(H–Cl) = 1239 + x + 432 = 1671 + x",
    step3: "ΔH = B₁ − B₂ ⇒ −104 = 1894 − (1671 + x) ⇒ −104 = 223 − x ⇒ x = 327 kJ/mol ✓",
    verdict: "সুতরাং C–Cl বন্ধনের শক্তি ≈ 327 kJ/mol! (বোর্ড পরীক্ষার প্রিয় “উল্টো” অংক!)",
    isExo: true,
  },
];

export function StepByStepBondDeltaHLab() {
  const [id, setId] = useState("ch4");
  const [step, setStep] = useState<0 | 1 | 2>(2);

  const item = SOLVERS.find((s) => s.id === id) ?? SOLVERS[0];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-300">
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          ইন্টারেক্টিভ ল্যাব ২ · পদ্ধতি ২: বন্ধন শক্তি (ΔH = B₁ − B₂)
        </span>
        <h4 className="mt-0.5 font-mono text-sm font-bold text-white">{item.eq}</h4>
      </div>

      {/* Problem selector */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-slate-900/50 px-4 py-2.5">
        {SOLVERS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setId(s.id);
              setStep(0);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
              s.id === id
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {/* Step toggles */}
        <div className="mb-3 grid grid-cols-3 gap-1.5">
          {["ধাপ ১ · B₁ বের করো", "ধাপ ২ · B₂ বের করো", "ধাপ ৩ · ΔH = B₁ − B₂"].map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx as 0 | 1 | 2)}
              className={cn(
                "cursor-pointer rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-all",
                step === idx
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                  : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-600"
              )}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="space-y-2 text-xs">
          <div className="flex items-start gap-2 rounded-xl border border-sky-500/35 bg-sky-500/10 px-3 py-2.5 font-mono text-[11.5px] text-sky-100">
            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
            <span>{item.b1List}</span>
          </div>

          {step >= 1 && (
            <div className="flex items-start gap-2 rounded-xl border border-orange-500/35 bg-orange-500/10 px-3 py-2.5 font-mono text-[11.5px] text-orange-100">
              <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
              <span>{item.b2List}</span>
            </div>
          )}

          {step >= 2 && (
            <div
              className={cn(
                "flex items-start gap-2 rounded-xl border px-3 py-2.5 font-mono text-[12px] font-bold",
                item.isExo
                  ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-100"
                  : "border-sky-400/50 bg-sky-500/15 text-sky-100"
              )}
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <div>
                <div>{item.step3}</div>
                <div className="mt-1 font-sans text-[11px] font-normal text-slate-200">{item.verdict}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
