"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Flame, GitMerge, Repeat2, RotateCcw, Scissors } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type RxnType = "addition" | "decomposition" | "displacement" | "combustion";

interface TypeMeta {
  id: RxnType;
  badge: string;
  title: string;
  equation: string;
  pattern: string;
  oxLine: string;
  redLine: string;
  note: string;
  accentText: string;
  accentBorder: string;
  accentBg: string;
}

const META: Record<RxnType, TypeMeta> = {
  addition: {
    id: "addition",
    badge: "ইন্টারেক্টিভ অ্যানিমেশন · সংযোজন বিক্রিয়া (Addition)",
    title: "দুটি পদার্থ জুড়ে একটি নতুন যৌগ তৈরি!",
    equation: "2FeCl₂ + Cl₂ → 2FeCl₃",
    pattern: "A + B → AB",
    oxLine: "Fe: +2 → +3 (জারণ · বেড়েছে!)",
    redLine: "Cl₂: 0 → −1 (বিজারণ · কমেছে!)",
    note: "যৌগ + মৌল মিলে নতুন যৌগ — তাই এটি সংযোজন (কিন্তু সংশ্লেষণ নয়)।",
    accentText: "text-emerald-300",
    accentBorder: "border-emerald-400",
    accentBg: "bg-emerald-500/20 text-emerald-100",
  },
  decomposition: {
    id: "decomposition",
    badge: "ইন্টারেক্টিভ অ্যানিমেশন · বিয়োজন বিক্রিয়া (Decomposition)",
    title: "একটি যৌগ ভেঙে একাধিক পদার্থে পরিণত হয়!",
    equation: "PCl₅ → PCl₃ + Cl₂",
    pattern: "AB → A + B",
    oxLine: "২টি Cl: −1 → 0 (জারণ · বেড়েছে!)",
    redLine: "P: +5 → +3 (বিজারণ · কমেছে!)",
    note: "তাপ দিলে PCl₅ ভাঙে — রেডক্স বিয়োজন! (মনে রেখো: CaCO₃ → CaO + CO₂ নন-রেডক্স বিয়োজন)।",
    accentText: "text-sky-300",
    accentBorder: "border-sky-400",
    accentBg: "bg-sky-500/20 text-sky-100",
  },
  displacement: {
    id: "displacement",
    badge: "ইন্টারেক্টিভ অ্যানিমেশন · প্রতিস্থাপন বিক্রিয়া (Displacement)",
    title: "বেশি সক্রিয় মৌল কম সক্রিয়টিকে সরিয়ে জায়গা নেয়!",
    equation: "Zn + H₂SO₄ → ZnSO₄ + H₂↑",
    pattern: "A + BC → AC + B",
    oxLine: "Zn: 0 → +2 (জারণ · বেড়েছে!)",
    redLine: "H⁺: +1 → 0 (বিজারণ · কমেছে!)",
    note: "সক্রিয় ধাতু Zn, হাইড্রোজেনকে (H₂) সরিয়ে SO₄²⁻-এর সাথে জুড়ে গেছে!",
    accentText: "text-violet-300",
    accentBorder: "border-violet-400",
    accentBg: "bg-violet-500/20 text-violet-100",
  },
  combustion: {
    id: "combustion",
    badge: "ইন্টারেক্টিভ অ্যানিমেশন · দহন বিক্রিয়া (Combustion)",
    title: "অক্সিজেনের (O₂) সাথে বিক্রিয়ায় তাপ ও আলো উৎপন্ন!",
    equation: "C + O₂ → CO₂ + তাপ ও আলো",
    pattern: "মৌল/যৌগ + O₂ → অক্সাইড + তাপ",
    oxLine: "C: 0 → +4 (জারণ · বেড়েছে!)",
    redLine: "O₂: 0 → −2 (বিজারণ · কমেছে!)",
    note: "কার্বন ও অক্সিজেন জুড়ে CO₂ হয় ও প্রচুর তাপ-আলো বের হয় — এটিও একটি রেডক্স বিক্রিয়া!",
    accentText: "text-orange-300",
    accentBorder: "border-orange-400",
    accentBg: "bg-orange-500/20 text-orange-100",
  },
};

