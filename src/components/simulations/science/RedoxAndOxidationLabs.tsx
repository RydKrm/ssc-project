"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Calculator, CheckCircle2, RotateCcw, Shuffle, Zap } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* 1. Redox Electron Transfer Animation (2Na + Cl₂ & Zn + CuSO₄)              */
/* -------------------------------------------------------------------------- */

type RedoxId = "nacl" | "zncu";
type Stage = 0 | 1 | 2;

export function RedoxElectronTransferAnimation() {
  const [rxn, setRxn] = useState<RedoxId>("nacl");
  const [stage, setStage] = useState<Stage>(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!autoPlay) return;
    const t = window.setInterval(() => {
      setStage((prev) => {
        if (prev === 2) {
          setAutoPlay(false);
          return 2;
        }
        return (prev + 1) as Stage;
      });
    }, 1850);
    return () => window.clearInterval(t);
  }, [autoPlay]);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (stage === 0) {
        gsap.set(q("[data-electron]"), { opacity: 0, x: 0 });
        gsap.to(q("[data-donor]"), { x: 0, duration: 0.5, ease: "power2.out" });
        gsap.to(q("[data-acceptor]"), { x: 0, duration: 0.5, ease: "power2.out" });
        gsap.to(q("[data-cl-bond]"), { opacity: 1, duration: 0.4 });
      } else if (stage === 1) {
        gsap.to(q("[data-donor]"), { x: 18, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-acceptor]"), { x: -18, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-cl-bond]"), { opacity: 0.3, duration: 0.4 });
        gsap.fromTo(
          q("[data-electron]"),
          { x: -34, opacity: 1 },
          { x: 34, opacity: 1, duration: 0.9, repeat: -1, repeatDelay: 0.35, ease: "power2.inOut" }
        );
      } else {
        gsap.to(q("[data-electron]"), { opacity: 0, duration: 0.3 });
        gsap.to(q("[data-donor]"), { x: 34, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-acceptor]"), { x: -34, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-cl-bond]"), { opacity: 0, duration: 0.3 });
      }
    },
    { scope: svgRef, dependencies: [stage, rxn], revertOnUpdate: true }
  );

  const handleReplay = () => {
    setStage(0);
    setAutoPlay(true);
  };

  const isNaCl = rxn === "nacl";

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ১ · রেডক্স (জারণ-বিজারণ) বিক্রিয়া
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ইলেকট্রন (e⁻) স্থানান্তর:{" "}
            <span className="font-mono text-amber-200">
              {isNaCl ? "2Na + Cl₂ → 2NaCl" : "Zn + CuSO₄ → ZnSO₄ + Cu"}
            </span>
          </h4>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/70 bg-amber-500/20 px-2.5 py-1.5 text-[11px] font-bold text-amber-100 hover:bg-amber-500/30"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          ধাপে ধাপে চালাও
        </button>
      </div>

      {/* Reaction switcher */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 bg-slate-900/50 px-4 py-2">
        <button
          type="button"
          onClick={() => {
            setRxn("nacl");
            setAutoPlay(false);
            setStage(1);
          }}
          className={cn(
            "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all",
            isNaCl
              ? "border-amber-400 bg-amber-500/20 text-amber-100"
              : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
          )}
        >
          2Na + Cl₂ → 2NaCl
        </button>
        <button
          type="button"
          onClick={() => {
            setRxn("zncu");
            setAutoPlay(false);
            setStage(1);
          }}
          className={cn(
            "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all",
            !isNaCl
              ? "border-sky-400 bg-sky-500/20 text-sky-100"
              : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
          )}
        >
          Zn + CuSO₄ → ZnSO₄ + Cu
        </button>
      </div>

      {/* Stage Buttons */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/35 px-4 py-2">
        {["১. বিক্রিয়ার আগে", "২. e⁻ স্থানান্তর!", "৩. জারণ সংখ্যা বদল"].map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStage(idx as Stage);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              stage === idx
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 210"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="রেডক্স বিক্রিয়ায় ইলেকট্রন বর্জন (জারণ) ও গ্রহণ (বিজারণ)"
        >
          {/* Top banner */}
          <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={stage === 1 ? "#fde047" : stage === 2 ? "#6ee7b7" : "#cbd5e1"}>
            {stage === 0
              ? isNaCl
                ? "মুক্ত অবস্থায় Na ও Cl উভয়ের জারণ সংখ্যা = 0"
                : "Zn (মুক্ত ধাতু: 0) এবং Cu²⁺ আয়ন (+2) · SO₄²⁻ দর্শক আয়ন"
              : stage === 1
                ? isNaCl
                  ? "ইলেকট্রন (e⁻) Na থেকে Cl-এ চলে যাচ্ছে! (জারণ ও বিজারণ একসাথে)"
                  : "Zn ২টি ইলেকট্রন (2e⁻) দিয়ে দিচ্ছে Cu²⁺ আয়নকে!"
                : isNaCl
                  ? "Na⁺ (0 → +1: জারণ!)   ·   Cl⁻ (0 → −1: বিজারণ!)"
                  : "Zn²⁺ (0 → +2: জারণ!)   ·   Cu (+2 → 0: বিজারণ!)"}
          </text>

          {/* Left Box Label: Oxidation */}
          <rect x={24} y={36} width={160} height={116} rx={14} fill="rgba(244,63,94,0.08)" stroke="rgba(251,113,133,0.4)" strokeWidth={1.3} strokeDasharray="4 3" />
          <text x={104} y={54} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">
            জারণ (ইলেকট্রন বর্জন)
          </text>

          {/* Right Box Label: Reduction */}
          <rect x={286} y={36} width={160} height={116} rx={14} fill="rgba(16,185,129,0.08)" stroke="rgba(52,211,153,0.4)" strokeWidth={1.3} strokeDasharray="4 3" />
          <text x={366} y={54} textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
            বিজারণ (ইলেকট্রন গ্রহণ)
          </text>

          {/* Donor atom */}
          <g data-donor>
            {isNaCl ? (
              <>
                <circle cx={104} cy={90} r={19} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.8} />
                <text x={104} y={95} textAnchor="middle" fontSize="12" fontWeight="800" fill="#4c0519">
                  {stage === 2 ? "Na⁺" : "Na"}
                </text>
                <circle cx={104} cy={128} r={19} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.8} />
                <text x={104} y={133} textAnchor="middle" fontSize="12" fontWeight="800" fill="#4c0519">
                  {stage === 2 ? "Na⁺" : "Na"}
                </text>
              </>
            ) : (
              <>
                <circle cx={104} cy={104} r={28} fill="#94a3b8" stroke="#f1f5f9" strokeWidth={2} />
                <text x={104} y={109} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">
                  {stage === 2 ? "Zn²⁺" : "Zn"}
                </text>
              </>
            )}
          </g>

          {/* Cl-Cl bond for NaCl */}
          {isNaCl && (
            <line
              data-cl-bond
              x1={342}
              y1={96}
              x2={390}
              y2={96}
              stroke="#34d399"
              strokeWidth={4}
              strokeLinecap="round"
            />
          )}

          {/* Acceptor atom */}
          <g data-acceptor>
            {isNaCl ? (
              <>
                <circle cx={366} cy={90} r={19} fill="#34d399" stroke="#ecfdf5" strokeWidth={1.8} />
                <text x={366} y={95} textAnchor="middle" fontSize="12" fontWeight="800" fill="#064e3b">
                  {stage === 2 ? "Cl⁻" : "Cl"}
                </text>
                <circle cx={366} cy={128} r={19} fill="#34d399" stroke="#ecfdf5" strokeWidth={1.8} />
                <text x={366} y={133} textAnchor="middle" fontSize="12" fontWeight="800" fill="#064e3b">
                  {stage === 2 ? "Cl⁻" : "Cl"}
                </text>
              </>
            ) : (
              <>
                <circle cx={366} cy={104} r={28} fill={stage === 2 ? "#f97316" : "#38bdf8"} stroke="#f0f9ff" strokeWidth={2} style={{ transition: "fill 450ms ease" }} />
                <text x={366} y={109} textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#082f49">
                  {stage === 2 ? "Cu" : "Cu²⁺"}
                </text>
              </>
            )}
          </g>

          {/* Center arrow + Flying electrons */}
          <line x1={196} y1={104} x2={272} y2={104} stroke="#475569" strokeWidth={2} strokeDasharray="4 4" />
          <polygon points="278,104 268,98 268,110" fill="#fde047" />
          <text x={235} y={84} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">
            {isNaCl ? "2e⁻ স্থানান্তর" : "2e⁻ স্থানান্তর"}
          </text>

          <g data-electron style={{ opacity: 0 }}>
            <circle cx={235} cy={97} r={7} fill="#fde047" stroke="#422006" strokeWidth={1.3} />
            <text x={235} y={100} textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#422006">
              e⁻
            </text>
            <circle cx={235} cy={118} r={7} fill="#fde047" stroke="#422006" strokeWidth={1.3} />
            <text x={235} y={121} textAnchor="middle" fontSize="7.8" fontWeight="900" fill="#422006">
              e⁻
            </text>
          </g>

          {/* Oxidation Number Chips */}
          <rect x={34} y={162} width={140} height={38} rx={10} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.3} />
          <text x={104} y={177} textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#fecdd3">
            {isNaCl ? "জারণ সংখ্যা (Na)" : "জারণ সংখ্যা (Zn)"}
          </text>
          <text x={104} y={192} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fda4af">
            {stage === 2 ? (isNaCl ? "0 → +1 (বেড়েছে!)" : "0 → +2 (বেড়েছে!)") : "0 (বিজারক)"}
          </text>

          <rect x={296} y={162} width={140} height={38} rx={10} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.3} />
          <text x={366} y={177} textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#a7f3d0">
            {isNaCl ? "জারণ সংখ্যা (Cl)" : "জারণ সংখ্যা (Cu)"}
          </text>
          <text x={366} y={192} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6ee7b7">
            {stage === 2 ? (isNaCl ? "0 → −1 (কমেছে!)" : "+2 → 0 (কমেছে!)") : isNaCl ? "0 (জারক)" : "+2 (জারক)"}
          </text>

          {!isNaCl && (
            <text x={235} y={185} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#94a3b8">
              SO₄²⁻ দর্শক আয়ন
            </text>
          )}
        </svg>

        {/* Half-reactions footer */}
        <div className="mt-3 grid gap-2 text-[11px] sm:grid-cols-2">
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5">
            <div className="font-bold text-rose-300">জারণ অর্ধ-বিক্রিয়া (ইলেকট্রন বর্জন):</div>
            <div className="mt-1 font-mono font-bold text-slate-100">
              {isNaCl ? "2Na → 2Na⁺ + 2e⁻" : "Zn → Zn²⁺ + 2e⁻"}
            </div>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-2.5">
            <div className="font-bold text-emerald-300">বিজারণ অর্ধ-বিক্রিয়া (ইলেকট্রন গ্রহণ):</div>
            <div className="mt-1 font-mono font-bold text-slate-100">
              {isNaCl ? "Cl₂ + 2e⁻ → 2Cl⁻" : "Cu²⁺ + 2e⁻ → Cu"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Non-Redox Partner-Swap Animation (Neutralization & Precipitation)       */
/* -------------------------------------------------------------------------- */

type NonRedoxId = "acidbase" | "precip";

export function NonRedoxComparisonAnimation() {
  const [rxn, setRxn] = useState<NonRedoxId>("acidbase");
  const [swapped, setSwapped] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      gsap.to(q("[data-nr-b1]"), {
        y: swapped ? 64 : 0,
        duration: 0.7,
        ease: "power2.inOut",
      });
      gsap.to(q("[data-nr-b2]"), {
        y: swapped ? -64 : 0,
        duration: 0.7,
        ease: "power2.inOut",
      });
    },
    { scope: svgRef, dependencies: [swapped, rxn] }
  );

  const isAB = rxn === "acidbase";
  const a1 = isAB ? { sym: "Na⁺", ox: "+1" } : { sym: "Ag⁺", ox: "+1" };
  const b1 = isAB ? { sym: "OH⁻", ox: "−1" } : { sym: "NO₃⁻", ox: "−1" };
  const a2 = isAB ? { sym: "H⁺", ox: "+1" } : { sym: "Na⁺", ox: "+1" };
  const b2 = isAB ? { sym: "Cl⁻", ox: "−1" } : { sym: "Cl⁻", ox: "−1" };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-teal-300">
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ২ · নন-রেডক্স বিক্রিয়া (Non-Redox Reaction)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ইলেকট্রন লেনদেন নেই — শুধু সঙ্গী বদল!{" "}
            <span className="font-mono text-teal-200">
              {isAB ? "NaOH + HCl → NaCl + H₂O" : "AgNO₃ + NaCl → AgCl↓ + NaNO₃"}
            </span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setSwapped((s) => !s)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors",
            swapped
              ? "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
              : "border-teal-400/70 bg-teal-500/20 text-teal-100 hover:bg-teal-500/30"
          )}
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          {swapped ? "আগের অবস্থায় ফেরো" : "বিক্রিয়া ঘটাও (সঙ্গী বদল!)"}
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 bg-slate-900/50 px-4 py-2">
        <button
          type="button"
          onClick={() => {
            setRxn("acidbase");
            setSwapped(false);
          }}
          className={cn(
            "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
            isAB
              ? "border-teal-400 bg-teal-500/20 text-teal-100"
              : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
          )}
        >
          প্রশমন: NaOH + HCl
        </button>
        <button
          type="button"
          onClick={() => {
            setRxn("precip");
            setSwapped(false);
          }}
          className={cn(
            "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
            !isAB
              ? "border-indigo-400 bg-indigo-500/20 text-indigo-100"
              : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
          )}
        >
          অধঃক্ষেপণ: AgNO₃ + NaCl
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 198"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="নন-রেডক্স বিক্রিয়ায় ইলেকট্রন স্থানান্তর না ঘটে কেবল আয়ন অদল-বদল"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={swapped ? "#5eead4" : "#cbd5e1"}>
            {swapped
              ? "সঙ্গী বদলেছে — কিন্তু প্রতিটি আয়নের চার্জ / জারণ সংখ্যা হুবহু এক!"
              : "বিক্রিয়ার আগে: পাশাপাশি দুটো আয়নিক জোড়া"}
          </text>

          {/* Row 1 partner */}
          <rect x={112} y={40} width={216} height={50} rx={14} fill="rgba(20,184,166,0.08)" stroke="rgba(45,212,191,0.35)" strokeWidth={1.3} strokeDasharray="4 3" />
          <g>
            <circle cx={158} cy={65} r={20} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.6} />
            <text x={158} y={69} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#082f49">
              {a1.sym}
            </text>
            <text x={96} y={69} textAnchor="end" fontSize="10" fontWeight="800" fill="#7dd3fc">
              {a1.ox} → {a1.ox} ✓
            </text>
          </g>

          <g data-nr-b1>
            <circle cx={278} cy={65} r={20} fill="#fbbf24" stroke="#fef3c7" strokeWidth={1.6} />
            <text x={278} y={69} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#451a03">
              {b1.sym}
            </text>
          </g>
          <text x={342} y={69} textAnchor="start" fontSize="10" fontWeight="800" fill="#fde68a">
            {(swapped ? b2.ox : b1.ox)} → {(swapped ? b2.ox : b1.ox)} ✓
          </text>

          {/* Row 2 partner */}
          <rect x={112} y={104} width={216} height={50} rx={14} fill="rgba(99,102,241,0.08)" stroke="rgba(129,140,248,0.35)" strokeWidth={1.3} strokeDasharray="4 3" />
          <g>
            <circle cx={158} cy={129} r={20} fill="#a78bfa" stroke="#ede9fe" strokeWidth={1.6} />
            <text x={158} y={133} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#2e1065">
              {a2.sym}
            </text>
            <text x={96} y={133} textAnchor="end" fontSize="10" fontWeight="800" fill="#c4b5fd">
              {a2.ox} → {a2.ox} ✓
            </text>
          </g>

          <g data-nr-b2>
            <circle cx={278} cy={129} r={20} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.6} />
            <text x={278} y={133} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#4c0519">
              {b2.sym}
            </text>
          </g>
          <text x={342} y={133} textAnchor="start" fontSize="10" fontWeight="800" fill="#fda4af">
            {(swapped ? b1.ox : b2.ox)} → {(swapped ? b1.ox : b2.ox)} ✓
          </text>

          {/* Bottom verdict bar */}
          <rect x={44} y={165} width={382} height={26} rx={8} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.2} />
          <text x={235} y={182} textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#6ee7b7">
            কোনো ইলেকট্রন (e⁻) স্থানান্তর হয়নি · জারণ সংখ্যার পরিবর্তন = 0 ⇒ নন-রেডক্স বিক্রিয়া!
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Interactive Oxidation Number Calculator Lab (8 Classic SSC Examples)    */
/* -------------------------------------------------------------------------- */

