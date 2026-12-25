"use client";

import { useState } from "react";
import { Droplets, Flame, Lightbulb, RotateCcw, Zap } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Low Melting & Boiling Point (Weak Intermolecular Forces)                */
/* -------------------------------------------------------------------------- */

export function CovalentMeltingPointAnimation() {
  const [temp, setTemp] = useState(-10);

  const phase = temp < 0 ? "solid" : temp < 100 ? "liquid" : "gas";

  const molecules = [
    { sx: 92, sy: 66, lx: 82, ly: 82, gx: 68, gy: 46 },
    { sx: 186, sy: 66, lx: 180, ly: 112, gx: 214, gy: 36 },
    { sx: 280, sy: 66, lx: 274, ly: 76, gx: 316, gy: 76 },
    { sx: 138, sy: 126, lx: 126, ly: 134, gx: 118, gy: 128 },
    { sx: 234, sy: 126, lx: 242, ly: 138, gx: 266, gy: 140 },
  ];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            ইন্টারেক্টিভ অ্যানিমেশন ১ · নিম্ন গলনাঙ্ক ও স্ফুটনাঙ্ক
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            তাপ দিলে কোন বন্ধন ভাঙে — অণুর ভেতরেরটা, নাকি অণুগুলোর মাঝখানেরটা?
          </h4>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/50 bg-sky-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-sky-200">
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          {toBanglaDigits(temp)}°C
        </span>
      </div>

      {/* Temperature Slider */}
      <div className="space-y-1.5 border-b border-slate-800/80 px-4 py-3">
        <div className="flex items-center justify-between text-[11px] text-slate-300">
          <span>তাপমাত্রা স্লাইডার (H₂O):</span>
          <div className="flex gap-1.5">
            {[-10, 25, 110].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTemp(preset)}
                className={cn(
                  "cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px] font-bold transition-colors",
                  temp === preset
                    ? "border-sky-400 bg-sky-500/25 text-sky-100"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
                )}
              >
                {preset}°C
              </button>
            ))}
          </div>
        </div>
        <input
          type="range"
          min={-20}
          max={120}
          step={5}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          aria-label="পানির তাপমাত্রা পরিবর্তন করুন"
          className="w-full cursor-pointer accent-sky-400"
        />
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 380 184"
          className="mx-auto w-full max-w-[400px]"
          role="img"
          aria-label="সমযোজী অণুর আন্তঃআণবিক আকর্ষণ বল ভাঙা"
        >
          {/* Weak dashed intermolecular forces visible mainly in solid/liquid */}
          {phase !== "gas" && (
            <g stroke="#38bdf8" strokeWidth={1.6} strokeDasharray="4 4" strokeOpacity={phase === "solid" ? 0.8 : 0.35}>
              <line x1={92} y1={66} x2={186} y2={66} />
              <line x1={186} y1={66} x2={280} y2={66} />
              <line x1={138} y1={126} x2={234} y2={126} />
              <line x1={92} y1={66} x2={138} y2={126} />
              <line x1={186} y1={66} x2={234} y2={126} />
            </g>
          )}

          {/* Intact covalent H₂O molecules */}
          {molecules.map((m, i) => {
            const x = phase === "solid" ? m.sx : phase === "liquid" ? m.lx : m.gx;
            const y = phase === "solid" ? m.sy : phase === "liquid" ? m.ly : m.gy;
            return (
              <g
                key={i}
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  transition: "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {/* Strong internal covalent bonds (NEVER break on boiling!) */}
                <line x1={0} y1={0} x2={-12} y2={10} stroke="#fde047" strokeWidth={2.4} />
                <line x1={0} y1={0} x2={12} y2={10} stroke="#fde047" strokeWidth={2.4} />
                <circle cx={0} cy={0} r={9} fill="#ef4444" stroke="#0f172a" strokeWidth={1.2} />
                <circle cx={-12} cy={10} r={5.5} fill="#38bdf8" stroke="#0f172a" strokeWidth={1} />
                <circle cx={12} cy={10} r={5.5} fill="#38bdf8" stroke="#0f172a" strokeWidth={1} />
              </g>
            );
          })}

          <text x={190} y={174} textAnchor="middle" fontSize="9.8" fill="#e2e8f0">
            {phase === "solid"
              ? "বরফ: ড্যাশ দেওয়া দুর্বল আন্তঃআণবিক আকর্ষণ অণুগুলোকে ধরে রেখেছে।"
              : phase === "liquid"
                ? "তরল পানি: দুর্বল আকর্ষণ আলগা হয়েছে — কিন্তু H—O বন্ধন অক্ষত!"
                : "বাষ্প: আন্তঃআণবিক বল ভেঙে গেছে — তবুও প্রতিটি H₂O অণু একদম অক্ষত!"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="font-bold text-white">গুরুত্বপূর্ণ পার্থক্য:</div>
          <p>
            • <strong className="text-amber-300">হলুদ লাইন (H—O):</strong> অণুর{" "}
            <strong>ভেতরের শক্ত সমযোজী বন্ধন</strong> — ফুটলেও এটি ভাঙে না!
          </p>
          <p>
            • <strong className="text-sky-300">নীল ড্যাশ লাইন:</strong> দুটি{" "}
            <strong>অণুর মাঝখানের দুর্বল আকর্ষণ</strong> — সামান্য তাপেই এটি ভেঙে যায়!
          </p>
          <div className="rounded-lg bg-slate-800/80 px-2.5 py-1.5 font-mono text-[10.5px] font-bold text-sky-200">
            {phase === "solid"
              ? "অবস্থা: কঠিন বরফ (<0°C)"
              : phase === "liquid"
                ? "অবস্থা: তরল পানি (0°C–99°C)"
                : "অবস্থা: গ্যাসীয় বাষ্প (≥100°C)"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Electrical Conductivity Animation                                       */
/* -------------------------------------------------------------------------- */

type CovCondState = "water" | "sugar" | "graphite";

export function CovalentConductivityAnimation() {
  const [state, setState] = useState<CovCondState>("sugar");
  const conducts = state === "graphite";

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-emerald-300">
            ইন্টারেক্টিভ অ্যানিমেশন ২ · বিদ্যুৎ পরিবাহিতা পরীক্ষা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            সাধারণ সমযোজী যৌগ বিদ্যুৎ পরিবহন করে না — তবে গ্রাফাইট করে কেন?
          </h4>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold",
            conducts
              ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50"
              : "bg-slate-800 text-slate-300"
          )}
        >
          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
          {conducts ? "বাল্ব জ্বলছে! (ব্যতিক্রম)" : "বাল্ব বন্ধ (অপরিবাহী)"}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {(
          [
            { id: "water", label: "১. বিশুদ্ধ পানি (H₂O)" },
            { id: "sugar", label: "২. চিনির দ্রবণ" },
            { id: "graphite", label: "৩. গ্রাফাইট (ব্যতিক্রম!)" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setState(item.id)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              state === item.id
                ? conducts && item.id === "graphite"
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                  : "border-white bg-white/15 text-white"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 380 204"
          className="mx-auto w-full max-w-[400px]"
          role="img"
          aria-label="সমযোজী যৌগের বিদ্যুৎ পরিবাহিতা সার্কিট"
        >
          <path
            d="M 118 92 L 118 32 L 172 32 M 208 32 L 262 32 L 262 92"
            fill="none"
            stroke={conducts ? "#fde047" : "#475569"}
            strokeWidth={3}
          />
          <circle
            cx={190}
            cy={32}
            r={18}
            fill={conducts ? "#fde047" : "#1e293b"}
            stroke={conducts ? "#fef08a" : "#475569"}
            strokeWidth={2}
          />
          {conducts && <circle cx={190} cy={32} r={28} fill="rgba(253,224,71,0.22)" />}
          <text x={190} y={36} textAnchor="middle" fontSize="11" fontWeight="800" fill={conducts ? "#0f172a" : "#64748b"}>
            {conducts ? "ON" : "OFF"}
          </text>

          <rect
            x={72}
            y={82}
            width={236}
            height={98}
            rx={14}
            fill={state === "graphite" ? "rgba(71,85,105,0.45)" : "rgba(14,165,233,0.12)"}
            stroke="#64748b"
            strokeWidth={2}
          />
          <rect x={112} y={74} width={12} height={86} rx={3} fill="#94a3b8" />
          <rect x={256} y={74} width={12} height={86} rx={3} fill="#94a3b8" />

          {state === "graphite" ? (
            <g>
              {[148, 178, 208, 236].map((ex, i) => (
                <circle key={i} cx={ex} cy={126 + (i % 2 === 0 ? -12 : 12)} r={6} fill="#38bdf8" stroke="#0f172a" strokeWidth={1.2} />
              ))}
              <text x={190} y={102} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#7dd3fc">
                মুক্ত সঞ্চারণশীল ইলেকট্রন (e⁻) ⟶
              </text>
            </g>
          ) : (
            <g>
              {[154, 190, 226].map((mx, i) => (
                <g key={i} transform={`translate(${mx}, ${118 + (i % 2) * 24})`}>
                  <rect x={-14} y={-10} width={28} height={20} rx={8} fill="#64748b" />
                  <text y={3.5} textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff">
                    {state === "sugar" ? "চিনি" : "H₂O"}
                  </text>
                </g>
              ))}
              <text x={190} y={102} textAnchor="middle" fontSize="9" fill="#94a3b8">
                কোনো মুক্ত আয়ন (+) বা (−) নেই!
              </text>
            </g>
          )}

          <text x={190} y={196} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
            {conducts
              ? "গ্রাফাইটে প্রতিটি কার্বনের ১টি মুক্ত e⁻ থাকে → বিদ্যুৎ পরিবহন করে!"
              : "চার্জিত মুক্ত আয়ন না থাকায় কোনো বিদ্যুৎ প্রবাহিত হয় না!"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Zap className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            {conducts ? "দারুণ ব্যতিক্রম!" : "কেন বিদ্যুৎ চলে না?"}
          </div>
          {state === "water" && (
            <p>
              বিশুদ্ধ পানি (<strong>H₂O</strong>) সমযোজী যৌগ — এতে কোনো মুক্ত আয়ন নেই।{" "}
              <span className="text-slate-400">
                (বাস্তবে ট্যাপের পানিতে খনিজ লবণ মিশে থাকে বলে বিদ্যুৎ চলে!)
              </span>
            </p>
          )}
          {state === "sugar" && (
            <p>
              চিনি পানিতে দ্রবীভূত হলেও <strong>সম্পূর্ণ অণু হিসেবেই</strong> থাকে —
              লবণের মতো ভেঙে <strong>+ ও − আয়ন</strong> তৈরি করে না!
            </p>
          )}
          {state === "graphite" && (
            <p>
              পেন্সিলের শিস <strong>গ্রাফাইট</strong> কার্বনের সমযোজী রূপভেদ হলেও
              প্রতিটি কার্বনের <strong>১টি করে মুক্ত e⁻</strong> স্তরের মাঝে ঘুরে বেড়ায় —
              তাই এটি চমৎকার <strong>বিদ্যুৎ পরিবাহী!</strong>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Solubility Animation ("Like Dissolves Like")                              */
/* -------------------------------------------------------------------------- */

type SolMode = "oil-water" | "oil-benzene" | "sugar-water";

export function CovalentSolubilityAnimation() {
  const [mode, setMode] = useState<SolMode>("oil-water");
  const [mixed, setMixed] = useState(false);

  const mixes = mode !== "oil-water";

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-cyan-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৩ · দ্রবণীয়তা (“সমধর্মী পদার্থে দ্রবীভূত”)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            তেল পানিতে মেশে না — কিন্তু বেনজিনে বা চিনি পানিতে মেশে কেন?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setMixed((m) => !m)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/70 bg-cyan-500/20 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30"
        >
          {mixed ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : (
            <>
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              মিশিয়ে দেখো!
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {(
          [
            { id: "oil-water", label: "তেল + পানি (মেশে না)" },
            { id: "oil-benzene", label: "তেল + বেনজিন (মেশে!)" },
            { id: "sugar-water", label: "চিনি + পানি (পোলার, মেশে!)" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setMode(item.id);
              setMixed(false);
            }}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              mode === item.id
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.2fr_1fr]">
        <svg viewBox="0 0 320 176" className="mx-auto w-full max-w-[340px]" role="img" aria-label="সমযোজী যৌগের দ্রবণীয়তা পরীক্ষা">
          <rect
            x={72}
            y={24}
            width={176}
            height={128}
            rx={14}
            fill={
              mode === "oil-benzene"
                ? "rgba(250,204,21,0.14)"
                : "rgba(14,165,233,0.16)"
            }
            stroke="#64748b"
            strokeWidth={2}
          />

          {/* Top layer oil if oil-water */}
          {mode === "oil-water" && (
            <rect
              x={74}
              y={26}
              width={172}
              height={46}
              rx={12}
              fill="rgba(250,204,21,0.28)"
            />
          )}

          {/* Solute particles */}
          {[
            { bx: 112, by: 48, mx: 112, my: 108 },
            { bx: 160, by: 48, mx: 196, my: 64 },
            { bx: 208, by: 48, mx: 158, my: 122 },
            { bx: 136, by: 48, mx: 212, my: 116 },
            { bx: 184, by: 48, mx: 118, my: 68 },
          ].map((p, i) => {
            const tx = mixed && mixes ? p.mx : p.bx;
            const ty = mixed && mixes ? p.my : p.by;
            return (
              <circle
                key={i}
                cx={tx}
                cy={ty}
                r={mode === "sugar-water" ? 7 : 8}
                fill={mode === "sugar-water" ? "#f472b6" : "#facc15"}
                stroke="#0f172a"
                strokeWidth={1.2}
                className="transition-all duration-700"
              />
            );
          })}

          <text x={160} y={168} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
            {!mixed
              ? "‘মিশিয়ে দেখো!’ বাটনে ক্লিক করো"
              : mode === "oil-water"
                ? "অপোলার তেল ও পোলার পানি আলাদা স্তরে ভাগ হয়ে থাকে!"
                : mode === "oil-benzene"
                  ? "দুটোই অপোলার — তাই সমানভাবে মিশে গেল!"
                  : "চিনি পোলার (-OH গ্রুপ) — তাই পোলার পানিতে মিশে গেল!"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="font-bold text-white">সহজ নিয়ম: “যেমন তেমনকে গোলায়!”</div>
          <p>
            • <strong>অপোলার সমযোজী</strong> (তেল, মোম, চর্বি) →{" "}
            <strong>অপোলার জৈব দ্রাবকে</strong> (বেনজিন, ইথার, কেরোসিন) দ্রবণীয়!
          </p>
          <p>
            • <strong>পোলার সমযোজী</strong> (চিনি, অ্যালকোহল, HCl) →{" "}
            <strong>পোলার পানিতে</strong> সহজেই দ্রবীভূত হয়!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Giant Covalent Structures: Diamond vs Graphite                          */
/* -------------------------------------------------------------------------- */

export function DiamondVsGraphiteAnimation() {
  const [view, setView] = useState<"diamond" | "graphite">("diamond");

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-purple-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৪ · দৈত্যাকার সমযোজী ব্যতিক্রম (দুটোই কার্বন!)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            হীরক পৃথিবীর কঠিনতম, অথচ গ্রাফাইট পেন্সিলের নরম শিস কেন?
          </h4>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setView("diamond")}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              view === "diamond"
                ? "border-sky-400 bg-sky-500/20 text-sky-100"
                : "border-slate-700 bg-slate-900 text-slate-300"
            )}
          >
            হীরক (Diamond)
          </button>
          <button
            type="button"
            onClick={() => setView("graphite")}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              view === "graphite"
                ? "border-amber-400 bg-amber-500/20 text-amber-100"
                : "border-slate-700 bg-slate-900 text-slate-300"
            )}
          >
            গ্রাফাইট (Graphite)
          </button>
        </div>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.2fr_1fr]">
        {view === "diamond" ? (
          <svg viewBox="0 0 320 176" className="mx-auto w-full max-w-[340px]" role="img" aria-label="হীরকের চতুস্তলকীয় শক্ত জালক">
            {/* 3D tetrahedral network */}
            {[
              [160, 42, 110, 88],
              [160, 42, 210, 88],
              [110, 88, 160, 128],
              [210, 88, 160, 128],
              [110, 88, 66, 134],
              [210, 88, 254, 134],
              [160, 42, 160, 128],
            ].map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#38bdf8" strokeWidth={3} />
            ))}
            {[
              [160, 42],
              [110, 88],
              [210, 88],
              [160, 128],
              [66, 134],
              [254, 134],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r={12} fill="#0ea5e9" stroke="#e0f2fe" strokeWidth={1.8} />
                <text x={x} y={y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
                  C
                </text>
              </g>
            ))}
            <text x={160} y={166} textAnchor="middle" fontSize="10" fill="#bae6fd">
              প্রতিটি কার্বন ৪টি শক্ত সমযোজী বন্ধনে বাঁধা — কোনো মুক্ত e⁻ নেই!
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 320 176" className="mx-auto w-full max-w-[340px]" role="img" aria-label="গ্রাফাইটের স্তরযুক্ত গঠন">
            {/* Layer 1 */}
            <line x1={68} y1={58} x2={252} y2={58} stroke="#fbbf24" strokeWidth={3} />
            {[74, 132, 190, 248].map((x, i) => (
              <g key={`t-${i}`}>
                <circle cx={x} cy={58} r={11} fill="#f59e0b" stroke="#0f172a" strokeWidth={1.5} />
                <text x={x} y={62} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">C</text>
              </g>
            ))}
            {/* Free electrons between layers */}
            {[102, 160, 218].map((x, i) => (
              <circle key={`e-${i}`} cx={x} cy={88} r={5} fill="#38bdf8" />
            ))}
            <text x={160} y={84} textAnchor="middle" fontSize="8" fill="#7dd3fc">
              দুর্বল আকর্ষণ + মুক্ত e⁻
            </text>
            {/* Layer 2 */}
            <line x1={68} y1={118} x2={252} y2={118} stroke="#fbbf24" strokeWidth={3} />
            {[74, 132, 190, 248].map((x, i) => (
              <g key={`b-${i}`}>
                <circle cx={x} cy={118} r={11} fill="#f59e0b" stroke="#0f172a" strokeWidth={1.5} />
                <text x={x} y={122} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">C</text>
              </g>
            ))}
            <text x={160} y={162} textAnchor="middle" fontSize="10" fill="#fde68a">
              স্তরগুলো সহজে পিছলে যায় (নরম!) ও মুক্ত e⁻-এ বিদ্যুৎ চলে!
            </text>
          </svg>
        )}

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          {view === "diamond" ? (
            <>
              <div className="font-bold text-sky-300">হীরক (Diamond)</div>
              <ul className="space-y-1 text-[11px]">
                <li>• প্রতিটি <strong>C</strong> → <strong>৪টি C</strong>-এর সাথে যুক্ত</li>
                <li>• মুক্ত ইলেকট্রন: <strong>নেই (বিদ্যুৎ অপরিবাহী)</strong></li>
                <li>• গলনাঙ্ক: <strong>প্রায় ৩৫৫০°C</strong> (অত্যন্ত কঠিন!)</li>
              </ul>
            </>
          ) : (
            <>
              <div className="font-bold text-amber-300">গ্রাফাইট (Graphite)</div>
              <ul className="space-y-1 text-[11px]">
                <li>• প্রতিটি <strong>C</strong> → <strong>৩টি C</strong>-এর সাথে স্তরে যুক্ত</li>
                <li>• মুক্ত ইলেকট্রন: <strong>১টি করে (বিদ্যুৎ পরিবাহী!)</strong></li>
                <li>• স্তরগুলোর মাঝের আকর্ষণ দুর্বল → <strong>নরম ও পিচ্ছিল</strong></li>
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
