"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type SurfaceId = "mirror" | "wood" | "black";

interface SurfaceSpec {
  id: SurfaceId;
  label: string;
  reflectPercent: number;
  absorbPercent: number;
  surfaceColor: string;
  borderColor: string;
  summary: string;
}

const SURFACES: Record<SurfaceId, SurfaceSpec> = {
  mirror: {
    id: "mirror",
    label: "মসৃণ আয়না (৯০% প্রতিফলন)",
    reflectPercent: 90,
    absorbPercent: 10,
    surfaceColor: "#bae6fd",
    borderColor: "#0284c7",
    summary:
      "মসৃণ আয়নায় আঘাত করা প্রায় ৯০% ফোটনই বিপরীত দিকে ফেরত আসে; মাত্র ১০%-এর মতো ফোটন তলটি শোষণ করে নেয়!",
  },
  wood: {
    id: "wood",
    label: "সাধারণ মসৃণ কাঠ (৫০% প্রতিফলন)",
    reflectPercent: 50,
    absorbPercent: 50,
    surfaceColor: "#fde68a",
    borderColor: "#b45309",
    summary:
      "সাধারণ রঙিন বা কাঠের তলে প্রায় অর্ধেক ফোটন ফেরত আসে এবং বাকি অর্ধেক তলের পরমাণু শোষণ করে নেয়।",
  },
  black: {
    id: "black",
    label: "কালো রঙের তল (১৫% প্রতিফলন)",
    reflectPercent: 15,
    absorbPercent: 85,
    surfaceColor: "#1e293b",
    borderColor: "#0f172a",
    summary:
      "কালো তল প্রায় ৮৫% ফোটনই নিজের ভেতর শুষে নিয়ে তাপ শক্তিতে বদলে দেয়, খুব কম ফোটন ফেরত পাঠায় — তাই কালো জিনিস রোদে দ্রুত গরম হয়!",
  },
};

const PHOTON_SLOTS = 12;

