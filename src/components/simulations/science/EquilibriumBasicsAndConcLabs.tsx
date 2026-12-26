"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flame, Gauge, PlusCircle, RotateCcw, Scale, Trash2 } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* 1. Equilibrium Basics & Le Chatelier Preview Animation                     */
/* -------------------------------------------------------------------------- */

type Disturb = "eq" | "pressure" | "heat" | "addN2";

const DISTURB_META: Record<
  Disturb,
  {
    lbl: string;
    tilt: number;
    leftLabel: string;
    rightLabel: string;
    shiftText: string;
    why: string;
    accent: string;
  }
> = {
  eq: {
    lbl: "স্বাভাবিক সাম্যাবস্থা",
    tilt: 0,
    leftLabel: "N₂ + 3H₂ (৪ মোল)",
    rightLabel: "2NH₃ (২ মোল)",
    shiftText: "সম্মুখ বেগ ≡ পশ্চাৎ বেগ (পাল্লা একদম সমান!)",
    why: "কোনো বাড়তি চাপ, তাপ বা ঘনমাত্রা বদল নেই — তাই সাম্যাবস্থা স্থির আছে।",
    accent: "text-emerald-300",
  },
  pressure: {
    lbl: "চাপ বাড়াও (↑)",
    tilt: 11,
    leftLabel: "বেশি জায়গা লাগে (৪ মোল)",
    rightLabel: "কম জায়গা লাগে (২ মোল)",
    shiftText: "সাম্যাবস্থা ডানে (→) সরে বেশি NH₃ তৈরি করবে!",
    why: "চাপ বাড়ালে সিস্টেম তা কমাতে কম মোল গ্যাসের দিকে (৪ → ২ মোল) সরে যায়!",
    accent: "text-sky-300",
  },
  heat: {
    lbl: "তাপ বাড়াও (↑)",
    tilt: -11,
    leftLabel: "তাপহারী দিক (←)",
    rightLabel: "তাপোৎপাদী দিক (→)",
    shiftText: "সাম্যাবস্থা বামে (←) সরে NH₃ ভেঙে তাপ শোষণ করবে!",
    why: "বাইরে থেকে বাড়তি তাপ দিলে সিস্টেম তাপহারী দিকে গিয়ে বাড়তি তাপ খেয়ে ফেলে!",
    accent: "text-orange-300",
  },
  addN2: {
    lbl: "N₂ যোগ করো (+)",
    tilt: 10,
    leftLabel: "N₂ বেড়ে গেছে! (ভারী)",
    rightLabel: "বেশি NH₃ তৈরি →",
    shiftText: "সাম্যাবস্থা ডানে (→) সরে বাড়তি N₂ খরচ করে ফেলবে!",
    why: "বিক্রিয়ক N₂ বাড়ালে তার ঘনমাত্রা কমাতে সিস্টেম দ্রুত উৎপাদ NH₃ বানায়!",
    accent: "text-amber-300",
  },
};

