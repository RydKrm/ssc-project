"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Droplets, Flame, Link2, RotateCcw, Shuffle } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* 1. Hydrolysis Reaction Animation (AlCl₃ + 3H₂O & SiCl₄ + 4H₂O)             */
/* -------------------------------------------------------------------------- */

type HydroId = "alcl3" | "sicl4";

export function HydrolysisReactionAnimation() {
  const [kind, setKind] = useState<HydroId>("alcl3");
  const [stage, setStage] = useState<0 | 1 | 2>(2);
  const svgRef = useRef<SVGSVGElement>(null);

  const isAl = kind === "alcl3";

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (stage === 0) {
        gsap.to(q("[data-hy-cation]"), { x: 0, y: 0, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-cl]"), { x: 0, y: 0, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-oh]"), { x: 0, y: 0, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-h]"), { x: 0, y: 0, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-w-bond]"), { opacity: 1, duration: 0.35 });
        gsap.to(q("[data-hy-prod]"), { opacity: 0, duration: 0.3 });
      } else if (stage === 1) {
        gsap.to(q("[data-hy-cation]"), { x: 0, y: -8, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-cl]"), { x: 0, y: 12, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-oh]"), { x: -24, y: -8, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-h]"), { x: -24, y: 12, duration: 0.55, ease: "power2.out" });
        gsap.to(q("[data-hy-w-bond]"), { opacity: 0, duration: 0.35 });
        gsap.to(q("[data-hy-prod]"), { opacity: 0, duration: 0.3 });
      } else {
        gsap.to(q("[data-hy-cation]"), { x: 54, y: -8, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-hy-oh]"), { x: -82, y: -8, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-hy-cl]"), { x: 54, y: 10, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-hy-h]"), { x: -82, y: 10, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-hy-w-bond]"), { opacity: 0, duration: 0.3 });
        gsap.to(q("[data-hy-prod]"), { opacity: 1, duration: 0.45, delay: 0.35 });
      }
    },
    { scope: svgRef, dependencies: [stage, kind], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-cyan-300">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ১ · আর্দ্রবিশ্লেষণ (Hydrolysis)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            পানি ভেঙে (<span className="font-mono text-cyan-200">H⁺ + OH⁻</span>) যৌগকে ভেঙে দেয়:{" "}
            <span className="font-mono text-amber-200">
              {isAl ? "AlCl₃ + 3H₂O" : "SiCl₄ + 4H₂O"}
            </span>
          </h4>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => {
              setKind("alcl3");
              setStage(0);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all",
              isAl
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            AlCl₃
          </button>
          <button
            type="button"
            onClick={() => {
              setKind("sicl4");
              setStage(0);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all",
              !isAl
                ? "border-teal-400 bg-teal-500/20 text-teal-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            SiCl₄
          </button>
        </div>
      </div>

      {/* Stage Buttons */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        {["১. বিক্রিয়ার আগে", "২. পানি ভাঙে (H⁺ | OH⁻)", "৩. নতুন যৌগ তৈরি!"].map((lbl, idx) => (
          <button
            key={lbl}
            type="button"
            onClick={() => setStage(idx as 0 | 1 | 2)}
            className={cn(
              "cursor-pointer rounded-lg border px-2 py-1.5 text-center text-[10.5px] font-bold transition-all",
              stage === idx
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
            )}
          >
            {lbl}
          </button>
        ))}
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 206"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="আর্দ্রবিশ্লেষণ বিক্রিয়ায় পানি ভেঙে নতুন যৌগ গঠন"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={stage === 2 ? "#6ee7b7" : "#bae6fd"}>
            {isAl
              ? "AlCl₃ + 3H₂O → Al(OH)₃↓ (সাদা তলানি) + 3HCl"
              : "SiCl₄ + 4H₂O → Si(OH)₄ (সিলিসিক এসিড) + 4HCl"}
          </text>

          {/* Left Salt/Compound Block */}
          <rect x={44} y={40} width={156} height={116} rx={12} fill="rgba(167,139,250,0.06)" stroke="rgba(167,139,250,0.28)" strokeWidth={1.2} strokeDasharray="4 3" />
          <text x={122} y={55} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#c4b5fd">
            {stage === 2 ? "নতুন জোড়া!" : isAl ? "AlCl₃ ভেঙে" : "SiCl₄ ভেঙে"}
          </text>

          {/* Right Water Block */}
          <rect x={270} y={40} width={156} height={116} rx={12} fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.28)" strokeWidth={1.2} strokeDasharray="4 3" />
          <text x={348} y={55} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7dd3fc">
            {stage === 0 ? (isAl ? "3H₂O (অটুট)" : "4H₂O (অটুট)") : "পানি ভেঙে OH⁻ ও H⁺!"}
          </text>

          {/* Intact water bond line */}
          <line data-hy-w-bond x1={348} y1={88} x2={348} y2={116} stroke="#38bdf8" strokeWidth={4} strokeDasharray="3 2" />

          {/* Cation (Al³⁺ / Si⁴⁺) */}
          <g data-hy-cation>
            <rect x={80} y={67} width={84} height={32} rx={9} fill="#4c1d95" stroke="#a78bfa" strokeWidth={1.8} />
            <text x={122} y={87} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ede9fe">
              {isAl ? "Al³⁺" : "Si⁴⁺"}
            </text>
          </g>

          {/* Chloride (3Cl⁻ / 4Cl⁻) */}
          <g data-hy-cl>
            <rect x={80} y={111} width={84} height={32} rx={9} fill="#14532d" stroke="#34d399" strokeWidth={1.8} />
            <text x={122} y={131} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#dcfce7">
              {isAl ? "3Cl⁻" : "4Cl⁻"}
            </text>
          </g>

          {/* OH⁻ from water */}
          <g data-hy-oh>
            <rect x={306} y={67} width={84} height={32} rx={9} fill="#0c4a6e" stroke="#38bdf8" strokeWidth={1.8} />
            <text x={348} y={87} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#e0f2fe">
              {isAl ? "3OH⁻" : "4OH⁻"}
            </text>
          </g>

          {/* H⁺ from water */}
          <g data-hy-h>
            <rect x={306} y={111} width={84} height={32} rx={9} fill="#881337" stroke="#fb7185" strokeWidth={1.8} />
            <text x={348} y={131} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#fecdd3">
              {isAl ? "3H⁺" : "4H⁺"}
            </text>
          </g>

          {/* Product Labels in Stage 3 */}
          <g data-hy-prod style={{ opacity: 0 }}>
            <text x={221} y={176} textAnchor="middle" fontSize="10.2" fontWeight="900" fill="#6ee7b7">
              {isAl
                ? "উপরে: Al(OH)₃↓ (সাদা অধঃক্ষেপ)  ·  নিচে: 3HCl (এসিড)"
                : "উপরে: Si(OH)₄ (সাদা অধঃক্ষেপ)  ·  নিচে: 4HCl (এসিড)"}
            </text>
          </g>

          <rect x={36} y={182} width={398} height={22} rx={8} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={1} />
          <text x={235} y={197} textAnchor="middle" fontSize="8.9" fontWeight="800" fill="#bae6fd">
            খেয়াল করো: এখানে পানি নিজেও ভেঙে (H⁺ ও OH⁻) বিক্রিয়ায় অংশ নেয় — তাই “আর্দ্রবিশ্লেষণ”!
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Hydration Reaction Animation (CuSO₄ + 5H₂O ⇌ CuSO₄·5H₂O)                */
/* -------------------------------------------------------------------------- */

const WATER_SLOTS = [
  { sx: 58, sy: 56, tx: 162, ty: 78 },
  { sx: 235, sy: 38, tx: 235, ty: 52 },
  { sx: 412, sy: 56, tx: 308, ty: 78 },
  { sx: 70, sy: 162, tx: 170, ty: 148 },
  { sx: 400, sy: 162, tx: 300, ty: 148 },
];

export function HydrationReactionAnimation() {
  const [hydrated, setHydrated] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const nodes = svgRef.current.querySelectorAll<SVGGElement>("[data-h2o-intact]");
      nodes.forEach((el, idx) => {
        const slot = WATER_SLOTS[idx];
        gsap.to(el, {
          x: hydrated ? slot.tx : slot.sx,
          y: hydrated ? slot.ty : slot.sy,
          duration: 0.78,
          delay: idx * 0.06,
          ease: hydrated ? "back.out(1.2)" : "power2.inOut",
        });
      });

      gsap.to(svgRef.current.querySelectorAll("[data-hyd-tether]"), {
        opacity: hydrated ? 1 : 0,
        duration: 0.4,
        delay: hydrated ? 0.45 : 0,
      });
    },
    { scope: svgRef, dependencies: [hydrated], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-sky-300">
            <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ২ · পানিযোজন (Hydration)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            পানির অণু না ভেঙে জুড়ে যায়:{" "}
            <span className="font-mono text-sky-200">CuSO₄ + 5H₂O ⇌ CuSO₄·5H₂O</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setHydrated((h) => !h)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors",
            hydrated
              ? "border-orange-400/70 bg-orange-500/20 text-orange-100 hover:bg-orange-500/30"
              : "border-sky-400/70 bg-sky-500/20 text-sky-100 hover:bg-sky-500/30"
          )}
        >
          {hydrated ? (
            <>
              <Flame className="h-3.5 w-3.5" aria-hidden="true" /> তাপ দাও (পানি সরাও!)
            </>
          ) : (
            <>
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" /> পানি দাও (নীল তুঁতে!)
            </>
          )}
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 212"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="সাদা অনার্দ্র CuSO₄ ৫টি অটুট H₂O অণু যুক্ত হয়ে নীল তুঁতে তৈরি"
        >
          <text x={235} y={19} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={hydrated ? "#7dd3fc" : "#e2e8f0"}>
            {hydrated
              ? "সিক্ত নীল তুঁতে (CuSO₄·5H₂O): ৫টি অটুট H₂O চারপাশে কেলাস পানি হয়ে আছে!"
              : "অনার্দ্র সাদা CuSO₄: তাপ দেওয়ায় ৫টি H₂O অণু আলাদা হয়ে গেছে!"}
          </text>

          {/* Dashed crystal hydration bonds */}
          <g data-hyd-tether style={{ opacity: 0 }}>
            {WATER_SLOTS.map((slot, i) => (
              <line
                key={i}
                x1={235}
                y1={112}
                x2={slot.tx}
                y2={slot.ty}
                stroke="rgba(125,211,252,0.65)"
                strokeWidth={2}
                strokeDasharray="4 3"
              />
            ))}
          </g>

          {/* Center CuSO₄ Crystal: WHITE -> DEEP BLUE */}
          <rect
            x={183}
            y={84}
            width={104}
            height={56}
            rx={14}
            fill={hydrated ? "#0284c7" : "#f1f5f9"}
            stroke={hydrated ? "#bae6fd" : "#94a3b8"}
            strokeWidth={2.5}
            style={{ transition: "fill 600ms ease, stroke 600ms ease" }}
          />
          <text
            x={235}
            y={110}
            textAnchor="middle"
            fontSize="16"
            fontWeight="900"
            fill={hydrated ? "#f0f9ff" : "#0f172a"}
            style={{ transition: "fill 600ms ease" }}
          >
            CuSO₄
          </text>
          <text
            x={235}
            y={128}
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill={hydrated ? "#e0f2fe" : "#475569"}
          >
            {hydrated ? "নীল কেলাস (·5H₂O)" : "সাদা অনার্দ্র লবণ"}
          </text>

          {/* 5 Intact H₂O Molecules */}
          {WATER_SLOTS.map((slot, i) => (
            <g key={i} data-h2o-intact transform={`translate(${slot.sx}, ${slot.sy})`}>
              <circle cx={0} cy={0} r={19} fill="rgba(14,165,233,0.16)" stroke="#38bdf8" strokeWidth={1.3} />
              <line x1={0} y1={-3} x2={-8} y2={5} stroke="#e2e8f0" strokeWidth={1.8} />
              <line x1={0} y1={-3} x2={8} y2={5} stroke="#e2e8f0" strokeWidth={1.8} />
              <circle cx={0} cy={-3} r={6} fill="#fb7185" />
              <circle cx={-8} cy={5} r={4} fill="#38bdf8" />
              <circle cx={8} cy={5} r={4} fill="#38bdf8" />
              <text x={0} y={14.5} textAnchor="middle" fontSize="6.6" fontWeight="800" fill="#bae6fd">
                H₂O
              </text>
            </g>
          ))}

          <rect x={34} y={178} width={402} height={26} rx={8} fill="rgba(14,165,233,0.14)" stroke="#38bdf8" strokeWidth={1.2} />
          <text x={235} y={195} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#7dd3fc">
            একটি H₂O অণুও ভাঙেনি! অটুট অবস্থায় জুড়ে আছে — তাই এটি “পানিযোজন” (আর্দ্রবিশ্লেষণ নয়)!
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Isomerization Reaction Animation (NH₄CNO ──Δ──→ NH₂–CO–NH₂)             */
/* -------------------------------------------------------------------------- */

interface IsoAtom {
  id: string;
  label: string;
  fill: string;
  text: string;
  r: number;
  before: { x: number; y: number };
  after: { x: number; y: number };
}

const ISO_ATOMS: IsoAtom[] = [
  // Exact same 2N, 4H, 1C, 1O = CH₄N₂O!
  { id: "n1", label: "N", fill: "#38bdf8", text: "#082f49", r: 15, before: { x: 108, y: 100 }, after: { x: 148, y: 104 } },
  { id: "h1", label: "H", fill: "#e2e8f0", text: "#0f172a", r: 10, before: { x: 108, y: 66 }, after: { x: 118, y: 80 } },
  { id: "h2", label: "H", fill: "#e2e8f0", text: "#0f172a", r: 10, before: { x: 74, y: 100 }, after: { x: 118, y: 128 } },
  { id: "h3", label: "H", fill: "#e2e8f0", text: "#0f172a", r: 10, before: { x: 108, y: 134 }, after: { x: 352, y: 80 } },
  { id: "h4", label: "H", fill: "#e2e8f0", text: "#0f172a", r: 10, before: { x: 142, y: 100 }, after: { x: 352, y: 128 } },
  { id: "c1", label: "C", fill: "#475569", text: "#f8fafc", r: 16, before: { x: 300, y: 100 }, after: { x: 235, y: 104 } },
  { id: "o1", label: "O", fill: "#fb7185", text: "#4c0519", r: 15, before: { x: 352, y: 100 }, after: { x: 235, y: 58 } },
  { id: "n2", label: "N", fill: "#38bdf8", text: "#082f49", r: 15, before: { x: 248, y: 100 }, after: { x: 322, y: 104 } },
];

export function IsomerizationReactionAnimation() {
  const [urea, setUrea] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      ISO_ATOMS.forEach((atom) => {
        const pt = urea ? atom.after : atom.before;
        gsap.to(q(`[data-iso="${atom.id}"]`), {
          x: pt.x,
          y: pt.y,
          duration: 0.85,
          ease: "power2.inOut",
        });
      });

      gsap.to(q("[data-iso-bonds-before]"), { opacity: urea ? 0 : 1, duration: 0.35 });
      gsap.to(q("[data-iso-bonds-after]"), { opacity: urea ? 1 : 0, duration: 0.45, delay: urea ? 0.35 : 0 });
    },
    { scope: svgRef, dependencies: [urea], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৩ · সমানুকরণ (Isomerisation)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            একই ৮টি পরমাণু শুধু নতুনভাবে সাজে:{" "}
            <span className="font-mono text-amber-200">NH₄CNO ──Δ──→ NH₂–CO–NH₂</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setUrea((u) => !u)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors",
            urea
              ? "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
              : "border-amber-400 bg-amber-500/20 text-amber-100"
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {urea ? "অজৈব NH₄CNO দেখাও" : "তাপ (Δ) দাও → ইউরিয়া!"}
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 206"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="অ্যামোনিয়াম সায়ানেট থেকে একই পরমাণুগুলো পুনর্বিন্যস্ত হয়ে ইউরিয়া গঠন"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={urea ? "#fde047" : "#e2e8f0"}>
            {urea
              ? "ইউরিয়া (H₂N–CO–NH₂) — জৈব যৌগ!"
              : "অ্যামোনিয়াম সায়ানেট (NH₄⁺ CNO⁻) — অজৈব লবণ!"}
          </text>

          {/* Before bonds: NH₄⁺ and N=C=O⁻ */}
          <g data-iso-bonds-before>
            <line x1={108} y1={66} x2={108} y2={134} stroke="#94a3b8" strokeWidth={2.8} />
            <line x1={74} y1={100} x2={142} y2={100} stroke="#94a3b8" strokeWidth={2.8} />
            <line x1={248} y1={100} x2={352} y2={100} stroke="#fbbf24" strokeWidth={3.5} />
            <rect x={54} y={44} width={108} height={112} rx={16} fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.35)" strokeWidth={1.3} strokeDasharray="4 3" />
            <text x={108} y={150} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#7dd3fc">
              NH₄⁺ আয়ন
            </text>
            <rect x={222} y={70} width={158} height={60} rx={14} fill="rgba(251,113,133,0.06)" stroke="rgba(251,113,133,0.35)" strokeWidth={1.3} strokeDasharray="4 3" />
            <text x={301} y={148} textAnchor="middle" fontSize="9.2" fontWeight="800" fill="#fda4af">
              CNO⁻ আয়ন
            </text>
          </g>

          {/* After bonds: H₂N-C(=O)-NH₂ */}
          <g data-iso-bonds-after style={{ opacity: 0 }}>
            <line x1={148} y1={104} x2={118} y2={80} stroke="#e2e8f0" strokeWidth={3} />
            <line x1={148} y1={104} x2={118} y2={128} stroke="#e2e8f0" strokeWidth={3} />
            <line x1={322} y1={104} x2={352} y2={80} stroke="#e2e8f0" strokeWidth={3} />
            <line x1={322} y1={104} x2={352} y2={128} stroke="#e2e8f0" strokeWidth={3} />
            <line x1={148} y1={104} x2={322} y2={104} stroke="#34d399" strokeWidth={4} />
            {/* C=O double bond */}
            <line x1={231} y1={58} x2={231} y2={104} stroke="#fb7185" strokeWidth={3} />
            <line x1={239} y1={58} x2={239} y2={104} stroke="#fb7185" strokeWidth={3} />
          </g>

          {/* Moving identical 8 atoms */}
          {ISO_ATOMS.map((atom) => (
            <g key={atom.id} data-iso={atom.id} transform={`translate(${atom.before.x}, ${atom.before.y})`}>
              <circle cx={0} cy={0} r={atom.r} fill={atom.fill} stroke="#0f172a" strokeWidth={1.6} />
              <text x={0} y={4.2} textAnchor="middle" fontSize={atom.r > 12 ? "11.5" : "9"} fontWeight="900" fill={atom.text}>
                {atom.label}
              </text>
            </g>
          ))}

          {/* Constant Molecular Formula Proof Strip */}
          <rect x={28} y={168} width={414} height={29} rx={9} fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth={1.2} />
          <text x={235} y={187} textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#fde68a">
            পরমাণু সংখ্যা হুবহু এক: C = ১ · H = ৪ · N = ২ · O = ১  (আণবিক সংকেত CH₄N₂O অপরিবর্তিত!)
          </text>
        </svg>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Polymerization Reaction Animation (n CH₂=CH₂ → (–CH₂–CH₂–)ₙ)            */
/* -------------------------------------------------------------------------- */

export function PolymerizationReactionAnimation() {
  const [linked, setLinked] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      gsap.to(q("[data-poly-m1]"), { x: linked ? 34 : 0, duration: 0.72, ease: "power2.inOut" });
      gsap.to(q("[data-poly-m2]"), { x: 0, duration: 0.72, ease: "power2.inOut" });
      gsap.to(q("[data-poly-m3]"), { x: linked ? -34 : 0, duration: 0.72, ease: "power2.inOut" });
      gsap.to(q("[data-poly-pi]"), { opacity: linked ? 0 : 1, duration: 0.35 });
      gsap.to(q("[data-poly-join]"), { opacity: linked ? 1 : 0, duration: 0.45, delay: linked ? 0.38 : 0 });
    },
    { scope: svgRef, dependencies: [linked], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-300">
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৪ · পলিমারকরণ (Polymerization)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            মনোমার জুড়ে বিশাল শৃঙ্খল:{" "}
            <span className="font-mono text-emerald-200">n(CH₂=CH₂) → (–CH₂–CH₂–)ₙ</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setLinked((l) => !l)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors",
            linked
              ? "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
              : "border-emerald-400 bg-emerald-500/20 text-emerald-100"
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {linked ? "আলাদা মনোমার দেখাও" : "উচ্চ চাপ-তাপ দাও → পলিথিন!"}
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 202"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="অনেকগুলো ইথিন মনোমারের দ্বিবন্ধন খুলে গিয়ে লম্বা পলিথিন শৃঙ্খল তৈরি"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="10.8" fontWeight="800" fill={linked ? "#6ee7b7" : "#e2e8f0"}>
            {linked
              ? "পলিথিন পলিমার: দ্বিবন্ধন খুলে হাত ধরে লম্বা শৃঙ্খল (–CH₂–CH₂–)ₙ!"
              : "আলাদা ইথিন মনোমার (CH₂=CH₂): মাঝখানে দ্বিবন্ধন (=) আছে!"}
          </text>

          <text x={235} y={44} textAnchor="middle" fontSize="8.9" fontWeight="700" fill="#fdba74">
            শর্ত: ১০০০–১২০০ atm চাপ · ২০০°C তাপ · সামান্য O₂ (প্রভাবক)
          </text>

          {/* Continuing chain links & brackets when linked */}
          <g data-poly-join style={{ opacity: 0 }}>
            <line x1={38} y1={102} x2={432} y2={102} stroke="#34d399" strokeWidth={5} strokeDasharray="0" />
            <text x={26} y={106} textAnchor="middle" fontSize="16" fontWeight="900" fill="#34d399">
              ⋯
            </text>
            <text x={444} y={106} textAnchor="middle" fontSize="16" fontWeight="900" fill="#34d399">
              ⋯
            </text>
            {/* Repeating unit bracket around middle unit */}
            <path d="M180 68 L172 68 L172 136 L180 136" fill="none" stroke="#fde047" strokeWidth={2.2} />
            <path d="M290 68 L298 68 L298 136 L290 136" fill="none" stroke="#fde047" strokeWidth={2.2} />
            <text x={306} y={142} fontSize="12" fontWeight="900" fill="#fde047">
              n
            </text>
          </g>

          {/* 3 Ethene Monomer Units */}
          {[
            { key: "data-poly-m1", cx: 88 },
            { key: "data-poly-m2", cx: 235 },
            { key: "data-poly-m3", cx: 382 },
          ].map((u, idx) => (
            <g
              key={u.key}
              {...(idx === 0
                ? { "data-poly-m1": true }
                : idx === 1
                  ? { "data-poly-m2": true }
                  : { "data-poly-m3": true })}
            >
              <rect
                x={u.cx - 48}
                y={74}
                width={96}
                height={56}
                rx={12}
                fill={linked ? "#064e3b" : "#1e293b"}
                stroke={linked ? "#34d399" : "#64748b"}
                strokeWidth={1.8}
                style={{ transition: "fill 450ms ease, stroke 450ms ease" }}
              />
              {/* Bottom single bond (always stays!) */}
              <line x1={u.cx - 18} y1={105} x2={u.cx + 18} y2={105} stroke="#e2e8f0" strokeWidth={2.8} />
              {/* Second (pi) bond breaks open when linked! */}
              <line data-poly-pi x1={u.cx - 18} y1={98} x2={u.cx + 18} y2={98} stroke="#fbbf24" strokeWidth={2.8} />
              <circle cx={u.cx - 24} cy={102} r={16} fill="#334155" stroke="#e2e8f0" strokeWidth={1.4} />
              <text x={u.cx - 24} y={106} textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#f8fafc">
                CH₂
              </text>
              <circle cx={u.cx + 24} cy={102} r={16} fill="#334155" stroke="#e2e8f0" strokeWidth={1.4} />
              <text x={u.cx + 24} y={106} textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#f8fafc">
                CH₂
              </text>
            </g>
          ))}

          {/* Bottom note */}
          <rect x={28} y={158} width={414} height={32} rx={9} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.2} />
          <text x={235} y={178} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#6ee7b7">
            “Poly” = অনেক · “Meros” = অংশ ⇒ অনেকগুলো ছোট মনোমার জুড়ে ১টি বিশাল পলিমার!
          </text>
        </svg>
      </div>
    </div>
  );
}
