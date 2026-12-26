"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRightLeft, BatteryCharging, Calculator, Flame, Link2, Sparkles, Zap } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* 1. Bond Energy vs Intermolecular Energy (Two H₂O Molecules)                */
/* -------------------------------------------------------------------------- */

type BreakMode = "intact" | "inter" | "bond";

export function BondEnergyVsIntermolecularLab() {
  const [mode, setMode] = useState<BreakMode>("intact");
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (mode === "intact") {
        gsap.to(q("[data-mol-left]"), { x: 0, y: 0, duration: 0.6, ease: "power2.out" });
        gsap.to(q("[data-mol-right]"), { x: 0, y: 0, duration: 0.6, ease: "power2.out" });
        gsap.to(q("[data-inter-line]"), { opacity: 1, duration: 0.35 });
        gsap.to(q("[data-h-free]"), { x: 0, y: 0, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-oh-bond]"), { opacity: 1, duration: 0.35 });
      } else if (mode === "inter") {
        // Only weak intermolecular force breaks — molecules drift apart INTACT!
        gsap.to(q("[data-mol-left]"), { x: -42, y: 0, duration: 0.65, ease: "power2.out" });
        gsap.to(q("[data-mol-right]"), { x: 42, y: 0, duration: 0.65, ease: "power2.out" });
        gsap.to(q("[data-inter-line]"), { opacity: 0.12, duration: 0.35 });
        gsap.to(q("[data-h-free]"), { x: 0, y: 0, duration: 0.45 });
        gsap.to(q("[data-oh-bond]"), { opacity: 1, duration: 0.35 });
      } else {
        // Strong intramolecular O-H covalent bond breaks — atoms separate!
        gsap.to(q("[data-mol-left]"), { x: -20, y: 0, duration: 0.55 });
        gsap.to(q("[data-mol-right]"), { x: 20, y: 0, duration: 0.55 });
        gsap.to(q("[data-inter-line]"), { opacity: 0, duration: 0.3 });
        gsap.to(q("[data-h-free]"), { x: 22, y: -26, duration: 0.65, ease: "power2.out" });
        gsap.to(q("[data-oh-bond]"), { opacity: 0.15, duration: 0.35 });
      }
    },
    { scope: svgRef, dependencies: [mode], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-sky-300">
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ১ · বন্ধন শক্তি বনাম আন্তঃআণবিক শক্তি
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            কোনটা ভাঙলে বাষ্প হয়, আর কোনটা ভাঙলে নতুন পদার্থ তৈরি হয়?
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        {[
          { id: "intact" as BreakMode, lbl: "১. স্বাভাবিক পানি" },
          { id: "inter" as BreakMode, lbl: "২. আন্তঃআণবিক বল ভাঙো" },
          { id: "bond" as BreakMode, lbl: "৩. O–H বন্ধন ভাঙো!" },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setMode(btn.id)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              mode === btn.id
                ? btn.id === "bond"
                  ? "border-orange-400 bg-orange-500/20 text-orange-100"
                  : btn.id === "inter"
                    ? "border-sky-400 bg-sky-500/20 text-sky-100"
                    : "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {btn.lbl}
          </button>
        ))}
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 202"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="দুটি পানির অণুতে শক্তিশালী O-H বন্ধন শক্তি বনাম দুর্বল আন্তঃআণবিক আকর্ষণ বল"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={mode === "bond" ? "#fdba74" : mode === "inter" ? "#7dd3fc" : "#6ee7b7"}>
            {mode === "intact"
              ? "পাশাপাশি দুটি H₂O অণু: ভেতরে শক্ত বন্ধন, মাঝে দুর্বল টান!"
              : mode === "inter"
                ? "কম তাপে (~41 kJ/mol) শুধু দুর্বল টান ভাঙল → জলীয় বাষ্প (ভৌত পরিবর্তন!)"
                : "অনেক বেশি শক্তিতে (~463 kJ/mol) O–H বন্ধন ভাঙল → পরমাণু আলাদা (রাসায়নিক!)"}
          </text>

          {/* Weak intermolecular dashed bond between molecules */}
          <g data-inter-line>
            <line x1={188} y1={108} x2={278} y2={108} stroke="#38bdf8" strokeWidth={3} strokeDasharray="6 5" />
            <text x={235} y={96} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#7dd3fc">
              আন্তঃআণবিক বল
            </text>
            <text x={235} y={125} textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#bae6fd">
              (দুর্বল: ~20–41 kJ/mol)
            </text>
          </g>

          {/* Left H₂O molecule */}
          <g data-mol-left>
            <line x1={116} y1={96} x2={88} y2={132} stroke="#fbbf24" strokeWidth={4.5} strokeLinecap="round" />
            <line data-oh-bond x1={116} y1={96} x2={166} y2={108} stroke="#fbbf24" strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={116} cy={96} r={20} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.8} />
            <text x={116} y={101} textAnchor="middle" fontSize="13" fontWeight="900" fill="#4c0519">
              O
            </text>
            <circle cx={88} cy={132} r={13} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.5} />
            <text x={88} y={136} textAnchor="middle" fontSize="10" fontWeight="900" fill="#082f49">
              H
            </text>
            <g data-h-free>
              <circle cx={166} cy={108} r={13} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.5} />
              <text x={166} y={112} textAnchor="middle" fontSize="10" fontWeight="900" fill="#082f49">
                H
              </text>
            </g>
            <text x={122} y={158} textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#fde047">
              O–H বন্ধন ≈ 463 kJ/mol
            </text>
          </g>

          {/* Right H₂O molecule */}
          <g data-mol-right>
            <line x1={352} y1={96} x2={304} y2={108} stroke="#fbbf24" strokeWidth={4.5} strokeLinecap="round" />
            <line x1={352} y1={96} x2={382} y2={132} stroke="#fbbf24" strokeWidth={4.5} strokeLinecap="round" />
            <circle cx={352} cy={96} r={20} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.8} />
            <text x={352} y={101} textAnchor="middle" fontSize="13" fontWeight="900" fill="#4c0519">
              O
            </text>
            <circle cx={304} cy={108} r={13} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.5} />
            <text x={304} y={112} textAnchor="middle" fontSize="10" fontWeight="900" fill="#082f49">
              H
            </text>
            <circle cx={382} cy={132} r={13} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.5} />
            <text x={382} y={136} textAnchor="middle" fontSize="10" fontWeight="900" fill="#082f49">
              H
            </text>
            <text x={346} y={158} textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#fde047">
              H₂O অণু (অভ্যন্তরীণ বন্ধন)
            </text>
          </g>

          {/* Bottom takeaway strip */}
          <rect x={28} y={171} width={414} height={24} rx={8} fill="rgba(30,41,59,0.85)" stroke="#475569" strokeWidth={1.1} />
          <text x={235} y={187} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#f1f5f9">
            অন্তঃআণবিক বন্ধন শক্তি (463 kJ) আন্তঃআণবিক আকর্ষণের (~41 kJ বাষ্পীভবন) চেয়ে ১০ গুণেরও বেশি শক্তিশালী!
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Bond Energy → ΔH Reaction Calculator Lab                                */
/* -------------------------------------------------------------------------- */