interface OxAtom {
  sym: string;
  count: number;
  oxText: string;
  isTarget?: boolean;
  color: string;
}

interface OxExample {
  id: string;
  formula: string;
  target: string;
  netCharge: number;
  label: string;
  atoms: OxAtom[];
  steps: [string, string, string];
  note: string;
}

const OX_EXAMPLES: OxExample[] = [
  {
    id: "h2so4",
    formula: "H₂SO₄",
    target: "S",
    netCharge: 0,
    label: "H₂SO₄-এ S",
    atoms: [
      { sym: "H", count: 2, oxText: "+1", color: "#38bdf8" },
      { sym: "S", count: 1, oxText: "x", isTarget: true, color: "#fbbf24" },
      { sym: "O", count: 4, oxText: "−2", color: "#fb7185" },
    ],
    steps: [
      "ধরি S-এর জারণ সংখ্যা = x। H সাধারণত +1 এবং O সাধারণত −2।",
      "নিরপেক্ষ অণু তাই মোট যোগফল 0:  2(+1) + x + 4(−2) = 0",
      "2 + x − 8 = 0  ⇒  x − 6 = 0  ⇒  x = +6 ✓",
    ],
    note: "সালফিউরিক এসিডে সালফারের (S) জারণ সংখ্যা +6।",
  },
  {
    id: "kmno4",
    formula: "KMnO₄",
    target: "Mn",
    netCharge: 0,
    label: "KMnO₄-এ Mn",
    atoms: [
      { sym: "K", count: 1, oxText: "+1", color: "#a78bfa" },
      { sym: "Mn", count: 1, oxText: "x", isTarget: true, color: "#fbbf24" },
      { sym: "O", count: 4, oxText: "−2", color: "#fb7185" },
    ],
    steps: [
      "ধরি Mn-এর জারণ সংখ্যা = x। K (গ্রুপ-১ ধাতু) = +1, O = −2।",
      "নিরপেক্ষ যৌগ তাই যোগফল 0:  (+1) + x + 4(−2) = 0",
      "1 + x − 8 = 0  ⇒  x − 7 = 0  ⇒  x = +7 ✓",
    ],
    note: "পটাশিয়াম পারম্যাঙ্গানেটে Mn-এর জারণ সংখ্যা +7 (খুব শক্তিশালী জারক!)।",
  },
  {
    id: "k2cr2o7",
    formula: "K₂Cr₂O₇",
    target: "Cr",
    netCharge: 0,
    label: "K₂Cr₂O₇-এ Cr",
    atoms: [
      { sym: "K", count: 2, oxText: "+1", color: "#a78bfa" },
      { sym: "Cr", count: 2, oxText: "x", isTarget: true, color: "#fbbf24" },
      { sym: "O", count: 7, oxText: "−2", color: "#fb7185" },
    ],
    steps: [
      "ধরি প্রতিটি Cr-এর জারণ সংখ্যা = x। এখানে ২টি Cr আছে, তাই 2x!",
      "2(+1) + 2x + 7(−2) = 0",
      "2 + 2x − 14 = 0  ⇒  2x = +12  ⇒  x = +6 ✓",
    ],
    note: "সাবধান! শেষে ২ দিয়ে ভাগ করতে ভুলো না — Cr-এর জারণ সংখ্যা +6, +12 নয়!",
  },
  {
    id: "hno3",
    formula: "HNO₃",
    target: "N",
    netCharge: 0,
    label: "HNO₃-এ N",
    atoms: [
      { sym: "H", count: 1, oxText: "+1", color: "#38bdf8" },
      { sym: "N", count: 1, oxText: "x", isTarget: true, color: "#fbbf24" },
      { sym: "O", count: 3, oxText: "−2", color: "#fb7185" },
    ],
    steps: [
      "ধরি N-এর জারণ সংখ্যা = x। H = +1, O = −2।",
      "(+1) + x + 3(−2) = 0",
      "1 + x − 6 = 0  ⇒  x = +5 ✓",
    ],
    note: "নাইট্রিক এসিডে নাইট্রোজেনের জারণ সংখ্যা +5।",
  },
  {
    id: "so4",
    formula: "SO₄²⁻",
    target: "S",
    netCharge: -2,
    label: "SO₄²⁻ আয়নে S",
    atoms: [
      { sym: "S", count: 1, oxText: "x", isTarget: true, color: "#fbbf24" },
      { sym: "O", count: 4, oxText: "−2", color: "#fb7185" },
    ],
    steps: [
      "বহুপরমাণুক আয়ন! মোট যোগফল 0 নয় — আয়নের চার্জ −2-এর সমান হবে!",
      "x + 4(−2) = −2",
      "x − 8 = −2  ⇒  x = −2 + 8  ⇒  x = +6 ✓",
    ],
    note: "আয়ন হলে ডান পাশে 0 না লিখে আয়নের মোট চার্জ (এখানে −2) লিখতে হয়!",
  },
  {
    id: "nh4",
    formula: "NH₄⁺",
    target: "N",
    netCharge: 1,
    label: "NH₄⁺ আয়নে N",
    atoms: [
      { sym: "N", count: 1, oxText: "x", isTarget: true, color: "#fbbf24" },
      { sym: "H", count: 4, oxText: "+1", color: "#38bdf8" },
    ],
    steps: [
      "অ্যামোনিয়াম আয়নের মোট চার্জ +1। তাই যোগফল হবে +1!",
      "x + 4(+1) = +1",
      "x + 4 = +1  ⇒  x = 1 − 4  ⇒  x = −3 ✓",
    ],
    note: "জারণ সংখ্যা ঋণাত্মকও হতে পারে! এখানে N-এর মান −3।",
  },
  {
    id: "h2o2",
    formula: "H₂O₂",
    target: "O",
    netCharge: 0,
    label: "H₂O₂-এ O (ব্যতিক্রম!)",
    atoms: [
      { sym: "H", count: 2, oxText: "+1", color: "#38bdf8" },
      { sym: "O", count: 2, oxText: "x", isTarget: true, color: "#fbbf24" },
    ],
    steps: [
      "পারঅক্সাইড ব্যতিক্রম! এখানে O-কে −2 ধরে নেওয়া যাবে না — O-ই আমাদের x!",
      "2(+1) + 2x = 0",
      "2 + 2x = 0  ⇒  2x = −2  ⇒  x = −1 ✓",
    ],
    note: "পারঅক্সাইডে (যেমন H₂O₂, Na₂O₂) অক্সিজেনের জারণ সংখ্যা −2 নয়, বরং −1!",
  },
];

