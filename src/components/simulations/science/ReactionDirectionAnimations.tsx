"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeftRight, ArrowRight, Lock, Pause, Play, RotateCcw, Unlock } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/* -------------------------------------------------------------------------- */
/* Tiny CO₂ Molecule helper                                                   */
/* -------------------------------------------------------------------------- */

function Co2Dot({ label = false }: { label?: boolean }) {
  return (
    <g>
      <circle cx={-8.5} cy={0} r={4.8} fill="#fb7185" stroke="#fff1f2" strokeWidth={0.8} />
      <circle cx={8.5} cy={0} r={4.8} fill="#fb7185" stroke="#fff1f2" strokeWidth={0.8} />
      <circle cx={0} cy={0} r={5.4} fill="#334155" stroke="#e2e8f0" strokeWidth={1.1} />
      {label && (
        <text x={0} y={-9} textAnchor="middle" fontSize="8" fontWeight="700" fill="#fda4af">
          CO₂
        </text>
      )}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Irreversible Reaction Animation (Open Flask: CaCO₃ → CaO + CO₂↑)       */
/* -------------------------------------------------------------------------- */

export function IrreversibleReactionAnimation() {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(25);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return Math.min(100, prev + 2);
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [playing]);

  const isDone = progress >= 100;

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);
      const active = playing && !isDone;

      // Flame flicker
      gsap.to(q("[data-burner-flame]"), {
        scaleY: active ? 1.18 : 0.72,
        scaleX: active ? 1.08 : 0.85,
        opacity: active ? 1 : 0.35,
        transformOrigin: "center bottom",
        duration: 0.25,
        repeat: active ? -1 : 0,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Escaping CO₂ particles rising straight out through the open mouth!
      const co2Nodes = svgRef.current.querySelectorAll<SVGGElement>("[data-escape-co2]");
      co2Nodes.forEach((node, idx) => {
        gsap.killTweensOf(node);
        const startX = 166 + (idx % 5) * 26;
        const startY = 178 - (idx % 2) * 8;
        const driftX = startX + (idx % 2 === 0 ? 48 : -44) + (idx - 2) * 8;

        if (!active) {
          gsap.set(node, { x: startX, y: startY, opacity: 0 });
          return;
        }

        const tl = gsap.timeline({ repeat: -1, delay: idx * 0.48 });
        tl.fromTo(
          node,
          { x: startX, y: startY, opacity: 0, scale: 0.75 },
          { x: startX + (idx % 2 === 0 ? 6 : -6), y: 92, opacity: 1, scale: 1, duration: 1.15, ease: "power1.in" }
        ).to(node, {
          x: driftX,
          y: 12,
          opacity: 0,
          scale: 0.9,
          duration: 1.25,
          ease: "power1.out",
        });
      });
    },
    { scope: svgRef, dependencies: [playing, isDone], revertOnUpdate: true }
  );

  const caco3Left = Math.max(0, 100 - progress);
  const caoMade = progress;

  const handleReset = () => {
    setProgress(0);
    setPlaying(true);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-rose-300">
            <Unlock className="h-3 w-3" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৩ · একমুখী বিক্রিয়া (Irreversible Reaction)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            খোলা পাত্রে চুনাপাথর উত্তপ্ত করা: <span className="font-mono text-rose-200">CaCO₃(s) → CaO(s) + CO₂(g)↑</span>
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (progress >= 100) {
                handleReset();
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-rose-400/70 bg-rose-500/20 px-2.5 py-1.5 text-[11px] font-bold text-rose-100 transition-colors hover:bg-rose-500/30"
          >
            {playing && progress < 100 ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" /> বিরতি
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" /> {progress >= 100 ? "আবার চালাও" : "চালাও"}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] font-bold text-slate-300 hover:border-slate-500"
            aria-label="রিসেট করো"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid items-center gap-4 p-4 md:grid-cols-[1.35fr_1fr]">
        <svg
          ref={svgRef}
          viewBox="0 0 460 246"
          className="mx-auto w-full max-w-[460px]"
          role="img"
          aria-label="খোলা পাত্রে CO₂ গ্যাস বেরিয়ে যাওয়ায় একমুখী বিক্রিয়া"
        >
          {/* Open air zone label */}
          <text x={225} y={18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fda4af">
            খোলা পরিবেশ: CO₂ গ্যাস উড়ে বেরিয়ে যাচ্ছে!
          </text>

          {/* Open beaker (NO lid!) */}
          <path
            d="M144 82 L144 198 Q144 206 154 206 L296 206 Q306 206 306 198 L306 82"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#94a3b8"
            strokeWidth={3}
            strokeLinecap="round"
          />
          {/* Lip rim */}
          <line x1={134} y1={82} x2={150} y2={82} stroke="#cbd5e1" strokeWidth={3} strokeLinecap="round" />
          <line x1={300} y1={82} x2={316} y2={82} stroke="#cbd5e1" strokeWidth={3} strokeLinecap="round" />

          {/* Open mouth callout */}
          <text x={68} y={84} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#fbbf24">
            খোলা মুখ
          </text>
          <text x={68} y={96} textAnchor="middle" fontSize="8.8" fill="#cbd5e1">
            (ঢাকনা নেই!)
          </text>
          <line x1={102} y1={84} x2={132} y2={84} stroke="#fbbf24" strokeWidth={1.3} strokeDasharray="3 2" />

          {/* Solid chunks: CaCO₃ shrinks, CaO grows */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const threshold = i * 16;
            const isConverted = progress > threshold + 12;
            const cx = 166 + (i % 6) * 24;
            const cy = 192 - (i % 2) * 10;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={10.5}
                fill={isConverted ? "#fbbf24" : "#f1f5f9"}
                stroke={isConverted ? "#fef3c7" : "#94a3b8"}
                strokeWidth={1.3}
                style={{ transition: "fill 450ms ease, stroke 450ms ease" }}
              />
            );
          })}

          {/* Legend under chunks inside bottom */}
          <text x={225} y={171} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#e2e8f0">
            {progress >= 100 ? "সব CaCO₃ শেষ → শুধু CaO পড়ে আছে" : "সাদা: CaCO₃  ·  হলুদ: CaO"}
          </text>

          {/* Escaping CO₂ molecules */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} data-escape-co2={i} transform="translate(225, 168)" style={{ opacity: 0 }}>
              <Co2Dot label={i === 0} />
            </g>
          ))}

          {/* Crossed-out return arrow on right side */}
          <g transform="translate(332, 86)">
            <path
              d="M16 -24 C56 -22 68 38 14 68"
              fill="none"
              stroke="rgba(251, 113, 133, 0.7)"
              strokeWidth={2}
              strokeDasharray="4 4"
            />
            <polygon points="10,70 19,60 22,72" fill="rgba(251, 113, 133, 0.7)" />
            <circle cx={48} cy={22} r={12} fill="#4c0519" stroke="#fb7185" strokeWidth={1.8} />
            <text x={48} y={26.5} textAnchor="middle" fontSize="13" fontWeight="900" fill="#fda4af">
              ✕
            </text>
            <text x={52} y={50} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fda4af">
              ফিরতে পারে না!
            </text>
          </g>

          {/* Burner flame */}
          <g data-burner-flame transform="translate(225, 228)">
            <path d="M-24 0 Q0 -26 24 0 Z" fill="rgba(249, 115, 22, 0.72)" />
            <path d="M-12 0 Q0 -16 12 0 Z" fill="rgba(254, 240, 138, 0.9)" />
          </g>
          <rect x={182} y={228} width={86} height={7} rx={3.5} fill="#475569" />
          <text x={225} y={244} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fdba74">
            তাপ প্রয়োগ (Δ)
          </text>
        </svg>

        {/* Live Counters & Explanation */}
        <div className="space-y-2.5 text-xs">
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3">
            <div className="flex items-center gap-1.5 font-mono text-sm font-extrabold text-rose-200">
              <span>CaCO₃</span>
              <ArrowRight className="h-4 w-4 text-rose-400" aria-hidden="true" />
              <span>CaO + CO₂↑</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
              একটি তীর (<strong className="text-rose-300">→</strong>) মানে বিক্রিয়াটি <strong>শুধু সামনের দিকে</strong> চলে!
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-slate-300">অবশিষ্ট CaCO₃ (বিক্রিয়ক)</span>
                <span className="font-bold text-slate-100">{toBanglaDigits(caco3Left)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-slate-200 transition-all duration-200" style={{ width: `${caco3Left}%` }} />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-amber-200">উৎপন্ন CaO (পাত্রে জমা)</span>
                <span className="font-bold text-amber-300">{toBanglaDigits(caoMade)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-amber-400 transition-all duration-200" style={{ width: `${caoMade}%` }} />
              </div>
            </div>
          </div>

          <p className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-[11px] leading-relaxed text-slate-300">
            <strong className="text-rose-300">কেন একমুখী?</strong> পাত্রের মুখ <strong>খোলা</strong> থাকায় উৎপন্ন গ্যাসীয় <strong className="text-slate-100">CO₂</strong> বাতাসে উড়ে চলে যায়। ফলে সেটি আর <strong className="text-slate-100">CaO</strong>-এর সাথে মিলে উল্টো বিক্রিয়া ঘটাতে পারে না!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Reversible Reaction Animation (Closed Flask: CaCO₃ ⇌ CaO + CO₂)        */
/* -------------------------------------------------------------------------- */

export function ReversibleReactionAnimation() {
  const [playing, setPlaying] = useState(true);
  const [phasePct, setPhasePct] = useState(40);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPhasePct((prev) => (prev >= 100 ? 100 : Math.min(100, prev + 2)));
    }, 180);
    return () => window.clearInterval(timer);
  }, [playing]);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      // Gentle steady burner glow
      gsap.to(q("[data-rev-flame]"), {
        scaleY: playing ? 1.15 : 0.72,
        opacity: playing ? 0.95 : 0.35,
        transformOrigin: "center bottom",
        duration: 0.28,
        repeat: playing ? -1 : 0,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Lid bounce flash
      if (playing) {
        gsap.fromTo(
          q("[data-lid-ripple]"),
          { scaleX: 0.4, opacity: 0.85, transformOrigin: "center center" },
          { scaleX: 1.25, opacity: 0, duration: 0.85, repeat: -1, ease: "power2.out" }
        );
      }

      // 6 CO₂ molecules bouncing between bottom solid & closed lid continuously!
      const bouncing = svgRef.current.querySelectorAll<SVGGElement>("[data-bounce-co2]");
      bouncing.forEach((node, idx) => {
        gsap.killTweensOf(node);
        const startX = 166 + (idx % 6) * 24;
        const topX = 164 + ((idx * 37) % 122);
        const downX = 168 + ((idx * 29) % 118);

        if (!playing) {
          gsap.set(node, { x: startX, y: 122 + (idx % 3) * 14, opacity: 1 });
          return;
        }

        const tl = gsap.timeline({ repeat: -1, delay: idx * 0.36 });
        // Forward trip UP toward stopper
        tl.fromTo(
          node,
          { x: startX, y: 174, opacity: 1 },
          { x: topX, y: 92, duration: 1.05 + (idx % 3) * 0.14, ease: "power1.out" }
        )
          // Bounce off closed stopper BACK down to recombine with CaO!
          .to(node, {
            x: downX,
            y: 176,
            duration: 1.05 + (idx % 2) * 0.18,
            ease: "power1.in",
          });
      });
    },
    { scope: svgRef, dependencies: [playing], revertOnUpdate: true }
  );

  // Rates smoothly converge to 50% / 50% at equilibrium!
  const forwardRate = Math.round(90 - (phasePct / 100) * 40);
  const reverseRate = Math.round(10 + (phasePct / 100) * 40);
  const isEquilibrium = phasePct >= 95;

  const handleReset = () => {
    setPhasePct(0);
    setPlaying(true);
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-emerald-300">
            <Lock className="h-3 w-3" aria-hidden="true" />
            ইন্টারেক্টিভ অ্যানিমেশন ৪ · উভমুখী বিক্রিয়া (Reversible Reaction)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            বদ্ধ পাত্রে একই বিক্রিয়া: <span className="font-mono text-emerald-200">CaCO₃(s) ⇌ CaO(s) + CO₂(g)</span>
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-400/70 bg-emerald-500/20 px-2.5 py-1.5 text-[11px] font-bold text-emerald-100 transition-colors hover:bg-emerald-500/30"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" /> বিরতি
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" /> চালাও
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-[11px] font-bold text-slate-300 hover:border-slate-500"
            aria-label="রিসেট করো"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid items-center gap-4 p-4 md:grid-cols-[1.35fr_1fr]">
        <svg
          ref={svgRef}
          viewBox="0 0 460 246"
          className="mx-auto w-full max-w-[460px]"
          role="img"
          aria-label="বদ্ধ পাত্রে CO₂ ঢাকনায় ধাক্কা খেয়ে ফিরে এসে পুনরায় CaCO₃ গঠন করছে"
        >
          <text x={225} y={18} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6ee7b7">
            বদ্ধ পাত্র: CO₂ ঢাকনায় ধাক্কা খেয়ে আবার নিচে ফিরে আসছে!
          </text>

          {/* Sealed container */}
          <path
            d="M144 80 L144 198 Q144 206 154 206 L296 206 Q306 206 306 198 L306 80 Z"
            fill="rgba(15, 23, 42, 0.85)"
            stroke="#34d399"
            strokeWidth={2.8}
          />

          {/* Tight sealed stopper / lid */}
          <rect x={140} y={62} width={170} height={18} rx={5} fill="#059669" stroke="#a7f3d0" strokeWidth={1.6} />
          <text x={225} y={74.5} textAnchor="middle" fontSize="9.3" fontWeight="800" fill="#ecfdf5">
            বদ্ধ ঢাকনা (গ্যাস আটকা!)
          </text>

          {/* Bounce ripple inside top lid */}
          <ellipse
            data-lid-ripple
            cx={225}
            cy={84}
            rx={56}
            ry={4}
            fill="rgba(52, 211, 153, 0.45)"
            style={{ opacity: 0 }}
          />

          {/* Left callout: Forward reaction */}
          <g transform="translate(52, 102)">
            <text x={0} y={0} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fbbf24">
              সম্মুখ (→)
            </text>
            <line x1={26} y1={52} x2={26} y2={12} stroke="#fbbf24" strokeWidth={2.4} markerEnd="none" />
            <polygon points="26,5 20,16 32,16" fill="#fbbf24" />
            <text x={0} y={68} textAnchor="middle" fontSize="8.3" fill="#fde68a">
              CaCO₃ ভেঙে
            </text>
            <text x={0} y={80} textAnchor="middle" fontSize="8.3" fill="#fde68a">
              CaO + CO₂ হয়
            </text>
          </g>

          {/* Right callout: Reverse reaction */}
          <g transform="translate(382, 102)">
            <text x={0} y={0} textAnchor="middle" fontSize="9" fontWeight="800" fill="#38bdf8">
              পশ্চাৎ (←)
            </text>
            <line x1={-32} y1={10} x2={-32} y2={50} stroke="#38bdf8" strokeWidth={2.4} />
            <polygon points="-32,58 -38,47 -26,47" fill="#38bdf8" />
            <text x={0} y={68} textAnchor="middle" fontSize="8.3" fill="#bae6fd">
              CaO ও CO₂ জুড়ে
            </text>
            <text x={0} y={80} textAnchor="middle" fontSize="8.3" fill="#bae6fd">
              আবার CaCO₃ হয়!
            </text>
          </g>

          {/* Coexisting CaCO₃ + CaO solids at bottom */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const isCaO = i % 2 === 1;
            const cx = 166 + i * 24;
            const cy = 192 - (i % 2) * 10;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={10.5}
                fill={isCaO ? "#fbbf24" : "#f1f5f9"}
                stroke={isCaO ? "#fef3c7" : "#94a3b8"}
                strokeWidth={1.3}
              />
            );
          })}
          <text x={225} y={171} textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#6ee7b7">
            CaCO₃, CaO ও CO₂ — তিনটিই সবসময় আছে!
          </text>

          {/* Bouncing CO₂ molecules */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} data-bounce-co2={i} transform={`translate(${168 + i * 22}, 136)`}>
              <Co2Dot label={i === 2} />
            </g>
          ))}

          {/* Burner glow */}
          <g data-rev-flame transform="translate(225, 228)">
            <path d="M-24 0 Q0 -24 24 0 Z" fill="rgba(249, 115, 22, 0.65)" />
            <path d="M-12 0 Q0 -14 12 0 Z" fill="rgba(254, 240, 138, 0.85)" />
          </g>
          <rect x={182} y={228} width={86} height={7} rx={3.5} fill="#475569" />
          <text x={225} y={244} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fdba74">
            তাপ প্রয়োগ (বদ্ধ অবস্থা)
          </text>
        </svg>

        {/* Rate Bars & Explanation */}
        <div className="space-y-2.5 text-xs">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
            <div className="flex items-center gap-1.5 font-mono text-sm font-extrabold text-emerald-200">
              <span>CaCO₃</span>
              <ArrowLeftRight className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              <span>CaO + CO₂</span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
              দুইমুখী অর্ধ-তীর (<strong className="text-emerald-300">⇌</strong>) মানে <strong>সম্মুখ ও পশ্চাৎ — দুই দিকের বিক্রিয়াই একসাথে চলছে!</strong>
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3">
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="font-bold text-slate-300">অবস্থা:</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-bold",
                  isEquilibrium ? "bg-emerald-500/20 text-emerald-200" : "bg-amber-500/20 text-amber-200"
                )}
              >
                {isEquilibrium ? "সাম্যাবস্থা! (দুই বেগ সমান)" : "পশ্চাৎ বিক্রিয়া বাড়ছে..."}
              </span>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-amber-200">সম্মুখ বিক্রিয়ার বেগ (→)</span>
                <span className="font-bold text-amber-300">{toBanglaDigits(forwardRate)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-amber-400 transition-all duration-200" style={{ width: `${forwardRate}%` }} />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[10.5px]">
                <span className="text-sky-200">পশ্চাৎ বিক্রিয়ার বেগ (←)</span>
                <span className="font-bold text-sky-300">{toBanglaDigits(reverseRate)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-sky-400 transition-all duration-200" style={{ width: `${reverseRate}%` }} />
              </div>
            </div>
          </div>

          <p className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-[11px] leading-relaxed text-slate-300">
            <strong className="text-emerald-300">কেন উভমুখী?</strong> পাত্রটি <strong>বদ্ধ</strong> থাকায় <strong className="text-slate-100">CO₂</strong> বের হতে পারে না — বরং ঢাকনায় ধাক্কা খেয়ে ফিরে এসে <strong className="text-slate-100">CaO</strong>-এর সাথে মিলে আবার <strong className="text-slate-100">CaCO₃</strong> বানায়! বিক্রিয়া কিন্তু থেমে যায় না — কেবল দুই দিকের বেগ সমান হয়ে যায়।
          </p>
        </div>
      </div>
    </div>
  );
}