interface BondRxn {
  id: string;
  label: string;
  eq: string;
  broken: string;
  brokenVal: number;
  formed: string;
  formedVal: number;
  dhVal: number;
  note: string;
}

const BOND_RXNS: BondRxn[] = [
  {
    id: "ch4",
    label: "CH₄ + 2O₂ (গ্যাস দহন)",
    eq: "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(g)",
    broken: "4(C–H: 413) + 2(O=O: 498) = 1652 + 996",
    brokenVal: 2648,
    formed: "2(C=O: 799) + 4(O–H: 463) = 1598 + 1852",
    formedVal: 3450,
    dhVal: -802,
    note: "গ্যাসীয় H₂O(g) ধরে −802 kJ/mol। (জলীয় বাষ্প ঠান্ডা হয়ে তরল পানি হলে আরও ~88 kJ ছাড়ে → −890 kJ/mol!)",
  },
  {
    id: "hcl",
    label: "H₂ + Cl₂ → 2HCl",
    eq: "H₂(g) + Cl₂(g) → 2HCl(g)",
    broken: "1(H–H: 436) + 1(Cl–Cl: 242)",
    brokenVal: 678,
    formed: "2(H–Cl: 432)",
    formedVal: 864,
    dhVal: -186,
    note: "বাস্তব পরীক্ষালব্ধ মান প্রায় −185 kJ — গড় বন্ধন শক্তি দিয়ে দারুণ কাছাকাছি মান পাওয়া যায়!",
  },
  {
    id: "nh3",
    label: "N₂ + 3H₂ ⇌ 2NH₃",
    eq: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)",
    broken: "1(N≡N: 945) + 3(H–H: 436) = 945 + 1308",
    brokenVal: 2253,
    formed: "6(N–H: 391)",
    formedVal: 2346,
    dhVal: -93,
    note: "পাঠ্যবইয়ের পরিচিত মান −92 kJ! যেহেতু গড়তে বেশি শক্তি মুক্ত হয়, তাই বিক্রিয়াটি তাপোৎপাদী।",
  },
];

