"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDownToLine, Droplets, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* 1. Neutralization Reaction Animation (NaOH + HCl → NaCl + H₂O)             */
/* -------------------------------------------------------------------------- */

export function NeutralizationReactionAnimation() {
  const [mixed, setMixed] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      gsap.to(q("[data-n-h]"), {
        x: mixed ? 36 : 0,
        y: mixed ? -6 : 0,
        duration: 0.72,
        ease: "power2.inOut",
      });
      gsap.to(q("[data-n-oh]"), {
        x: mixed ? -36 : 0,
        y: mixed ? -6 : 0,
        duration: 0.72,
        ease: "power2.inOut",
      });
      gsap.to(q("[data-n-h2o]"), {
        opacity: mixed ? 1 : 0,
        duration: 0.45,
        delay: mixed ? 0.35 : 0,
      });
      gsap.to(q("[data-n-heat]"), {
        opacity: mixed ? 1 : 0,
        duration: 0.5,
      });
    },
    { scope: svgRef, dependencies: [mixed], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-300">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন · প্রশমন বিক্রিয়া (Neutralization)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            এসিড + ক্ষার → লবণ + পানি:{" "}
            <span className="font-mono text-emerald-200">NaOH + HCl → NaCl + H₂O</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setMixed((m) => !m)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors",
            mixed
              ? "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
              : "border-emerald-400 bg-emerald-500/20 text-emerald-100"
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {mixed ? "আলাদা করে দেখাও" : "মিশিয়ে দাও!"}
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 212"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="প্রশমন বিক্রিয়ায় H⁺ ও OH⁻ যুক্ত হয়ে নিরপেক্ষ H₂O তৈরি"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={mixed ? "#6ee7b7" : "#e2e8f0"}>
            {mixed
              ? "নিরপেক্ষ দ্রবণ (pH 7): H⁺ + OH⁻ → H₂O তৈরি হয়েছে (কোনো e⁻ লেনদেন নেই!)"
              : "বিক্রিয়ার আগে: অম্লীয় দ্রবণ (HCl) ও ক্ষারীয় দ্রবণ (NaOH) আলাদা"}
          </text>

          {/* Left mini label: Acid */}
          <rect x={28} y={38} width={114} height={26} rx={13} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.2} />
          <text x={85} y={55} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fda4af">
            HCl (এসিড · pH ~1)
          </text>

          {/* Right mini label: Base */}
          <rect x={328} y={38} width={114} height={26} rx={13} fill="rgba(56,189,248,0.14)" stroke="#38bdf8" strokeWidth={1.2} />
          <text x={385} y={55} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#7dd3fc">
            NaOH (ক্ষার · pH ~13)
          </text>

          {/* Center reaction beaker */}
          <path
            d="M116 74 L116 156 Q116 166 126 166 L344 166 Q354 166 354 156 L354 74"
            fill="rgba(15,23,42,0.88)"
            stroke={mixed ? "#34d399" : "#94a3b8"}
            strokeWidth={2.5}
          />
          <rect
            x={119}
            y={94}
            width={232}
            height={69}
            rx={6}
            fill={mixed ? "rgba(16,185,129,0.28)" : "rgba(148,163,184,0.12)"}
            style={{ transition: "fill 500ms ease" }}
          />

          {/* Heat release subtle callout */}
          <g data-n-heat style={{ opacity: 0 }}>
            <text x={235} y={64} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#fdba74">
              🔥 তাপোৎপাদী! (তীব্র এসিড-ক্ষারে ΔH ≈ −57.3 kJ/mol)
            </text>
          </g>

          {/* Spectators: Cl⁻ & Na⁺ */}
          <circle cx={150} cy={142} r={14} fill="#475569" stroke="#cbd5e1" strokeWidth={1.3} />
          <text x={150} y={146} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#f8fafc">
            Cl⁻
          </text>

          <circle cx={320} cy={142} r={14} fill="#475569" stroke="#cbd5e1" strokeWidth={1.3} />
          <text x={320} y={146} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#f8fafc">
            Na⁺
          </text>

          {/* Main H⁺ and OH⁻ ions moving together */}
          <g data-n-h>
            <circle cx={182} cy={122} r={18} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.6} />
            <text x={182} y={126} textAnchor="middle" fontSize="11" fontWeight="900" fill="#4c0519">
              H⁺
            </text>
          </g>

          <g data-n-oh>
            <circle cx={288} cy={122} r={18} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.6} />
            <text x={288} y={126} textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#082f49">
              OH⁻
            </text>
          </g>

          {/* Formed H₂O badge */}
          <g data-n-h2o style={{ opacity: 0 }}>
            <rect x={198} y={139} width={74} height={22} rx={11} fill="#064e3b" stroke="#34d399" strokeWidth={1.4} />
            <text x={235} y={154} textAnchor="middle" fontSize="10" fontWeight="900" fill="#6ee7b7">
              H₂O তৈরি!
            </text>
          </g>

          {/* Bottom oxidation number strip */}
          <rect x={30} y={176} width={410} height={28} rx={9} fill="rgba(16,185,129,0.12)" stroke="#34d399" strokeWidth={1.2} />
          <text x={235} y={194} textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#6ee7b7">
            জারণ সংখ্যা: Na (+1→+1) · Cl (−1→−1) · H (+1→+1) · O (−2→−2) ⇒ নন-রেডক্স! ✓
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Precipitation Reaction Animation (3 Classic Color Precipitates!)        */
/* -------------------------------------------------------------------------- */

