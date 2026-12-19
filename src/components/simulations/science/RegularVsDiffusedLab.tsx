"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type ViewMode = "compare" | "regular" | "diffused";

interface RaySegment {
  sx: number;
  sy: number;
  hx: number;
  hy: number;
  ex: number;
  ey: number;
  nx: number;
  ny: number;
  absorbed?: boolean;
}

const COMPARE_REGULAR_RAYS: RaySegment[] = [
  { sx: 38, sy: 42, hx: 95, hy: 146, ex: 152, ey: 42, nx: 95, ny: 92 },
  { sx: 68, sy: 42, hx: 125, hy: 146, ex: 182, ey: 42, nx: 125, ny: 92 },
  { sx: 98, sy: 42, hx: 155, hy: 146, ex: 212, ey: 42, nx: 155, ny: 92 },
];

const COMPARE_DIFFUSED_RAYS: RaySegment[] = [
  // Hits left-tilted slope -> bounces far left
  { sx: 274, sy: 42, hx: 312, hy: 138, ex: 266, ey: 54, nx: 290, ny: 94 },
  // Hits steep right slope -> bounces steeply right
  { sx: 304, sy: 42, hx: 344, hy: 152, ex: 424, ey: 88, nx: 374, ny: 108 },
  // Hits valley / deep groove -> bounces nearly straight up (partially dimmer)
  { sx: 334, sy: 42, hx: 376, hy: 140, ex: 368, ey: 42, nx: 366, ny: 90, absorbed: true },
];

const FULL_REGULAR_RAYS: RaySegment[] = [
  { sx: 64, sy: 38, hx: 146, hy: 150, ex: 228, ey: 38, nx: 146, ny: 84 },
  { sx: 112, sy: 38, hx: 194, hy: 150, ex: 276, ey: 38, nx: 194, ny: 84 },
  { sx: 160, sy: 38, hx: 242, hy: 150, ex: 324, ey: 38, nx: 242, ny: 84 },
  { sx: 208, sy: 38, hx: 290, hy: 150, ex: 372, ey: 38, nx: 290, ny: 84 },
];

const FULL_DIFFUSED_RAYS: RaySegment[] = [
  // Tilted normal left -> reflects back left
  { sx: 68, sy: 38, hx: 138, hy: 142, ex: 92, ey: 44, nx: 110, ny: 88 },
  // Tilted normal right -> reflects steeply right
  { sx: 118, sy: 38, hx: 192, hy: 154, ex: 332, ey: 84, nx: 234, ny: 108 },
  // Slight left tilt -> reflects high up-left
  { sx: 168, sy: 38, hx: 244, hy: 138, ex: 224, ey: 38, nx: 222, ny: 82 },
  // Steep right tilt -> reflects low right
  { sx: 218, sy: 38, hx: 300, hy: 158, ex: 422, ey: 114, nx: 342, ny: 114, absorbed: true },
];

