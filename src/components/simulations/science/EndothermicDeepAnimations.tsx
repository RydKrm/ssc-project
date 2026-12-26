"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, Snowflake } from "lucide-react";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* Continuous, Step-Free Endothermic Movie: N₂ + O₂ ⇌ 2NO (Heat Absorbed!)    */
/* (Intentionally NO step buttons, NO step dots, NO stage numbers!)           */
/* -------------------------------------------------------------------------- */

export function EndothermicContinuousAnimation() {
  const [playing, setPlaying] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (!playing) return;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });

      tl.set(q("[data-n1]"), { x: 108, y: 78 })
        .set(q("[data-n2]"), { x: 108, y: 138 })
        .set(q("[data-o1]"), { x: 304, y: 78 })
        .set(q("[data-o2]"), { x: 304, y: 138 })
        .set(q("[data-old-nn]"), { opacity: 1, x: 0 })
        .set(q("[data-old-oo]"), { opacity: 1, x: 0 })
        .set(q("[data-new-no]"), { opacity: 0 })
        .set(q("[data-heat-in]"), { opacity: 0, scale: 1.08, transformOrigin: "206px 108px" })
        .set(q("[data-small-out]"), { opacity: 0 })
        .set(q("[data-glow]"), { opacity: 0 })
        .set(q("[data-ball]"), { attr: { cx: 360, cy: 146 } })
        .set(q("[data-meter]"), { attr: { y: 112, height: 32 } })

        // Gentle drift inward with bonds glued to atoms
        .to(q("[data-n1]"), { x: 130, duration: 0.8, ease: "sine.inOut" })
        .to(q("[data-n2]"), { x: 130, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-old-nn]"), { x: 22, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-o1]"), { x: 282, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-o2]"), { x: 282, duration: 0.8, ease: "sine.inOut" }, "<")
        .to(q("[data-old-oo]"), { x: -22, duration: 0.8, ease: "sine.inOut" }, "<")

        // HUGE heat absorption pulls energy inward to snap triple N≡N and double O=O bonds!
        .to(q("[data-glow]"), { opacity: 0.9, duration: 0.55 })
        .to(q("[data-heat-in]"), { opacity: 1, scale: 0.96, duration: 0.65, ease: "power2.in" }, "<")
        .to(q("[data-meter]"), { attr: { y: 48, height: 96 }, duration: 0.95, ease: "power2.out" }, "<")
        .to(q("[data-ball]"), { attr: { cx: 392, cy: 48 }, duration: 1.0, ease: "power2.inOut" }, "<")
        .to(q("[data-n1]"), { x: 146, y: 60, duration: 0.7, ease: "power1.out" }, "<0.25")
        .to(q("[data-n2]"), { x: 146, y: 156, duration: 0.7, ease: "power1.out" }, "<")
        .to(q("[data-o1]"), { x: 268, y: 60, duration: 0.7, ease: "power1.out" }, "<")
        .to(q("[data-o2]"), { x: 268, y: 156, duration: 0.7, ease: "power1.out" }, "<")
        .to(q("[data-old-nn]"), { opacity: 0, duration: 0.45 }, "<0.2")
        .to(q("[data-old-oo]"), { opacity: 0, duration: 0.45 }, "<")

        // New NO bonds form — ball settles HIGH at E₂ (returns LESS heat than absorbed!)
        .to(q("[data-n1]"), { x: 182, y: 82, duration: 0.65, ease: "back.out(1.2)" })
        .to(q("[data-o1]"), { x: 230, y: 82, duration: 0.65, ease: "back.out(1.2)" }, "<")
        .to(q("[data-n2]"), { x: 182, y: 136, duration: 0.65, ease: "back.out(1.2)" }, "<")
        .to(q("[data-o2]"), { x: 230, y: 136, duration: 0.65, ease: "back.out(1.2)" }, "<")
        .to(q("[data-new-no]"), { opacity: 1, duration: 0.35 }, "<0.35")
        .to(q("[data-ball]"), { attr: { cx: 432, cy: 84 }, duration: 0.75, ease: "power2.out" }, "<")
        .to(q("[data-heat-in]"), { opacity: 0.35, duration: 0.4 }, "<")
        .to(q("[data-small-out]"), { opacity: 1, duration: 0.45 }, "<")
        .to(q("[data-glow]"), { opacity: 0.4, duration: 0.9 });
    },
    { scope: svgRef, dependencies: [playing], revertOnUpdate: true }
  );

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-cyan-300">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            তাপহারী বিক্রিয়ার জীবন্ত দৃশ্য · N₂ + O₂ ⇌ 2NO (ΔH ≈ +180 kJ)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            মনোযোগ দিয়ে দেখো — শক্ত বন্ধন ভাঙতে পরিবেশ থেকে কীভাবে প্রচুর তাপ ভেতরে টেনে নেয়!
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/70 bg-cyan-500/20 px-2.5 py-1.5 text-[11px] font-bold text-cyan-100 hover:bg-cyan-500/30"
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
          aria-label="N₂ ও O₂ বিক্রিয়ায় পরিবেশ থেকে প্রচুর তাপ শোষণ করে NO গঠনের অ্যানিমেশন"
        >
          <defs>
            <radialGradient id="endoMovieGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(56,189,248,0.38)" />
              <stop offset="65%" stopColor="rgba(14,165,233,0.14)" />
              <stop offset="100%" stopColor="rgba(14,165,233,0)" />
            </radialGradient>
          </defs>

          <rect x={18} y={24} width={286} height={164} rx={16} fill="rgba(15,23,42,0.9)" stroke="#334155" strokeWidth={2} />
          <circle data-glow cx={206} cy={108} r={96} fill="url(#endoMovieGlow)" style={{ opacity: 0 }} />

          {/* Thick INWARD cyan heat arrows */}
          <g data-heat-in style={{ opacity: 0 }}>
            <path d="M88 32 L118 58" stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" />
            <polygon points="124,63 112,60 120,51" fill="#38bdf8" />
            <path d="M294 32 L268 58" stroke="#0ea5e9" strokeWidth={3} strokeLinecap="round" />
            <polygon points="262,63 266,52 275,60" fill="#0ea5e9" />
            <path d="M88 180 L118 154" stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" />
            <polygon points="124,149 120,161 112,152" fill="#38bdf8" />
            <path d="M294 180 L268 154" stroke="#0ea5e9" strokeWidth={3} strokeLinecap="round" />
            <polygon points="262,149 274,152 266,161" fill="#0ea5e9" />
            <text x={161} y={39} textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#7dd3fc">
              প্রচুর তাপ ভেতরে শোষিত (+1443 kJ)!
            </text>
          </g>

          {/* Small amber outward return tick */}
          <g data-small-out style={{ opacity: 0 }}>
            <text x={161} y={180} textAnchor="middle" fontSize="9.6" fontWeight="800" fill="#fde68a">
              গড়নে কম ছাড়ে (−1262) · নিট +181 kJ শোষিত!
            </text>
          </g>

          {/* Old strong N≡N triple bond */}
          <g data-old-nn>
            <line x1={102} y1={78} x2={102} y2={138} stroke="#38bdf8" strokeWidth={2.5} />
            <line x1={108} y1={78} x2={108} y2={138} stroke="#38bdf8" strokeWidth={2.5} />
            <line x1={114} y1={78} x2={114} y2={138} stroke="#38bdf8" strokeWidth={2.5} />
          </g>

          {/* Old O=O double bond */}
          <g data-old-oo>
            <line x1={300} y1={78} x2={300} y2={138} stroke="#fb7185" strokeWidth={2.8} />
            <line x1={308} y1={78} x2={308} y2={138} stroke="#fb7185" strokeWidth={2.8} />
          </g>

          {/* New NO bonds */}
          <g data-new-no style={{ opacity: 0 }}>
            <line x1={182} y1={78} x2={230} y2={78} stroke="#fde047" strokeWidth={3.2} />
            <line x1={182} y1={86} x2={230} y2={86} stroke="#fde047" strokeWidth={3.2} />
            <line x1={182} y1={132} x2={230} y2={132} stroke="#fde047" strokeWidth={3.2} />
            <line x1={182} y1={140} x2={230} y2={140} stroke="#fde047" strokeWidth={3.2} />
          </g>

          {/* Atoms */}
          <g data-n1 transform="translate(108, 78)">
            <circle cx={0} cy={0} r={16} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.8} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">
              N
            </text>
          </g>
          <g data-n2 transform="translate(108, 138)">
            <circle cx={0} cy={0} r={16} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={1.8} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#082f49">
              N
            </text>
          </g>
          <g data-o1 transform="translate(304, 78)">
            <circle cx={0} cy={0} r={16} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.8} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#4c0519">
              O
            </text>
          </g>
          <g data-o2 transform="translate(304, 138)">
            <circle cx={0} cy={0} r={16} fill="#fb7185" stroke="#fff1f2" strokeWidth={1.8} />
            <text x={0} y={4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#4c0519">
              O
            </text>
          </g>

          {/* Heat Intake Meter */}
          <rect x={315} y={46} width={14} height={98} rx={7} fill="#0f172a" stroke="#94a3b8" strokeWidth={1.6} />
          <circle cx={322} cy={150} r={11} fill="#0284c7" stroke="#bae6fd" strokeWidth={1.4} />
          <rect data-meter x={318.5} y={112} width={7} height={32} rx={3.5} fill="#38bdf8" />
          <text x={322} y={176} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#7dd3fc">
            শোষণ ↑
          </text>

          {/* Mini Energy Curve (Low -> Peak -> High) */}
          <rect x={342} y={24} width={112} height={164} rx={12} fill="rgba(15,23,42,0.86)" stroke="#334155" strokeWidth={1.5} />
          <text x={398} y={40} textAnchor="middle" fontSize="8.4" fontWeight="700" fill="#cbd5e1">
            স্থিতিশক্তি (H)
          </text>
          <path d="M350 146 L372 146 C380 146, 384 48, 392 48 C402 48, 408 84, 418 84 L446 84" fill="none" stroke="#38bdf8" strokeWidth={2.6} strokeLinecap="round" />
          <circle data-ball cx={360} cy={146} r={5.5} fill="#fde047" stroke="#fffbeb" strokeWidth={1.5} />
          <text x={398} y={172} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#7dd3fc">
            ΔH &gt; 0
          </text>
        </svg>
      </div>
    </div>
  );
}