type PptId = "agcl" | "feoh" | "cuoh";

const PPT_DATA: Record<
  PptId,
  {
    label: string;
    eq: string;
    pptFormula: string;
    pptColor: string;
    pptStroke: string;
    pptNameBn: string;
    oxNote: string;
  }
> = {
  agcl: {
    label: "AgCl (সাদা)",
    eq: "AgNO₃(aq) + NaCl(aq) → AgCl(s)↓ + NaNO₃(aq)",
    pptFormula: "AgCl↓",
    pptColor: "#f1f5f9",
    pptStroke: "#cbd5e1",
    pptNameBn: "সাদা কঠিন অধঃক্ষেপ (AgCl)",
    oxNote: "Ag (+1→+1) · N (+5→+5) · Na (+1→+1) · Cl (−1→−1) ⇒ নন-রেডক্স!",
  },
  feoh: {
    label: "Fe(OH)₂ (সবুজ)",
    eq: "FeSO₄(aq) + 2NaOH(aq) → Fe(OH)₂(s)↓ + Na₂SO₄(aq)",
    pptFormula: "Fe(OH)₂↓",
    pptColor: "#86efac",
    pptStroke: "#22c55e",
    pptNameBn: "হালকা সবুজ অধঃক্ষেপ (Fe(OH)₂)",
    oxNote: "Fe (+2→+2) · S (+6→+6) · Na (+1→+1) · O (−2→−2) ⇒ নন-রেডক্স!",
  },
  cuoh: {
    label: "Cu(OH)₂ (নীল)",
    eq: "CuSO₄(aq) + 2NaOH(aq) → Cu(OH)₂(s)↓ + Na₂SO₄(aq)",
    pptFormula: "Cu(OH)₂↓",
    pptColor: "#7dd3fc",
    pptStroke: "#0ea5e9",
    pptNameBn: "হালকা নীল অধঃক্ষেপ (Cu(OH)₂)",
    oxNote: "Cu (+2→+2) · S (+6→+6) · Na (+1→+1) · O (−2→−2) ⇒ নন-রেডক্স!",
  },
};

const PPT_DOTS = [
  { x: 162, y: 158 },
  { x: 184, y: 160 },
  { x: 206, y: 157 },
  { x: 228, y: 161 },
  { x: 250, y: 158 },
  { x: 272, y: 160 },
  { x: 294, y: 157 },
  { x: 196, y: 147 },
  { x: 238, y: 148 },
  { x: 266, y: 146 },
];

