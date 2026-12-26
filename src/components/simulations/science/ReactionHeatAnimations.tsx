"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flame, RotateCcw, Snowflake } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type HeatStage = 0 | 1 | 2;
type ExoMode = "cao" | "nh3";
type EndoMode = "vinegar" | "no";

/* -------------------------------------------------------------------------- */
/* 5. Exothermic Reaction Animation (তাপোৎপাদী — কীভাবে তাপ ছাড়ে!)            */
/* -------------------------------------------------------------------------- */

const EXO_DATA: Record<
  ExoMode,
  {
    eq: string;
    shortLabel: string;
    deltaHLabel: string;
    deltaHPill: string;
    breakPct: number;
    makePct: number;
    breakText: string;
    makeText: string;
    netText: string;
    stage0Temp: number;
    stage1Temp: number;
    stage2Temp: number;
    usesThermometer: boolean;
    meterNote: string;
    stageNotes: [string, string, string];
  }
> = {
  cao: {
    eq: "CaO(s) + H₂O(l) → Ca(OH)₂(s)",
    shortLabel: "চুন + পানি (বিকার পরীক্ষা)",
    deltaHLabel: "ΔH ≈ −65 kJ/mol",
    deltaHPill: "−65 kJ",
    breakPct: 48,
    makePct: 86,
    breakText: "কম শক্তি শোষিত (পুরোনো বন্ধন ভাঙতে)",
    makeText: "অনেক বেশি শক্তি মুক্ত (Ca(OH)₂ গড়তে)",
    netText: "বাড়তি শক্তি ≈ 65 kJ/mol তাপ হিসেবে বাইরে বেরিয়ে আসে — তাই চুনের পাত্র খুব গরম হয়!",
    stage0Temp: 25,
    stage1Temp: 23,
    stage2Temp: 58,
    usesThermometer: true,
    meterNote: "তাপমাত্রা ২৫°C → ৫৮°C!",
    stageNotes: [
      "শুরুতে পাত্রে কলিচুন বানানোর আগে CaO ও পানি সাধারণ তাপমাত্রায় (২৫°C) আছে।",
      "খেয়াল করো! তাপোৎপাদী বিক্রিয়ায়ও শুরুতে পুরোনো বন্ধন ভাঙতে সামান্য শক্তি শোষিত হয়।",
      "নতুন Ca(OH)₂-এর শক্তিশালী বন্ধন গড়তেই প্রচুর তাপ বাইরে ছড়িয়ে পড়ে — থার্মোমিটার ৫৮°C-এ উঠে যায়!",
    ],
  },
  nh3: {
    eq: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)",
    shortLabel: "পাঠ্যবই: অ্যামোনিয়া তৈরি",
    deltaHLabel: "ΔH = −92 kJ",
    deltaHPill: "−92 kJ",
    breakPct: 91,
    makePct: 96,
    breakText: "N≡N (945) + 3×H–H (436) ≈ 2253 kJ",
    makeText: "6×N–H (391) ≈ 2346 kJ",
    netText: "2253 − 2346 ≈ −93 kJ (পাঠ্যবইয়ে −92 kJ) — ভাঙার চেয়ে গড়তে বেশি তাপ মুক্ত হয়!",
    stage0Temp: 25,
    stage1Temp: 25,
    stage2Temp: 25,
    usesThermometer: false,
    meterNote: "পরিবেশে তাপ মুক্ত (+92 kJ)",
    stageNotes: [
      "শুরুতে N₂ ও H₂ গ্যাসের স্থিতিশক্তি (E₁) উৎপাদ NH₃-এর চেয়ে বেশি থাকে।",
      "পুরোনো N≡N ও ৩টি H–H বন্ধন ভাঙতে প্রায় 2253 kJ শক্তি লাগে (শক্তি-পাহাড় পেরোনো)।",
      "৬টি নতুন N–H বন্ধন তৈরি হলে প্রায় 2346 kJ শক্তি বেরোয়! তাই নিট 92 kJ তাপ পরিবেশে ছড়িয়ে পড়ে।",
    ],
  },
};

