"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Equal, Pause, Play, RotateCcw } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type RxnId = "hcl" | "no";
type Stage = 0 | 1 | 2;

const RXN_DATA: Record<
  RxnId,
  {
    label: string;
    eq: string;
    isExo: boolean;
    b1: number;
    b2: number;
    dh: number;
    e1Text: string;
    e2Text: string;
    leftAtoms: [string, string];
    rightAtoms: [string, string];
    leftColor: string;
    leftText: string;
    rightColor: string;
    rightText: string;
    freeLabel: string;
    method1: string;
    method2: string;
    e1Y: number;
    e2Y: number;
    peakY: number;
  }
> = {
  hcl: {
    label: "H₂ + Cl₂ → 2HCl (তাপোৎপাদী)",
    eq: "H₂(g) + Cl₂(g) → 2HCl(g)",
    isExo: true,
    b1: 678,
    b2: 864,
    dh: -186,
    e1Text: "−678",
    e2Text: "−864",
    leftAtoms: ["H", "H"],
    rightAtoms: ["Cl", "Cl"],
    leftColor: "#38bdf8",
    leftText: "#082f49",
    rightColor: "#34d399",
    rightText: "#064e3b",
    freeLabel: "মুক্ত পরমাণু (2H + 2Cl)",
    method1: "E₂ (−864) − E₁ (−678) = −186 kJ",
    method2: "B₁ (+678) − B₂ (+864) = −186 kJ",
    e1Y: 98,
    e2Y: 152,
    peakY: 42,
  },
  no: {
    label: "N₂ + O₂ ⇌ 2NO (তাপহারী)",
    eq: "N₂(g) + O₂(g) ⇌ 2NO(g)",
    isExo: false,
    b1: 1443,
    b2: 1262,
    dh: 181,
    e1Text: "−1443",
    e2Text: "−1262",
    leftAtoms: ["N", "N"],
    rightAtoms: ["O", "O"],
    leftColor: "#38bdf8",
    leftText: "#082f49",
    rightColor: "#fb7185",
    rightText: "#4c0519",
    freeLabel: "মুক্ত পরমাণু (2N + 2O)",
    method1: "E₂ (−1262) − E₁ (−1443) = +181 kJ",
    method2: "B₁ (+1443) − B₂ (+1262) = +181 kJ",
    e1Y: 152,
    e2Y: 100,
    peakY: 42,
  },
};