export function PrecipitationReactionAnimation() {
  const [ppt, setPpt] = useState<PptId>("agcl");
  const [runKey, setRunKey] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const dots = svgRef.current.querySelectorAll<SVGCircleElement>("[data-ppt-dot]");
      dots.forEach((dot, idx) => {
        gsap.fromTo(
          dot,
          { y: -56 - (idx % 3) * 14, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95 + (idx % 4) * 0.18,
            delay: (idx % 5) * 0.08,
            ease: "bounce.out",
          }
        );
      });
    },
    { scope: svgRef, dependencies: [ppt, runKey], revertOnUpdate: true }
  );

  const info = PPT_DATA[ppt];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-sky-300">
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন · অধঃক্ষেপণ বিক্রিয়া (Precipitation)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            দুটি দ্রবণ মিশে কঠিন তলানি (<span className="font-mono text-sky-200">{info.pptFormula}</span>) নিচে জমে!
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setRunKey((k) => k + 1)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-400/70 bg-sky-500/20 px-3 py-1.5 text-[11px] font-bold text-sky-100 hover:bg-sky-500/30"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          আবার ঝরিয়ে দেখাও!
        </button>
      </div>

      {/* 3 Precipitate Choices */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        {(["agcl", "feoh", "cuoh"] as PptId[]).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setPpt(id);
              setRunKey((k) => k + 1);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
              ppt === id
                ? "border-sky-400 bg-sky-500/20 text-sky-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            {PPT_DATA[id].label}
          </button>
        ))}
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 212"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label={`${info.pptNameBn} তৈরির অধঃক্ষেপণ বিক্রিয়ার অ্যানিমেশন`}
        >
          <text x={235} y={20} textAnchor="middle" fontSize="10.8" fontWeight="800" fill="#e2e8f0">
            {info.eq}
          </text>

          {/* Pouring droplet indicators */}
          <text x={235} y={44} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#94a3b8">
            ↓ দুটি স্বচ্ছ জলীয় দ্রবণ মেশানো হচ্ছে ↓
          </text>

          {/* Beaker */}
          <path
            d="M138 56 L138 158 Q138 168 148 168 L322 168 Q332 168 332 158 L332 56"
            fill="rgba(15,23,42,0.88)"
            stroke="#94a3b8"
            strokeWidth={2.5}
          />
          <rect x={141} y={78} width={188} height={87} rx={6} fill="rgba(56,189,248,0.12)" />

          {/* Falling & Settling precipitate particles */}
          {PPT_DOTS.map((pt, i) => (
            <circle
              key={i}
              data-ppt-dot
              cx={pt.x}
              cy={pt.y}
              r={i < 7 ? 7 : 5.8}
              fill={info.pptColor}
              stroke={info.pptStroke}
              strokeWidth={1.3}
            />
          ))}

          {/* Callout pointing to bottom precipitate */}
          <line x1={336} y1={154} x2={364} y2={154} stroke={info.pptStroke} strokeWidth={1.5} strokeDasharray="3 2" />
          <text x={370} y={149} fontSize="9.4" fontWeight="800" fill={info.pptColor}>
            {info.pptFormula}
          </text>
          <text x={370} y={162} fontSize="8.2" fill="#cbd5e1">
            অদ্রবণীয় তলানি!
          </text>

          <text x={96} y={120} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">
            অপরিবর্তিত
          </text>
          <text x={96} y={133} textAnchor="middle" fontSize="8.4" fill="#94a3b8">
            আয়ন দ্রবণে থাকে
          </text>

          {/* Bottom oxidation strip */}
          <rect x={28} y={177} width={414} height={27} rx={9} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={1.2} />
          <text x={235} y={194} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#7dd3fc">
            {info.oxNote}
          </text>
        </svg>
      </div>
    </div>
  );
}
