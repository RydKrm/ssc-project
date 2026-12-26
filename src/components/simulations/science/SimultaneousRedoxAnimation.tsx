"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Ban, CheckCircle2, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TestMode = "alone" | "together";
type RxnKind = "zncu" | "fecl";

export function SimultaneousRedoxAnimation() {
  const [mode, setMode] = useState<TestMode>("together");
  const [rxn, setRxn] = useState<RxnKind>("zncu");
  const svgRef = useRef<SVGSVGElement>(null);

  const isZn = rxn === "zncu";

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (mode === "alone") {
        // Electron tries to leave donor, hits invisible wall, bounces straight back!
        gsap.set(q("[data-sync-glow]"), { opacity: 0 });
        gsap.fromTo(
          q("[data-wall]"),
          { opacity: 0.35 },
          { opacity: 1, duration: 0.45, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.25 });
        tl.fromTo(
          q("[data-e-orb]"),
          { x: -115, opacity: 1 },
          { x: -18, opacity: 1, duration: 0.55, ease: "power2.out" }
        ).to(q("[data-e-orb]"), {
          x: -115,
          opacity: 1,
          duration: 0.55,
          ease: "power2.in",
        });
      } else {
        // Simultaneous transfer: electron flies right into acceptor & BOTH bulbs pulse together!
        gsap.set(q("[data-wall]"), { opacity: 0 });
        gsap.fromTo(
          q("[data-e-orb]"),
          { x: -112, opacity: 1 },
          { x: 112, opacity: 1, duration: 1.0, repeat: -1, repeatDelay: 0.35, ease: "power2.inOut" }
        );
        gsap.fromTo(
          q("[data-sync-glow]"),
          { opacity: 0.28 },
          { opacity: 1, duration: 0.68, repeat: -1, yoyo: true, ease: "sine.inOut" }
        );
      }
    },
    { scope: svgRef, dependencies: [mode, rxn], revertOnUpdate: true }
  );

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ পরীক্ষা · একা জারণ কি সম্ভব?
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            নিজেই পরীক্ষা করে দেখো —{" "}
            <span className="font-mono text-amber-200">
              {isZn ? "Zn + CuSO₄ → ZnSO₄ + Cu" : "2FeCl₂ + Cl₂ → 2FeCl₃"}
            </span>
          </h4>
        </div>

        {/* Reaction switcher */}
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setRxn("zncu")}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all",
              isZn
                ? "border-sky-400 bg-sky-500/20 text-sky-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            Zn + CuSO₄
          </button>
          <button
            type="button"
            onClick={() => setRxn("fecl")}
            className={cn(
              "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-bold transition-all",
              !isZn
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-500"
            )}
          >
            2FeCl₂ + Cl₂
          </button>
        </div>
      </div>

      {/* Big 2-Button Test */}
      <div className="grid grid-cols-2 gap-2 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2.5">
        <button
          type="button"
          onClick={() => setMode("alone")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-all",
            mode === "alone"
              ? "border-rose-400 bg-rose-500/20 text-rose-100"
              : "border-slate-700 bg-slate-950/70 text-slate-400 hover:border-slate-500"
          )}
        >
          <Ban className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>“একা জারণ” চালিয়ে দেখো</span>
        </button>

        <button
          type="button"
          onClick={() => setMode("together")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-all",
            mode === "together"
              ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
              : "border-slate-700 bg-slate-950/70 text-slate-400 hover:border-slate-500"
          )}
        >
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>একসাথে (যুগপৎ) ঘটাও!</span>
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 212"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="জারণ-বিজারণ একসাথে ঘটার পরীক্ষা: একা জারণ অসম্ভব, গ্রহীতা থাকলেই যুগপৎ বিক্রিয়া হয়"
        >
          {/* Top message */}
          <text
            x={235}
            y={22}
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill={mode === "alone" ? "#fda4af" : "#6ee7b7"}
          >
            {mode === "alone"
              ? "✕ গ্রহীতা নেই — তাই ইলেকট্রন ধাক্কা খেয়ে ফিরে আসছে!"
              : "✓ একই মুহূর্তে (যুগপৎ): ছাড়া ও ধরা একসাথেই চলছে!"}
          </text>

          {/* Left: Donor / Oxidation Side */}
          <rect
            x={26}
            y={42}
            width={158}
            height={118}
            rx={14}
            fill="rgba(244,63,94,0.09)"
            stroke={mode === "together" ? "#fb7185" : "#475569"}
            strokeWidth={mode === "together" ? 2 : 1.3}
          />
          <circle data-sync-glow cx={54} cy={62} r={7} fill="#fb7185" />
          <text x={112} y={66} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">
            {mode === "together" ? "জারণ চালু!" : "জারণ আটকে আছে"}
          </text>

          <circle cx={105} cy={108} r={27} fill={isZn ? "#94a3b8" : "#fb923c"} stroke="#f8fafc" strokeWidth={2} />
          <text x={105} y={113} textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0f172a">
            {isZn ? "Zn" : "2Fe²⁺"}
          </text>
          <text x={105} y={149} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fecdd3">
            {isZn ? "বিজারক (2e⁻ ছাড়ে)" : "বিজারক (2e⁻ ছাড়ে)"}
          </text>

          {/* Right: Acceptor / Reduction Side (empty dashed if alone!) */}
          <rect
            x={286}
            y={42}
            width={158}
            height={118}
            rx={14}
            fill={mode === "alone" ? "rgba(15,23,42,0.5)" : "rgba(16,185,129,0.09)"}
            stroke={mode === "together" ? "#34d399" : "#475569"}
            strokeWidth={mode === "together" ? 2 : 1.3}
            strokeDasharray={mode === "alone" ? "6 4" : undefined}
          />

          {mode === "alone" ? (
            <>
              <text x={365} y={96} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#94a3b8">
                কোনো গ্রহীতা নেই!
              </text>
              <text x={365} y={116} textAnchor="middle" fontSize="9.5" fill="#64748b">
                (ইলেকট্রন নেওয়ার
              </text>
              <text x={365} y={130} textAnchor="middle" fontSize="9.5" fill="#64748b">
                মতো কেউ উপস্থিত নেই)
              </text>
            </>
          ) : (
            <>
              <circle data-sync-glow cx={314} cy={62} r={7} fill="#34d399" />
              <text x={372} y={66} textAnchor="middle" fontSize="10" fontWeight="800" fill="#6ee7b7">
                বিজারণও চালু!
              </text>
              <circle cx={365} cy={108} r={27} fill={isZn ? "#38bdf8" : "#34d399"} stroke="#f0fdf4" strokeWidth={2} />
              <text x={365} y={113} textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#082f49">
                {isZn ? "Cu²⁺" : "Cl₂"}
              </text>
              <text x={365} y={149} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#a7f3d0">
                {isZn ? "জারক (2e⁻ নেয়)" : "জারক (2e⁻ নেয়)"}
              </text>
            </>
          )}

          {/* Transfer Track */}
          <line x1={186} y1={108} x2={284} y2={108} stroke="#475569" strokeWidth={2} strokeDasharray="4 4" />

          {/* Red bounce wall when alone */}
          <g data-wall style={{ opacity: 0 }}>
            <line x1={235} y1={66} x2={235} y2={148} stroke="#fb7185" strokeWidth={4} strokeLinecap="round" />
            <circle cx={235} cy={108} r={14} fill="#4c0519" stroke="#fb7185" strokeWidth={2} />
            <text x={235} y={112.5} textAnchor="middle" fontSize="12" fontWeight="900" fill="#fda4af">
              ✕
            </text>
            <text x={235} y={56} textAnchor="middle" fontSize="8.6" fontWeight="800" fill="#fda4af">
              মুক্ত e⁻ থাকতে পারে না!
            </text>
          </g>

          {/* Traveling electron packet */}
          <g data-e-orb transform="translate(235, 108)">
            <circle cx={0} cy={0} r={14} fill="#fde047" stroke="#422006" strokeWidth={1.8} />
            <text x={0} y={4} textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#422006">
              2e⁻
            </text>
          </g>

          {/* Bottom clock/sync verdict */}
          <rect
            x={30}
            y={173}
            width={410}
            height={29}
            rx={9}
            fill={mode === "alone" ? "rgba(244,63,94,0.14)" : "rgba(16,185,129,0.14)"}
            stroke={mode === "alone" ? "#fb7185" : "#34d399"}
            strokeWidth={1.3}
          />
          <text
            x={235}
            y={191}
            textAnchor="middle"
            fontSize="9.8"
            fontWeight="800"
            fill={mode === "alone" ? "#fecdd3" : "#6ee7b7"}
          >
            {mode === "alone"
              ? "সিদ্ধান্ত: ইলেকট্রন গ্রহণকারী না থাকলে একা জারণ ঘটতেই পারে না!"
              : "বর্জিত 2e⁻ = গৃহীত 2e⁻  ·  একই সময়ে (যুগপৎ) ঘটে ⇒ জারণ-বিজারণ যুগপৎ ক্রিয়া! ✓"}
          </text>
        </svg>
      </div>
    </div>
  );
}
