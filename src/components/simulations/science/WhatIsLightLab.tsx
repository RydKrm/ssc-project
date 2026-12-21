"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TabMode = "vision" | "photon" | "spectrum";
type SpectrumBand = "radio" | "red" | "green" | "violet" | "xray";

interface BandInfo {
  id: SpectrumBand;
  label: string;
  wavelengthLabel: string;
  wlPx: number;
  color: string;
  visible: boolean;
  summary: string;
}

const BANDS: Record<SpectrumBand, BandInfo> = {
  radio: {
    id: "radio",
    label: "রেডিও তরঙ্গ (অদৃশ্য)",
    wavelengthLabel: "অনেক লম্বা (> ১ mm)",
    wlPx: 190,
    color: "#64748b",
    visible: false,
    summary:
      "এর তরঙ্গদৈর্ঘ্য অনেক বড় হওয়ায় আমাদের চোখ দেখতে পায় না — তবে মোবাইল ও রেডিও সিগন্যাল এভাবেই চলে!",
  },
  red: {
    id: "red",
    label: "লাল আলো (~৭০০ nm)",
    wavelengthLabel: "৭০০ ন্যানোমিটার",
    wlPx: 135,
    color: "#ef4444",
    visible: true,
    summary:
      "দৃশ্যমান আলোর সবচেয়ে লম্বা তরঙ্গ হলো লাল! তাই কুয়াশা বা দূর থেকেও লাল আলো (ট্রাফিক সিগন্যাল) সহজে দেখা যায়।",
  },
  green: {
    id: "green",
    label: "সবুজ আলো (~৫৫০ nm)",
    wavelengthLabel: "৫৫০ ন্যানোমিটার",
    wlPx: 105,
    color: "#10b981",
    visible: true,
    summary:
      "মানুষের চোখ মাঝারি তরঙ্গদৈর্ঘ্যের সবুজ-হলুদ রঙের প্রতি সবচেয়ে বেশি সংবেদনশীল!",
  },
  violet: {
    id: "violet",
    label: "বেগুনি আলো (~৪০০ nm)",
    wavelengthLabel: "৪০০ ন্যানোমিটার",
    wlPx: 75,
    color: "#8b5cf6",
    visible: true,
    summary:
      "দৃশ্যমান আলোর সবচেয়ে ছোট তরঙ্গ ও বেশি কম্পাঙ্কের আলো হলো বেগুনি রঙ।",
  },
  xray: {
    id: "xray",
    label: "এক্স-রে (অদৃশ্য)",
    wavelengthLabel: "অতি ক্ষুদ্র (< ১০ nm)",
    wlPx: 38,
    color: "#0ea5e9",
    visible: false,
    summary:
      "কম্পাঙ্ক ও শক্তি এত বেশি যে আমাদের চোখ দেখতে পায় না — তবে হাড়ের ছবি (X-ray) তুলতে শরীর ভেদ করে চলে যায়!",
  },
};

const MODE_HEADER: Record<TabMode, { badge: string; title: string }> = {
  vision: {
    badge: "GSAP অ্যানিমেশন · আমরা দেখি কীভাবে?",
    title: "আলো উৎস থেকে বস্তুতে পড়ে চোখে ফিরে আসার প্রক্রিয়া",
  },
  photon: {
    badge: "GSAP অ্যানিমেশন · ফোটন কণা ও শক্তি বহন",
    title: "টর্চলাইট ধরলে কীভাবে অসংখ্য ফোটন কণা বের হয়ে চারদিকে ছড়িয়ে পড়ে",
  },
  spectrum: {
    badge: "GSAP অ্যানিমেশন · দৃশ্যমান ও অদৃশ্য আলো",
    title: "তরঙ্গদৈর্ঘ্য ভেদে আলোর রঙ ও চোখের দেখার সীমা",
  },
};

