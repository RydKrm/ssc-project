"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flame, Pause, Play, RotateCcw, Snowflake, Sparkles, Waves } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* Shared tiny H₂O SVG helper                                                 */
/* -------------------------------------------------------------------------- */

function WaterMolecule({
  highlighted = false,
  scale = 1,
}: {
  highlighted?: boolean;
  scale?: number;
}) {
  return (
    <g transform={`scale(${scale})`}>
      {highlighted && (
        <circle
          cx={0}
          cy={3}
          r={19}
          fill="rgba(56, 189, 248, 0.14)"
          stroke="#38bdf8"
          strokeWidth={1.4}
          strokeDasharray="3 3"
        />
      )}
      <line x1={0} y1={0} x2={-11} y2={8.5} stroke="#e2e8f0" strokeWidth={2.4} strokeLinecap="round" />
      <line x1={0} y1={0} x2={11} y2={8.5} stroke="#e2e8f0" strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={0} cy={0} r={8.5} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.1} />
      <text x={0} y={3.1} textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#4c0519">
        O
      </text>
      <circle cx={-11} cy={8.5} r={5.6} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1} />
      <text x={-11} y={11.1} textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#082f49">
        H
      </text>
      <circle cx={11} cy={8.5} r={5.6} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1} />
      <text x={11} y={11.1} textAnchor="middle" fontSize="6.7" fontWeight="800" fill="#082f49">
        H
      </text>
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. Physical Change Animation (Ice ↔ Liquid Water ↔ Water Vapor)            */
/* -------------------------------------------------------------------------- */

type MatterState = "solid" | "liquid" | "gas";

const SOLID_POS = [
  { x: 205, y: 120 },
  { x: 245, y: 120 },
  { x: 285, y: 120 },
  { x: 185, y: 152 },
  { x: 225, y: 152 },
  { x: 265, y: 152 },
  { x: 245, y: 182 },
];

const LIQUID_POS = [
  { x: 152, y: 146 },
  { x: 200, y: 138 },
  { x: 252, y: 144 },
  { x: 306, y: 139 },
  { x: 178, y: 178 },
  { x: 238, y: 180 },
  { x: 294, y: 176 },
];

const GAS_POS = [
  { x: 148, y: 66 },
  { x: 242, y: 58 },
  { x: 330, y: 74 },
  { x: 180, y: 118 },
  { x: 296, y: 122 },
  { x: 156, y: 172 },
  { x: 266, y: 176 },
];

const STATE_META: Record<
  MatterState,
  {
    label: string;
    temp: string;
    spacing: string;
    motion: string;
    badge: string;
    accent: string;
    plateColor: string;
    desc: string;
  }
> = {
  solid: {
    label: "কঠিন (বরফ)",
    temp: "−5°C",
    spacing: "খুব কম",
    motion: "নিজের জায়গায় কাঁপে",
    badge: "বরফ",
    accent: "text-cyan-300",
    plateColor: "#38bdf8",
    desc: "তাপ কম থাকায় H₂O অণুগুলো খুব কাছাকাছি থেকে নির্দিষ্ট সাজনে কাঁপছে — কিন্তু প্রতিটি অণু এখনো সেই একই H₂O!",
  },
  liquid: {
    label: "তরল (পানি)",
    temp: "25°C",
    spacing: "মাঝারি",
    motion: "গড়িয়ে চলাচল করে",
    badge: "তরল পানি",
    accent: "text-sky-300",
    plateColor: "#60a5fa",
    desc: "তাপ দেওয়ায় অণুগুলোর গতি বেড়েছে এবং ফাঁকা স্থান একটু বেড়েছে। তবুও কোনো O–H বন্ধন ভাঙেনি — প্রতিটিই H₂O!",
  },
  gas: {
    label: "বায়বীয় (বাষ্প)",
    temp: "110°C",
    spacing: "অনেক বেশি",
    motion: "দ্রুত ছুটে বেড়ায়",
    badge: "জলীয় বাষ্প",
    accent: "text-amber-300",
    plateColor: "#f97316",
    desc: "বেশি তাপ পেয়ে অণুগুলো পাত্রজুড়ে দ্রুত ছুটে বেড়াচ্ছে। অবিশ্বাস্য হলেও সত্যি — এখনো একটি অণুও ভেঙে যায়নি, সবগুলোই H₂O!",
  },
};

