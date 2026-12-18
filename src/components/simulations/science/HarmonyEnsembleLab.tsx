"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TuningMode = "harmony" | "dissonance";

export function HarmonyEnsembleLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const tablaWaveRef = useRef<SVGPathElement>(null);
  const guitarWaveRef = useRef<SVGPathElement>(null);
  const fluteWaveRef = useRef<SVGPathElement>(null);
  const combinedWaveRef = useRef<SVGPathElement>(null);

  const [useTabla, setUseTabla] = useState<boolean>(true);
  const [useGuitar, setUseGuitar] = useState<boolean>(true);
  const [useFlute, setUseFlute] = useState<boolean>(true);
  const [tuningMode, setTuningMode] = useState<TuningMode>("harmony");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      // Simple integer ratios for Harmony: 1 : 1.5 : 2 (C - G - C octave)
      // Clashing irrational-like ratios for Dissonance: 1 : 1.37 : 1.83
      const rTabla = 1;
      const rGuitar = tuningMode === "harmony" ? 1.5 : 1.37;
      const rFlute = tuningMode === "harmony" ? 2.0 : 1.83;

      const baseWl = 136;
      const baseK = (Math.PI * 2) / baseWl;
      const baseOmega = Math.PI * 1.8;

      const render = () => {
        const t = sim.t;
        const tPts: string[] = [];
        const gPts: string[] = [];
        const fPts: string[] = [];
        const cPts: string[] = [];

        const activeCount = (useTabla ? 1 : 0) + (useGuitar ? 1 : 0) + (useFlute ? 1 : 0);

        for (let x = 112; x <= 448; x += 3) {
          const dx = x - 112;
          const vT = useTabla ? Math.sin(baseK * rTabla * dx - baseOmega * rTabla * t) : 0;
          const vG = useGuitar ? Math.sin(baseK * rGuitar * dx - baseOmega * rGuitar * t) : 0;
          const vF = useFlute ? Math.sin(baseK * rFlute * dx - baseOmega * rFlute * t) : 0;

          const yT = 34 - 11 * vT;
          const yG = 66 - 11 * vG;
          const yF = 98 - 11 * vF;

          // Superposition of all active waves!
          const sum = vT + vG + vF;
          const scale = activeCount === 0 ? 0 : activeCount === 1 ? 22 : activeCount === 2 ? 15 : 11.5;
          const yC = 172 - scale * sum;

          const cmd = x === 112 ? "M" : "L";
          tPts.push(`${cmd}${x},${yT.toFixed(1)}`);
          gPts.push(`${cmd}${x},${yG.toFixed(1)}`);
          fPts.push(`${cmd}${x},${yF.toFixed(1)}`);
          cPts.push(`${cmd}${x},${yC.toFixed(1)}`);
        }

        if (tablaWaveRef.current) tablaWaveRef.current.setAttribute("d", tPts.join(" "));
        if (guitarWaveRef.current) guitarWaveRef.current.setAttribute("d", gPts.join(" "));
        if (fluteWaveRef.current) fluteWaveRef.current.setAttribute("d", fPts.join(" "));
        if (combinedWaveRef.current) combinedWaveRef.current.setAttribute("d", cPts.join(" "));
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: 8,
        duration: 8,
        ease: "none",
        onUpdate: render,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
    },
    {
      scope: containerRef,
      dependencies: [useTabla, useGuitar, useFlute, tuningMode],
      revertOnUpdate: true,
    }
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

  const activeCount = (useTabla ? 1 : 0) + (useGuitar ? 1 : 0) + (useFlute ? 1 : 0);

  return (
    <div
      ref={containerRef}
      className="my-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            GSAP অ্যানিমেশন · যন্ত্রের ঐক্যতান (Harmony)
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            অনেকগুলো বাদ্যযন্ত্র একসাথে বাজলে সুরেলা সংগীত হয় কীভাবে?
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setTuningMode("harmony");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              tuningMode === "harmony"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ১. সুরেলা মিল (১ : ১.৫ : ২)
          </button>
          <button
            type="button"
            onClick={() => {
              setTuningMode("dissonance");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              tuningMode === "dissonance"
                ? "bg-rose-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ২. বেসুরো (অমিল কম্পাঙ্ক)
          </button>
        </div>
      </div>

      {/* Instrument On/Off Toggles */}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
          যন্ত্র চালু/বন্ধ করো:
        </span>
        <button
          type="button"
          onClick={() => setUseTabla((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
            useTabla
              ? "border-sky-500 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200"
              : "border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800"
          }`}
        >
          তবলা/বেজ (১f) {useTabla ? "✓" : "✗"}
        </button>
        <button
          type="button"
          onClick={() => setUseGuitar((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
            useGuitar
              ? "border-violet-500 bg-violet-50 text-violet-900 dark:bg-violet-950/50 dark:text-violet-200"
              : "border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800"
          }`}
        >
          গিটার ({tuningMode === "harmony" ? "১.৫f" : "১.৩৭f"}) {useGuitar ? "✓" : "✗"}
        </button>
        <button
          type="button"
          onClick={() => setUseFlute((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
            useFlute
              ? "border-teal-500 bg-teal-50 text-teal-900 dark:bg-teal-950/50 dark:text-teal-200"
              : "border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-800"
          }`}
        >
          বাঁশি ({tuningMode === "harmony" ? "২f" : "১.৮৩f"}) {useFlute ? "✓" : "✗"}
        </button>
      </div>

      <p
        className={`mb-3 rounded-xl px-4 py-2 text-xs font-semibold leading-relaxed ${
          tuningMode === "harmony"
            ? "bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200"
            : "bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-200"
        }`}
      >
        {activeCount === 0
          ? "অন্তত একটি বাদ্যযন্ত্র চালু করো যাতে তরঙ্গ দেখতে পাও!"
          : tuningMode === "harmony"
          ? "সুরেলা মিল: ৩টি যন্ত্রের কম্পাঙ্ক সহজ অনুপাতে (১ : ১.৫ : ২) থাকায় এদের যোগফলে তৈরি লব্ধি তরঙ্গটি নির্দিষ্ট সময় পরপর একই ছন্দ ধরে রাখে — এটাই মধুর সংগীত!"
          : "বেসুরো অবস্থা: কম্পাঙ্কগুলোর মধ্যে সহজ অনুপাত না থাকায় (১ : ১.৩৭ : ১.৮৩) তরঙ্গগুলো একে অপরের ছন্দ ভেঙে দেয় — লব্ধি তরঙ্গ এলোমেলো ও কর্কশ হয়ে যায়!"}
      </p>

      <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
        <svg
          viewBox="0 0 475 232"
          className="w-full max-w-2xl"
          role="img"
          aria-label="একাধিক বাদ্যযন্ত্রের তরঙ্গের উপরিপাতন ও সুরেলা সংগীত সৃষ্টির অ্যানিমেশন"
        >
          {/* Periodic guide box on combined wave when harmony mode */}
          {tuningMode === "harmony" && activeCount > 0 && (
            <rect
              x="160"
              y="132"
              width="272"
              height="80"
              rx="8"
              fill="#d1fae5"
              opacity="0.4"
              stroke="#10b981"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
          )}

          {/* Track 1: Tabla */}
          <text x="16" y="38" fontSize="10.5" fontWeight="700" fill={useTabla ? "#0284c7" : "#94a3b8"}>
            তবলা / বেজ
          </text>
          <line x1="110" y1="34" x2="450" y2="34" stroke="#e2e8f0" strokeWidth="1" />
          <path
            ref={tablaWaveRef}
            d="M112,34 L448,34"
            fill="none"
            stroke={useTabla ? "#0284c7" : "#cbd5e1"}
            strokeWidth="2.2"
            opacity={useTabla ? 0.9 : 0.4}
          />

          {/* Track 2: Guitar */}
          <text x="16" y="70" fontSize="10.5" fontWeight="700" fill={useGuitar ? "#7c3aed" : "#94a3b8"}>
            গিটার (হারমোনি)
          </text>
          <line x1="110" y1="66" x2="450" y2="66" stroke="#e2e8f0" strokeWidth="1" />
          <path
            ref={guitarWaveRef}
            d="M112,66 L448,66"
            fill="none"
            stroke={useGuitar ? "#7c3aed" : "#cbd5e1"}
            strokeWidth="2.2"
            opacity={useGuitar ? 0.9 : 0.4}
          />

          {/* Track 3: Flute */}
          <text x="16" y="102" fontSize="10.5" fontWeight="700" fill={useFlute ? "#0d9488" : "#94a3b8"}>
            বাঁশি (মেলোডি)
          </text>
          <line x1="110" y1="98" x2="450" y2="98" stroke="#e2e8f0" strokeWidth="1" />
          <path
            ref={fluteWaveRef}
            d="M112,98 L448,98"
            fill="none"
            stroke={useFlute ? "#0d9488" : "#cbd5e1"}
            strokeWidth="2.2"
            opacity={useFlute ? 0.9 : 0.4}
          />

          {/* Divider with superposition badge */}
          <line x1="16" y1="122" x2="456" y2="122" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4 4" />
          <rect x="175" y="112" width="170" height="20" rx="10" fill="#0f172a" />
          <text x="260" y="125" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#ffffff">
            ↓ বাতাসে তরঙ্গগুলোর সম্মিলিত যোগফল ↓
          </text>

          {/* Track 4: Combined Superposition Wave */}
          <text
            x="16"
            y="168"
            fontSize="10.5"
            fontWeight="800"
            fill={tuningMode === "harmony" ? "#059669" : "#dc2626"}
          >
            সম্মিলিত সংগীত
          </text>
          <text x="16" y="182" fontSize="9.5" fontWeight="600" fill="#64748b">
            (কানে পৌঁছানো ঢেউ)
          </text>
          <line x1="110" y1="172" x2="450" y2="172" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
          <path
            ref={combinedWaveRef}
            d="M112,172 L448,172"
            fill="none"
            stroke={tuningMode === "harmony" ? "#059669" : "#dc2626"}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          <text x="280" y="224" textAnchor="middle" fontSize="10" fontWeight="700" fill={tuningMode === "harmony" ? "#047857" : "#b91c1c"}>
            {activeCount === 0
              ? "কোনো তরঙ্গ নেই"
              : tuningMode === "harmony"
              ? "সম্মিলিত তরঙ্গটিও সুন্দর ও পর্যাবৃত্ত → সুরেলা সংগীত ✓"
              : "অনিয়মিত ধাক্কা ও ছন্দপতন → বেসুরো আওয়াজ ✗"}
          </text>
        </svg>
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
                  ? "bg-emerald-600 text-white"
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