export function OxidationNumberCalculatorLab() {
  const [exId, setExId] = useState<string>("h2so4");
  const [step, setStep] = useState<0 | 1 | 2>(2);

  const ex = OX_EXAMPLES.find((item) => item.id === exId) ?? OX_EXAMPLES[0];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ ল্যাব · জারণ সংখ্যা নির্ণয় (ধাপে ধাপে)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            যেকোনো যৌগ বা আয়নে বেছে নিয়ে <span className="font-mono text-amber-200">{ex.target}</span>-এর জারণ সংখ্যা বের করো!
          </h4>
        </div>
      </div>

      {/* Compound selector pills */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-slate-900/50 px-4 py-2.5">
        {OX_EXAMPLES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setExId(item.id);
              setStep(0);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all",
              item.id === exId
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="p-4">
        {/* Visual Atom Cards */}
        <div className="mb-4 flex flex-wrap items-center justify-center gap-2.5">
          {ex.atoms.map((atom, i) => (
            <div key={atom.sym} className="flex items-center gap-2.5">
              <div
                className={cn(
                  "flex min-w-[78px] flex-col items-center rounded-xl border px-3 py-2.5",
                  atom.isTarget
                    ? "border-amber-400 bg-amber-500/15"
                    : "border-slate-700 bg-slate-900/80"
                )}
              >
                <span
                  className={cn(
                    "mb-1 rounded-full px-2 py-0.5 font-mono text-[10.5px] font-extrabold",
                    atom.isTarget
                      ? "bg-amber-400 text-slate-950"
                      : "bg-slate-800 text-slate-200"
                  )}
                >
                  {atom.isTarget && step === 2
                    ? ex.steps[2].match(/x = [+\-−]?\d+/)?.[0] ?? "x"
                    : atom.oxText}
                </span>
                <span className="font-mono text-lg font-black" style={{ color: atom.color }}>
                  {atom.sym}
                </span>
                <span className="text-[10px] text-slate-400">
                  × {toBanglaDigits(atom.count)} টি
                </span>
              </div>
              {i < ex.atoms.length - 1 && (
                <span className="font-mono text-lg font-bold text-slate-500">+</span>
              )}
            </div>
          ))}
          <span className="font-mono text-lg font-bold text-slate-500">=</span>
          <div className="flex min-w-[68px] flex-col items-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2.5">
            <span className="text-[9.5px] font-bold text-emerald-300">মোট চার্জ</span>
            <span className="font-mono text-lg font-black text-emerald-200">
              {ex.netCharge === 0 ? "0" : ex.netCharge > 0 ? `+${ex.netCharge}` : `−${Math.abs(ex.netCharge)}`}
            </span>
          </div>
        </div>

        {/* Step Controls */}
        <div className="mb-3 grid grid-cols-3 gap-1.5">
          {["ধাপ ১ · পরিচিত মান", "ধাপ ২ · সমীকরণ", "ধাপ ৩ · সমাধান!"].map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx as 0 | 1 | 2)}
              className={cn(
                "cursor-pointer rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-all",
                step === idx
                  ? "border-amber-400 bg-amber-500/20 text-amber-100"
                  : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-600"
              )}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Steps display */}
        <div className="space-y-2">
          {ex.steps.map((txt, idx) => {
            if (idx > step) return null;
            return (
              <div
                key={idx}
                className={cn(
                  "flex items-start gap-2 rounded-xl border px-3 py-2 text-xs leading-relaxed",
                  idx === 2
                    ? "border-emerald-500/40 bg-emerald-500/10 font-bold text-emerald-100"
                    : "border-slate-800 bg-slate-900/70 text-slate-200"
                )}
              >
                {idx === 2 ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                ) : (
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                )}
                <span className={idx >= 1 ? "font-mono text-[12px]" : undefined}>{txt}</span>
              </div>
            );
          })}
        </div>

        {step === 2 && (
          <p className="mt-2.5 text-[11px] text-amber-200">
            <strong>নোট:</strong> {ex.note}
          </p>
        )}
      </div>
    </div>
  );
}