export function PhysicalChangeAnimation() {
  const [state, setState] = useState<MatterState>("solid");
  const [playing, setPlaying] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const mols = svgRef.current.querySelectorAll<SVGGElement>("[data-water-mol]");
      const targetCoords =
        state === "solid" ? SOLID_POS : state === "liquid" ? LIQUID_POS : GAS_POS;

      mols.forEach((mol, i) => {
        const target = targetCoords[i];
        gsap.killTweensOf(mol);

        if (!playing) {
          gsap.to(mol, {
            x: target.x,
            y: target.y,
            rotation: state === "solid" ? 0 : (i % 2 === 0 ? 12 : -12),
            duration: 0.45,
            ease: "power2.out",
          });
          return;
        }

        if (state === "solid") {
          gsap.to(mol, {
            x: target.x,
            y: target.y,
            rotation: 0,
            duration: 0.55,
            ease: "power2.out",
            onComplete: () => {
              gsap.to(mol, {
                x: target.x + (i % 2 === 0 ? 2.6 : -2.6),
                y: target.y + (i % 3 === 0 ? 1.9 : -1.9),
                rotation: i % 2 === 0 ? 3.5 : -3.5,
                duration: 0.24 + (i % 3) * 0.05,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            },
          });
        } else if (state === "liquid") {
          gsap.to(mol, {
            x: target.x,
            y: target.y,
            rotation: i * 18 - 50,
            duration: 0.65,
            ease: "power2.out",
            onComplete: () => {
              gsap.to(mol, {
                x: target.x + (i % 2 === 0 ? 22 : -22),
                y: target.y + (i % 3 === 0 ? -12 : 12),
                rotation: i * 25 + 30,
                duration: 1.9 + (i % 4) * 0.35,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            },
          });
        } else {
          const hop = (idx: number) => {
            const nx = 132 + (((idx * 67 + Math.random() * 195) % 214) | 0);
            const ny = 56 + (((idx * 43 + Math.random() * 124) % 130) | 0);
            const nr = Math.round(Math.random() * 260 - 130);
            gsap.to(mol, {
              x: nx,
              y: ny,
              rotation: nr,
              duration: 0.72 + Math.random() * 0.55,
              ease: "none",
              onComplete: () => hop(idx),
            });
          };
          gsap.to(mol, {
            x: target.x,
            y: target.y,
            duration: 0.45,
            ease: "power2.out",
            onComplete: () => hop(i),
          });
        }
      });
    },
    { scope: svgRef, dependencies: [state, playing], revertOnUpdate: true }
  );

  const meta = STATE_META[state];

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-cyan-300">
            ইন্টারেক্টিভ অ্যানিমেশন ১ · ভৌত পরিবর্তন (Physical Change)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            বরফ → পানি → জলীয় বাষ্প: অবস্থা বদলায়, কিন্তু অণু (H₂O) একটুও বদলায় না!
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-slate-200 transition-colors hover:border-cyan-400/60"
        >
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
          {playing ? "বিরতি" : "চালাও"}
        </button>
      </div>

      {/* State Controls */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setState("solid")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-all",
            state === "solid"
              ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <Snowflake className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>কঠিন (বরফ)</span>
        </button>
        <button
          type="button"
          onClick={() => setState("liquid")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-all",
            state === "liquid"
              ? "border-sky-400 bg-sky-500/20 text-sky-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <Waves className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>তরল (পানি)</span>
        </button>
        <button
          type="button"
          onClick={() => setState("gas")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-all",
            state === "gas"
              ? "border-amber-400 bg-amber-500/20 text-amber-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>বায়বীয় (বাষ্প)</span>
        </button>
      </div>

      {/* Main Visual */}
      <div className="grid items-center gap-4 p-4 md:grid-cols-[1.35fr_1fr]">
        <svg
          ref={svgRef}
          viewBox="0 0 460 226"
          className="mx-auto w-full max-w-[460px]"
          role="img"
          aria-label="ভৌত পরিবর্তনে H₂O অণুর গঠন অপরিবর্তিত থাকা"
        >
          <defs>
            <linearGradient id="pcLiquidFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.24)" />
              <stop offset="100%" stopColor="rgba(14, 165, 233, 0.08)" />
            </linearGradient>
            <linearGradient id="pcSteamFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(251, 191, 36, 0.14)" />
              <stop offset="100%" stopColor="rgba(148, 163, 184, 0.05)" />
            </linearGradient>
          </defs>

          {/* Chamber label */}
          <text x={240} y={19} textAnchor="middle" fontSize="11" fontWeight="700" fill="#cbd5e1">
            বদ্ধ কাচের পাত্র · তাপমাত্রা: {meta.temp} ({meta.badge})
          </text>

          {/* Chamber background */}
          <rect
            x={106}
            y={30}
            width={268}
            height={172}
            rx={14}
            fill={state === "gas" ? "url(#pcSteamFill)" : "rgba(15, 23, 42, 0.85)"}
            stroke="#475569"
            strokeWidth={2.5}
          />
          {/* Closed lid so vapor stays visible inside */}
          <rect x={102} y={26} width={276} height={8} rx={4} fill="#64748b" />

          {/* State interior cue */}
          {state === "solid" && (
            <rect
              x={158}
              y={96}
              width={160}
              height={102}
              rx={12}
              fill="rgba(56, 189, 248, 0.10)"
              stroke="rgba(125, 211, 252, 0.45)"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
          )}
          {state === "liquid" && (
            <rect
              x={109}
              y={114}
              width={262}
              height={85}
              rx={10}
              fill="url(#pcLiquidFill)"
            />
          )}

          {/* Track one molecule callout */}
          <text x={52} y={118} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#38bdf8">
            গোল চিহ্নিত
          </text>
          <text x={52} y={131} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#38bdf8">
            একই H₂O অণু
          </text>
          <line x1={82} y1={134} x2={120} y2={134} stroke="#38bdf8" strokeWidth={1.2} strokeDasharray="2 2" />

          {/* 7 H₂O molecules */}
          {SOLID_POS.map((pos, i) => (
            <g
              key={i}
              data-water-mol={i}
              transform={`translate(${pos.x}, ${pos.y})`}
            >
              <WaterMolecule highlighted={i === 3} scale={0.96} />
            </g>
          ))}

          {/* Heating/Cooling plate below chamber */}
          <rect x={144} y={208} width={192} height={9} rx={4.5} fill={meta.plateColor} opacity={0.85} />
          <text x={240} y={224} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={state === "gas" ? "#fbbf24" : "#94a3b8"}>
            {state === "solid"
              ? "শীতল অবস্থা (তাপ সরানো হয়েছে)"
              : state === "liquid"
                ? "মাঝারি তাপমাত্রা (বরফ গলে পানি)"
                : "তাপ প্রয়োগ করা হয়েছে (পানি ফুটে বাষ্প)"}
          </text>

          {/* Identity badge on right margin of SVG */}
          <g transform="translate(386, 86)">
            <rect x={0} y={0} width={66} height={58} rx={10} fill="rgba(16, 185, 129, 0.14)" stroke="rgba(52, 211, 153, 0.55)" strokeWidth={1.3} />
            <text x={33} y={19} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#a7f3d0">
              অণুর সংকেত
            </text>
            <text x={33} y={37} textAnchor="middle" fontSize="14" fontWeight="800" fill="#34d399">
              H₂O
            </text>
            <text x={33} y={50} textAnchor="middle" fontSize="8" fontWeight="700" fill="#6ee7b7">
              অপরিবর্তিত!
            </text>
          </g>
        </svg>

        {/* Info Cards */}
        <div className="space-y-2.5 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <div className="text-[10px] text-slate-400">ফাঁকা স্থান</div>
                <div className={cn("font-bold", meta.accent)}>{meta.spacing}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">অণুর গতি</div>
                <div className={cn("font-bold", meta.accent)}>{meta.motion}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">নতুন পদার্থ তৈরি?</div>
                <div className="font-bold text-emerald-300">না! (এখনো H₂O)</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">আবার ফেরানো যায়?</div>
                <div className="font-bold text-emerald-300">হ্যাঁ, ঠান্ডা করলেই!</div>
              </div>
            </div>
          </div>

          <p className="rounded-xl border border-cyan-500/25 bg-cyan-500/10 p-3 leading-relaxed text-slate-200">
            {meta.desc}
          </p>

          <p className="text-[10.5px] leading-relaxed text-slate-400">
            *তিনটি বাটনে ক্লিক করে দেখো — শুধু <strong className="text-slate-200">অবস্থা, ফাঁকা স্থান ও গতি</strong> বদলায়, ভেতরের <strong className="text-cyan-300">H₂O বন্ধন</strong> কখনো ভাঙে না।
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Chemical Change Animation (2H₂ + O₂ → 2H₂O)                             */
/* -------------------------------------------------------------------------- */

type ChemStage = 0 | 1 | 2;

const CHEM_STAGES = [
  { id: 0 as ChemStage, label: "১. বিক্রিয়ার আগে (H₂ ও O₂)" },
  { id: 1 as ChemStage, label: "২. বন্ধন ভাঙছে (স্ফুলিঙ্গ!)" },
  { id: 2 as ChemStage, label: "৩. নতুন পদার্থ (2H₂O)" },
];

export function ChemicalChangeAnimation() {
  const [stage, setStage] = useState<ChemStage>(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setStage((prev) => {
        if (prev === 2) {
          setAutoPlay(false);
          return 2;
        }
        return (prev + 1) as ChemStage;
      });
    }, 1850);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      const coords =
        stage === 0
          ? {
              o1: { x: 274, y: 108 },
              o2: { x: 318, y: 108 },
              h1: { x: 112, y: 80 },
              h2: { x: 146, y: 80 },
              h3: { x: 112, y: 138 },
              h4: { x: 146, y: 138 },
            }
          : stage === 1
            ? {
                o1: { x: 204, y: 76 },
                o2: { x: 256, y: 136 },
                h1: { x: 162, y: 66 },
                h2: { x: 244, y: 64 },
                h3: { x: 214, y: 144 },
                h4: { x: 298, y: 144 },
              }
            : {
                o1: { x: 174, y: 102 },
                h1: { x: 152, y: 122 },
                h2: { x: 196, y: 122 },
                o2: { x: 288, y: 102 },
                h3: { x: 266, y: 122 },
                h4: { x: 310, y: 122 },
              };

      Object.entries(coords).forEach(([key, pt]) => {
        gsap.to(q(`[data-atom="${key}"]`), {
          x: pt.x,
          y: pt.y,
          duration: 0.72,
          ease: stage === 2 ? "back.out(1.2)" : "power2.inOut",
        });
      });

      gsap.to(q("[data-spark]"), {
        opacity: stage === 1 ? 1 : 0,
        scale: stage === 1 ? 1.12 : 0.6,
        transformOrigin: "center center",
        duration: 0.4,
        ease: "power2.out",
      });

      gsap.to(q("[data-old-bonds]"), {
        opacity: stage === 0 ? 1 : stage === 1 ? 0.45 : 0,
        duration: 0.45,
      });

      gsap.to(q("[data-new-bonds]"), {
        opacity: stage === 2 ? 1 : 0,
        duration: 0.5,
        delay: stage === 2 ? 0.25 : 0,
      });

      gsap.to(q("[data-new-glow]"), {
        opacity: stage === 2 ? 1 : 0,
        scale: stage === 2 ? 1 : 0.85,
        transformOrigin: "center center",
        duration: 0.55,
      });
    },
    { scope: svgRef, dependencies: [stage] }
  );

  const handleReplay = () => {
    setStage(0);
    setAutoPlay(true);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            ইন্টারেক্টিভ অ্যানিমেশন ২ · রাসায়নিক পরিবর্তন (Chemical Change)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            ২H₂ + O₂ → ২H₂O: পুরোনো বন্ধন ভেঙে সম্পূর্ণ নতুন পদার্থ তৈরি!
          </h4>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/70 bg-amber-500/20 px-2.5 py-1.5 text-[11px] font-bold text-amber-100 transition-colors hover:bg-amber-500/30"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          ধাপে ধাপে চালাও
        </button>
      </div>

      {/* Stage Buttons */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2.5">
        {CHEM_STAGES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setStage(item.id);
            }}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              stage === item.id
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 md:grid-cols-[1.35fr_1fr]">
        <svg
          ref={svgRef}
          viewBox="0 0 460 220"
          className="mx-auto w-full max-w-[460px]"
          role="img"
          aria-label="হাইড্রোজেন ও অক্সিজেন বিক্রিয়া করে নতুন পদার্থ পানি গঠনের অ্যানিমেশন"
        >
          {/* Backdrop box */}
          <rect
            x={26}
            y={28}
            width={408}
            height={162}
            rx={16}
            fill="rgba(15, 23, 42, 0.85)"
            stroke={stage === 2 ? "rgba(52, 211, 153, 0.5)" : "#334155"}
            strokeWidth={2}
          />

          <text x={230} y={19} textAnchor="middle" fontSize="11" fontWeight="700" fill={stage === 2 ? "#6ee7b7" : stage === 1 ? "#fbbf24" : "#cbd5e1"}>
            {stage === 0
              ? "বিক্রিয়ার আগে: ২টি H₂ গ্যাস অণু এবং ১টি O₂ গ্যাস অণু"
              : stage === 1
                ? "স্ফুলিঙ্গের পর: পুরোনো H–H ও O=O বন্ধন ভেঙে পরমাণুগুলো আলাদা!"
                : "নতুন বন্ধন তৈরি: ২টি সম্পূর্ণ নতুন পানির (H₂O) অণু!"}
          </text>

          {/* Spark burst in stage 1 */}
          <g data-spark style={{ opacity: 0 }}>
            <circle cx={230} cy={106} r={54} fill="rgba(251, 191, 36, 0.14)" />
            <circle cx={230} cy={106} r={34} fill="rgba(249, 115, 22, 0.22)" />
            <text x={230} y={113} textAnchor="middle" fontSize="22">
              ⚡
            </text>
          </g>

          {/* Old bonds */}
          <g data-old-bonds>
            <line x1={112} y1={80} x2={146} y2={80} stroke="#38bdf8" strokeWidth={3.5} strokeDasharray={stage === 1 ? "4 4" : undefined} />
            <line x1={112} y1={138} x2={146} y2={138} stroke="#38bdf8" strokeWidth={3.5} strokeDasharray={stage === 1 ? "4 4" : undefined} />
            {/* O=O double bond */}
            <line x1={274} y1={103} x2={318} y2={103} stroke="#fb7185" strokeWidth={3} strokeDasharray={stage === 1 ? "4 4" : undefined} />
            <line x1={274} y1={113} x2={318} y2={113} stroke="#fb7185" strokeWidth={3} strokeDasharray={stage === 1 ? "4 4" : undefined} />
          </g>

          {/* New halos in stage 2 */}
          <g data-new-glow style={{ opacity: 0 }}>
            <circle cx={174} cy={111} r={38} fill="rgba(52, 211, 153, 0.12)" stroke="rgba(52, 211, 153, 0.45)" strokeWidth={1.5} strokeDasharray="4 3" />
            <circle cx={288} cy={111} r={38} fill="rgba(52, 211, 153, 0.12)" stroke="rgba(52, 211, 153, 0.45)" strokeWidth={1.5} strokeDasharray="4 3" />
          </g>

          {/* New bonds in stage 2 */}
          <g data-new-bonds style={{ opacity: 0 }}>
            <line x1={174} y1={102} x2={152} y2={122} stroke="#34d399" strokeWidth={3.8} strokeLinecap="round" />
            <line x1={174} y1={102} x2={196} y2={122} stroke="#34d399" strokeWidth={3.8} strokeLinecap="round" />
            <line x1={288} y1={102} x2={266} y2={122} stroke="#34d399" strokeWidth={3.8} strokeLinecap="round" />
            <line x1={288} y1={102} x2={310} y2={122} stroke="#34d399" strokeWidth={3.8} strokeLinecap="round" />
          </g>

          {/* Atoms */}
          <g data-atom="o1" transform="translate(274, 108)">
            <circle cx={0} cy={0} r={14} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#4c0519">
              O
            </text>
          </g>
          <g data-atom="o2" transform="translate(318, 108)">
            <circle cx={0} cy={0} r={14} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#4c0519">
              O
            </text>
          </g>

          {(["h1", "h2", "h3", "h4"] as const).map((id, idx) => {
            const start =
              idx === 0
                ? { x: 112, y: 80 }
                : idx === 1
                  ? { x: 146, y: 80 }
                  : idx === 2
                    ? { x: 112, y: 138 }
                    : { x: 146, y: 138 };
            return (
              <g key={id} data-atom={id} transform={`translate(${start.x}, ${start.y})`}>
                <circle cx={0} cy={0} r={9.5} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.4} />
                <text x={0} y={3.8} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#082f49">
                  H
                </text>
              </g>
            );
          })}

          {/* Bottom labels inside chamber */}
          {stage === 0 && (
            <>
              <text x={129} y={175} textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                2H₂ (নিজে জ্বলে)
              </text>
              <text x={296} y={175} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fda4af">
                O₂ (আগুন জ্বালাতে সাহায্য করে)
              </text>
              <text x={212} y={114} textAnchor="middle" fontSize="18" fontWeight="800" fill="#94a3b8">
                +
              </text>
            </>
          )}
          {stage === 1 && (
            <text x={230} y={175} textAnchor="middle" fontSize="10" fontWeight="700" fill="#fcd34d">
              মোট পরমাণু এখনো {toBanglaDigits(4)}টি H ও {toBanglaDigits(2)}টি O — শুধু বন্ধন ভেঙেছে!
            </text>
          )}
          {stage === 2 && (
            <>
              <text x={174} y={168} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6ee7b7">
                H₂O (পানি)
              </text>
              <text x={288} y={168} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#6ee7b7">
                H₂O (পানি)
              </text>
              <text x={230} y={208} textAnchor="middle" fontSize="10" fontWeight="700" fill="#34d399">
                ধর্ম উল্টে গেছে: আগুন জ্বালানো গ্যাস → আগুন নেভানো তরল পানি!
              </text>
            </>
          )}

          {stage !== 2 && (
            <text x={230} y={208} textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
              উপরের ধাপ বাটন বা “ধাপে ধাপে চালাও”-এ ক্লিক করে দেখো!
            </text>
          )}
        </svg>

        {/* Property Change Comparison */}
        <div className="space-y-2.5 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-[10.5px] font-bold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              ভৌত পরিবর্তনের সাথে আসল পার্থক্য
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2">
                <div className="text-[10px] text-slate-400">আগের পদার্থ (H₂, O₂)</div>
                <div className="mt-0.5 font-bold text-rose-300">গ্যাসীয় · দাহ্য / দহন-সহায়ক</div>
              </div>
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2">
                <div className="text-[10px] text-slate-400">নতুন পদার্থ (H₂O)</div>
                <div className="mt-0.5 font-bold text-emerald-300">তরল · আগুন নেভায়!</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 leading-relaxed text-slate-200">
            {stage === 0 && (
              <>বিক্রিয়ার আগে <strong className="text-sky-300">H–H</strong> এবং <strong className="text-rose-300">O=O</strong> আলাদা অণু হিসেবে আছে — এদের প্রত্যেকের নিজস্ব গ্যাসীয় ধর্ম আছে।</>
            )}
            {stage === 1 && (
              <>স্ফুলিঙ্গ বা তাপ দিলে পুরোনো বন্ধনগুলো ভেঙে যায়। <strong className="text-amber-200">পরমাণু হারায় না</strong> — শুধু নতুন করে জুড়ে যাওয়ার জন্য মুক্ত হয়!</>
            )}
            {stage === 2 && (
              <>একই H ও O পরমাণুগুলো <strong className="text-emerald-300">নতুন বন্ধন</strong> তৈরি করে <strong>২টি H₂O</strong> অণু বানিয়েছে। ফলে ধর্ম পুরোপুরি বদলে গেছে — এটাই <strong>রাসায়নিক পরিবর্তন</strong>!</>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
