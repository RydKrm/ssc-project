"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function ChlorineLitmusTestAnimation() {
  const [phase, setPhase] = useState<"ready" | "acid" | "bleached">("ready");
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (phase === "ready") {
        gsap.set(".clt-gas", { attr: { cy: 138 }, opacity: 0.4 });
        gsap.set(".clt-strip-bottom", { attr: { fill: "#3b82f6" } });
        return;
      }
      gsap.fromTo(
        ".clt-gas",
        { attr: { cy: 138 }, opacity: 0.9 },
        { attr: { cy: 76 }, opacity: 0.1, duration: 1.1, repeat: -1, ease: "power1.out" }
      );
      if (phase === "acid") {
        gsap.to(".clt-strip-bottom", { attr: { fill: "#ef4444" }, duration: 0.9, ease: "power2.out" });
      } else {
        gsap.to(".clt-strip-bottom", { attr: { fill: "#f1f5f9" }, duration: 1.1, ease: "power2.out" });
      }
    },
    { scope: containerRef, dependencies: [phase], revertOnUpdate: true }
  );

  return (
    <div ref={containerRef} className="my-6 rounded-2xl border border-border bg-surface p-4 shadow-xs sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-semibold tracking-wider text-accent uppercase">
            ইন্টারেক্টিভ পরীক্ষা · Cl₂ গ্যাস শনাক্তকরণ
          </div>
          <div className="text-sm font-bold text-foreground sm:text-base">
            ভেজা নীল লিটমাস পেপার ক্লোরিন গ্যাসে কী রঙ নেয়?
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPhase("acid")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition",
              phase === "acid"
                ? "bg-red-600 text-white"
                : "bg-accent text-white hover:bg-accent/90"
            )}
          >
            <Play className="h-3.5 w-3.5" />
            Cl₂ ধরো (ধাপ ১: লাল)
          </button>
          <button
            type="button"
            onClick={() => setPhase("bleached")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition",
              phase === "bleached"
                ? "border-slate-400 bg-slate-200 text-slate-900"
                : "border-border bg-surface-muted text-foreground hover:border-accent/40"
            )}
          >
            আরও রাখো (ধাপ ২: বর্ণহীন!)
          </button>
          <button
            type="button"
            onClick={() => setPhase("ready")}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted hover:text-foreground"
            aria-label="রিসেট"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl bg-slate-950 p-2 sm:p-3">
        <svg viewBox="0 0 460 165" className="w-full" role="img" aria-label="ভেজা নীল লিটমাস পেপারে ক্লোরিন গ্যাসের পরীক্ষা">
          {/* Test tube */}
          <path d="M90 152 L90 78 Q90 70 98 70 L142 70 Q150 70 150 78 L150 152" fill="#1e293b" fillOpacity="0.4" stroke="#94a3b8" strokeWidth="2" />
          <rect x="92" y="106" width="56" height="44" rx="4" fill="#84cc16" fillOpacity="0.24" />
          <text x="120" y="140" textAnchor="middle" fill="#d9f99d" fontSize="11" fontWeight="700">Cl₂ গ্যাস</text>

          {/* Gas puffs rising */}
          <circle className="clt-gas" cx="108" cy="138" r="5.5" fill="#a3e635" opacity={0.5} />
          <circle className="clt-gas" cx="122" cy="138" r="6.5" fill="#bef264" opacity={0.5} />
          <circle className="clt-gas" cx="134" cy="138" r="4.5" fill="#84cc16" opacity={0.5} />

          {/* Wet blue litmus strip */}
          <rect x="110" y="20" width="20" height="36" rx="2" fill="#3b82f6" />
          <rect className="clt-strip-bottom" x="110" y="54" width="20" height="34" rx="2" fill="#3b82f6" />
          <text x="110" y="14" fill="#93c5fd" fontSize="9.5" fontWeight="600">ভেজা নীল লিটমাস</text>

          {/* Reaction panel */}
          <rect x="180" y="24" width="264" height="118" rx="10" fill="#0f172a" stroke="#334155" strokeWidth="1.2" />
          <text x="312" y="47" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">
            ভেতরে কী বিক্রিয়া ঘটছে?
          </text>
          <text x="312" y="70" textAnchor="middle" fill="#fde047" fontSize="11" fontWeight="700">
            Cl₂ + H₂O → HCl + HOCl
          </text>
          <text x="312" y="88" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
            হাইড্রোক্লোরিক এসিড + হাইপোক্লোরাস এসিড
          </text>
          <text x="312" y="112" textAnchor="middle" fill={phase === "bleached" ? "#f8fafc" : phase === "acid" ? "#fca5a5" : "#93c5fd"} fontSize="10" fontWeight="700">
            {phase === "ready" && "অবস্থা: এখনো ভেজা নীল লিটমাস"}
            {phase === "acid" && "ধাপ ১: HCl ও HOCl এসিডের কারণে নীল → লাল!"}
            {phase === "bleached" && "ধাপ ২: HOCl-এর ব্লিচিং ক্রিয়ায় লাল → সাদা/বর্ণহীন!"}
          </text>
          <text x="312" y="130" textAnchor="middle" fill="#94a3b8" fontSize="8.8">
            (HOCl ভেঙে জায়মান অক্সিজেন [O] দেয়, যা রঙ নষ্ট করে!)
          </text>
        </svg>
      </div>
    </div>
  );
}