export function WhatIsLightLab({ mode = "vision" }: { mode?: TabMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const visionRay1Ref = useRef<SVGCircleElement>(null);
  const visionRay2Ref = useRef<SVGCircleElement>(null);
  const specWaveRef = useRef<SVGPathElement>(null);

  const [lampOn, setLampOn] = useState<boolean>(true);
  const [torchOn, setTorchOn] = useState<boolean>(true);
  const [bandId, setBandId] = useState<SpectrumBand>("green");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const activeBand = BANDS[bandId];
  const headerInfo = MODE_HEADER[mode];
  const tab = mode;

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (tab === "vision") {
          if (!lampOn) {
            if (visionRay1Ref.current) visionRay1Ref.current.setAttribute("opacity", "0");
            if (visionRay2Ref.current) visionRay2Ref.current.setAttribute("opacity", "0");
            return;
          }
          // Ray goes Bulb (74, 52) -> Book (232, 134) -> Eye (392, 68)
          const cycle = t % 2.4;
          if (cycle < 1.2) {
            const p = cycle / 1.2;
            const x = 74 + (232 - 74) * p;
            const y = 52 + (134 - 52) * p;
            if (visionRay1Ref.current) {
              visionRay1Ref.current.setAttribute("cx", x.toFixed(1));
              visionRay1Ref.current.setAttribute("cy", y.toFixed(1));
              visionRay1Ref.current.setAttribute("opacity", "1");
            }
            if (visionRay2Ref.current) {
              visionRay2Ref.current.setAttribute("opacity", "0");
            }
          } else {
            const p = (cycle - 1.2) / 1.2;
            const x = 232 + (392 - 232) * p;
            const y = 134 + (68 - 134) * p;
            if (visionRay1Ref.current) {
              visionRay1Ref.current.setAttribute("opacity", "0");
            }
            if (visionRay2Ref.current) {
              visionRay2Ref.current.setAttribute("cx", x.toFixed(1));
              visionRay2Ref.current.setAttribute("cy", y.toFixed(1));
              visionRay2Ref.current.setAttribute("opacity", "1");
            }
          }
        } else if (tab === "photon") {
          const photons = gsap.utils.toArray<SVGCircleElement>(".torch-photon");
          photons.forEach((el, idx) => {
            if (!torchOn) {
              el.setAttribute("opacity", "0");
              return;
            }
            const streamIdx = idx % 8; // 8 spread angles from -30deg to +30deg
            const waveSlot = Math.floor(idx / 8); // 3 staggered waves per angle = 24 photons
            const angleDeg = -28 + streamIdx * 8;
            const angleRad = (angleDeg * Math.PI) / 180;
            const p = (t * 0.55 + waveSlot * 0.33 + streamIdx * 0.04) % 1;
            const dist = p * 340;
            const px = 94 + dist * Math.cos(angleRad);
            const py = 104 + dist * Math.sin(angleRad);
            el.setAttribute("cx", px.toFixed(1));
            el.setAttribute("cy", py.toFixed(1));
            el.setAttribute("opacity", (p < 0.08 ? p / 0.08 : 1 - p * 0.35).toFixed(2));
          });
        } else {
          const pts: string[] = [];
          const k = (Math.PI * 2) / activeBand.wlPx;
          const omega = Math.PI * 2.2 * (110 / activeBand.wlPx);
          for (let x = 42; x <= 336; x += 3) {
            const y = 104 - 28 * Math.sin(k * (x - 42) - omega * t);
            pts.push(`${x === 42 ? "M" : "L"}${x},${y.toFixed(1)}`);
          }
          if (specWaveRef.current) {
            specWaveRef.current.setAttribute("d", pts.join(" "));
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
    {
      scope: containerRef,
      dependencies: [tab, lampOn, torchOn, bandId, activeBand],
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

  return (
    <div
      ref={containerRef}
      className="my-6 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:my-8 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            {headerInfo.badge}
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {headerInfo.title}
          </h4>
        </div>
      </div>

      {tab === "vision" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {lampOn
                ? "বাল্ব চালু: আলো প্রথমে বইয়ে পড়ে, তারপর বই থেকে প্রতিফলিত হয়ে আমাদের চোখে ঢুকলে তবেই বইটি দেখা যায়!"
                : "বাল্ব বন্ধ (অন্ধকার): সামনে বই আছে, চোখও খোলা — কিন্তু আলো না থাকায় কিছুই দেখা যাচ্ছে না!"}
            </p>
            <button
              type="button"
              onClick={() => setLampOn((v) => !v)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                lampOn
                  ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                  : "bg-slate-800 text-amber-300 hover:bg-slate-700"
              }`}
            >
              {lampOn ? "বাল্ব বন্ধ করো (অন্ধকার দেখো)" : "বাল্ব চালু করো 💡"}
            </button>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl p-2">
            <svg
              viewBox="0 0 470 205"
              className="w-full max-w-2xl rounded-xl"
              role="img"
              aria-label="আলো উৎস থেকে বস্তুতে পড়ে প্রতিফলিত হয়ে চোখে পৌঁছানোর অ্যানিমেশন"
            >
              {/* Room background changes with light on/off */}
              <rect
                x="0"
                y="0"
                width="470"
                height="205"
                rx="12"
                fill={lampOn ? "#fffbeb" : "#0f172a"}
              />

              {/* Bulb at top left */}
              <line x1="74" y1="0" x2="74" y2="30" stroke="#64748b" strokeWidth="3" />
              <circle
                cx="74"
                cy="48"
                r="18"
                fill={lampOn ? "#fde047" : "#334155"}
                stroke={lampOn ? "#eab308" : "#475569"}
                strokeWidth="2.5"
              />
              {lampOn && (
                <circle cx="74" cy="48" r="28" fill="#fef08a" opacity="0.35" />
              )}
              <text
                x="74"
                y="84"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill={lampOn ? "#b45309" : "#94a3b8"}
              >
                আলোর উৎস
              </text>

              {/* Path arrows (dashed guide when lamp is ON) */}
              {lampOn && (
                <>
                  <line
                    x1="88"
                    y1="59"
                    x2="220"
                    y2="128"
                    stroke="#f59e0b"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    opacity="0.7"
                  />
                  <line
                    x1="244"
                    y1="128"
                    x2="372"
                    y2="76"
                    stroke="#0ea5e9"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                    opacity="0.7"
                  />
                  <text x="145" y="108" fontSize="9.5" fontWeight="700" fill="#d97706" transform="rotate(26 145 108)">
                    আপতিত আলো →
                  </text>
                  <text x="310" y="114" fontSize="9.5" fontWeight="700" fill="#0284c7" transform="rotate(-22 310 114)">
                    প্রতিফলিত আলো →
                  </text>
                </>
              )}

              {/* Book (Non-luminous object) */}
              <rect
                x="198"
                y="134"
                width="68"
                height="34"
                rx="5"
                fill={lampOn ? "#38bdf8" : "#1e293b"}
                stroke={lampOn ? "#0369a1" : "#334155"}
                strokeWidth="2"
              />
              <text
                x="232"
                y="155"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill={lampOn ? "#ffffff" : "#475569"}
              >
                বই (বস্তু)
              </text>

              {/* Human Eye on right */}
              <path
                d="M368,68 Q398,42 428,68 Q398,94 368,68 Z"
                fill="#ffffff"
                stroke={lampOn ? "#0f172a" : "#475569"}
                strokeWidth="2.5"
              />
              <circle cx="394" cy="68" r="10" fill={lampOn ? "#0284c7" : "#334155"} />
              <circle cx="394" cy="68" r="4.5" fill="#0f172a" />
              <text
                x="398"
                y="104"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill={lampOn ? "#0f172a" : "#94a3b8"}
              >
                মানুষের চোখ
              </text>

              {/* Moving Photon packets */}
              <circle ref={visionRay1Ref} cx="74" cy="52" r="5.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="1.5" />
              <circle ref={visionRay2Ref} cx="232" cy="134" r="5.5" fill="#0ea5e9" stroke="#ffffff" strokeWidth="1.5" />

              {/* Bottom summary */}
              <text
                x="235"
                y="190"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill={lampOn ? "#15803d" : "#f87171"}
              >
                {lampOn
                  ? "বই চোখে পরিষ্কার দেখা যাচ্ছে ✓ (বইয়ের প্রতিফলিত আলো চোখে পৌঁছেছে)"
                  : "অন্ধকারে কিছুই দেখা যাচ্ছে না ✗ (চোখে কোনো আলো পৌঁছায়নি)"}
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === "photon" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {torchOn
                ? "লাইট চালু: টর্চ থেকে একসাথে অসংখ্য ছোট ছোট ফোটন কণা বের হয়ে শক্তি নিয়ে চারদিকে ছড়িয়ে পড়ছে!"
                : "লাইট বন্ধ: কোনো ফোটন কণা বের হচ্ছে না, তাই শক্তিও যাচ্ছে না ও চারদিকে অন্ধকার!"}
            </p>
            <button
              type="button"
              onClick={() => setTorchOn((v) => !v)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                torchOn
                  ? "bg-amber-500 text-slate-950 hover:bg-amber-400"
                  : "bg-slate-800 text-amber-300 hover:bg-slate-700"
              }`}
            >
              {torchOn ? "টর্চ বন্ধ করো" : "টর্চ জ্বালাও 🔦"}
            </button>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 470 205"
              className="w-full max-w-2xl"
              role="img"
              aria-label="টর্চলাইট থেকে অসংখ্য ফোটন কণা বের হয়ে শক্তি নিয়ে চারদিকে ছড়িয়ে পড়ার অ্যানিমেশন"
            >
              {/* Soft light beam cone when torch is ON */}
              {torchOn && (
                <polygon
                  points="92,90 450,10 450,198 92,118"
                  fill="#fde047"
                  opacity="0.11"
                />
              )}

              {/* Torch / Flashlight on left */}
              <rect x="20" y="90" width="52" height="28" rx="6" fill="#475569" stroke="#94a3b8" strokeWidth="1.8" />
              <polygon points="72,90 92,80 92,128 72,118" fill="#64748b" stroke="#cbd5e1" strokeWidth="1.8" />
              <rect
                x="90"
                y="82"
                width="6"
                height="44"
                rx="2"
                fill={torchOn ? "#fde047" : "#334155"}
              />
              <rect
                x="40"
                y="86"
                width="14"
                height="5"
                rx="2"
                fill={torchOn ? "#f59e0b" : "#1e293b"}
              />
              <text x="56" y="146" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#cbd5e1">
                টর্চলাইট
              </text>

              {/* 24 Flying Photon Energy Packets */}
              {Array.from({ length: 24 }).map((_, i) => (
                <circle
                  key={i}
                  className="torch-photon"
                  cx="94"
                  cy="104"
                  r={i % 2 === 0 ? 4.8 : 3.8}
                  fill="#fde047"
                  stroke="#f59e0b"
                  strokeWidth="1.4"
                  opacity="0"
                />
              ))}

              {/* Target objects on right receiving light energy */}
              <circle cx="424" cy="54" r="16" fill={torchOn ? "#22c55e" : "#1e293b"} stroke="#475569" strokeWidth="1.5" />
              <text x="424" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={torchOn ? "#86efac" : "#64748b"}>
                গাছ/বস্তু
              </text>

              <rect x="406" y="128" width="36" height="28" rx="5" fill={torchOn ? "#38bdf8" : "#1e293b"} stroke="#475569" strokeWidth="1.5" />
              <text x="424" y="170" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={torchOn ? "#7dd3fc" : "#64748b"}>
                দেয়াল/পাতা
              </text>

              <text x="245" y="192" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={torchOn ? "#fde047" : "#94a3b8"}>
                {torchOn
                  ? "প্রতিটি হলুদ বিন্দুই একটি ফোটন কণা — এরা শক্তি নিয়ে চারদিকে ছুটছে →"
                  : "টর্চ জ্বালালেই কোটি কোটি ফোটন কণা বের হয়ে শক্তি ছড়িয়ে দেবে"}
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === "spectrum" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(BANDS) as SpectrumBand[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setBandId(id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  bandId === id
                    ? "bg-violet-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {BANDS[id].label}
              </button>
            ))}
          </div>

          <p className="rounded-xl bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
            {activeBand.summary}
          </p>

          <div className="flex justify-center rounded-xl bg-slate-50 p-1.5 sm:p-3 dark:bg-slate-950">
            <svg viewBox="0 0 470 198" className="w-full max-w-2xl" role="img" aria-label="দৃশ্যমান ও অদৃশ্য আলোর তরঙ্গদৈর্ঘ্য তুলনা">
              <line x1="38" y1="104" x2="340" y2="104" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="4 4" />
              <path
                ref={specWaveRef}
                d="M42,104 L336,104"
                fill="none"
                stroke={activeBand.color}
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <text x="188" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeBand.color}>
                তরঙ্গদৈর্ঘ্য: {activeBand.wavelengthLabel}
              </text>

              {/* Eye visibility indicator box on right */}
              <rect
                x="352"
                y="54"
                width="104"
                height="96"
                rx="12"
                fill={activeBand.visible ? "#ecfdf5" : "#fef2f2"}
                stroke={activeBand.visible ? "#10b981" : "#f87171"}
                strokeWidth="2"
              />
              <text
                x="404"
                y="88"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#334155"
              >
                মানুষের চোখ
              </text>
              <text
                x="404"
                y="112"
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill={activeBand.visible ? "#059669" : "#dc2626"}
              >
                {activeBand.visible ? "দেখতে পায় ✓" : "দেখতে পায় না ✗"}
              </text>

              <text x="188" y="182" textAnchor="middle" fontSize="10.5" fill="#475569">
                আমাদের চোখ কেবল ৪০০ nm (বেগুনি) থেকে ৭০০ nm (লাল) পর্যন্ত অংশই দেখতে পায়!
              </text>
            </svg>
          </div>
        </div>
      )}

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
                  ? "bg-amber-600 text-white"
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