export function RegularVsDiffusedLab({ mode }: { mode?: ViewMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [viewState, setViewState] = useState<ViewMode>(mode ?? "compare");
  const view = mode ?? viewState;
  const setView = setViewState;
  const [showNormals, setShowNormals] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const activeRays: RaySegment[] =
    view === "compare"
      ? [...COMPARE_REGULAR_RAYS, ...COMPARE_DIFFUSED_RAYS]
      : view === "regular"
      ? FULL_REGULAR_RAYS
      : FULL_DIFFUSED_RAYS;

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const pulses = gsap.utils.toArray<SVGCircleElement>(".rd-pulse");

      const render = () => {
        const t = sim.t;
        const n = activeRays.length;

        pulses.forEach((el, idx) => {
          const ray = activeRays[idx % n];
          const waveSlot = Math.floor(idx / n);
          const p = (t * 0.45 + waveSlot * 0.5) % 1;

          if (p < 0.5) {
            const q = p / 0.5;
            el.setAttribute("cx", (ray.sx + (ray.hx - ray.sx) * q).toFixed(1));
            el.setAttribute("cy", (ray.sy + (ray.hy - ray.sy) * q).toFixed(1));
            el.setAttribute("fill", "#facc15");
            el.setAttribute("opacity", (q < 0.1 ? q / 0.1 : 1).toFixed(2));
          } else {
            const q = (p - 0.5) / 0.5;
            el.setAttribute("cx", (ray.hx + (ray.ex - ray.hx) * q).toFixed(1));
            el.setAttribute("cy", (ray.hy + (ray.ey - ray.hy) * q).toFixed(1));
            el.setAttribute("fill", ray.absorbed ? "#fb923c" : "#38bdf8");
            const fade = ray.absorbed ? 0.65 : 1;
            el.setAttribute("opacity", ((q > 0.85 ? (1 - q) / 0.15 : 1) * fade).toFixed(2));
          }
        });
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: 5,
        duration: 5,
        ease: "none",
        onUpdate: render,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [view, activeRays], revertOnUpdate: true }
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
            {view === "regular"
              ? "GSAP অ্যানিমেশন · নিয়মিত প্রতিফলন"
              : view === "diffused"
              ? "GSAP অ্যানিমেশন · ব্যাপ্ত প্রতিফলন"
              : "GSAP অ্যানিমেশন · নিয়মিত বনাম ব্যাপ্ত প্রতিফলন"}
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {view === "regular"
              ? "মসৃণ তলে আলোর নিয়মিত প্রতিফলন"
              : view === "diffused"
              ? "অমসৃণ তলে আলোর ব্যাপ্ত প্রতিফলন"
              : "মসৃণ ও অমসৃণ তলে আলোর প্রতিফলন (পাশাপাশি তুলনা)"}
          </h4>
        </div>

        {!mode && (
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "compare", label: "পাশাপাশি তুলনা" },
              { id: "regular", label: "মসৃণ তল (নিয়মিত)" },
              { id: "diffused", label: "অমসৃণ তল (ব্যাপ্ত)" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setView(item.id as ViewMode);
                  setIsPlaying(true);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  view === item.id
                    ? "bg-sky-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="flex-1 rounded-xl bg-sky-50 px-3.5 py-2 text-xs font-semibold text-sky-950 dark:bg-sky-950/40 dark:text-sky-200">
          {view === "compare"
            ? "বামে মসৃণ আয়নায় সমান্তরাল রশ্মি সমান্তরাল হয়েই ফেরে (স্পষ্ট প্রতিবিম্ব হয়); ডানে অমসৃণ তলে রশ্মিগুলো চারদিকে ছড়িয়ে পড়ে (ঘর আলোকিত হয়)!"
            : view === "regular"
            ? "নিয়মিত প্রতিফলন: প্রতিটি বিন্দুতে অভিলম্বগুলো সমান্তরাল, তাই আপতিত সমান্তরাল রশ্মিগুলো একই কোণে সমান্তরালভাবেই ফিরে যায়!"
            : "ব্যাপ্ত প্রতিফলন: প্রতিটি বিন্দুতে প্রতিফলনের নিয়ম (আপতন কোণ = প্রতিফলন কোণ) ঠিকই মেনে চলে, কিন্তু অভিলম্ব বাঁকা থাকায় রশ্মিগুলো নানা দিকে ছড়িয়ে যায়!"}
        </p>

        <button
          type="button"
          onClick={() => setShowNormals((v) => !v)}
          className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
            showNormals
              ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
              : "border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          {showNormals ? "অভিলম্ব দেখাচ্ছে ✓" : "অভিলম্ব দেখাও"}
        </button>
      </div>

      <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-3">
        <svg
          viewBox="0 0 470 210"
          className="w-full max-w-2xl"
          role="img"
          aria-label="মসৃণ তলে নিয়মিত প্রতিফলন এবং অমসৃণ তলে ব্যাপ্ত প্রতিফলনের অ্যানিমেশন"
        >
          {view === "compare" && (
            <>
              {/* Center divider */}
              <line x1="235" y1="12" x2="235" y2="195" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* Left title */}
              <text x="118" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#7dd3fc">
                মসৃণ তল (নিয়মিত প্রতিফলন)
              </text>
              {/* Right title */}
              <text x="352" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fcd34d">
                অমসৃণ তল (ব্যাপ্ত প্রতিফলন)
              </text>

              {/* Left Smooth Mirror */}
              <rect x="24" y="146" width="194" height="22" rx="3" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <text x="121" y="161" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0c4a6e">
                আয়না / শান্ত পানি
              </text>

              {/* Right Rough Surface */}
              <path
                d="M252,146 L290,146 L312,134 L344,158 L376,136 L402,154 L446,146 L446,168 L252,168 Z"
                fill="#92400e"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <text x="349" y="163" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fef3c7">
                কাগজ / দেয়াল / ঢেউ
              </text>

              <text x="118" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="#38bdf8">
                রশ্মি সমান্তরাল ফেরে → স্পষ্ট ছবি ✓
              </text>
              <text x="352" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fbbf24">
                রশ্মি চারদিকে ছড়ায় → সব দেখা যায় ✓
              </text>
            </>
          )}

          {view === "regular" && (
            <>
              <text x="235" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7dd3fc">
                মসৃণ তলে নিয়মিত প্রতিফলন (সব অভিলম্ব সমান্তরাল)
              </text>
              <rect x="44" y="150" width="382" height="24" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <text x="235" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0c4a6e">
                মসৃণ আয়না বা স্থির পানির পৃষ্ঠ
              </text>
              <text x="235" y="196" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#38bdf8">
                সবগুলো প্রতিফলিত নীল রশ্মি একদম সমান্তরাল → স্পষ্ট প্রতিবিম্ব গঠিত হয়!
              </text>
            </>
          )}

          {view === "diffused" && (
            <>
              <text x="235" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fcd34d">
                অমসৃণ তলে ব্যাপ্ত প্রতিফলন (একেক বিন্দুতে অভিলম্বের দিক আলাদা)
              </text>
              <path
                d="M44,150 L110,150 L138,136 L192,162 L244,132 L300,164 L350,140 L426,150 L426,174 L44,174 Z"
                fill="#92400e"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <text x="235" y="169" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fef3c7">
                অমসৃণ কাগজ, কাঠ বা দেয়ালের পৃষ্ঠ
              </text>
              <text x="235" y="196" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fbbf24">
                সব রশ্মি চারদিকে ছড়িয়ে যাওয়ায় ঘরের সব কোণ থেকে বস্তুটি দেখা যায়!
              </text>
            </>
          )}

          {/* Ray guide lines + optional Normals */}
          {activeRays.map((ray, i) => (
            <g key={`r-${i}`}>
              {showNormals && (
                <line
                  x1={ray.hx}
                  y1={ray.hy}
                  x2={ray.nx}
                  y2={ray.ny}
                  stroke="#10b981"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                  opacity="0.75"
                />
              )}
              <line
                x1={ray.sx}
                y1={ray.sy}
                x2={ray.hx}
                y2={ray.hy}
                stroke="#fde047"
                strokeWidth="1.8"
                opacity="0.45"
              />
              <line
                x1={ray.hx}
                y1={ray.hy}
                x2={ray.ex}
                y2={ray.ey}
                stroke={ray.absorbed ? "#fb923c" : "#38bdf8"}
                strokeWidth="1.8"
                opacity={ray.absorbed ? "0.45" : "0.6"}
              />
            </g>
          ))}

          {/* Animated Photon Pulses (2 waves per ray) */}
          {Array.from({ length: activeRays.length * 2 }).map((_, idx) => (
            <circle
              key={`p-${idx}`}
              className="rd-pulse"
              cx="0"
              cy="0"
              r="3.8"
              fill="#facc15"
              opacity="0"
            />
          ))}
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