function SingleRedoxTypeCard({ type }: { type: RxnType }) {
  const [reacted, setReacted] = useState(true);
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!svgRef.current) return;
      const q = gsap.utils.selector(svgRef.current);

      if (type === "addition") {
        gsap.to(q("[data-add-a]"), { x: reacted ? 56 : 0, duration: 0.7, ease: "power2.inOut" });
        gsap.to(q("[data-add-b]"), { x: reacted ? -56 : 0, duration: 0.7, ease: "power2.inOut" });
        gsap.to(q("[data-add-bond]"), { opacity: reacted ? 1 : 0, duration: 0.4, delay: reacted ? 0.35 : 0 });
      } else if (type === "decomposition") {
        gsap.to(q("[data-dec-a]"), { x: reacted ? -64 : 0, duration: 0.7, ease: "power2.inOut" });
        gsap.to(q("[data-dec-b]"), { x: reacted ? 64 : 0, duration: 0.7, ease: "power2.inOut" });
        gsap.to(q("[data-dec-bond]"), { opacity: reacted ? 0 : 1, duration: 0.35 });
        gsap.to(q("[data-dec-heat]"), { opacity: reacted ? 1 : 0.25, duration: 0.4 });
      } else if (type === "displacement") {
        gsap.to(q("[data-dis-zn]"), { x: reacted ? 76 : 0, duration: 0.75, ease: "power2.inOut" });
        gsap.to(q("[data-dis-h2]"), { x: reacted ? 88 : 0, y: reacted ? -20 : 0, duration: 0.75, ease: "power2.out" });
      } else {
        gsap.to(q("[data-com-c]"), { x: reacted ? 54 : 0, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-com-o]"), { x: reacted ? -54 : 0, duration: 0.65, ease: "power2.inOut" });
        gsap.to(q("[data-com-glow]"), { opacity: reacted ? 1 : 0, duration: 0.5 });
      }
    },
    { scope: svgRef, dependencies: [type, reacted], revertOnUpdate: true }
  );

  const info = META[type];

  const icon =
    type === "addition" ? (
      <GitMerge className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : type === "decomposition" ? (
      <Scissors className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : type === "displacement" ? (
      <Repeat2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    ) : (
      <Flame className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    );

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className={cn("inline-flex items-center gap-1 text-[10.5px] font-semibold", info.accentText)}>
            {icon}
            {info.badge}
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            {info.title} <span className="font-mono text-amber-200">({info.pattern})</span>
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setReacted((r) => !r)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-bold transition-colors",
            reacted
              ? "border-slate-600 bg-slate-800 text-slate-100 hover:bg-slate-700"
              : `${info.accentBorder} ${info.accentBg}`
          )}
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {reacted ? "আগের অবস্থায় ফেরো" : "বিক্রিয়া ঘটাও!"}
        </button>
      </div>

      <div className="p-4">
        <svg
          ref={svgRef}
          viewBox="0 0 470 198"
          className="mx-auto w-full max-w-[500px]"
          role="img"
          aria-label={info.badge}
        >
          {type === "combustion" && (
            <defs>
              <radialGradient id="combustBurstSingle" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(249,115,22,0.52)" />
                <stop offset="70%" stopColor="rgba(234,179,8,0.16)" />
                <stop offset="100%" stopColor="rgba(234,179,8,0)" />
              </radialGradient>
            </defs>
          )}

          <text x={235} y={22} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#f1f5f9">
            {info.equation}
          </text>

          {type === "addition" && (
            <>
              <rect x={44} y={40} width={382} height={106} rx={14} fill="rgba(16,185,129,0.06)" stroke="rgba(52,211,153,0.3)" strokeWidth={1.3} strokeDasharray="4 3" />
              <line data-add-bond x1={212} y1={93} x2={258} y2={93} stroke="#34d399" strokeWidth={5} style={{ opacity: 0 }} />
              <g data-add-a>
                <rect x={100} y={66} width={96} height={54} rx={12} fill="#065f46" stroke="#34d399" strokeWidth={2} />
                <text x={148} y={92} textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#ecfdf5">
                  2FeCl₂
                </text>
                <text x={148} y={109} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#a7f3d0">
                  {reacted ? "Fe = +3" : "Fe = +2"}
                </text>
              </g>
              <g data-add-b>
                <rect x={274} y={66} width={96} height={54} rx={12} fill="#0f766e" stroke="#5eead4" strokeWidth={2} />
                <text x={322} y={92} textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#f0fdfa">
                  Cl₂
                </text>
                <text x={322} y={109} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#99f6e4">
                  {reacted ? "Cl = −1" : "Cl = 0"}
                </text>
              </g>
              <text x={235} y={136} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6ee7b7">
                {reacted ? "জুড়ে তৈরি হলো ১টি নতুন যৌগ: 2FeCl₃ ✓" : "দুটি আলাদা বিক্রিয়ক (A + B)"}
              </text>
            </>
          )}

          {type === "decomposition" && (
            <>
              <rect x={44} y={40} width={382} height={106} rx={14} fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.3)" strokeWidth={1.3} strokeDasharray="4 3" />
              <text data-dec-heat x={235} y={58} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fdba74">
                ▲ তাপ (Δ) প্রয়োগে বন্ধন ভাঙছে!
              </text>
              <line data-dec-bond x1={210} y1={98} x2={260} y2={98} stroke="#fbbf24" strokeWidth={5} />
              <g data-dec-a>
                <rect x={144} y={72} width={86} height={52} rx={12} fill="#0c4a6e" stroke="#38bdf8" strokeWidth={2} />
                <text x={187} y={96} textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#e0f2fe">
                  PCl₃
                </text>
                <text x={187} y={113} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7dd3fc">
                  {reacted ? "P = +3" : "P = +5"}
                </text>
              </g>
              <g data-dec-b>
                <rect x={240} y={72} width={86} height={52} rx={12} fill="#155e75" stroke="#22d3ee" strokeWidth={2} />
                <text x={283} y={96} textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#ecfeff">
                  Cl₂
                </text>
                <text x={283} y={113} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#a5f3fc">
                  {reacted ? "Cl = 0" : "Cl = −1"}
                </text>
              </g>
              <text x={235} y={137} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#7dd3fc">
                {reacted ? "একটি PCl₅ ভেঙে ২টি পদার্থ তৈরি হলো: PCl₃ + Cl₂ ✓" : "একটি বড় যৌগ: PCl₅ (AB)"}
              </text>
            </>
          )}

          {type === "displacement" && (
            <>
              <rect x={30} y={40} width={410} height={106} rx={14} fill="rgba(167,139,250,0.06)" stroke="rgba(167,139,250,0.3)" strokeWidth={1.3} strokeDasharray="4 3" />
              <rect x={196} y={69} width={82} height={54} rx={12} fill="#312e81" stroke="#a78bfa" strokeWidth={1.8} />
              <text x={237} y={94} textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#ede9fe">
                SO₄²⁻
              </text>
              <text x={237} y={111} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#c4b5fd">
                দর্শক আয়ন
              </text>
              <g data-dis-zn>
                <circle cx={96} cy={96} r={26} fill="#94a3b8" stroke="#f8fafc" strokeWidth={2} />
                <text x={96} y={95} textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#0f172a">
                  {reacted ? "Zn²⁺" : "Zn"}
                </text>
                <text x={96} y={109} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#1e293b">
                  {reacted ? "+2" : "0"}
                </text>
              </g>
              <g data-dis-h2>
                <circle cx={302} cy={96} r={24} fill="#38bdf8" stroke="#e0f2fe" strokeWidth={2} />
                <text x={302} y={95} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#082f49">
                  {reacted ? "H₂↑" : "2H⁺"}
                </text>
                <text x={302} y={109} textAnchor="middle" fontSize="8.2" fontWeight="800" fill="#0c4a6e">
                  {reacted ? "0" : "+1"}
                </text>
              </g>
              <text x={235} y={136} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#c4b5fd">
                {reacted ? "Zn বেশি সক্রিয় → 2H⁺-কে সরিয়ে SO₄²⁻ দখল করল! ✓" : "Zn আলাদা, আর 2H⁺ রয়েছে SO₄²⁻-এর সাথে"}
              </text>
            </>
          )}

          {type === "combustion" && (
            <>
              <rect x={44} y={40} width={382} height={106} rx={14} fill="rgba(249,115,22,0.06)" stroke="rgba(251,146,60,0.3)" strokeWidth={1.3} strokeDasharray="4 3" />
              <circle data-com-glow cx={235} cy={94} r={66} fill="url(#combustBurstSingle)" style={{ opacity: 0 }} />
              <g data-com-c>
                <circle cx={142} cy={94} r={26} fill="#334155" stroke="#e2e8f0" strokeWidth={2} />
                <text x={142} y={94} textAnchor="middle" fontSize="15" fontWeight="900" fill="#f8fafc">
                  C
                </text>
                <text x={142} y={109} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#fde047">
                  {reacted ? "+4" : "0"}
                </text>
              </g>
              <g data-com-o>
                <circle cx={328} cy={94} r={26} fill="#fb7185" stroke="#fff1f2" strokeWidth={2} />
                <text x={328} y={94} textAnchor="middle" fontSize="14.5" fontWeight="900" fill="#4c0519">
                  O₂
                </text>
                <text x={328} y={109} textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#4c0519">
                  {reacted ? "−2" : "0"}
                </text>
              </g>
              {reacted && (
                <text x={235} y={62} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#fdba74">
                  🔥 প্রচুর তাপ ও আলো উৎপন্ন!
                </text>
              )}
              <text x={235} y={136} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fdba74">
                {reacted ? "C + O₂ পুড়ে তৈরি হলো CO₂ (জারণ + বিজারণ = দহন!) ✓" : "দাহ্য কার্বন (C) ও দহন-সহায়ক অক্সিজেন (O₂)"}
              </text>
            </>
          )}

          {/* Bottom Ox/Red Proof Strip */}
          <rect x={24} y={158} width={206} height={32} rx={9} fill="rgba(244,63,94,0.14)" stroke="#fb7185" strokeWidth={1.2} />
          <text x={127} y={178} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#fda4af">
            {info.oxLine}
          </text>

          <rect x={240} y={158} width={206} height={32} rx={9} fill="rgba(16,185,129,0.14)" stroke="#34d399" strokeWidth={1.2} />
          <text x={343} y={178} textAnchor="middle" fontSize="9.4" fontWeight="800" fill="#6ee7b7">
            {info.redLine}
          </text>
        </svg>

        <p className="mt-2.5 text-center text-[11px] text-slate-300">
          {info.note}
        </p>
      </div>
    </div>
  );
}

export function AdditionReactionAnimation() {
  return <SingleRedoxTypeCard type="addition" />;
}

export function DecompositionReactionAnimation() {
  return <SingleRedoxTypeCard type="decomposition" />;
}

export function DisplacementReactionAnimation() {
  return <SingleRedoxTypeCard type="displacement" />;
}

export function CombustionReactionAnimation() {
  return <SingleRedoxTypeCard type="combustion" />;
}
