"use client";

import { useState } from "react";
import { Droplets, Flame, Hammer, Lightbulb, RotateCcw, Zap } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Solid, Crystalline & Brittle Animation                                  */
/* -------------------------------------------------------------------------- */

export function IonicCrystalBrittlenessAnimation() {
  const [struck, setStruck] = useState(false);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-rose-300">
            ইন্টারেক্টিভ অ্যানিমেশন ১ · কঠিন, স্ফটিকাকার ও ভঙ্গুর
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            লবণের স্ফটিকে হাতুড়ি মারলে বাঁকা না হয়ে ভেঙে গুঁড়ো হয় কেন?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setStruck((s) => !s)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors",
            struck
              ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
              : "border-rose-400/70 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30"
          )}
        >
          {struck ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              জোড়া লাগাও
            </>
          ) : (
            <>
              <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
              হাতুড়ি দিয়ে আঘাত করো!
            </>
          )}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 380 198"
          className="mx-auto w-full max-w-[400px]"
          role="img"
          aria-label="আয়নিক স্ফটিকে আঘাত করলে সমচার্জ বিকর্ষণে ভেঙে যাওয়া"
        >
          <text
            x={190}
            y={22}
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill={struck ? "#fda4af" : "#6ee7b7"}
          >
            {struck
              ? "সমচার্জ মুখোমুখি (+ ↔ + ও − ↔ −) → তীব্র বিকর্ষণে ভেঙে গেল!"
              : "স্বাভাবিক অবস্থা: বিপরীত চার্জ পাশাপাশি (+ − + −) → খুব শক্ত!"}
          </text>

          {/* Force arrow from left when struck */}
          {struck && (
            <text x={32} y={76} textAnchor="middle" fontSize="18" fontWeight="800" fill="#fbbf24">
              ➔
            </text>
          )}

          {/* Top layer (shifts right by 1 column = 54px and lifts slightly on repulsion!) */}
          <g
            style={{
              transform: struck ? "translate(54px, -18px)" : "translate(0px, 0px)",
              transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {[0, 1, 2, 3].map((col) => {
              const isNa = col % 2 === 0;
              const x = 92 + col * 54;
              const y = 72;
              return (
                <g key={`top-${col}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isNa ? 17 : 21}
                    fill={isNa ? "#fb7185" : "#6366f1"}
                    stroke="#0f172a"
                    strokeWidth={2}
                  />
                  <text x={x} y={y + 4.5} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                    {isNa ? "Na⁺" : "Cl⁻"}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Repulsion flash arrows between row 1 & row 2 when struck */}
          {struck && (
            <g>
              {[1, 2, 3].map((col) => {
                const x = 92 + col * 54;
                return (
                  <g key={`rep-${col}`}>
                    <line
                      x1={x}
                      y1={80}
                      x2={x}
                      y2={104}
                      stroke="#fde047"
                      strokeWidth={2.5}
                      strokeDasharray="3 3"
                    />
                    <text x={x} y={96} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde047">
                      ⚡
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Bottom layer (fixed) */}
          {[0, 1, 2, 3].map((col) => {
            const isNa = col % 2 === 1;
            const x = 92 + col * 54;
            const y = 132;
            return (
              <g key={`bot-${col}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={isNa ? 17 : 21}
                  fill={isNa ? "#fb7185" : "#6366f1"}
                  stroke="#0f172a"
                  strokeWidth={2}
                />
                <text x={x} y={y + 4.5} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">
                  {isNa ? "Na⁺" : "Cl⁻"}
                </text>
              </g>
            );
          })}

          <text x={190} y={182} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
            {struck
              ? "এক ঘর সরে যেতেই + এর নিচে + এবং − এর নিচে − পড়ে → ধাক্কা খেয়ে ফাটল ধরে!"
              : "প্রতিটি Na⁺ ঘেরা Cl⁻ দিয়ে, প্রতিটি Cl⁻ ঘেরা Na⁺ দিয়ে — তাই স্ফটিক খুব দৃঢ়।"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="font-bold text-white">কেন ধাতু বাঁকে, কিন্তু লবণ ভাঙে?</div>
          <p>
            আঘাত না করলে বিপরীত চার্জগুলো (<strong>+ ও −</strong>) একসাথে শক্তভাবে
            আটকে থাকে — তাই আয়নিক যৌগ <strong>কঠিন ও স্ফটিকাকার</strong>।
          </p>
          <p>
            কিন্তু জোরে আঘাত করলে উপরের সারি মাত্র <strong>একটি আয়ন সরে</strong>{" "}
            গেলেই <strong>সমচার্জ মুখোমুখি</strong> (+ ↔ +, − ↔ −) হয়ে তীব্র বিকর্ষণে
            সোজাসুজি <strong>ভেঙে গুঁড়ো (ভঙ্গুর)</strong> হয়ে যায়!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. High Melting & Boiling Point Animation                                  */
/* -------------------------------------------------------------------------- */

export function IonicMeltingPointAnimation() {
  const [temp, setTemp] = useState(25);

  const waxMelted = temp >= 60;
  const saltMelted = temp >= 801;
  const saltJitter = Math.min(8, Math.round((temp / 801) * 6));

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            ইন্টারেক্টিভ অ্যানিমেশন ২ · উচ্চ গলনাঙ্ক ও স্ফুটনাঙ্ক
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            তাপমাত্রা বাড়িয়ে তুলনা করো: মোম (সমযোজী) বনাম NaCl (আয়নিক)!
          </h4>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-200">
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          {toBanglaDigits(temp)}°C
        </span>
      </div>

      {/* Temperature Slider */}
      <div className="space-y-1.5 border-b border-slate-800/80 px-4 py-3">
        <div className="flex items-center justify-between text-[11px] text-slate-300">
          <span>তাপমাত্রা স্লাইডার (ডানে টেনে তাপ বাড়াও):</span>
          <div className="flex gap-1.5">
            {[25, 100, 500, 850].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTemp(preset)}
                className={cn(
                  "cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px] font-bold transition-colors",
                  temp === preset
                    ? "border-amber-400 bg-amber-500/25 text-amber-100"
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
          min={25}
          max={1000}
          step={5}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          aria-label="তাপমাত্রা পরিবর্তন করুন"
          className="w-full cursor-pointer accent-amber-400"
        />
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {/* Left: Candle Wax (Covalent) */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-sky-300">মোম (সমযোজী)</span>
            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-200">
              গলনাঙ্ক ≈ ৬০°C
            </span>
          </div>

          <svg viewBox="0 0 210 124" className="mx-auto w-full max-w-[230px]" role="img" aria-label="মোমের গলন অবস্থা">
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const bx = 46 + (i % 3) * 58;
              const by = 44 + Math.floor(i / 3) * 40;
              const mx = waxMelted ? [28, 108, 178, 66, 146, 102][i] : bx;
              const my = waxMelted ? [96, 86, 100, 104, 92, 54][i] : by;
              return (
                <g
                  key={i}
                  style={{
                    transform: `translate(${mx}px, ${my}px)`,
                    transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <rect x={-16} y={-9} width={32} height={18} rx={9} fill="#38bdf8" fillOpacity={0.85} />
                  <text x={0} y={3.5} textAnchor="middle" fontSize="8" fontWeight="800" fill="#0f172a">
                    অণু
                  </text>
                </g>
              );
            })}
          </svg>

          <div
            className={cn(
              "mt-1 rounded-lg px-2.5 py-1.5 text-center text-[11px] font-bold",
              waxMelted
                ? "bg-sky-500/20 text-sky-200"
                : "bg-slate-800 text-slate-300"
            )}
          >
            {waxMelted
              ? "তরল হয়ে গেছে! (দুর্বল আকর্ষণ সহজেই ভেঙেছে)"
              : "এখনো কঠিন (৬০°C-এর নিচে)"}
          </div>
        </div>

        {/* Right: Table Salt NaCl (Ionic) */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-rose-300">খাদ্যলবণ NaCl (আয়নিক)</span>
            <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-rose-200">
              গলনাঙ্ক = ৮০১°C
            </span>
          </div>

          <svg viewBox="0 0 210 124" className="mx-auto w-full max-w-[230px]" role="img" aria-label="খাদ্যলবণের গলন অবস্থা">
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => {
                const isNa = (col + row) % 2 === 0;
                const bx = 42 + col * 42;
                const by = 42 + row * 40;
                const jx = saltMelted
                  ? ((col * 37 + row * 19) % 46) - 23
                  : ((col + row) % 2 === 0 ? 1 : -1) * (saltJitter * 0.45);
                const jy = saltMelted
                  ? ((col * 17 + row * 29) % 36) - 18
                  : ((col * 2 + row) % 2 === 0 ? -1 : 1) * (saltJitter * 0.45);
                return (
                  <g key={`${col}-${row}`}>
                    {!saltMelted && col < 3 && (
                      <line x1={bx} y1={by} x2={bx + 42} y2={by} stroke="#fde047" strokeWidth={1.6} strokeOpacity={0.5} />
                    )}
                    {!saltMelted && row < 1 && (
                      <line x1={bx} y1={by} x2={bx} y2={by + 40} stroke="#fde047" strokeWidth={1.6} strokeOpacity={0.5} />
                    )}
                    <g
                      style={{
                        transform: `translate(${bx + jx}px, ${by + jy}px)`,
                        transition: "transform 450ms ease-out",
                      }}
                    >
                      <circle r={isNa ? 12 : 14} fill={isNa ? "#fb7185" : "#6366f1"} stroke="#0f172a" strokeWidth={1.5} />
                      <text y={3.5} textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">
                        {isNa ? "Na⁺" : "Cl⁻"}
                      </text>
                    </g>
                  </g>
                );
              })
            )}
          </svg>

          <div
            className={cn(
              "mt-1 rounded-lg px-2.5 py-1.5 text-center text-[11px] font-bold",
              saltMelted
                ? "bg-amber-500/25 text-amber-200"
                : "bg-slate-800 text-slate-300"
            )}
          >
            {saltMelted
              ? "অবশেষে গলল! (প্রচুর তাপে স্থির বৈদ্যুতিক বন্ধন ভেঙেছে)"
              : temp >= 60
                ? "মোম গলে গেছে, কিন্তু NaCl এখনো পাথরের মতো কঠিন!"
                : "শক্ত স্ফটিক জালকে আটকে আছে!"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Solubility in Water Animation (Polar Hydration!)                        */
/* -------------------------------------------------------------------------- */

export function IonicSolubilityInWaterAnimation() {
  const [dissolved, setDissolved] = useState(false);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-cyan-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৩ · পানিতে দ্রবণীয়তা (হাইড্রেশন)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            পোলার পানি (H₂O) কীভাবে Na⁺ ও Cl⁻ আয়নগুলোকে খুলে নিয়ে যায়?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setDissolved((d) => !d)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-cyan-400/70 bg-cyan-500/20 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:bg-cyan-500/30"
        >
          {dissolved ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : (
            <>
              <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
              পানিতে দ্রবীভূত করো!
            </>
          )}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 380 205"
          className="mx-auto w-full max-w-[400px]"
          role="img"
          aria-label="পানিতে খাদ্যলবণ NaCl দ্রবীভূত হওয়ার প্রক্রিয়া"
        >
          {/* Water beaker backdrop */}
          <rect
            x={18}
            y={18}
            width={344}
            height={170}
            rx={16}
            fill="rgba(14,165,233,0.12)"
            stroke="#0284c7"
            strokeWidth={1.6}
          />

          {/* Na+ ion moving left surrounded by O(δ⁻) ends of water! */}
          <g
            style={{
              transform: dissolved ? "translate(-82px, -8px)" : "translate(0px, 0px)",
              transition: "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Hydration shell of 3 water dipoles around Na+ (red O facing IN) */}
            {dissolved && (
              <g>
                {[
                  { x: 170, y: 66, angle: 90 },
                  { x: 132, y: 102, angle: 0 },
                  { x: 170, y: 138, angle: -90 },
                ].map((w, i) => (
                  <g key={`wn-${i}`} transform={`translate(${w.x}, ${w.y}) rotate(${w.angle})`}>
                    <circle cx={6} cy={0} r={6} fill="#ef4444" />
                    <circle cx={-3} cy={-6} r={3.8} fill="#38bdf8" />
                    <circle cx={-3} cy={6} r={3.8} fill="#38bdf8" />
                  </g>
                ))}
              </g>
            )}
            <circle cx={170} cy={102} r={17} fill="#fb7185" stroke="#0f172a" strokeWidth={2} />
            <text x={170} y={107} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fff">
              Na⁺
            </text>
          </g>

          {/* Cl- ion moving right surrounded by H(δ⁺) ends of water! */}
          <g
            style={{
              transform: dissolved ? "translate(82px, -8px)" : "translate(0px, 0px)",
              transition: "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Hydration shell of 3 water dipoles around Cl- (blue H facing IN) */}
            {dissolved && (
              <g>
                {[
                  { x: 210, y: 64, angle: 90 },
                  { x: 252, y: 102, angle: 180 },
                  { x: 210, y: 140, angle: -90 },
                ].map((w, i) => (
                  <g key={`wc-${i}`} transform={`translate(${w.x}, ${w.y}) rotate(${w.angle})`}>
                    <circle cx={-6} cy={0} r={6} fill="#ef4444" />
                    <circle cx={3} cy={-6} r={3.8} fill="#38bdf8" />
                    <circle cx={3} cy={6} r={3.8} fill="#38bdf8" />
                  </g>
                ))}
              </g>
            )}
            <circle cx={210} cy={102} r={20} fill="#6366f1" stroke="#0f172a" strokeWidth={2} />
            <text x={210} y={107} textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
              Cl⁻
            </text>
          </g>

          <text x={190} y={176} textAnchor="middle" fontSize="9.5" fill="#e0f2fe">
            {dissolved
              ? "লাল O (δ⁻) টেনে নিয়েছে Na⁺-কে, আর নীল H (δ⁺) টেনে নিয়েছে Cl⁻-কে!"
              : "কঠিন NaCl পানিতে দিলে কী হয়? ‘পানিতে দ্রবীভূত করো!’ বাটনে ক্লিক করো"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="font-bold text-white">পোলার পানির কৌশল:</div>
          <p>
            পানি (<strong>H₂O</strong>) একটি পোলার অণু — এর{" "}
            <strong className="text-rose-300">O প্রান্ত আংশিক ঋণাত্মক (δ⁻)</strong> এবং{" "}
            <strong className="text-sky-300">H প্রান্ত আংশিক ধনাত্মক (δ⁺)</strong>।
          </p>
          <p>
            • পানির <strong>O (δ⁻)</strong> ঘিরে ধরে <strong>Na⁺</strong>-কে।
            <br />• পানির <strong>H (δ⁺)</strong> ঘিরে ধরে <strong>Cl⁻</strong>-কে।
          </p>
          <p className="text-[11px] text-slate-400">
            এই আকর্ষণে আয়নগুলো স্ফটিক থেকে আলাদা হয়ে পুরো পানিতে মিশে যায়!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Electrical Conductivity Animation (Solid vs Molten vs Aqueous)          */
/* -------------------------------------------------------------------------- */

type CondState = "solid" | "molten" | "aqueous";

export function IonicConductivityAnimation() {
  const [state, setState] = useState<CondState>("solid");
  const conducts = state !== "solid";

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-emerald-300">
            ইন্টারেক্টিভ অ্যানিমেশন ৪ · বিদ্যুৎ পরিবাহিতা পরীক্ষা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            কঠিন লবণ বিদ্যুৎ পরিবহন করে না — কিন্তু গলিত বা দ্রবীভূত অবস্থায় করে কেন?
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
          {conducts ? "বাল্ব জ্বলছে! (পরিবাহী)" : "বাল্ব বন্ধ (অপরিবাহী)"}
        </span>
      </div>

      {/* State Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 px-4 py-2">
        {(
          [
            { id: "solid", label: "১. কঠিন NaCl" },
            { id: "molten", label: "২. গলিত NaCl (>801°C)" },
            { id: "aqueous", label: "৩. পানিতে দ্রবীভূত NaCl" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setState(item.id)}
            className={cn(
              "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all",
              state === item.id
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-100"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg
          viewBox="0 0 380 212"
          className="mx-auto w-full max-w-[400px]"
          role="img"
          aria-label="আয়নিক যৌগের বিদ্যুৎ পরিবাহিতা সার্কিট"
        >
          {/* Wires & Battery */}
          <path
            d="M 118 96 L 118 32 L 172 32 M 208 32 L 262 32 L 262 96"
            fill="none"
            stroke={conducts ? "#fde047" : "#475569"}
            strokeWidth={3}
          />
          {/* Light bulb at top center */}
          <circle
            cx={190}
            cy={32}
            r={18}
            fill={conducts ? "#fde047" : "#1e293b"}
            stroke={conducts ? "#fef08a" : "#475569"}
            strokeWidth={2}
            className="transition-colors duration-500"
          />
          {conducts && (
            <circle cx={190} cy={32} r={28} fill="rgba(253,224,71,0.22)" />
          )}
          <text x={190} y={36} textAnchor="middle" fontSize="11" fontWeight="800" fill={conducts ? "#0f172a" : "#64748b"}>
            {conducts ? "ON" : "OFF"}
          </text>

          {/* Beaker */}
          <rect
            x={72}
            y={86}
            width={236}
            height={102}
            rx={14}
            fill={
              state === "aqueous"
                ? "rgba(14,165,233,0.18)"
                : state === "molten"
                  ? "rgba(249,115,22,0.18)"
                  : "rgba(51,65,85,0.25)"
            }
            stroke="#64748b"
            strokeWidth={2}
          />

          {/* Electrodes */}
          <rect x={112} y={76} width={12} height={90} rx={3} fill="#94a3b8" />
          <text x={118} y={70} textAnchor="middle" fontSize="10" fontWeight="800" fill="#38bdf8">
            − ক্যাথোড
          </text>

          <rect x={256} y={76} width={12} height={90} rx={3} fill="#94a3b8" />
          <text x={262} y={70} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fb7185">
            + অ্যানোড
          </text>

          {/* Ions inside beaker */}
          {[
            { isNa: true, sx: 162, sy: 120, tx: 140, ty: 120 },
            { isNa: true, sx: 202, sy: 152, tx: 140, ty: 152 },
            { isNa: false, sx: 202, sy: 120, tx: 240, ty: 120 },
            { isNa: false, sx: 162, sy: 152, tx: 240, ty: 152 },
          ].map((ion, i) => (
            <g
              key={i}
              style={{
                transform: `translate(${conducts ? ion.tx : ion.sx}px, ${ion.sy}px)`,
                transition: "transform 750ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle r={13} fill={ion.isNa ? "#fb7185" : "#6366f1"} stroke="#0f172a" strokeWidth={1.5} />
              <text y={4} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                {ion.isNa ? "Na⁺" : "Cl⁻"}
              </text>
            </g>
          ))}

          <text x={190} y={204} textAnchor="middle" fontSize="9.5" fill="#cbd5e1">
            {conducts
              ? "মুক্ত Na⁺ যাচ্ছে (−) ক্যাথোডে, Cl⁻ যাচ্ছে (+) অ্যানোডে → বিদ্যুৎ প্রবাহিত!"
              : "কঠিন অবস্থায় আয়নগুলো নড়তে পারে না → কোনো বিদ্যুৎ প্রবাহ নেই!"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Zap className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            মূল শর্ত: মুক্ত আয়ন!
          </div>
          {state === "solid" && (
            <p>
              <strong>কঠিন NaCl</strong>-এ প্রচুর <strong>Na⁺ ও Cl⁻</strong> আয়ন
              থাকলেও তারা শক্ত জালকে আটকে থাকে। নড়তে পারে না বলেই{" "}
              <strong>বিদ্যুৎ পরিবহন করে না!</strong>
            </p>
          )}
          {state === "molten" && (
            <p>
              <strong>৮০১°C+ তাপে গলিত</strong> করলে জালক ভেঙে আয়নগুলো{" "}
              <strong>মুক্ত</strong> হয়ে যায়। বিপরীত তড়িৎদ্বারে ছুটে গিয়ে{" "}
              <strong>বিদ্যুৎ পরিবহন করে!</strong>
            </p>
          )}
          {state === "aqueous" && (
            <p>
              <strong>পানিতে দ্রবীভূত</strong> করলে পোলার H₂O অণুগুলো আয়নগুলোকে
              আলাদা করে দেয় — মুক্ত আয়ন চলাচল করতে পারে বলেই{" "}
              <strong>বাল্ব উজ্জ্বলভাবে জ্বলে!</strong>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
