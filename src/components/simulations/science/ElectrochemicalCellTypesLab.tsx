"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BatteryCharging, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type CellKind = "galvanic" | "electrolytic";

export function ElectrochemicalCellTypesLab() {
  const [kind, setKind] = useState<CellKind>("galvanic");
  const svgRef = useRef<SVGSVGElement>(null);

  const isGalv = kind === "galvanic";

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);
      gsap.fromTo(
        q("[data-ec-e]"),
        { x: isGalv ? -70 : 70, opacity: 0.3 },
        { x: isGalv ? 70 : -70, opacity: 1, duration: 1.05, repeat: -1, ease: "power1.inOut" }
      );
    },
    { scope: svgRef, dependencies: [kind], revertOnUpdate: true }
  );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300">
            <BatteryCharging className="h-3.5 w-3.5" aria-hidden="true" />
            ইন্টারেক্টিভ তুলনা · ২ ধরনের তড়িৎ রাসায়নিক কোষ
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {isGalv
              ? "গ্যালভানিক কোষ: রাসায়নিক শক্তি → বিদ্যুৎ শক্তি!"
              : "তড়িৎ বিশ্লেষ্য কোষ: বিদ্যুৎ শক্তি → রাসায়নিক শক্তি!"}
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 border-b border-slate-800/80 bg-slate-900/45 px-4 py-2">
        <button
          type="button"
          onClick={() => setKind("galvanic")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-all",
            isGalv
              ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          গ্যালভানিক কোষ (ডেনিয়েল/ব্যাটারি)
        </button>
        <button
          type="button"
          onClick={() => setKind("electrolytic")}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-all",
            !isGalv
              ? "border-sky-400 bg-sky-500/20 text-sky-100"
              : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-600"
          )}
        >
          <BatteryCharging className="h-3.5 w-3.5" aria-hidden="true" />
          তড়িৎ বিশ্লেষ্য কোষ
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 206"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label="গ্যালভানিক কোষ ও তড়িৎ বিশ্লেষ্য কোষের তুলনা"
        >
          <text x={235} y={20} textAnchor="middle" fontSize="11" fontWeight="800" fill={isGalv ? "#6ee7b7" : "#7dd3fc"}>
            {isGalv
              ? "স্বতঃস্ফূর্ত রাসায়নিক বিক্রিয়া → বিদ্যুৎ উৎপাদন (বাল্ব জ্বলে!)"
              : "বাইরের ব্যাটারি দিয়ে বিদ্যুৎ পাঠিয়ে রাসায়নিক বিক্রিয়া ঘটানো!"}
          </text>

          {/* Wire across top */}
          <path d="M126 78 L126 46 L344 46 L344 78" fill="none" stroke="#94a3b8" strokeWidth={2.5} />

          {/* Moving electron marker */}
          <g data-ec-e transform="translate(235, 46)">
            <circle cx={0} cy={0} r={9} fill="#fde047" stroke="#422006" strokeWidth={1.3} />
            <text x={0} y={3.2} textAnchor="middle" fontSize="7.4" fontWeight="900" fill="#422006">
              e⁻
            </text>
          </g>

          {/* Center load or battery */}
          <rect x={198} y={33} width={74} height={26} rx={8} fill={isGalv ? "#064e3b" : "#0c4a6e"} stroke={isGalv ? "#34d399" : "#38bdf8"} strokeWidth={1.6} />
          <text x={235} y={49.5} textAnchor="middle" fontSize="9.2" fontWeight="900" fill="#f8fafc">
            {isGalv ? "💡 বাল্ব জ্বলে" : "🔋 ব্যাটারি"}
          </text>

          {/* Left Electrode Box */}
          <rect x={54} y={78} width={144} height={82} rx={12} fill="rgba(244,63,94,0.12)" stroke="#fb7185" strokeWidth={1.8} />
          <text x={126} y={102} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#fda4af">
            {isGalv ? "অ্যানোড (−)" : "ক্যাথোড (−)"}
          </text>
          <text x={126} y={122} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fecdd3">
            {isGalv ? "জারণ (e⁻ ছাড়ে)" : "বিজারণ (e⁻ গ্রহণ)"}
          </text>
          <text x={126} y={142} textAnchor="middle" fontSize="8.8" fill="#e2e8f0">
            {isGalv ? "Zn দণ্ড · ZnSO₄" : "ব্যাটারির (−) প্রান্ত"}
          </text>

          {/* Right Electrode Box */}
          <rect x={272} y={78} width={144} height={82} rx={12} fill="rgba(56,189,248,0.12)" stroke="#38bdf8" strokeWidth={1.8} />
          <text x={344} y={102} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#7dd3fc">
            {isGalv ? "ক্যাথোড (+)" : "অ্যানোড (+)"}
          </text>
          <text x={344} y={122} textAnchor="middle" fontSize="10" fontWeight="800" fill="#bae6fd">
            {isGalv ? "বিজারণ (e⁻ গ্রহণ)" : "জারণ (e⁻ ছাড়ে)"}
          </text>
          <text x={344} y={142} textAnchor="middle" fontSize="8.8" fill="#e2e8f0">
            {isGalv ? "Cu দণ্ড · CuSO₄" : "ব্যাটারির (+) প্রান্ত"}
          </text>

          {/* Golden universal rule banner */}
          <rect x={26} y={172} width={418} height={26} rx={8} fill="rgba(251,191,36,0.14)" stroke="#fbbf24" strokeWidth={1.2} />
          <text x={235} y={189} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#fde68a">
            চিরন্তন নিয়ম: চিহ্ন বদলালেও অ্যানোডে সবসময় জারণ এবং ক্যাথোডে সবসময় বিজারণ! ✓
          </text>
        </svg>
      </div>
    </div>
  );
}