export function BondEnergyReactionCalculatorLab() {
  const [rxnId, setRxnId] = useState("ch4");
  const r = BOND_RXNS.find((x) => x.id === rxnId) ?? BOND_RXNS[0];
  const maxVal = Math.max(r.brokenVal, r.formedVal);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          ইন্টারেক্টিভ ল্যাব · বন্ধন শক্তি থেকে বিক্রিয়া তাপ (ΔH) নির্ণয়
        </span>
        <h4 className="mt-0.5 font-mono text-sm font-bold text-white">{r.eq}</h4>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        {BOND_RXNS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setRxnId(item.id)}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
              item.id === rxnId
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-4 text-xs">
        <div>
          <div className="mb-1 flex flex-wrap justify-between gap-1 text-[11px]">
            <span className="font-bold text-sky-300">১. পুরোনো বন্ধন ভাঙতে মোট শোষিত শক্তি (+)</span>
            <span className="font-mono font-bold text-sky-200">{r.broken} = {toBanglaDigits(r.brokenVal)} kJ</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-900">
            <div className="h-full rounded-full bg-sky-400 transition-all duration-500" style={{ width: `${(r.brokenVal / maxVal) * 100}%` }} />
          </div>
        </div>

        <div>
          <div className="mb-1 flex flex-wrap justify-between gap-1 text-[11px]">
            <span className="font-bold text-orange-300">২. নতুন বন্ধন গড়তে মোট মুক্ত শক্তি (−)</span>
            <span className="font-mono font-bold text-orange-200">{r.formed} = {toBanglaDigits(r.formedVal)} kJ</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-900">
            <div className="h-full rounded-full bg-orange-400 transition-all duration-500" style={{ width: `${(r.formedVal / maxVal) * 100}%` }} />
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-center">
          <div className="font-mono text-sm font-black text-emerald-200">
            ΔH = {toBanglaDigits(r.brokenVal)} − {toBanglaDigits(r.formedVal)} = −{toBanglaDigits(Math.abs(r.dhVal))} kJ/mol (তাপোৎপাদী!)
          </div>
          <p className="mt-1 text-[11px] text-slate-300">{r.note}</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Chemical Energy Transformation Selector                                 */
/* -------------------------------------------------------------------------- */

const TRANSFORMS = [
  {
    id: "battery",
    lbl: "ব্যাটারি / টর্চ",
    from: "রাসায়নিক শক্তি (ব্যাটারির বিক্রিয়া)",
    mid: "তড়িৎ (বিদ্যুৎ) শক্তি",
    to: "আলোক ও তাপ শক্তি!",
    icon: "battery",
  },
  {
    id: "stove",
    lbl: "গ্যাস / কয়লা দহন",
    from: "রাসায়নিক শক্তি (CH₄ / কয়লা)",
    mid: "তাপ ও আলোক শক্তি",
    to: "রান্না / বিদ্যুৎ / যান্ত্রিক শক্তি!",
    icon: "flame",
  },
  {
    id: "body",
    lbl: "মানবদেহে শ্বসন",
    from: "রাসায়নিক শক্তি (খাদ্যের গ্লুকোজ)",
    mid: "জৈব শক্তি (ATP)",
    to: "পেশির যান্ত্রিক শক্তি ও দেহের তাপ!",
    icon: "zap",
  },
  {
    id: "charge",
    lbl: "চার্জিং / তড়িৎ বিশ্লেষণ",
    from: "তড়িৎ শক্তি (বাইরের বিদ্যুৎ)",
    mid: "ইলেকট্রন প্রবাহে রাসায়নিক বিক্রিয়া",
    to: "সঞ্চিত রাসায়নিক শক্তি!",
    icon: "spark",
  },
];

export function EnergyTransformationLab() {
  const [active, setActive] = useState("battery");
  const item = TRANSFORMS.find((t) => t.id === active) ?? TRANSFORMS[0];

  const renderIcon = (kind: string) => {
    if (kind === "battery") return <BatteryCharging className="h-5 w-5 text-emerald-300" aria-hidden="true" />;
    if (kind === "flame") return <Flame className="h-5 w-5 text-orange-300" aria-hidden="true" />;
    if (kind === "zap") return <Zap className="h-5 w-5 text-amber-300" aria-hidden="true" />;
    return <Sparkles className="h-5 w-5 text-sky-300" aria-hidden="true" />;
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-300">
          <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
          ইন্টারেক্টিভ অ্যানিমেশন ৩ · রাসায়নিক বিক্রিয়ায় শক্তির রূপান্তর
        </span>
        <h4 className="mt-0.5 text-sm font-bold text-white">
          শক্তি সৃষ্টি বা ধ্বংস হয় না — কেবল এক রূপ থেকে অন্য রূপে যায়!
        </h4>
      </div>

      <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2 sm:grid-cols-4">
        {TRANSFORMS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t.id)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-all",
              t.id === active
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {t.lbl}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-2.5 p-4 text-center text-xs sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-3">
          <div className="mb-1 flex justify-center">{renderIcon(item.icon)}</div>
          <div className="text-[10px] text-slate-400">শুরুতে</div>
          <div className="mt-0.5 font-bold text-slate-100">{item.from}</div>
        </div>
        <span className="text-lg font-black text-emerald-400">→</span>
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
          <div className="text-[10px] text-amber-300">রূপান্তরের মাধ্যম</div>
          <div className="mt-0.5 font-bold text-amber-100">{item.mid}</div>
        </div>
        <span className="text-lg font-black text-emerald-400">→</span>
        <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3">
          <div className="text-[10px] text-emerald-300">চূড়ান্ত রূপ</div>
          <div className="mt-0.5 font-bold text-emerald-100">{item.to}</div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Energy Unit Converter Lab (J, kJ, cal, kcal)                            */
/* -------------------------------------------------------------------------- */

export function EnergyUnitConverterLab() {
  const [kj, setKj] = useState(92);

  const joules = kj * 1000;
  const kcal = kj / 4.184;
  const cal = joules / 4.184;

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-sky-300">
          <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
          ইন্টারেক্টিভ কনভার্টার · শক্তির একক রূপান্তর (J, kJ, cal, kcal)
        </span>
        <h4 className="mt-0.5 text-sm font-bold text-white">
          স্লাইডার সরিয়ে দেখো: <span className="font-mono text-sky-200">1 cal = 4.184 J</span> (প্রায় <span className="font-mono">4.18 J</span>)
        </h4>
      </div>

      <div className="space-y-4 p-4 text-xs">
        {/* Presets */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { lbl: "1 kcal (≈ 4.18 kJ)", val: 4.184 },
            { lbl: "NH₃ বিক্রিয়া (92 kJ)", val: 92 },
            { lbl: "NO বিক্রিয়া (180 kJ)", val: 180 },
            { lbl: "CH₄ দহন (890 kJ)", val: 890 },
          ].map((p) => (
            <button
              key={p.lbl}
              type="button"
              onClick={() => setKj(p.val)}
              className={cn(
                "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
                Math.abs(kj - p.val) < 0.5
                  ? "border-sky-400 bg-sky-500/20 text-sky-100"
                  : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
              )}
            >
              {p.lbl}
            </button>
          ))}
        </div>

        {/* Slider */}
        <div>
          <div className="mb-1 flex justify-between font-bold text-slate-200">
            <span>শক্তির মান (kJ স্লাইডার)</span>
            <span className="font-mono text-sky-300">{toBanglaDigits(kj.toFixed(1))} kJ</span>
          </div>
          <input
            type="range"
            min={1}
            max={1000}
            step={1}
            value={kj}
            onChange={(e) => setKj(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>

        {/* 4 live unit cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-3 text-center">
            <div className="text-[10px] font-bold text-slate-400">জুল (J · SI একক)</div>
            <div className="mt-1 font-mono text-sm font-black text-slate-100">
              {toBanglaDigits(Math.round(joules))} J
            </div>
          </div>
          <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-3 text-center">
            <div className="text-[10px] font-bold text-sky-300">কিলোজুল (kJ)</div>
            <div className="mt-1 font-mono text-sm font-black text-sky-100">
              {toBanglaDigits(kj.toFixed(1))} kJ
            </div>
          </div>
          <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-center">
            <div className="text-[10px] font-bold text-amber-300">ক্যালোরি (cal)</div>
            <div className="mt-1 font-mono text-sm font-black text-amber-100">
              {toBanglaDigits(Math.round(cal))} cal
            </div>
          </div>
          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-center">
            <div className="text-[10px] font-bold text-emerald-300">কিলোক্যালোরি (kcal)</div>
            <div className="mt-1 font-mono text-sm font-black text-emerald-100">
              {toBanglaDigits(kcal.toFixed(2))} kcal
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