export function ExothermicReactionAnimation() {
  const [mode, setMode] = useState<ExoMode>("cao");
  const [stage, setStage] = useState<HeatStage>(2);
  const [autoPlay, setAutoPlay] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const curveRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!autoPlay) return;
    const t = window.setInterval(() => {
      setStage((prev) => {
        if (prev === 2) {
          setAutoPlay(false);
          return 2;
        }
        return (prev + 1) as HeatStage;
      });
    }, 1900);
    return () => window.clearInterval(t);
  }, [autoPlay]);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      // Outward heat arrows during stage 2
      gsap.to(q("[data-exo-out]"), {
        opacity: stage === 2 ? 1 : 0,
        scale: stage === 2 ? 1.08 : 0.72,
        transformOrigin: "center center",
        duration: 0.45,
        ease: "power2.out",
      });
      if (stage === 2) {
        gsap.to(q("[data-exo-out-pulse]"), {
          scale: 1.16,
          opacity: 0.35,
          transformOrigin: "center center",
          duration: 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Small inward arrow during stage 1 (bond breaking absorbs little heat!)
      gsap.to(q("[data-exo-in]"), {
        opacity: stage === 1 ? 1 : 0,
        duration: 0.4,
      });

      // Warm radial glow
      gsap.to(q("[data-exo-glow]"), {
        opacity: stage === 2 ? 0.95 : stage === 1 ? 0.25 : 0,
        scale: stage === 2 ? 1.06 : 0.8,
        transformOrigin: "center center",
        duration: 0.6,
      });

      // Animated molecules jiggling faster in stage 2
      svgRef.current.querySelectorAll<SVGCircleElement>("[data-exo-mol]").forEach((el, idx) => {
        gsap.killTweensOf(el);
        gsap.to(el, {
          y: stage === 2 ? -9 - (idx % 3) * 4 : stage === 1 ? -4 : -1.5,
          x: stage === 2 ? (idx % 2 === 0 ? 5 : -5) : 0,
          duration: stage === 2 ? 0.32 + (idx % 3) * 0.06 : 0.9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope: svgRef, dependencies: [stage, mode], revertOnUpdate: true }
  );

  useGSAP(
    () => {
      if (!curveRef.current) return;
      const q = gsap.utils.selector(curveRef.current);
      const dotPos =
        stage === 0 ? { x: 54, y: 88 } : stage === 1 ? { x: 124, y: 44 } : { x: 176, y: 162 };

      gsap.to(q("[data-energy-ball]"), {
        attr: { cx: dotPos.x, cy: dotPos.y },
        duration: 0.65,
        ease: "power2.inOut",
      });
      gsap.to(q("[data-dh-arrow]"), {
        opacity: stage === 2 ? 1 : 0.25,
        duration: 0.45,
      });
    },
    { scope: curveRef, dependencies: [stage, mode] }
  );

  const info = EXO_DATA[mode];
  const currentTemp =
    stage === 0 ? info.stage0Temp : stage === 1 ? info.stage1Temp : info.stage2Temp;
  const mercuryHeight = Math.max(20, Math.min(108, ((currentTemp - 10) / 55) * 108));

  const handleReplay = () => {
    setStage(0);
    setAutoPlay(true);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-orange-300">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৫ · তাপোৎপাদী বিক্রিয়া (Exothermic Reaction)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            কীভাবে তাপ ছাড়ে? <span className="font-mono text-orange-200">{info.eq}</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-400/70 bg-orange-500/20 px-2.5 py-1.5 text-[11px] font-bold text-orange-100 hover:bg-orange-500/30"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          ধাপে ধাপে চালাও
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 bg-slate-900/50 px-4 py-2">
        {(["cao", "nh3"] as ExoMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setAutoPlay(false);
              setStage(2);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
              mode === m
                ? "border-orange-400 bg-orange-500/20 text-orange-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            {EXO_DATA[m].shortLabel}
          </button>
        ))}
      </div>

      {/* Stage Buttons */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/35 px-4 py-2">
        {["১. বিক্রিয়ক", "২. ভাঙন (অল্প নেয়)", "৩. গড়ন (তাপ ছাড়ে!)"].map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStage(i as HeatStage);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              stage === i
                ? "border-orange-400 bg-orange-500/20 text-orange-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Visual Grid */}
      <div className="grid items-center gap-3 p-4 md:grid-cols-[1.12fr_1fr]">
        {/* Left: Beaker + Outward Heat Waves + Thermometer */}
        <svg
          ref={svgRef}
          viewBox="0 0 278 228"
          className="mx-auto w-full max-w-[300px]"
          role="img"
          aria-label="তাপোৎপাদী বিক্রিয়ায় বাইরে তাপ ছাড়ার ও থার্মোমিটার বাড়ার অ্যানিমেশন"
        >
          <defs>
            <radialGradient id="exoWarmGlow" cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="rgba(249, 115, 22, 0.42)" />
              <stop offset="65%" stopColor="rgba(239, 68, 68, 0.14)" />
              <stop offset="100%" stopColor="rgba(239, 68, 68, 0)" />
            </radialGradient>
          </defs>

          <text x={118} y={19} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={stage === 2 ? "#fdba74" : "#cbd5e1"}>
            {stage === 2 ? "বাইরে প্রচুর তাপ ছড়িয়ে পড়ছে!" : stage === 1 ? "বন্ধন ভাঙতে সামান্য তাপ নিচ্ছে" : "সাধারণ অবস্থা (বিক্রিয়ার আগে)"}
          </text>

          {/* Expanding warm halo */}
          <circle data-exo-glow cx={118} cy={138} r={86} fill="url(#exoWarmGlow)" style={{ opacity: 0 }} />

          {/* Outward Heat Arrows (Stage 2) */}
          <g data-exo-out style={{ opacity: 0 }}>
            <g data-exo-out-pulse>
              {/* Left */}
              <path d="M52 126 L20 126" stroke="#fb923c" strokeWidth={3} strokeLinecap="round" />
              <polygon points="14,126 24,120 24,132" fill="#fb923c" />
              {/* Top-left */}
              <path d="M68 82 L44 56" stroke="#f97316" strokeWidth={3} strokeLinecap="round" />
              <polygon points="40,51 52,55 42,64" fill="#f97316" />
              {/* Top */}
              <path d="M118 68 L118 36" stroke="#ef4444" strokeWidth={3} strokeLinecap="round" />
              <polygon points="118,29 112,39 124,39" fill="#ef4444" />
              {/* Top-right */}
              <path d="M168 82 L192 56" stroke="#f97316" strokeWidth={3} strokeLinecap="round" />
              <polygon points="196,51 194,64 184,55" fill="#f97316" />
              {/* Right toward thermometer */}
              <path d="M182 132 L206 132" stroke="#fb923c" strokeWidth={2.8} strokeLinecap="round" />
              <polygon points="212,132 202,126 202,138" fill="#fb923c" />
            </g>
            <text x={32} y={145} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fed7aa">
              তাপ!
            </text>
            <text x={118} y={208} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fdba74">
              {info.deltaHLabel} · তাপ পরিবেশে মুক্ত!
            </text>
          </g>

          {/* Small inward energy cue during stage 1 */}
          <g data-exo-in style={{ opacity: 0 }}>
            <path d="M30 120 L56 120" stroke="#38bdf8" strokeWidth={2.2} strokeDasharray="3 2" />
            <polygon points="62,120 53,115 53,125" fill="#38bdf8" />
            <path d="M202 120 L176 120" stroke="#38bdf8" strokeWidth={2.2} strokeDasharray="3 2" />
            <polygon points="170,120 179,115 179,125" fill="#38bdf8" />
            <text x={118} y={208} textAnchor="middle" fontSize="9" fontWeight="700" fill="#7dd3fc">
              + অল্প শক্তি শোষিত (পুরোনো বন্ধন ভাঙতে)
            </text>
          </g>

          {/* Beaker */}
          <path
            d="M64 80 L64 178 Q64 188 74 188 L162 188 Q172 188 172 178 L172 80"
            fill="rgba(15, 23, 42, 0.86)"
            stroke={stage === 2 ? "#fb923c" : "#94a3b8"}
            strokeWidth={2.8}
          />
          <line x1={57} y1={80} x2={70} y2={80} stroke="#cbd5e1" strokeWidth={2.8} />
          <line x1={166} y1={80} x2={179} y2={80} stroke="#cbd5e1" strokeWidth={2.8} />

          {/* Solution tint */}
          <rect
            x={67}
            y={114}
            width={102}
            height={71}
            rx={6}
            fill={
              stage === 2
                ? "rgba(249, 115, 22, 0.34)"
                : mode === "cao"
                  ? "rgba(56, 189, 248, 0.22)"
                  : "rgba(148, 163, 184, 0.14)"
            }
            style={{ transition: "fill 450ms ease" }}
          />

          {/* Animated particles inside */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              data-exo-mol
              cx={82 + (i % 3) * 34}
              cy={138 + Math.floor(i / 3) * 24}
              r={i % 2 === 0 ? 7.5 : 6}
              fill={stage === 2 ? (i % 2 === 0 ? "#fb923c" : "#fde047") : i % 2 === 0 ? "#38bdf8" : "#cbd5e1"}
              stroke="#fff7ed"
              strokeWidth={1}
              style={{ transition: "fill 400ms ease" }}
            />
          ))}

          {/* Thermometer / Heat Intensity Gauge on right */}
          {info.usesThermometer ? (
            <g transform="translate(226, 40)">
              <rect x={8} y={0} width={14} height={130} rx={7} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.8} />
              <circle cx={15} cy={138} r={14} fill="#ef4444" stroke="#fecaca" strokeWidth={1.6} />
              {/* Mercury rising */}
              <rect
                x={11.5}
                y={128 - mercuryHeight}
                width={7}
                height={mercuryHeight + 6}
                rx={3.5}
                fill={stage === 2 ? "#f97316" : "#ef4444"}
                style={{ transition: "all 650ms ease" }}
              />
              {/* Tick marks */}
              {[20, 50, 80, 110].map((ty) => (
                <line key={ty} x1={23} y1={ty} x2={29} y2={ty} stroke="#64748b" strokeWidth={1.2} />
              ))}
              <text x={15} y={168} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stage === 2 ? "#fdba74" : "#e2e8f0"}>
                {toBanglaDigits(currentTemp)}°C
              </text>
              <text x={15} y={180} textAnchor="middle" fontSize="8" fontWeight="700" fill="#94a3b8">
                {stage === 2 ? "গরম! ↑" : "থার্মোমিটার"}
              </text>
            </g>
          ) : (
            <g transform="translate(218, 52)">
              <rect x={6} y={0} width={32} height={116} rx={10} fill="#0f172a" stroke="#475569" strokeWidth={1.6} />
              <rect
                x={12}
                y={stage === 2 ? 18 : stage === 1 ? 72 : 84}
                width={20}
                height={stage === 2 ? 90 : stage === 1 ? 36 : 24}
                rx={6}
                fill={stage === 2 ? "#f97316" : "#64748b"}
                style={{ transition: "all 600ms ease" }}
              />
              <text x={22} y={132} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={stage === 2 ? "#fdba74" : "#cbd5e1"}>
                তাপ নির্গমন
              </text>
              <text x={22} y={145} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fb923c">
                {stage === 2 ? "+92 kJ ↑" : "—"}
              </text>
            </g>
          )}
        </svg>

        {/* Right: Energy Level Diagram */}
        <svg
          ref={curveRef}
          viewBox="0 0 256 216"
          className="mx-auto w-full max-w-[290px]"
          role="img"
          aria-label="তাপোৎপাদী বিক্রিয়ার শক্তির লেখচিত্র: বিক্রিয়কের শক্তি বেশি, উৎপাদের শক্তি কম"
        >
          <text x={132} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#fdba74">
            শক্তির লেখচিত্র (বিক্রিয়ক &gt; উৎপাদ)
          </text>

          {/* Axes */}
          <line x1={26} y1={32} x2={26} y2={192} stroke="#64748b" strokeWidth={1.8} />
          <line x1={26} y1={192} x2={236} y2={192} stroke="#64748b" strokeWidth={1.8} />
          <text x={14} y={114} textAnchor="middle" fontSize="8.8" fill="#94a3b8" transform="rotate(-90 14 114)">
            স্থিতিশক্তি (H)
          </text>
          <text x={132} y={208} textAnchor="middle" fontSize="9" fill="#94a3b8">
            বিক্রিয়ার অগ্রগতি →
          </text>

          {/* Reactant baseline */}
          <line x1={76} y1={88} x2={228} y2={88} stroke="#475569" strokeWidth={1.2} strokeDasharray="3 3" />

          {/* Energy Curve (High -> Peak -> Low) */}
          <path
            d="M32 88 L76 88 C98 88, 106 44, 124 44 C144 44, 148 162, 168 162 L226 162"
            fill="none"
            stroke="#fb923c"
            strokeWidth={3.2}
            strokeLinecap="round"
          />

          {/* Labels */}
          <text x={54} y={77} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">
            বিক্রিয়ক (E₁)
          </text>
          <text x={124} y={35} textAnchor="middle" fontSize="8" fontWeight="700" fill="#7dd3fc">
            ভাঙনের পাহাড় (Eₐ)
          </text>
          <text x={196} y={178} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#6ee7b7">
            উৎপাদ (E₂)
          </text>

          {/* ΔH downward arrow */}
          <g data-dh-arrow>
            <line x1={206} y1={91} x2={206} y2={156} stroke="#ef4444" strokeWidth={2.5} />
            <polygon points="206,161 200,151 212,151" fill="#ef4444" />
            <rect x={169} y={114} width={72} height={22} rx={6} fill="#431407" stroke="#fb923c" strokeWidth={1.2} />
            <text x={205} y={128} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fed7aa">
              ΔH = {info.deltaHPill}
            </text>
          </g>

          {/* Traveling dot */}
          <circle data-energy-ball cx={54} cy={88} r={7} fill="#fde047" stroke="#fffbeb" strokeWidth={2} />
        </svg>
      </div>

      {/* Bond-energy bar proof */}
      <div className="space-y-2.5 border-t border-slate-800/80 bg-slate-900/55 px-4 py-3 text-xs">
        <div className="text-[11px] font-bold text-orange-200">
          ভেতরের আসল কারণ: বন্ধন ভাঙা বনাম নতুন বন্ধন গড়া
        </div>
        <div className="space-y-1.5">
          <div>
            <div className="mb-0.5 flex justify-between gap-2 text-[10.5px]">
              <span className="text-sky-300">পুরোনো বন্ধন ভাঙতে শোষিত (+)</span>
              <span className="font-mono text-slate-200">{info.breakText}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-sky-400 transition-all duration-500" style={{ width: `${info.breakPct}%` }} />
            </div>
          </div>
          <div>
            <div className="mb-0.5 flex justify-between gap-2 text-[10.5px]">
              <span className="text-orange-300">নতুন বন্ধন গড়তে মুক্ত (−)</span>
              <span className="font-mono text-orange-200">{info.makeText}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-orange-400 transition-all duration-500" style={{ width: `${info.makePct}%` }} />
            </div>
          </div>
        </div>
        <p className="rounded-lg border border-orange-500/25 bg-orange-500/10 px-3 py-2 text-[11px] leading-relaxed text-slate-200">
          <strong className="text-orange-300">সারসংক্ষেপ:</strong> {info.stageNotes[stage]}{" "}
          <span className="text-orange-200">({info.netText})</span>
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Endothermic Reaction Animation (তাপহারী — কীভাবে তাপ গ্রহণ করে!)        */
/* -------------------------------------------------------------------------- */

const ENDO_DATA: Record<
  EndoMode,
  {
    eq: string;
    shortLabel: string;
    deltaHLabel: string;
    deltaHPill: string;
    breakPct: number;
    makePct: number;
    breakText: string;
    makeText: string;
    netText: string;
    stage0Temp: number;
    stage1Temp: number;
    stage2Temp: number;
    usesThermometer: boolean;
    stageNotes: [string, string, string];
  }
> = {
  vinegar: {
    eq: "NaHCO₃(s) + CH₃COOH(aq) → CH₃COONa + H₂O + CO₂↑",
    shortLabel: "বেকিং সোডা + ভিনেগার (ঠান্ডা পরীক্ষা)",
    deltaHLabel: "ΔH > 0 (তাপ শোষিত)",
    deltaHPill: "+ΔH",
    breakPct: 86,
    makePct: 52,
    breakText: "বেশি শক্তি শোষিত (বন্ধন ভাঙা ও CO₂ গ্যাস তৈরি)",
    makeText: "কম শক্তি মুক্ত (নতুন বন্ধন গড়তে)",
    netText: "দ্রবণ থেকে তাপ শুষে নেওয়ার ফলে পাত্র ও থার্মোমিটার ঠান্ডা (প্রায় ১৬°C) হয়ে যায়!",
    stage0Temp: 25,
    stage1Temp: 16,
    stage2Temp: 17,
    usesThermometer: true,
    stageNotes: [
      "শুরুতে বিকারে ভিনেগার ও বেকিং সোডা সাধারণ তাপমাত্রায় (২৫°C) আছে।",
      "পুরোনো বন্ধন ভেঙে নতুন অণু ও CO₂ গ্যাস বানাতে প্রচুর তাপ দরকার — তাই পরিবেশ ও দ্রবণ থেকে তাপ ভেতরে টেনে নেয়!",
      "নতুন বন্ধন গড়তে সামান্য তাপ ছাড়লেও তা ঘাটতি মেটাতে পারে না। তাই বিকার ঠান্ডা (১৬–১৭°C) অনুভূত হয়!",
    ],
  },
  no: {
    eq: "N₂(g) + O₂(g) ⇌ 2NO(g)",
    shortLabel: "পাঠ্যবই: নাইট্রিক অক্সাইড তৈরি",
    deltaHLabel: "ΔH = +180 kJ",
    deltaHPill: "+180 kJ",
    breakPct: 96,
    makePct: 84,
    breakText: "N≡N (945) + O=O (498) ≈ 1443 kJ",
    makeText: "2×N–O (~631) ≈ 1262 kJ",
    netText: "1443 − 1262 ≈ +181 kJ (পাঠ্যবইয়ে +180 kJ) — তাই প্রচুর বাইরের তাপ (যেমন বজ্রপাত বা ~3000°C) লাগে!",
    stage0Temp: 25,
    stage1Temp: 25,
    stage2Temp: 25,
    usesThermometer: false,
    stageNotes: [
      "শুরুতে N₂ ও O₂ অণুর স্থিতিশক্তি (E₁) উৎপাদ NO-এর চেয়ে অনেক কম — এদের বন্ধন ভীষণ শক্ত!",
      "শক্ত N≡N ও O=O বন্ধন ভাঙতে প্রায় 1443 kJ শক্তি বাইরে থেকে শোষণ করতে হয় (প্রকৃতিতে বজ্রপাতের তাপে ঘটে)।",
      "২টি NO বন্ধন গড়লে প্রায় 1262 kJ ফিরলেও ১৮০ kJ ঘাটতি থাকে — সেই তাপ উৎপাদ NO-এর ভেতর জমা থাকে!",
    ],
  },
};

export function EndothermicReactionAnimation() {
  const [mode, setMode] = useState<EndoMode>("vinegar");
  const [stage, setStage] = useState<HeatStage>(1);
  const [autoPlay, setAutoPlay] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const curveRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!autoPlay) return;
    const t = window.setInterval(() => {
      setStage((prev) => {
        if (prev === 2) {
          setAutoPlay(false);
          return 2;
        }
        return (prev + 1) as HeatStage;
      });
    }, 1900);
    return () => window.clearInterval(t);
  }, [autoPlay]);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      // Strong INWARD heat arrows (heat absorbed from outside!)
      const absorbing = stage === 1;
      gsap.to(q("[data-endo-in]"), {
        opacity: absorbing ? 1 : stage === 2 ? 0.3 : 0,
        duration: 0.45,
      });
      if (absorbing) {
        gsap.to(q("[data-endo-in-pulse]"), {
          scale: 0.92,
          opacity: 0.55,
          transformOrigin: "center center",
          duration: 0.85,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // Cool cyan aura around beaker
      gsap.to(q("[data-endo-glow]"), {
        opacity: stage >= 1 ? 0.9 : 0,
        scale: stage >= 1 ? 1.04 : 0.85,
        transformOrigin: "center center",
        duration: 0.55,
      });

      // Tiny outward energy release tick on stage 2
      gsap.to(q("[data-endo-small-out]"), {
        opacity: stage === 2 ? 1 : 0,
        duration: 0.4,
      });

      // Fizzing bubbles inside vinegar mode
      svgRef.current.querySelectorAll<SVGCircleElement>("[data-endo-mol]").forEach((el, idx) => {
        gsap.killTweensOf(el);
        gsap.to(el, {
          y: stage >= 1 ? -14 - (idx % 3) * 6 : -2,
          duration: stage >= 1 ? 0.85 + (idx % 3) * 0.14 : 1.1,
          repeat: -1,
          yoyo: mode === "no" || stage === 0,
          ease: "sine.inOut",
        });
      });
    },
    { scope: svgRef, dependencies: [stage, mode], revertOnUpdate: true }
  );

  useGSAP(
    () => {
      if (!curveRef.current) return;
      const q = gsap.utils.selector(curveRef.current);
      const dotPos =
        stage === 0 ? { x: 54, y: 158 } : stage === 1 ? { x: 124, y: 42 } : { x: 176, y: 84 };

      gsap.to(q("[data-energy-ball]"), {
        attr: { cx: dotPos.x, cy: dotPos.y },
        duration: 0.65,
        ease: "power2.inOut",
      });
      gsap.to(q("[data-dh-arrow]"), {
        opacity: stage >= 1 ? 1 : 0.28,
        duration: 0.45,
      });
    },
    { scope: curveRef, dependencies: [stage, mode] }
  );

  const info = ENDO_DATA[mode];
  const currentTemp =
    stage === 0 ? info.stage0Temp : stage === 1 ? info.stage1Temp : info.stage2Temp;
  const mercuryHeight = Math.max(18, Math.min(108, ((currentTemp - 8) / 36) * 108));

  const handleReplay = () => {
    setStage(0);
    setAutoPlay(true);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-cyan-300">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৬ · তাপহারী বিক্রিয়া (Endothermic Reaction)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            কীভাবে তাপ গ্রহণ করে? <span className="font-mono text-cyan-200">{info.eq}</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/70 bg-cyan-500/20 px-2.5 py-1.5 text-[11px] font-bold text-cyan-100 hover:bg-cyan-500/30"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          ধাপে ধাপে চালাও
        </button>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 bg-slate-900/50 px-4 py-2">
        {(["vinegar", "no"] as EndoMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setAutoPlay(false);
              setStage(1);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all",
              mode === m
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            {ENDO_DATA[m].shortLabel}
          </button>
        ))}
      </div>

      {/* Stage Buttons */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/35 px-4 py-2">
        {["১. বিক্রিয়ক", "২. ভাঙন (তাপ টানে!)", "৩. গড়ন (কম ছাড়ে)"].map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStage(i as HeatStage);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              stage === i
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Visual Grid */}
      <div className="grid items-center gap-3 p-4 md:grid-cols-[1.12fr_1fr]">
        {/* Left: Beaker + Inward Heat Waves + Thermometer */}
        <svg
          ref={svgRef}
          viewBox="0 0 278 228"
          className="mx-auto w-full max-w-[300px]"
          role="img"
          aria-label="তাপহারী বিক্রিয়ায় পরিবেশ থেকে তাপ শোষণ ও থার্মোমিটার কমে যাওয়ার অ্যানিমেশন"
        >
          <defs>
            <radialGradient id="endoCoolGlow" cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.34)" />
              <stop offset="65%" stopColor="rgba(14, 165, 233, 0.12)" />
              <stop offset="100%" stopColor="rgba(14, 165, 233, 0)" />
            </radialGradient>
          </defs>

          <text x={118} y={19} textAnchor="middle" fontSize="10.2" fontWeight="700" fill={stage >= 1 ? "#7dd3fc" : "#cbd5e1"}>
            {stage === 1
              ? "পরিবেশ থেকে প্রচুর তাপ ভেতরে টেনে নিচ্ছে!"
              : stage === 2
                ? "মোট তাপ এখনো ভেতরে জমা — পাত্র ঠান্ডা!"
                : "সাধারণ অবস্থা (বিক্রিয়ার আগে)"}
          </text>

          {/* Cool cyan halo */}
          <circle data-endo-glow cx={118} cy={138} r={86} fill="url(#endoCoolGlow)" style={{ opacity: 0 }} />

          {/* INWARD Heat Arrows */}
          <g data-endo-in style={{ opacity: 0 }}>
            <g data-endo-in-pulse>
              {/* From Left IN */}
              <path d="M16 126 L50 126" stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" />
              <polygon points="56,126 46,120 46,132" fill="#38bdf8" />
              {/* From Top-left IN */}
              <path d="M40 50 L64 78" stroke="#0ea5e9" strokeWidth={3} strokeLinecap="round" />
              <polygon points="69,83 56,79 66,70" fill="#0ea5e9" />
              {/* From Top IN */}
              <path d="M118 30 L118 64" stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" />
              <polygon points="118,70 112,60 124,60" fill="#38bdf8" />
              {/* From Top-right IN */}
              <path d="M196 50 L172 78" stroke="#0ea5e9" strokeWidth={3} strokeLinecap="round" />
              <polygon points="167,83 170,70 180,79" fill="#0ea5e9" />
              {/* From Right IN */}
              <path d="M210 132 L182 132" stroke="#38bdf8" strokeWidth={2.8} strokeLinecap="round" />
              <polygon points="176,132 186,126 186,138" fill="#38bdf8" />
            </g>
            <text x={34} y={145} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#bae6fd">
              তাপ ↓
            </text>
            <text x={118} y={208} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#7dd3fc">
              {info.deltaHLabel} · তাপ শোষিত!
            </text>
          </g>

          {/* Small amber outward arrow in stage 2 showing bond making returns less heat */}
          <g data-endo-small-out style={{ opacity: 0 }}>
            <path d="M174 166 L194 166" stroke="#fbbf24" strokeWidth={2} strokeDasharray="3 2" />
            <polygon points="199,166 191,162 191,170" fill="#fbbf24" />
            <text x={118} y={208} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
              নতুন বন্ধনে অল্প তাপ ছাড়ে — তবুও নিট তাপ শোষিত!
            </text>
          </g>

          {/* Beaker */}
          <path
            d="M64 80 L64 178 Q64 188 74 188 L162 188 Q172 188 172 178 L172 80"
            fill="rgba(15, 23, 42, 0.86)"
            stroke={stage >= 1 ? "#38bdf8" : "#94a3b8"}
            strokeWidth={2.8}
          />
          <line x1={57} y1={80} x2={70} y2={80} stroke="#cbd5e1" strokeWidth={2.8} />
          <line x1={166} y1={80} x2={179} y2={80} stroke="#cbd5e1" strokeWidth={2.8} />

          {/* Solution tint (gets frosty cyan!) */}
          <rect
            x={67}
            y={114}
            width={102}
            height={71}
            rx={6}
            fill={stage >= 1 ? "rgba(14, 165, 233, 0.30)" : "rgba(148, 163, 184, 0.16)"}
            style={{ transition: "fill 450ms ease" }}
          />

          {/* Particles/Bubbles */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              data-endo-mol
              cx={82 + (i % 3) * 34}
              cy={146 + Math.floor(i / 3) * 20}
              r={i % 2 === 0 ? 6.5 : 5}
              fill={stage >= 1 ? (i % 2 === 0 ? "#7dd3fc" : "#e0f2fe") : "#cbd5e1"}
              stroke="#0284c7"
              strokeWidth={1}
            />
          ))}

          {/* Thermometer or External High-Heat Meter */}
          {info.usesThermometer ? (
            <g transform="translate(226, 40)">
              <rect x={8} y={0} width={14} height={130} rx={7} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.8} />
              <circle cx={15} cy={138} r={14} fill="#0284c7" stroke="#bae6fd" strokeWidth={1.6} />
              <rect
                x={11.5}
                y={128 - mercuryHeight}
                width={7}
                height={mercuryHeight + 6}
                rx={3.5}
                fill={stage >= 1 ? "#38bdf8" : "#60a5fa"}
                style={{ transition: "all 650ms ease" }}
              />
              {[20, 50, 80, 110].map((ty) => (
                <line key={ty} x1={23} y1={ty} x2={29} y2={ty} stroke="#64748b" strokeWidth={1.2} />
              ))}
              <text x={15} y={168} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stage >= 1 ? "#7dd3fc" : "#e2e8f0"}>
                {toBanglaDigits(currentTemp)}°C
              </text>
              <text x={15} y={180} textAnchor="middle" fontSize="8" fontWeight="700" fill="#94a3b8">
                {stage >= 1 ? "ঠান্ডা! ↓" : "থার্মোমিটার"}
              </text>
            </g>
          ) : (
            <g transform="translate(218, 52)">
              <rect x={6} y={0} width={32} height={116} rx={10} fill="#0f172a" stroke="#475569" strokeWidth={1.6} />
              <rect
                x={12}
                y={stage >= 1 ? 16 : 86}
                width={20}
                height={stage >= 1 ? 92 : 22}
                rx={6}
                fill={stage >= 1 ? "#38bdf8" : "#64748b"}
                style={{ transition: "all 600ms ease" }}
              />
              <text x={22} y={132} textAnchor="middle" fontSize="8.8" fontWeight="800" fill={stage >= 1 ? "#7dd3fc" : "#cbd5e1"}>
                তাপ শোষণ
              </text>
              <text x={22} y={145} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#38bdf8">
                {stage >= 1 ? "+180 kJ ↓" : "—"}
              </text>
            </g>
          )}
        </svg>

        {/* Right: Energy Level Diagram (Low -> Peak -> High) */}
        <svg
          ref={curveRef}
          viewBox="0 0 256 216"
          className="mx-auto w-full max-w-[290px]"
          role="img"
          aria-label="তাপহারী বিক্রিয়ার শক্তির লেখচিত্র: বিক্রিয়কের শক্তি কম, উৎপাদের শক্তি বেশি"
        >
          <text x={132} y={18} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#7dd3fc">
            শক্তির লেখচিত্র (বিক্রিয়ক &lt; উৎপাদ)
          </text>

          {/* Axes */}
          <line x1={26} y1={32} x2={26} y2={192} stroke="#64748b" strokeWidth={1.8} />
          <line x1={26} y1={192} x2={236} y2={192} stroke="#64748b" strokeWidth={1.8} />
          <text x={14} y={114} textAnchor="middle" fontSize="8.8" fill="#94a3b8" transform="rotate(-90 14 114)">
            স্থিতিশক্তি (H)
          </text>
          <text x={132} y={208} textAnchor="middle" fontSize="9" fill="#94a3b8">
            বিক্রিয়ার অগ্রগতি →
          </text>

          {/* Reactant baseline */}
          <line x1={76} y1={158} x2={228} y2={158} stroke="#475569" strokeWidth={1.2} strokeDasharray="3 3" />

          {/* Curve (Low -> Peak -> High) */}
          <path
            d="M32 158 L76 158 C98 158, 102 42, 124 42 C142 42, 148 84, 168 84 L226 84"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={3.2}
            strokeLinecap="round"
          />

          <text x={54} y={175} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">
            বিক্রিয়ক (E₁)
          </text>
          <text x={124} y={34} textAnchor="middle" fontSize="8" fontWeight="700" fill="#bae6fd">
            সক্রিয়ণ শক্তি (Eₐ)
          </text>
          <text x={196} y={73} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
            উৎপাদ (E₂)
          </text>

          {/* ΔH upward arrow */}
          <g data-dh-arrow>
            <line x1={206} y1={155} x2={206} y2={90} stroke="#38bdf8" strokeWidth={2.5} />
            <polygon points="206,85 200,95 212,95" fill="#38bdf8" />
            <rect x={169} y={110} width={72} height={22} rx={6} fill="#082f49" stroke="#38bdf8" strokeWidth={1.2} />
            <text x={205} y={124} textAnchor="middle" fontSize="9" fontWeight="800" fill="#bae6fd">
              ΔH = {info.deltaHPill}
            </text>
          </g>

          {/* Traveling dot */}
          <circle data-energy-ball cx={54} cy={158} r={7} fill="#fde047" stroke="#fffbeb" strokeWidth={2} />
        </svg>
      </div>

      {/* Bond-energy bar proof */}
      <div className="space-y-2.5 border-t border-slate-800/80 bg-slate-900/55 px-4 py-3 text-xs">
        <div className="text-[11px] font-bold text-cyan-200">
          ভেতরের আসল কারণ: বন্ধন ভাঙতে বেশি শক্তি লাগে, গড়তে কম ছাড়ে
        </div>
        <div className="space-y-1.5">
          <div>
            <div className="mb-0.5 flex justify-between gap-2 text-[10.5px]">
              <span className="text-cyan-300">পুরোনো বন্ধন ভাঙতে শোষিত (+)</span>
              <span className="font-mono text-cyan-100">{info.breakText}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-cyan-400 transition-all duration-500" style={{ width: `${info.breakPct}%` }} />
            </div>
          </div>
          <div>
            <div className="mb-0.5 flex justify-between gap-2 text-[10.5px]">
              <span className="text-amber-300">নতুন বন্ধন গড়তে মুক্ত (−)</span>
              <span className="font-mono text-slate-200">{info.makeText}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-amber-400 transition-all duration-500" style={{ width: `${info.makePct}%` }} />
            </div>
          </div>
        </div>
        <p className="rounded-lg border border-cyan-500/25 bg-cyan-500/10 px-3 py-2 text-[11px] leading-relaxed text-slate-200">
          <strong className="text-cyan-300">সারসংক্ষেপ:</strong> {info.stageNotes[stage]}{" "}
          <span className="text-cyan-200">({info.netText})</span>
        </p>
      </div>
    </div>
  );
}