export function CombinedDeltaHMethodsAnimation() {
  const [rxn, setRxn] = useState<RxnId>("hcl");
  const [stage, setStage] = useState<Stage>(0);
  const [playing, setPlaying] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  // Seamless continuous auto-cycle while playing
  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setStage((prev) => ((prev + 1) % 3) as Stage);
    }, 2200);
    return () => window.clearInterval(t);
  }, [playing]);

  const info = RXN_DATA[rxn];

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      // Atom positions inside left chamber (x: 18..224, y: 34..186)
      if (stage === 0) {
        gsap.to(q("[data-a1]"), { x: 74, y: 84, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-a2]"), { x: 74, y: 138, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-b1]"), { x: 168, y: 84, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-b2]"), { x: 168, y: 138, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-old-bonds]"), { opacity: 1, duration: 0.4 });
        gsap.to(q("[data-new-bonds]"), { opacity: 0, duration: 0.3 });
        gsap.to(q("[data-heat-badge]"), { opacity: 0, duration: 0.3 });
      } else if (stage === 1) {
        gsap.to(q("[data-a1]"), { x: 78, y: 74, duration: 0.65, ease: "power2.out" });
        gsap.to(q("[data-a2]"), { x: 78, y: 148, duration: 0.65, ease: "power2.out" });
        gsap.to(q("[data-b1]"), { x: 164, y: 74, duration: 0.65, ease: "power2.out" });
        gsap.to(q("[data-b2]"), { x: 164, y: 148, duration: 0.65, ease: "power2.out" });
        gsap.to(q("[data-old-bonds]"), { opacity: 0, duration: 0.35 });
        gsap.to(q("[data-new-bonds]"), { opacity: 0, duration: 0.3 });
        gsap.to(q("[data-heat-badge]"), { opacity: 1, duration: 0.4 });
      } else {
        gsap.to(q("[data-a1]"), { x: 96, y: 88, duration: 0.65, ease: "back.out(1.2)" });
        gsap.to(q("[data-b1]"), { x: 146, y: 88, duration: 0.65, ease: "back.out(1.2)" });
        gsap.to(q("[data-a2]"), { x: 96, y: 138, duration: 0.65, ease: "back.out(1.2)" });
        gsap.to(q("[data-b2]"), { x: 146, y: 138, duration: 0.65, ease: "back.out(1.2)" });
        gsap.to(q("[data-old-bonds]"), { opacity: 0, duration: 0.3 });
        gsap.to(q("[data-new-bonds]"), { opacity: 1, duration: 0.4, delay: 0.3 });
        gsap.to(q("[data-heat-badge]"), { opacity: 1, duration: 0.4 });
      }

      // Unified energy diagram ball (exact SVG cx/cy attributes!)
      const dot =
        stage === 0
          ? { cx: 286, cy: info.e1Y }
          : stage === 1
            ? { cx: 344, cy: info.peakY }
            : { cx: 404, cy: info.e2Y };

      gsap.to(q("[data-e-dot]"), {
        attr: dot,
        duration: 0.72,
        ease: "power2.inOut",
      });

      gsap.to(q("[data-arr-b1]"), { opacity: stage >= 1 ? 1 : 0.35, duration: 0.4 });
      gsap.to(q("[data-arr-b2]"), { opacity: stage === 2 ? 1 : 0.25, duration: 0.4 });
      gsap.to(q("[data-arr-dh]"), { opacity: stage === 2 ? 1 : 0.28, duration: 0.45 });
    },
    { scope: svgRef, dependencies: [stage, rxn], revertOnUpdate: true }
  );

  const dhLabel = info.isExo
    ? `−${toBanglaDigits(Math.abs(info.dh))} kJ`
    : `+${toBanglaDigits(info.dh)} kJ`;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <Equal className="h-3.5 w-3.5" aria-hidden="true" />
            একীভূত অ্যানিমেশন · E₂ − E₁ ≡ B₁ − B₂ (একই বিক্রিয়ায় দুই পদ্ধতি!)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            দেখো — <span className="font-mono text-sky-300">ΔH = E₂ − E₁</span> এবং{" "}
            <span className="font-mono text-emerald-300">ΔH = B₁ − B₂</span> কীভাবে হুবহু একই উত্তর দেয়!
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-amber-400/70 bg-amber-500/20 px-2.5 py-1.5 text-[11px] font-bold text-amber-100 hover:bg-amber-500/30"
          >
            {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
            {playing ? "বিরতি" : "চালাও"}
          </button>
          <button
            type="button"
            onClick={() => {
              setStage(0);
              setPlaying(true);
            }}
            aria-label="শুরু থেকে চালাও"
            className="inline-flex cursor-pointer items-center rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 hover:border-slate-500"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Reaction Switcher */}
      <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800/80 bg-slate-900/50 px-4 py-2">
        {(["hcl", "no"] as RxnId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setRxn(id);
              setStage(0);
              setPlaying(true);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center font-mono text-[10.5px] font-bold transition-all sm:text-[11px]",
              rxn === id
                ? id === "hcl"
                  ? "border-orange-400 bg-orange-500/20 text-orange-100"
                  : "border-sky-400 bg-sky-500/20 text-sky-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {RXN_DATA[id].label}
          </button>
        ))}
      </div>

      {/* Main Unified SVG */}
      <div className="p-3 sm:p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 214"
          className="mx-auto w-full max-w-[530px]"
          role="img"
          aria-label={`একই বিক্রিয়া ${info.eq}-এ অভ্যন্তরীণ শক্তি ও বন্ধন শক্তির সম্মিলিত অ্যানিমেশন`}
        >
          {/* Top title inside SVG */}
          <text x={235} y={18} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={stage === 2 ? (info.isExo ? "#fdba74" : "#7dd3fc") : "#fde68a"}>
            {stage === 0
              ? `বিক্রিয়ক স্তর (E₁ = ${info.e1Text} kJ) · পুরোনো বন্ধন অক্ষত`
              : stage === 1
                ? `+B₁ (+${toBanglaDigits(info.b1)} kJ) দিয়ে পুরোনো বন্ধন ভেঙে মুক্ত পরমাণু (0 স্তর)!`
                : `−B₂ (−${toBanglaDigits(info.b2)} kJ) ছেড়ে উৎপাদ (E₂ = ${info.e2Text} kJ) · ΔH = ${dhLabel}!`}
          </text>

          {/* Left Chamber: Reaction Molecules */}
          <rect x={16} y={32} width={210} height={162} rx={14} fill="rgba(15,23,42,0.88)" stroke={stage === 2 ? (info.isExo ? "#fb923c" : "#38bdf8") : "#334155"} strokeWidth={1.8} />

          {/* Old vertical bonds */}
          <g data-old-bonds>
            <line x1={74} y1={84} x2={74} y2={138} stroke={info.leftColor} strokeWidth={4} />
            <line x1={168} y1={84} x2={168} y2={138} stroke={info.rightColor} strokeWidth={4} />
          </g>

          {/* New horizontal bonds */}
          <g data-new-bonds style={{ opacity: 0 }}>
            <line x1={96} y1={88} x2={146} y2={88} stroke="#fde047" strokeWidth={4.5} />
            <line x1={96} y1={138} x2={146} y2={138} stroke="#fde047" strokeWidth={4.5} />
          </g>

          {/* Atoms */}
          <g data-a1 transform="translate(74, 84)">
            <circle cx={0} cy={0} r={15} fill={info.leftColor} stroke="#f8fafc" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill={info.leftText}>
              {info.leftAtoms[0]}
            </text>
          </g>
          <g data-a2 transform="translate(74, 138)">
            <circle cx={0} cy={0} r={15} fill={info.leftColor} stroke="#f8fafc" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill={info.leftText}>
              {info.leftAtoms[1]}
            </text>
          </g>
          <g data-b1 transform="translate(168, 84)">
            <circle cx={0} cy={0} r={17} fill={info.rightColor} stroke="#f8fafc" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill={info.rightText}>
              {info.rightAtoms[0]}
            </text>
          </g>
          <g data-b2 transform="translate(168, 138)">
            <circle cx={0} cy={0} r={17} fill={info.rightColor} stroke="#f8fafc" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill={info.rightText}>
              {info.rightAtoms[1]}
            </text>
          </g>

          {/* Subtle chamber footer */}
          <text data-heat-badge x={121} y={180} textAnchor="middle" fontSize="9.2" fontWeight="800" fill={stage === 1 ? "#7dd3fc" : info.isExo ? "#fdba74" : "#bae6fd"} style={{ opacity: 0 }}>
            {stage === 1
              ? `বন্ধন ভাঙন: +${toBanglaDigits(info.b1)} kJ শোষিত`
              : info.isExo
                ? `বাড়তি ${toBanglaDigits(Math.abs(info.dh))} kJ তাপ বাইরে মুক্ত!`
                : `ঘাটতি ${toBanglaDigits(info.dh)} kJ তাপ শোষিত!`}
          </text>

          {/* Right Panel: Unified Energy + Bond-Energy Diagram */}
          <rect x={238} y={32} width={218} height={162} rx={14} fill="rgba(15,23,42,0.88)" stroke="#334155" strokeWidth={1.6} />

          {/* Reference level = Free atoms (0) */}
          <line x1={250} y1={info.peakY} x2={444} y2={info.peakY} stroke="#64748b" strokeWidth={1.2} strokeDasharray="3 3" />
          <text x={347} y={info.peakY - 4} textAnchor="middle" fontSize="7.4" fontWeight="700" fill="#cbd5e1">
            {info.freeLabel} (0 রেফারেন্স)
          </text>

          {/* E₁ Reactant Plateau */}
          <line x1={254} y1={info.e1Y} x2={316} y2={info.e1Y} stroke="#38bdf8" strokeWidth={3.2} strokeLinecap="round" />
          <text x={285} y={info.e1Y + 13} textAnchor="middle" fontSize="8" fontWeight="800" fill="#7dd3fc">
            E₁ ({info.e1Text})
          </text>

          {/* E₂ Product Plateau */}
          <line x1={374} y1={info.e2Y} x2={436} y2={info.e2Y} stroke={info.isExo ? "#fb923c" : "#34d399"} strokeWidth={3.2} strokeLinecap="round" />
          <text x={405} y={info.e2Y + 13} textAnchor="middle" fontSize="8" fontWeight="800" fill={info.isExo ? "#fdba74" : "#6ee7b7"}>
            E₂ ({info.e2Text})
          </text>

          {/* +B₁ arrow UP from E₁ to 0 */}
          <g data-arr-b1>
            <line x1={314} y1={info.e1Y - 2} x2={314} y2={info.peakY + 6} stroke="#38bdf8" strokeWidth={2.2} />
            <polygon points={`314,${info.peakY + 2} 309,${info.peakY + 10} 319,${info.peakY + 10}`} fill="#38bdf8" />
            <text x={282} y={(info.e1Y + info.peakY) / 2 + 3} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#bae6fd">
              +B₁
            </text>
            <text x={282} y={(info.e1Y + info.peakY) / 2 + 13} textAnchor="middle" fontSize="7.4" fill="#7dd3fc">
              ({toBanglaDigits(info.b1)})
            </text>
          </g>

          {/* −B₂ arrow DOWN from 0 to E₂ */}
          <g data-arr-b2>
            <line x1={376} y1={info.peakY + 2} x2={376} y2={info.e2Y - 6} stroke="#fb923c" strokeWidth={2.2} />
            <polygon points={`376,${info.e2Y - 2} 371,${info.e2Y - 10} 381,${info.e2Y - 10}`} fill="#fb923c" />
            <text x={410} y={(info.e2Y + info.peakY) / 2 + 1} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#fed7aa">
              −B₂
            </text>
            <text x={410} y={(info.e2Y + info.peakY) / 2 + 11} textAnchor="middle" fontSize="7.4" fill="#fdba74">
              ({toBanglaDigits(info.b2)})
            </text>
          </g>

          {/* Direct ΔH arrow between E₁ and E₂ */}
          <g data-arr-dh>
            <line x1={345} y1={info.e1Y} x2={345} y2={info.e2Y + (info.isExo ? -5 : 5)} stroke="#fde047" strokeWidth={2.5} />
            {info.isExo ? (
              <polygon points={`345,${info.e2Y - 1} 340,${info.e2Y - 9} 350,${info.e2Y - 9}`} fill="#fde047" />
            ) : (
              <polygon points={`345,${info.e2Y + 1} 340,${info.e2Y + 9} 350,${info.e2Y + 9}`} fill="#fde047" />
            )}
            <rect x={317} y={(info.e1Y + info.e2Y) / 2 - 9} width={56} height={18} rx={5} fill="#422006" stroke="#fde047" strokeWidth={1.1} />
            <text x={345} y={(info.e1Y + info.e2Y) / 2 + 3} textAnchor="middle" fontSize="8" fontWeight="900" fill="#fef08a">
              {dhLabel}
            </text>
          </g>

          {/* Traveling dot */}
          <circle data-e-dot cx={286} cy={info.e1Y} r={5.8} fill="#fde047" stroke="#0f172a" strokeWidth={1.5} />

          {/* Bottom unity strip */}
          <text x={235} y={208} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fde68a">
            E₁ = −B₁ ও E₂ = −B₂  ⇒  ΔH = E₂ − E₁ = (−B₂) − (−B₁) = B₁ − B₂ ✓
          </text>
        </svg>

        {/* Side-by-Side Live Proof Cards */}
        <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-sky-500/35 bg-sky-500/10 px-3 py-2">
            <div className="text-[10.5px] font-bold text-sky-300">পদ্ধতি ১ · অভ্যন্তরীণ শক্তি (ΔH = E₂ − E₁)</div>
            <div className="mt-0.5 font-mono text-[12px] font-black text-white">{info.method1}</div>
          </div>

          <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2">
            <div className="text-[10.5px] font-bold text-emerald-300">পদ্ধতি ২ · বন্ধন শক্তি (ΔH = B₁ − B₂)</div>
            <div className="mt-0.5 font-mono text-[12px] font-black text-white">{info.method2}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
