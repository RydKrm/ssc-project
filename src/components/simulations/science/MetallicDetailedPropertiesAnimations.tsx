"use client";

import { useState } from "react";
import { Flame, Hammer, Lightbulb, RotateCcw, Sun, Zap } from "lucide-react";
import { cn, toBanglaDigits } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* 1. Metal Electrical Conductivity Animation                                 */
/* -------------------------------------------------------------------------- */

export function MetalElectricalConductivityAnimation() {
  const [on, setOn] = useState(false);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-sky-300">
            অ্যানিমেশন ১ · উত্তম বিদ্যুৎ পরিবাহিতা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            সুইচ অন করলেই তামার তারে মুক্ত ইলেকট্রনগুলো কী করে?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setOn((v) => !v)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors",
            on
              ? "border-emerald-400/70 bg-emerald-500/20 text-emerald-200"
              : "border-sky-400/70 bg-sky-500/20 text-sky-200"
          )}
        >
          <Zap className="h-3.5 w-3.5" aria-hidden="true" />
          {on ? "সুইচ বন্ধ করো" : "ব্যাটারি চালু করো!"}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg viewBox="0 0 390 198" className="mx-auto w-full max-w-[410px]" role="img" aria-label="ধাতব তারে বিদ্যুৎ পরিবহন">
          {/* Wires + bulb */}
          <path
            d="M 64 114 L 64 34 L 176 34 M 214 34 L 326 34 L 326 114"
            fill="none"
            stroke={on ? "#fde047" : "#475569"}
            strokeWidth={3}
          />
          <circle
            cx={195}
            cy={34}
            r={18}
            fill={on ? "#fde047" : "#1e293b"}
            stroke={on ? "#fef08a" : "#475569"}
            strokeWidth={2}
          />
          {on && <circle cx={195} cy={34} r={28} fill="rgba(253,224,71,0.2)" />}
          <text x={195} y={38} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={on ? "#0f172a" : "#64748b"}>
            {on ? "ON" : "OFF"}
          </text>

          {/* Copper bar */}
          <rect
            x={64}
            y={84}
            width={262}
            height={78}
            rx={12}
            fill="rgba(245,158,11,0.14)"
            stroke="#f59e0b"
            strokeWidth={2}
          />
          <text x={44} y={129} textAnchor="middle" fontSize="18" fontWeight="800" fill={on ? "#38bdf8" : "#64748b"}>
            −
          </text>
          <text x={346} y={129} textAnchor="middle" fontSize="18" fontWeight="800" fill={on ? "#fb7185" : "#64748b"}>
            +
          </text>

          {/* Fixed Cu+ cores */}
          {[108, 166, 224, 282].map((x) => (
            <g key={x}>
              <circle cx={x} cy={123} r={14} fill="#f59e0b" stroke="#0f172a" strokeWidth={1.6} />
              <text x={x} y={127} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0f172a">
                Cu⁺
              </text>
            </g>
          ))}

          {/* Free electrons moving right toward + terminal */}
          {[
            { x: 92, y: 98 },
            { x: 142, y: 146 },
            { x: 194, y: 98 },
            { x: 244, y: 146 },
            { x: 292, y: 98 },
          ].map((e, i) => (
            <g
              key={i}
              style={{
                transform: on ? "translateX(28px)" : "translateX(0px)",
                transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle cx={e.x} cy={e.y} r={5.5} fill="#38bdf8" stroke="#0f172a" strokeWidth={1.1} />
            </g>
          ))}

          <text x={195} y={185} textAnchor="middle" fontSize="9.8" fill="#cbd5e1">
            {on
              ? "সব মুক্ত e⁻ একসাথে (−) থেকে (+) প্রান্তে ছুটছে → বাল্ব জ্বলছে!"
              : "সুইচ বন্ধ: মুক্ত e⁻-গুলো এলোমেলো ঘোরে, কোনো নির্দিষ্ট প্রবাহ নেই।"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <Lightbulb className="h-4 w-4 text-yellow-300" aria-hidden="true" />
            কঠিন অবস্থাতেও পরিবাহী!
          </div>
          <p>
            লবণকে (<strong>NaCl</strong>) বিদ্যুৎ পরিবহনের জন্য গলাতে বা পানিতে
            গোলাতে হতো — কিন্তু ধাতুতে <strong>আগে থেকেই মুক্ত ইলেকট্রন সাগর</strong>{" "}
            থাকে! তাই <strong>কঠিন অবস্থাতেই</strong> তামা, রূপা ও অ্যালুমিনিয়াম
            দারুণ বিদ্যুৎ পরিবহন করে।
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Metal Heat Conductivity Animation                                       */
/* -------------------------------------------------------------------------- */

export function MetalHeatConductivityAnimation() {
  const [heated, setHeated] = useState(false);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-orange-300">
            অ্যানিমেশন ২ · উত্তম তাপ পরিবাহিতা
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            চামচের এক মাথা আগুনে ধরলে অন্য মাথা এত দ্রুত গরম হয় কেন?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setHeated((h) => !h)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-orange-400/70 bg-orange-500/20 px-3 py-1.5 text-xs font-bold text-orange-200 hover:bg-orange-500/30"
        >
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          {heated ? "আগুন নেভাও" : "এক প্রান্তে তাপ দাও!"}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.25fr_1fr]">
        <svg viewBox="0 0 390 176" className="mx-auto w-full max-w-[410px]" role="img" aria-label="ধাতব দণ্ডে তাপ পরিবহন">
          <defs>
            <linearGradient id="metalHeatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={heated ? "#ef4444" : "#475569"} />
              <stop offset="55%" stopColor={heated ? "#f97316" : "#475569"} />
              <stop offset="100%" stopColor={heated ? "#fbbf24" : "#475569"} />
            </linearGradient>
          </defs>

          {/* Flame on left */}
          {heated && (
            <text x={36} y={102} textAnchor="middle" fontSize="28">
              🔥
            </text>
          )}

          {/* Metal Rod */}
          <rect
            x={64}
            y={60}
            width={254}
            height={66}
            rx={12}
            fill="url(#metalHeatGrad)"
            fillOpacity={heated ? 0.35 : 0.25}
            stroke={heated ? "#fb923c" : "#64748b"}
            strokeWidth={2}
            className="transition-all duration-700"
          />

          {/* Atomic cores */}
          {[104, 162, 220, 278].map((x) => (
            <circle key={x} cx={x} cy={93} r={13} fill="#f59e0b" stroke="#0f172a" strokeWidth={1.5} />
          ))}

          {/* Fast hot electrons carrying energy rightward */}
          {[
            { x: 90, y: 74 },
            { x: 132, y: 112 },
            { x: 174, y: 74 },
            { x: 214, y: 112 },
          ].map((e, i) => (
            <g
              key={i}
              style={{
                transform: heated ? "translateX(86px)" : "translateX(0px)",
                transition: "transform 800ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <circle
                cx={e.x}
                cy={e.y}
                r={5.5}
                fill={heated ? "#fde047" : "#38bdf8"}
                stroke="#0f172a"
                strokeWidth={1.1}
              />
            </g>
          ))}

          {/* Right thermometer badge */}
          <rect x={328} y={56} width={50} height={74} rx={10} fill="#1e293b" stroke={heated ? "#fb923c" : "#475569"} strokeWidth={1.5} />
          <text x={353} y={84} textAnchor="middle" fontSize="9" fill="#94a3b8">
            ডান প্রান্ত
          </text>
          <text x={353} y={108} textAnchor="middle" fontSize="13" fontWeight="800" fill={heated ? "#fde047" : "#38bdf8"}>
            {heated ? "১৮০°C" : "২৫°C"}
          </text>

          <text x={195} y={156} textAnchor="middle" fontSize="9.8" fill="#cbd5e1">
            {heated
              ? "তাপশক্তি পাওয়া মুক্ত e⁻ গুলো দ্রুত ডান প্রান্তে গিয়ে তাপ ছড়িয়ে দেয়!"
              : "আগুন লাগালে কী ঘটে দেখতে ‘এক প্রান্তে তাপ দাও!’ বাটনে ক্লিক করো।"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="font-bold text-white">দুইভাবে তাপ ছড়ায়:</div>
          <p>
            ১) তাপ পেলে <strong>M⁺ শাঁসগুলো</strong> বেশি জোরে কাঁপে ও পাশের
            শাঁসকে ধাক্কা দেয়।
          </p>
          <p>
            ২) সবচেয়ে দ্রুত কাজ করে <strong>মুক্ত ইলেকট্রন সাগর</strong> — এরা
            গতিশক্তি নিয়ে বিদ্যুৎগতিতে এক প্রান্ত থেকে অন্য প্রান্তে তাপ পৌঁছে দেয়!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Malleability & Ductility Animation (Metal vs Salt!)                     */
/* -------------------------------------------------------------------------- */

export function MetalMalleabilityAnimation() {
  const [hit, setHit] = useState(false);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-amber-300">
            অ্যানিমেশন ৩ · নমনীয়তা ও ঘাতসহনীয়তা (Malleable &amp; Ductile)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            একই হাতুড়ির আঘাতে লবণ গুঁড়ো হয়, কিন্তু ধাতু বাঁকে কেন?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setHit((h) => !h)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-400/70 bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-500/30"
        >
          {hit ? (
            <>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              রিসেট করো
            </>
          ) : (
            <>
              <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
              দুটোতেই হাতুড়ি মারো!
            </>
          )}
        </button>
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-2">
        {/* Left: Ionic NaCl (shatters) */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
          <div className="mb-1 text-xs font-bold text-rose-300">লবণ NaCl (আয়নিক → ভঙ্গুর!)</div>
          <svg viewBox="0 0 210 120" className="mx-auto w-full max-w-[220px]" role="img" aria-label="লবণে আঘাত করলে ভেঙে যাওয়া">
            <g style={{ transform: hit ? "translate(38px, -16px)" : "translate(0px, 0px)", transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)" }}>
              {[0, 1, 2].map((c) => {
                const isNa = c % 2 === 0;
                return (
                  <g key={c}>
                    <circle cx={66 + c * 38} cy={46} r={14} fill={isNa ? "#fb7185" : "#6366f1"} />
                    <text x={66 + c * 38} y={50} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                      {isNa ? "Na⁺" : "Cl⁻"}
                    </text>
                  </g>
                );
              })}
            </g>
            {hit && <text x={118} y={70} textAnchor="middle" fontSize="11" fill="#fde047">⚡ + ↔ + বিকর্ষণ! ⚡</text>}
            {[0, 1, 2].map((c) => {
              const isNa = c % 2 === 1;
              return (
                <g key={c}>
                  <circle cx={66 + c * 38} cy={88} r={14} fill={isNa ? "#fb7185" : "#6366f1"} />
                  <text x={66 + c * 38} y={92} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
                    {isNa ? "Na⁺" : "Cl⁻"}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="text-[11px] font-semibold text-rose-200">
            {hit ? "সমচার্জ মুখোমুখি → ভেঙে গুঁড়ো!" : "অক্ষত স্ফটিক"}
          </div>
        </div>

        {/* Right: Metal (bends safely!) */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
          <div className="mb-1 text-xs font-bold text-emerald-300">ধাতু Cu/Fe (নমনীয় → ভাঙে না!)</div>
          <svg viewBox="0 0 210 120" className="mx-auto w-full max-w-[220px]" role="img" aria-label="ধাতুতে আঘাত করলে বাঁকা হওয়া">
            <rect x={28} y={24} width={154} height={84} rx={12} fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth={1.3} />
            <g style={{ transform: hit ? "translateX(24px)" : "translateX(0px)", transition: "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)" }}>
              {[0, 1, 2].map((c) => (
                <g key={c}>
                  <circle cx={58 + c * 38} cy={48} r={13} fill="#f59e0b" />
                  <text x={58 + c * 38} y={52} textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">
                    M⁺
                  </text>
                </g>
              ))}
            </g>
            {[50, 102, 154].map((x, i) => (
              <circle key={i} cx={x} cy={68} r={4.5} fill="#38bdf8" />
            ))}
            {[0, 1, 2].map((c) => (
              <g key={c}>
                <circle cx={58 + c * 38} cy={88} r={13} fill="#f59e0b" />
                <text x={58 + c * 38} y={92} textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">
                  M⁺
                </text>
              </g>
            ))}
          </svg>
          <div className="text-[11px] font-semibold text-emerald-200">
            {hit ? "ইলেকট্রন সাগর ধরে রেখেছে → বাঁকা হয়, ভাঙে না!" : "অক্ষত ধাতব খণ্ড"}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Metallic Lustre Animation (Light Reflection!)                           */
/* -------------------------------------------------------------------------- */

export function MetalLustreAnimation() {
  const [shining, setShining] = useState(true);

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-yellow-300">
            অ্যানিমেশন ৪ · ধাতব ঔজ্জ্বল্য (Metallic Lustre)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            সোনা, রূপা বা স্টিলের পৃষ্ঠ এত চকচকে দেখায় কেন?
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setShining((s) => !s)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-yellow-400/70 bg-yellow-500/20 px-3 py-1.5 text-xs font-bold text-yellow-200 hover:bg-yellow-500/30"
        >
          <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          {shining ? "আলো বন্ধ করো" : "আলো ফেলো!"}
        </button>
      </div>

      <div className="grid items-center gap-4 p-4 sm:grid-cols-[1.2fr_1fr]">
        <svg viewBox="0 0 360 168" className="mx-auto w-full max-w-[380px]" role="img" aria-label="ধাতব পৃষ্ঠে আলোর প্রতিফলন">
          {/* Metal surface */}
          <rect x={40} y={108} width={280} height={40} rx={8} fill="rgba(245,158,11,0.22)" stroke="#fbbf24" strokeWidth={2} />
          {[80, 140, 200, 260].map((x) => (
            <circle key={x} cx={x} cy={128} r={9} fill="#f59e0b" />
          ))}
          {/* Surface free electrons */}
          {[72, 120, 178, 232, 286].map((x) => (
            <circle key={x} cx={x} cy={111} r={4.5} fill={shining ? "#fde047" : "#38bdf8"} className="transition-colors duration-300" />
          ))}

          {/* Incoming & Reflected Light Rays */}
          {shining && (
            <g>
              <line x1={68} y1={24} x2={178} y2={108} stroke="#fef08a" strokeWidth={3} strokeLinecap="round" />
              <line x1={178} y1={108} x2={292} y2={24} stroke="#38bdf8" strokeWidth={3} strokeLinecap="round" />
              <text x={100} y={48} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef08a">
                আগত আলো
              </text>
              <text x={256} y={48} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                প্রতিফলিত আলো (চকচক!)
              </text>
            </g>
          )}

          <text x={180} y={163} textAnchor="middle" fontSize="9.8" fill="#cbd5e1">
            {shining
              ? "পৃষ্ঠের মুক্ত e⁻ আলোর শক্তি শোষণ করে সাথে সাথে পুনঃবিকিরণ (প্রতিফলন) করে!"
              : "আলো ফেললে ধাতব পৃষ্ঠে কী ঘটে দেখতে বাটনে ক্লিক করো।"}
          </text>
        </svg>

        <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 text-xs leading-relaxed text-slate-300">
          <div className="font-bold text-white">চকচকে হওয়ার রহস্য:</div>
          <p>
            ধাতুর পৃষ্ঠে থাকা <strong>মুক্ত ইলেকট্রনগুলো</strong> দৃশ্যমান আলোর
            শক্তি শোষণ করে উত্তেজিত হয় এবং মুহূর্তেই প্রায় সব আলো{" "}
            <strong>প্রতিফলিত করে ফিরিয়ে দেয়</strong> — এজন্যই তাজা ধাতব পৃষ্ঠ
            আয়নার মতো উজ্জ্বল দেখায়!
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Melting Point Comparison Animation (Hg vs Na vs Fe!)                    */
/* -------------------------------------------------------------------------- */

export function MetalMeltingPointAnimation() {
  const [temp, setTemp] = useState(25);

  const metals = [
    {
      name: "পারদ (Hg)",
      mp: -39,
      strength: "খুব দুর্বল ধাতব বন্ধন",
      color: "#38bdf8",
      note: "সাধারণ তাপমাত্রাতেই তরল!",
    },
    {
      name: "সোডিয়াম (Na)",
      mp: 98,
      strength: "১টি মুক্ত e⁻ (দুর্বল)",
      color: "#fbbf24",
      note: "ছুরি দিয়ে কাটার মতো নরম!",
    },
    {
      name: "লোহা (Fe)",
      mp: 1538,
      strength: "অনেক মুক্ত e⁻ (খুব শক্ত!)",
      color: "#fb7185",
      note: "অত্যন্ত কঠিন ও উচ্চ গলনাঙ্ক!",
    },
  ];

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-border bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
        <div>
          <span className="text-[10.5px] font-semibold text-rose-300">
            অ্যানিমেশন ৫ · সাধারণত কঠিন ও উচ্চ গলনাঙ্ক (ব্যতিক্রমসহ!)
          </span>
          <h4 className="mt-0.5 text-sm font-bold text-white">
            সব ধাতু কি সমান শক্ত? Hg (−39°C), Na (98°C) ও Fe (1538°C) তুলনা করো!
          </h4>
        </div>

        <span className="rounded-lg border border-rose-400/50 bg-rose-500/20 px-2.5 py-1 font-mono text-xs font-extrabold text-rose-200">
          {toBanglaDigits(temp)}°C
        </span>
      </div>

      <div className="space-y-1.5 border-b border-slate-800/80 px-4 py-3">
        <div className="flex items-center justify-between text-[11px] text-slate-300">
          <span>তাপমাত্রা স্লাইডার:</span>
          <div className="flex gap-1.5">
            {[-50, 25, 120, 1600].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setTemp(p)}
                className={cn(
                  "cursor-pointer rounded border px-2 py-0.5 font-mono text-[10px] font-bold",
                  temp === p
                    ? "border-rose-400 bg-rose-500/25 text-rose-100"
                    : "border-slate-700 bg-slate-900 text-slate-300"
                )}
              >
                {p}°C
              </button>
            ))}
          </div>
        </div>
        <input
          type="range"
          min={-60}
          max={1650}
          step={10}
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          aria-label="ধাতুর গলন তাপমাত্রা স্লাইডার"
          className="w-full cursor-pointer accent-rose-400"
        />
      </div>

      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {metals.map((m) => {
          const melted = temp >= m.mp;
          return (
            <div
              key={m.name}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/65 p-3.5 text-center"
            >
              <div>
                <div className="text-sm font-extrabold text-white">{m.name}</div>
                <div className="mt-0.5 font-mono text-[10.5px] text-slate-400">
                  গলনাঙ্ক: {m.mp}°C
                </div>
              </div>

              <div
                className={cn(
                  "my-3 flex h-16 items-center justify-center rounded-xl border-2 text-xs font-extrabold transition-all duration-500",
                  melted
                    ? "rounded-b-[28px] border-dashed opacity-90"
                    : "rounded-md border-solid"
                )}
                style={{
                  borderColor: m.color,
                  backgroundColor: melted
                    ? `${m.color}38`
                    : `${m.color}1E`,
                  color: "#fff",
                }}
              >
                {melted ? "তরল অবস্থায়!" : "কঠিন অবস্থায়"}
              </div>

              <div className="space-y-0.5 text-[10.5px]">
                <div className="font-semibold text-slate-200">{m.strength}</div>
                <div className="text-slate-400">{m.note}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