export function EquilibriumBasicsAnimation() {
  const [disturb, setDisturb] = useState<Disturb>("eq");
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const beam = svgRef.current.querySelector("[data-lc-beam]");
      if (beam) {
        gsap.to(beam, {
          rotation: DISTURB_META[disturb].tilt,
          svgOrigin: "235 122",
          duration: 0.72,
          ease: "back.out(1.2)",
        });
      }
    },
    { scope: svgRef, dependencies: [disturb] }
  );

  const info = DISTURB_META[disturb];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-300">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন · লা-শাতেলিয়ার নীতি (হেবার বিক্রিয়া)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            সাম্যাবস্থায় ধাক্কা দিয়ে দেখো:{" "}
            <span className="font-mono text-emerald-200">N₂ + 3H₂ ⇌ 2NH₃ ; ΔH = −92 kJ</span>
          </h4>
        </div>
      </div>

      {/* 4 Disturbance buttons */}
      <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2 sm:grid-cols-4">
        <button
          type="button"
          onClick={() => setDisturb("eq")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-all",
            disturb === "eq"
              ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          স্বাভাবিক
        </button>
        <button
          type="button"
          onClick={() => setDisturb("pressure")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-all",
            disturb === "pressure"
              ? "border-sky-400 bg-sky-500/20 text-sky-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <Gauge className="h-3 w-3" aria-hidden="true" />
          চাপ ↑
        </button>
        <button
          type="button"
          onClick={() => setDisturb("heat")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-all",
            disturb === "heat"
              ? "border-orange-400 bg-orange-500/20 text-orange-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <Flame className="h-3 w-3" aria-hidden="true" />
          তাপ ↑
        </button>
        <button
          type="button"
          onClick={() => setDisturb("addN2")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[10.5px] font-bold transition-all",
            disturb === "addN2"
              ? "border-amber-400 bg-amber-500/20 text-amber-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <PlusCircle className="h-3 w-3" aria-hidden="true" />
          N₂ যোগ
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 198"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="লা-শাতেলিয়ার নীতিতে চাপ, তাপ ও ঘনমাত্রা পরিবর্তনে সাম্যাবস্থার সরণ"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={disturb === "eq" ? "#6ee7b7" : disturb === "heat" ? "#fdba74" : "#7dd3fc"}>
            {info.shiftText}
          </text>

          {/* Pivot triangle */}
          <polygon points="235,124 218,158 252,158" fill="#475569" stroke="#94a3b8" strokeWidth={1.3} />

          {/* Tilting balance beam */}
          <g data-lc-beam>
            <rect x={68} y={116} width={334} height={9} rx={4.5} fill="#64748b" />
            <circle cx={235} cy={121} r={7} fill="#fde047" />

            {/* Left pan: Reactants */}
            <rect x={54} y={64} width={144} height={46} rx={12} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.8} />
            <text x={126} y={84} textAnchor="middle" fontSize="11" fontWeight="900" fill="#bae6fd">
              N₂ + 3H₂ (বাম)
            </text>
            <text x={126} y={101} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
              {info.leftLabel}
            </text>

            {/* Right pan: Products */}
            <rect x={272} y={64} width={144} height={46} rx={12} fill="rgba(16,185,129,0.16)" stroke="#34d399" strokeWidth={1.8} />
            <text x={344} y={84} textAnchor="middle" fontSize="11" fontWeight="900" fill="#a7f3d0">
              2NH₃ (ডান)
            </text>
            <text x={344} y={101} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#6ee7b7">
              {info.rightLabel}
            </text>
          </g>

          {/* Explanation bar */}
          <rect x={24} y={165} width={422} height={26} rx={8} fill="rgba(30,41,59,0.85)" stroke="#475569" strokeWidth={1.2} />
          <text x={235} y={182} textAnchor="middle" fontSize="9.3" fontWeight="700" fill="#f1f5f9">
            {info.why}
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Concentration Effect Interactive Lab (N₂ + 3H₂ ⇌ 2NH₃)                  */
/* -------------------------------------------------------------------------- */

export function ConcentrationEffectAnimation() {
  const [n2Level, setN2Level] = useState(50);
  const [nh3Level, setNh3Level] = useState(50);
  const [status, setStatus] = useState("স্বাভাবিক সাম্যাবস্থা: বিক্রিয়ক ও উৎপাদের পরিমাণ স্থির।");

  const handleAddN2 = () => {
    setN2Level((prev) => Math.min(88, prev + 16));
    setNh3Level((prev) => Math.min(92, prev + 18));
    setStatus("N₂ বাড়ানো হলো! বাড়তি N₂ কমাতে সাম্যাবস্থা ডানে (→) সরে বেশি NH₃ তৈরি করল!");
  };

  const handleRemoveNH3 = () => {
    setNh3Level((prev) => Math.max(24, prev - 14));
    setN2Level((prev) => Math.max(20, prev - 12));
    setStatus("NH₃ সরিয়ে নেওয়া হলো! ঘাটতি পূরণ করতে সাম্যাবস্থা ডানে (→) সরে আরও NH₃ বানাচ্ছে!");
  };

  const handleReset = () => {
    setN2Level(50);
    setNh3Level(50);
    setStatus("স্বাভাবিক সাম্যাবস্থা: বিক্রিয়ক ও উৎপাদের পরিমাণ স্থির।");
  };

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            ইন্টারেক্টিভ ল্যাব · সাম্যাবস্থার ওপর ঘনমাত্রার প্রভাব
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            নিজে N₂ যোগ করো বা NH₃ সরিয়ে দেখো: <span className="font-mono text-amber-200">N₂ + 3H₂ ⇌ 2NH₃</span>
          </h4>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2.5">
        <button
          type="button"
          onClick={handleAddN2}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/20 px-3 py-1.5 text-[11px] font-bold text-sky-100 hover:bg-sky-500/30"
        >
          <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
          N₂ যোগ করো (+)
        </button>
        <button
          type="button"
          onClick={handleRemoveNH3}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-400/70 bg-rose-500/20 px-3 py-1.5 text-[11px] font-bold text-rose-100 hover:bg-rose-500/30"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          উৎপাদ NH₃ সরাও (−)
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-slate-300 hover:border-slate-500"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          রিসেট
        </button>
      </div>

      <div className="space-y-3 p-4 text-xs">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-3">
            <div className="mb-1.5 flex justify-between font-bold text-sky-200">
              <span>বিক্রিয়কের ঘনমাত্রা (N₂ + H₂)</span>
              <span>{toBanglaDigits(n2Level)}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-900">
              <div className="h-full rounded-full bg-sky-400 transition-all duration-500" style={{ width: `${n2Level}%` }} />
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
            <div className="mb-1.5 flex justify-between font-bold text-emerald-200">
              <span>উৎপাদের ঘনমাত্রা (NH₃)</span>
              <span>{toBanglaDigits(nh3Level)}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-900">
              <div className="h-full rounded-full bg-emerald-400 transition-all duration-500" style={{ width: `${nh3Level}%` }} />
            </div>
          </div>
        </div>

        <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-center text-[11.5px] font-semibold text-amber-100">
          {status}
        </p>
      </div>
    </div>
  );
}
