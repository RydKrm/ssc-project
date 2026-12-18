"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type ViewId = "all" | "flute" | "guitar" | "tabla" | "noise";

interface InstrumentSpec {
  id: Exclude<ViewId, "all">;
  name: string;
  category: string;
  color: string;
  isMusical: boolean;
  summary: string;
}

const INSTRUMENTS: Record<Exclude<ViewId, "all">, InstrumentSpec> = {
  flute: {
    id: "flute",
    name: "বাঁশি",
    category: "বায়ুচালিত বাদ্যযন্ত্র",
    color: "#0d9488",
    isMusical: true,
    summary:
      "নলের ভেতরে বাতাসের নিয়মিত কম্পনে মসৃণ ও ছন্দময় তরঙ্গ তৈরি হয় — একই ঢেউ বারবার ফিরে আসে!",
  },
  guitar: {
    id: "guitar",
    name: "গিটার",
    category: "তারের বাদ্যযন্ত্র",
    color: "#7c3aed",
    isMusical: true,
    summary:
      "টানটান তারের পর্যাবৃত্ত কম্পন থেকে খাঁজকাটা হলেও একদম নিয়মিত পুনরাবৃত্তিমূলক তরঙ্গ বের হয়।",
  },
  tabla: {
    id: "tabla",
    name: "তবলা / ঢোল",
    category: "চর্ম ও আঘাত বাদ্যযন্ত্র",
    color: "#0284c7",
    isMusical: true,
    summary:
      "টানটান পর্দায় আঘাত করলে পর্দাটি ছন্দময়ভাবে কেঁপে গম্ভীর ও নিয়মিত তরঙ্গ সৃষ্টি করে।",
  },
  noise: {
    id: "noise",
    name: "কোলাহল (তুলনা)",
    category: "অনিয়মিত শব্দ / শোরগোল",
    color: "#dc2626",
    isMusical: false,
    summary:
      "হাতুড়ির বাড়ি বা জ্যামে কম্পন হয় এলোমেলো — তরঙ্গের কোনো নির্দিষ্ট প্যাটার্ন পুনরাবৃত্তি হয় না, তাই কানে বিরক্তিকর লাগে!",
  },
};

function sampleWave(
  id: Exclude<ViewId, "all">,
  phase: number,
  xNorm: number
): number {
  if (id === "flute") {
    return Math.sin(phase) + 0.08 * Math.sin(2 * phase);
  }
  if (id === "guitar") {
    return (
      0.72 * Math.sin(phase) +
      0.38 * Math.sin(2 * phase + 0.4) +
      0.22 * Math.sin(3 * phase)
    );
  }
  if (id === "tabla") {
    return (
      0.75 * Math.sin(phase * 0.72) +
      0.32 * Math.sin(phase * 1.44 + 0.8) +
      0.16 * Math.sin(phase * 2.16)
    );
  }
  // Irregular aperiodic noise
  return (
    0.45 * Math.sin(phase * 1.7 + xNorm * 5.3) +
    0.4 * Math.sin(phase * 3.13 - xNorm * 9.7) +
    0.35 * Math.cos(phase * 4.87 + xNorm * 14.1)
  );
}

export function MusicalInstrumentsWaveLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const fluteWaveRef = useRef<SVGPathElement>(null);
  const guitarWaveRef = useRef<SVGPathElement>(null);
  const tablaWaveRef = useRef<SVGPathElement>(null);
  const noiseWaveRef = useRef<SVGPathElement>(null);
  const singleWaveRef = useRef<SVGPathElement>(null);

  const guitarStringRef = useRef<SVGLineElement>(null);
  const tablaSkinRef = useRef<SVGEllipseElement>(null);
  const fluteAirRef = useRef<SVGCircleElement>(null);

  const [view, setView] = useState<ViewId>("all");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const buildPath = (
        id: Exclude<ViewId, "all">,
        startX: number,
        endX: number,
        baseY: number,
        amp: number,
        t: number
      ) => {
        const wl = 86;
        const k = (Math.PI * 2) / wl;
        const omega = Math.PI * 2.2;
        const pts: string[] = [];
        for (let x = startX; x <= endX; x += 3) {
          const arg = k * (x - startX) - omega * t;
          const val = sampleWave(id, arg, (x - startX) / (endX - startX));
          const y = baseY - amp * val;
          pts.push(`${x === startX ? "M" : "L"}${x},${y.toFixed(1)}`);
        }
        return pts.join(" ");
      };

      const render = () => {
        const t = sim.t;

        // Animate tiny instrument parts
        if (guitarStringRef.current) {
          const s = Math.sin(t * 22) * 3.2;
          guitarStringRef.current.setAttribute("y1", (79 + s).toFixed(1));
          guitarStringRef.current.setAttribute("y2", (79 - s * 0.5).toFixed(1));
        }
        if (tablaSkinRef.current) {
          const sc = 1 + Math.sin(t * 14) * 0.08;
          tablaSkinRef.current.setAttribute("ry", (6 * sc).toFixed(1));
        }
        if (fluteAirRef.current) {
          const p = (t * 0.9) % 1;
          fluteAirRef.current.setAttribute("cx", (42 + p * 44).toFixed(1));
          fluteAirRef.current.setAttribute("opacity", Math.sin(p * Math.PI).toFixed(2));
        }

        if (view === "all") {
          if (fluteWaveRef.current) {
            fluteWaveRef.current.setAttribute("d", buildPath("flute", 128, 452, 36, 15, t));
          }
          if (guitarWaveRef.current) {
            guitarWaveRef.current.setAttribute("d", buildPath("guitar", 128, 452, 86, 15, t));
          }
          if (tablaWaveRef.current) {
            tablaWaveRef.current.setAttribute("d", buildPath("tabla", 128, 452, 136, 15, t));
          }
          if (noiseWaveRef.current) {
            noiseWaveRef.current.setAttribute("d", buildPath("noise", 128, 452, 188, 15, t));
          }
        } else {
          if (singleWaveRef.current) {
            singleWaveRef.current.setAttribute("d", buildPath(view, 54, 446, 108, 36, t));
          }
        }
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: 6,
        duration: 6,
        ease: "none",
        onUpdate: render,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [view], revertOnUpdate: true }
  );

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (tlRef.current) {
      tlRef.current.timeScale(nextSpeed);
    }
  };

  const handlePlayToggle = () => {
    if (!tlRef.current) return;
    if (isPlaying) {
      tlRef.current.pause();
      setIsPlaying(false);
    } else {
      tlRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleReplay = () => {
    if (!tlRef.current) return;
    tlRef.current.restart();
    tlRef.current.timeScale(speed);
    setIsPlaying(true);
  };

  const activeSpec = view !== "all" ? INSTRUMENTS[view] : null;

  return (
    <div
      ref={containerRef}
      className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            GSAP অ্যানিমেশন · বাদ্যযন্ত্রের তরঙ্গ ও সুরযুক্ত শব্দ
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            বিভিন্ন বাদ্যযন্ত্র থেকে নির্গত শব্দ তরঙ্গ (সুর বনাম কোলাহল)
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "all", label: "সবগুলো একসাথে" },
            { id: "flute", label: "বাঁশি" },
            { id: "guitar", label: "গিটার" },
            { id: "tabla", label: "তবলা" },
            { id: "noise", label: "কোলাহল (তুলনা)" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setView(item.id as ViewId);
                setIsPlaying(true);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                view === item.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <p
        className={`mb-3 rounded-xl px-4 py-2.5 text-xs font-semibold leading-relaxed ${
          activeSpec && !activeSpec.isMusical
            ? "bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-200"
            : "bg-indigo-50 text-indigo-950 dark:bg-indigo-950/40 dark:text-indigo-200"
        }`}
      >
        {activeSpec
          ? `${activeSpec.name} (${activeSpec.category}): ${activeSpec.summary}`
          : "তুলনা করে দেখো: বাঁশি, গিটার ও তবলার তরঙ্গের আকৃতি ভিন্ন হলেও প্রতিটি তরঙ্গেই একই ছন্দ নিয়মিতভাবে বারবার ফিরে আসছে (সুরযুক্ত শব্দ ✓)। কিন্তু কোলাহলের তরঙ্গ সম্পূর্ণ এলোমেলো (✗)!"}
      </p>

      <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
        {view === "all" ? (
          <svg
            viewBox="0 0 475 224"
            className="w-full max-w-2xl"
            role="img"
            aria-label="বাঁশি, গিটার, তবলা এবং কোলাহলের শব্দ তরঙ্গের তুলনা"
          >
            {/* Periodic highlight window on musical waves */}
            <rect
              x="214"
              y="14"
              width="86"
              height="148"
              rx="6"
              fill="#e0e7ff"
              opacity="0.45"
              stroke="#818cf8"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x="257" y="11" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4f46e5">
              ১টি নিয়মিত চক্র (বারবার ফিরে আসে)
            </text>

            {/* Row 1: Flute */}
            <rect x="14" y="20" width="98" height="32" rx="7" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.4" />
            <rect x="26" y="32" width="54" height="7" rx="3" fill="#0f766e" />
            <circle ref={fluteAirRef} cx="52" cy="35.5" r="2.5" fill="#99f6e4" />
            <text x="95" y="40" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">
              বাঁশি
            </text>
            <line x1="126" y1="36" x2="454" y2="36" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
            <path ref={fluteWaveRef} d="M128,36 L452,36" fill="none" stroke="#0d9488" strokeWidth="2.6" strokeLinecap="round" />

            {/* Row 2: Guitar */}
            <rect x="14" y="70" width="98" height="32" rx="7" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.4" />
            <ellipse cx="36" cy="86" rx="14" ry="10" fill="#a78bfa" />
            <line x1="28" y1="79" x2="72" y2="79" ref={guitarStringRef} stroke="#4c1d95" strokeWidth="2" />
            <text x="92" y="90" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5b21b6">
              গিটার
            </text>
            <line x1="126" y1="86" x2="454" y2="86" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
            <path ref={guitarWaveRef} d="M128,86 L452,86" fill="none" stroke="#7c3aed" strokeWidth="2.6" strokeLinecap="round" />

            {/* Row 3: Tabla */}
            <rect x="14" y="120" width="98" height="32" rx="7" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
            <path d="M26,133 L46,133 L42,147 L30,147 Z" fill="#0369a1" />
            <ellipse ref={tablaSkinRef} cx="36" cy="133" rx="11" ry="6" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
            <text x="84" y="140" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
              তবলা/ঢোল
            </text>
            <line x1="126" y1="136" x2="454" y2="136" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
            <path ref={tablaWaveRef} d="M128,136 L452,136" fill="none" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" />

            {/* Row 4: Noise */}
            <rect x="14" y="172" width="98" height="32" rx="7" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.4" />
            <text x="63" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b91c1c">
              কোলাহল (Noise)
            </text>
            <line x1="126" y1="188" x2="454" y2="188" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
            <path ref={noiseWaveRef} d="M128,188 L452,188" fill="none" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />

            <text x="290" y="217" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
              ওপরের ৩টি যন্ত্রে তরঙ্গ নিয়মিত ও পর্যাবৃত্ত (সুরযুক্ত শব্দ ✓) · নিচের কোলাহলে তরঙ্গ এলোমেলো (✗)
            </text>
          </svg>
        ) : (
          <svg
            viewBox="0 0 475 205"
            className="w-full max-w-2xl"
            role="img"
            aria-label={`${activeSpec?.name}-এর শব্দ তরঙ্গ`}
          >
            {activeSpec?.isMusical && (
              <>
                <rect
                  x="140"
                  y="40"
                  width="86"
                  height="136"
                  rx="8"
                  fill="#e0e7ff"
                  opacity="0.45"
                  stroke="#818cf8"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <rect
                  x="226"
                  y="40"
                  width="86"
                  height="136"
                  rx="8"
                  fill="#e0e7ff"
                  opacity="0.25"
                  stroke="#818cf8"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <text x="226" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#4f46e5">
                  একই ছন্দ বারবার পুনরাবৃত্তি হচ্ছে → সুরযুক্ত শব্দ ✓
                </text>
              </>
            )}

            {!activeSpec?.isMusical && (
              <text x="250" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#dc2626">
                কোনো নিয়মিত পুনরাবৃত্তি নেই (অনিয়মিত ও এলোমেলো কম্পন) → কোলাহল ✗
              </text>
            )}

            <line x1="46" y1="108" x2="452" y2="108" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" />
            <path
              ref={singleWaveRef}
              d="M54,108 L446,108"
              fill="none"
              stroke={activeSpec?.color ?? "#4f46e5"}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <text x="250" y="194" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={activeSpec?.color ?? "#334155"}>
              {activeSpec?.name} · {activeSpec?.category}
            </text>
          </svg>
        )}
      </div>

      {/* Playback & Speed Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
          >
            {isPlaying ? "বিরতি (Pause)" : "চালু (Play)"}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            পুনরায় (Replay)
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">গতি:</span>
          {[0.25, 0.5, 1].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => handleSpeedChange(rate)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                speed === rate
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {toBanglaDigits(rate)}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