export function LightReflectionLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [surfaceId, setSurfaceId] = useState<SurfaceId>("mirror");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [heatPulse, setHeatPulse] = useState<number>(0);

  const activeSurface = SURFACES[surfaceId];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const startX = 96;
      const startY = 58;
      const hitX = 235;
      const hitY = 152;
      const endX = 374;
      const endY = 58;

      const photons = gsap.utils.toArray<SVGCircleElement>(".refl-photon");
      const absorbRings = gsap.utils.toArray<SVGCircleElement>(".absorb-glow");
      const reflectThreshold = activeSurface.reflectPercent / 100;

      // Deterministic slots so reflection vs absorption ratio matches surface nicely
      const slotIsReflected = (slot: number) => {
        // Spread slots evenly across 0..11
        const rank = ((slot * 7 + 3) % PHOTON_SLOTS) / PHOTON_SLOTS;
        return rank < reflectThreshold;
      };

      const render = () => {
        const t = sim.t;
        let activeHeat = 0;

        photons.forEach((el, idx) => {
          const p = (t * 0.42 + idx / PHOTON_SLOTS) % 1;
          const isReflected = slotIsReflected(idx);

          if (p < 0.5) {
            // Incoming photon: Torch -> Surface hit point
            const q = p / 0.5;
            const px = startX + (hitX - startX) * q;
            const py = startY + (hitY - startY) * q;
            el.setAttribute("cx", px.toFixed(1));
            el.setAttribute("cy", py.toFixed(1));
            el.setAttribute("fill", "#facc15");
            el.setAttribute("stroke", "#ca8a04");
            el.setAttribute("opacity", (q < 0.1 ? q / 0.1 : 1).toFixed(2));
          } else if (isReflected) {
            // Reflected photon bounces back up-right at symmetric angle
            const q = (p - 0.5) / 0.5;
            const px = hitX + (endX - hitX) * q;
            const py = hitY + (endY - hitY) * q;
            el.setAttribute("cx", px.toFixed(1));
            el.setAttribute("cy", py.toFixed(1));
            el.setAttribute("fill", "#38bdf8");
            el.setAttribute("stroke", "#0284c7");
            el.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
          } else {
            // Absorbed photon sinks slightly into surface atoms & vanishes as heat
            const q = (p - 0.5) / 0.5;
            const sinkProgress = Math.min(1, q / 0.45);
            const px = hitX + (idx % 2 === 0 ? -8 : 8) * sinkProgress;
            const py = hitY + 18 * sinkProgress;
            el.setAttribute("cx", px.toFixed(1));
            el.setAttribute("cy", py.toFixed(1));
            el.setAttribute("fill", "#ef4444");
            el.setAttribute("stroke", "#b91c1c");
            el.setAttribute("opacity", Math.max(0, 1 - sinkProgress).toFixed(2));
            if (sinkProgress < 0.9) {
              activeHeat += 1;
            }
          }
        });

        absorbRings.forEach((ring, idx) => {
          const glow = activeHeat > 0 ? 0.25 + 0.2 * Math.sin(t * 10 + idx) : 0.05;
          ring.setAttribute("opacity", glow.toFixed(2));
        });

        setHeatPulse(activeHeat);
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
    { scope: containerRef, dependencies: [surfaceId, activeSurface], revertOnUpdate: true }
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

  return (
    <div
      ref={containerRef}
      className="my-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            GSAP অ্যানিমেশন · আলোর প্রতিফলন ও শোষণ
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            মসৃণ তলে লাইট মারলে ফোটন কীভাবে ফেরত আসে ও শোষিত হয়?
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(SURFACES) as SurfaceId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSurfaceId(id);
                setIsPlaying(true);
              }}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                surfaceId === id
                  ? "bg-sky-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {SURFACES[id].label}
            </button>
          ))}
        </div>
      </div>

      <p className="mb-3 rounded-xl bg-sky-50 px-4 py-2 text-xs font-semibold leading-relaxed text-sky-950 dark:bg-sky-950/40 dark:text-sky-200">
        {activeSurface.summary}
      </p>

      <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-3">
        <svg
          viewBox="0 0 470 215"
          className="w-full max-w-2xl"
          role="img"
          aria-label="টর্চলাইট থেকে ফোটন কণা মসৃণ তলে আঘাত করে কিছু প্রতিফলিত ও কিছু শোষিত হওয়ার অ্যানিমেশন"
        >
          {/* Normal line at point of incidence */}
          <line
            x1="235"
            y1="30"
            x2="235"
            y2="152"
            stroke="#475569"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <text x="235" y="22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
            অভিলম্ব
          </text>

          {/* Incident & Reflected Guide Paths */}
          <line
            x1="96"
            y1="58"
            x2="235"
            y2="152"
            stroke="#fde047"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            opacity="0.4"
          />
          <line
            x1="235"
            y1="152"
            x2="374"
            y2="58"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeDasharray="4 4"
            opacity="0.45"
          />

          {/* Torch / Flashlight angled at (96, 58) */}
          <g transform="translate(80, 48) rotate(34)">
            <rect x="-42" y="-11" width="38" height="22" rx="4" fill="#475569" stroke="#cbd5e1" strokeWidth="1.5" />
            <polygon points="-4,-11 10,-16 10,16 -4,11" fill="#64748b" stroke="#e2e8f0" strokeWidth="1.5" />
            <rect x="8" y="-14" width="4" height="28" fill="#fde047" />
          </g>
          <text x="58" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
            লাইট (টর্চ)
          </text>

          {/* Surface Layer with embedded atoms */}
          <rect
            x="44"
            y="152"
            width="382"
            height="34"
            rx="4"
            fill={activeSurface.surfaceColor}
            stroke={activeSurface.borderColor}
            strokeWidth="2.2"
          />
          {/* Surface atoms */}
          {Array.from({ length: 16 }).map((_, i) => (
            <circle
              key={`atom-${i}`}
              cx={62 + i * 23}
              cy="169"
              r="3.2"
              fill={surfaceId === "black" ? "#475569" : "#64748b"}
              opacity="0.55"
            />
          ))}

          {/* Heat absorption glow inside surface around impact point */}
          <circle
            className="absorb-glow"
            cx="225"
            cy="169"
            r="14"
            fill="#ef4444"
            opacity="0.1"
          />
          <circle
            className="absorb-glow"
            cx="245"
            cy="169"
            r="14"
            fill="#ef4444"
            opacity="0.1"
          />

          {/* 12 Photons (Incoming Yellow -> Reflected Blue OR Absorbed Red) */}
          {Array.from({ length: PHOTON_SLOTS }).map((_, i) => (
            <circle
              key={`ph-${i}`}
              className="refl-photon"
              cx="96"
              cy="58"
              r="4.6"
              fill="#facc15"
              stroke="#ca8a04"
              strokeWidth="1.3"
              opacity="0"
            />
          ))}

          {/* Labels */}
          <text x="148" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047" transform="rotate(34 148 122)">
            আপতিত ফোটন →
          </text>
          <text x="322" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill="#38bdf8" transform="rotate(-34 322 122)">
            প্রতিফলিত ফোটন ↗
          </text>

          <text x="235" y="204" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e2e8f0">
            নীল ফোটন = তল থেকে ফেরত (প্রতিফলন: {toBanglaDigits(activeSurface.reflectPercent)}%) · লাল বিন্দু = তলে শোষিত (শোষণ: {toBanglaDigits(activeSurface.absorbPercent)}%)
          </text>
        </svg>
      </div>

      {/* Live Breakdown Cards */}
      <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-xl bg-amber-50 p-2.5 dark:bg-amber-950/30">
          <div className="text-[11px] text-amber-800 dark:text-amber-300">আগত ফোটন</div>
          <div className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
            {toBanglaDigits(100)}%
          </div>
        </div>
        <div className="rounded-xl bg-sky-50 p-2.5 dark:bg-sky-950/30">
          <div className="text-[11px] text-sky-800 dark:text-sky-300">বিপরীত দিকে প্রতিফলন</div>
          <div className="text-sm font-extrabold text-sky-900 dark:text-sky-200">
            ≈ {toBanglaDigits(activeSurface.reflectPercent)}%
          </div>
        </div>
        <div className="rounded-xl bg-rose-50 p-2.5 dark:bg-rose-950/30">
          <div className="text-[11px] text-rose-800 dark:text-rose-300">
            তলে শোষণ {heatPulse > 0 ? "(তাপ হচ্ছে)" : ""}
          </div>
          <div className="text-sm font-extrabold text-rose-900 dark:text-rose-200">
            ≈ {toBanglaDigits(activeSurface.absorbPercent)}%
          </div>
        </div>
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
                  ? "bg-sky-600 text-white"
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
