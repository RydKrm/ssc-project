"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flame, Pause, Play } from "lucide-react";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* Continuous, Step-Free Exothermic Movie: H₂ + Cl₂ → 2HCl + Heat             */
/* (Intentionally NO step buttons, NO step dots, NO stage numbers!)           */
/* -------------------------------------------------------------------------- */

export function ExothermicContinuousAnimation() {
  const [playing, setPlaying] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (!playing) return;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });

      // Reset cleanly at start of every cycle
      tl.set(q("[data-h1]"), { x: 112, y: 78 })
        .set(q("[data-h2]"), { x: 112, y: 138 })
        .set(q("[data-cl1]"), { x: 306, y: 78 })
        .set(q("[data-cl2]"), { x: 306, y: 138 })
        .set(q("[data-old-hh]"), { opacity: 1, x: 0 })
        .set(q("[data-old-clcl]"), { opacity: 1, x: 0 })
        .set(q("[data-new-hcl]"), { opacity: 0 })
        .set(q("[data-heat-in]"), { opacity: 0 })
        .set(q("[data-heat-out]"), { opacity: 0, scale: 0.85, transformOrigin: "209px 108px" })
        .set(q("[data-glow]"), { opacity: 0 })
        .set(q("[data-ball]"), { attr: { cx: 360, cy: 76 } })
        .set(q("[data-merc]"), { attr: { y: 110, height: 34 } })

        // Gentle initial drift together
        .to(q("[data-h1]"), { x: 132, duration: 0.8, ease: "sine.inOut" })
        .to(q("[data-h2]"), { x: 132, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-old-hh]"), { x: 20, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-cl1]"), { x: 286, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-cl2]"), { x: 286, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-old-clcl]"), { x: -20, duration: 0.8, ease: "sine.inOut" }, "<")

        // Subtle energy intake as old bonds stretch & snap
        .to(q("[data-heat-in]"), { opacity: 1, duration: 0.45 })
        .to(q("[data-ball]"), { attr: { cx: 392, cy: 48 }, duration: 0.9, ease: "power2.inOut" }, "<")
        .to(q("[data-h1]"), { x: 146, y: 60, duration: 0.7, ease: "power1.out" }, "<0.2")
        .to(q("[data-h2]"), { x: 146, y: 156, duration: 0.7, ease: "power1.out" }, "<")
        .to(q("[data-cl1]"), { x: 272, y: 60, duration: 0.7, ease: "power1.out" }, "<")
        .to(q("[data-cl2]"), { x: 272, y: 156, duration: 0.7, ease: "power1.out" }, "<")
        .to(q("[data-old-hh]"), { opacity: 0, duration: 0.45 }, "<0.2")
        .to(q("[data-old-clcl]"), { opacity: 0, duration: 0.45 }, "<")
        .to(q("[data-heat-in]"), { opacity: 0, duration: 0.35 })

        // Strong new H-Cl bonds snap together -> HUGE warm heat wave bursts outward!
        .to(q("[data-h1]"), { x: 184, y: 82, duration: 0.65, ease: "back.out(1.2)" })
        .to(q("[data-cl1]"), { x: 234, y: 82, duration: 0.65, ease: "back.out(1.2)" }, "<")
        .to(q("[data-h2]"), { x: 184, y: 136, duration: 0.65, ease: "back.out(1.2)" }, "<")
        .to(q("[data-cl2]"), { x: 234, y: 136, duration: 0.65, ease: "back.out(1.2)" }, "<")
        .to(q("[data-new-hcl]"), { opacity: 1, duration: 0.35 }, "<0.35")
        .to(q("[data-ball]"), { attr: { cx: 432, cy: 146 }, duration: 0.75, ease: "power2.in" }, "<")
        .to(q("[data-glow]"), { opacity: 0.95, duration: 0.55 }, "<")
        .to(q("[data-heat-out]"), { opacity: 1, scale: 1.06, duration: 0.6, ease: "power2.out" }, "<")
        .to(q("[data-merc]"), { attr: { y: 54, height: 90 }, duration: 0.9, ease: "power2.out" }, "<0.1")

        // Pulse heat waves briefly before resetting smoothly
        .to(q("[data-heat-out]"), { opacity: 0.45, scale: 1.12, duration: 0.55, yoyo: true, repeat: 2, ease: "sine.inOut" })
        .to(q("[data-glow]"), { opacity: 0.25, duration: 0.6 });
    },
    { scope: svgRef, dependencies: [playing], revertOnUpdate: true }
  );

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-orange-300">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            তাপোৎপাদী বিক্রিয়ার জীবন্ত দৃশ্য · H₂ + Cl₂ → 2HCl + তাপ
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            মনোযোগ দিয়ে দেখো — বন্ধন ভাঙা ও নতুন বন্ধন গড়ার সময় তাপ কীভাবে বাইরে ছড়িয়ে পড়ে!
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-400/70 bg-orange-500/20 px-2.5 py-1.5 text-[11px] font-bold text-orange-100 hover:bg-orange-500/30"
        >
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
          {playing ? "বিরতি" : "চালাও"}
        </button>
      </div>

      <div className="p-3 sm:p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 212"
          className="mx-auto w-full max-w-[520px]"
          role="img"
          aria-label="H₂ ও Cl₂ বিক্রিয়ায় পুরোনো বন্ধন ভেঙে নতুন HCl বন্ধন গড়ে তাপ মুক্ত হওয়ার অ্যানিমেশন"
        >
          <defs>
            <radialGradient id="exoMovieGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(249,115,22,0.48)" />
              <stop offset="65%" stopColor="rgba(239,68,68,0.16)" />
              <stop offset="100%" stopColor="rgba(239,68,68,0)" />
            </radialGradient>
          </defs>

          {/* Left chamber: reaction */}
          <rect x={18} y={24} width={286} height={164} rx={16} fill="rgba(15,23,42,0.9)" stroke="#334155" strokeWidth={2} />
          <circle data-glow cx={209} cy={108} r={96} fill="url(#exoMovieGlow)" style={{ opacity: 0 }} />

          {/* Small subtle intake waves */}
          <g data-heat-in style={{ opacity: 0 }}>
            <path d="M52 108 L82 108" stroke="#38bdf8" strokeWidth={2.5} strokeDasharray="3 2" />
            <polygon points="88,108 79,103 79,113" fill="#38bdf8" />
            <path d="M161 46 L161 70" stroke="#38bdf8" strokeWidth={2.5} strokeDasharray="3 2" />
            <polygon points="161,76 156,67 166,67" fill="#38bdf8" />
            <text x={161} y={38} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7dd3fc">
              + অল্প শক্তি শোষিত
            </text>
          </g>

          {/* Outward radiating heat waves */}
          <g data-heat-out style={{ opacity: 0 }}>
            <path d="M126 60 L96 36" stroke="#fb923c" strokeWidth={3} strokeLinecap="round" />
            <polygon points="90,32 101,35 94,43" fill="#fb923c" />
            <path d="M270 60 L294 38" stroke="#f97316" strokeWidth={3} strokeLinecap="round" />
            <polygon points="299,33 296,44 288,37" fill="#f97316" />
            <path d="M126 154 L96 176" stroke="#fb923c" strokeWidth={3} strokeLinecap="round" />
            <polygon points="90,180 94,170 101,177" fill="#fb923c" />
            <path d="M270 154 L294 176" stroke="#ef4444" strokeWidth={3} strokeLinecap="round" />
            <polygon points="299,180 288,177 296,170" fill="#ef4444" />
            <text x={161} y={180} textAnchor="middle" fontSize="10" fontWeight="900" fill="#fdba74">
              প্রচুর তাপ মুক্ত (−186 kJ)!
            </text>
          </g>

          {/* Old bonds */}
          <line data-old-hh x1={112} y1={78} x2={112} y2={138} stroke="#38bdf8" strokeWidth={4} />
          <line data-old-clcl x1={306} y1={78} x2={306} y2={138} stroke="#34d399" strokeWidth={4} />

          {/* New strong H-Cl bonds */}
          <g data-new-hcl style={{ opacity: 0 }}>
            <line x1={184} y1={82} x2={234} y2={82} stroke="#fde047" strokeWidth={5} />
            <line x1={184} y1={136} x2={234} y2={136} stroke="#fde047" strokeWidth={5} />
          </g>

          {/* Atoms */}
          <g data-h1 transform="translate(112, 78)">
            <circle cx={0} cy={0} r={14} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">
              H
            </text>
          </g>
          <g data-h2 transform="translate(112, 138)">
            <circle cx={0} cy={0} r={14} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.6} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">
              H
            </text>
          </g>
          <g data-cl1 transform="translate(306, 78)">
            <circle cx={0} cy={0} r={19} fill="#34d399" stroke="#ecfdf5" strokeWidth={1.8} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#064e3b">
              Cl
            </text>
          </g>
          <g data-cl2 transform="translate(306, 138)">
            <circle cx={0} cy={0} r={19} fill="#34d399" stroke="#ecfdf5" strokeWidth={1.8} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#064e3b">
              Cl
            </text>
          </g>

          {/* Mini Thermometer */}
          <rect x={315} y={46} width={14} height={98} rx={7} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.6} />
          <circle cx={322} cy={150} r={11} fill="#ef4444" stroke="#fecaca" strokeWidth={1.4} />
          <rect data-merc x={318.5} y={110} width={7} height={34} rx={3.5} fill="#f97316" />
          <text x={322} y={176} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fdba74">
            তাপ ↑
          </text>

          {/* Mini Energy Curve */}
          <rect x={342} y={24} width={112} height={164} rx={12} fill="rgba(15,23,42,0.86)" stroke="#334155" strokeWidth={1.5} />
          <text x={398} y={40} textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#cbd5e1">
            স্থিতিশক্তি (H)
          </text>
          <path d="M350 76 L372 76 C380 76, 384 48, 392 48 C402 48, 408 146, 418 146 L446 146" fill="none" stroke="#fb923c" strokeWidth={2.6} strokeLinecap="round" />
          <circle data-ball cx={360} cy={76} r={5.5} fill="#fde047" stroke="#fffbeb" strokeWidth={1.5} />
          <text x={398} y={172} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fdba74">
            ΔH &lt; 0
          </text>
        </svg>
      </div>
    </div>
  );
}
