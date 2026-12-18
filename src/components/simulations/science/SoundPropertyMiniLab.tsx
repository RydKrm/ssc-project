"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export type SoundPropertyType = "loudness" | "pitch" | "timbre";

interface LoudnessLevel {
  id: "whisper" | "normal" | "loud";
  label: string;
  ampScale: number;
  db: number;
  color: string;
  desc: string;
}

const LOUDNESS_LEVELS: Record<LoudnessLevel["id"], LoudnessLevel> = {
  whisper: {
    id: "whisper",
    label: "ফিসফিসানি (A = ১x)",
    ampScale: 1,
    db: 30,
    color: "#38bdf8",
    desc: "বিস্তার কম (১ গুণ) → শব্দের তীব্রতা ১ গুণ → কানের পর্দা খুব হালকা কাঁপছে।",
  },
  normal: {
    id: "normal",
    label: "স্বাভাবিক কথা (A = ২x)",
    ampScale: 2,
    db: 60,
    color: "#0ea5e9",
    desc: "বিস্তার ২ গুণ হলে তীব্রতা (I ∝ A²) বেড়ে ২² = ৪ গুণ হয় → স্পষ্ট স্বাভাবিক শব্দ!",
  },
  loud: {
    id: "loud",
    label: "জোরালো চিৎকার (A = ৩x)",
    ampScale: 3,
    db: 90,
    color: "#ef4444",
    desc: "বিস্তার ৩ গুণ হলে তীব্রতা ৩² = ৯ গুণ বেড়ে যায় → কানের পর্দায় প্রবল ধাক্কা লাগে!",
  },
};

interface PitchLevel {
  id: "low" | "mid" | "high";
  label: string;
  freqMult: number;
  hzText: string;
  color: string;
  desc: string;
}

const PITCH_LEVELS: Record<PitchLevel["id"], PitchLevel> = {
  low: {
    id: "low",
    label: "গম্ভীর / মোটা (১০০ Hz)",
    freqMult: 0.75,
    hzText: "১০০ Hz",
    color: "#d97706",
    desc: "কম্পাঙ্ক কম হওয়ায় ঢেউগুলো দূরে দূরে ও ধীর গতিতে কাঁপে — বাঘের গর্জন বা ঢোলের আওয়াজের মতো মোটা শোনায়।",
  },
  mid: {
    id: "mid",
    label: "মাঝারি সুর (২২০ Hz)",
    freqMult: 1.4,
    hzText: "২২০ Hz",
    color: "#0284c7",
    desc: "স্বাভাবিক মাঝারি কম্পাঙ্কে বিস্তার একই থাকলেও সুরটি মাঝারি তীক্ষ্ণতায় শোনায়।",
  },
  high: {
    id: "high",
    label: "চিকন / তীক্ষ্ণ (৫০০ Hz)",
    freqMult: 2.5,
    hzText: "৫০০ Hz",
    color: "#db2777",
    desc: "বিস্তার একই থাকলেও কম্পাঙ্ক অনেক বেশি! প্রতি সেকেন্ডে বেশি ঢেউ তৈরি হওয়ায় বাঁশি বা পাখির ডাকের মতো চিকন শোনায়।",
  },
};

interface TimbrePreset {
  id: "flute" | "guitar" | "harmonium";
  label: string;
  h2: number;
  h3: number;
  h4: number;
  color: string;
  desc: string;
}

const TIMBRE_PRESETS: Record<TimbrePreset["id"], TimbrePreset> = {
  flute: {
    id: "flute",
    label: "বাঁশি (প্রায় বিশুদ্ধ)",
    h2: 0.1,
    h3: 0.04,
    h4: 0,
    color: "#0d9488",
    desc: "বাঁশিতে উপসুর খুবই কম থাকে, তাই মূল সুরের (f) সাথে মিশে প্রায় মসৃণ সাইন তরঙ্গ তৈরি হয়।",
  },
  guitar: {
    id: "guitar",
    label: "গিটার (তারের সুর)",
    h2: 0.52,
    h3: 0.32,
    h4: 0.15,
    color: "#7c3aed",
    desc: "গিটারের তারে মূল সুরের (f) সাথে ২f, ৩f ও ৪f উপসুর জোরালোভাবে মেশায় তরঙ্গে তীক্ষ্ণ খাঁজ তৈরি হয়।",
  },
  harmonium: {
    id: "harmonium",
    label: "হারমোনিয়াম / মানবকণ্ঠ",
    h2: 0.35,
    h3: 0.45,
    h4: 0.25,
    color: "#ea580c",
    desc: "৩য় ও ৪র্থ উপসুরের প্রাধান্য থাকায় তরঙ্গের চূড়াগুলো চ্যাপ্টা বা দুই মাথাবিশিষ্ট অনন্য রূপ নেয়।",
  },
};

export function SoundPropertyMiniLab({ property }: { property: SoundPropertyType }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const mainWaveRef = useRef<SVGPathElement>(null);
  const baseToneRef = useRef<SVGPathElement>(null);
  const overtoneRef = useRef<SVGPathElement>(null);
  const eardrumRef = useRef<SVGLineElement>(null);
  const forkTopRef = useRef<SVGPathElement>(null);
  const forkBottomRef = useRef<SVGPathElement>(null);

  const [loudId, setLoudId] = useState<LoudnessLevel["id"]>("normal");
  const [pitchId, setPitchId] = useState<PitchLevel["id"]>("mid");
  const [timbreId, setTimbreId] = useState<TimbrePreset["id"]>("guitar");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const activeLoud = LOUDNESS_LEVELS[loudId];
  const activePitch = PITCH_LEVELS[pitchId];
  const activeTimbre = TIMBRE_PRESETS[timbreId];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (property === "loudness") {
          const baseY = 104;
          const amp = 14 * activeLoud.ampScale; // 14, 28, 42 px
          const wl = 130;
          const k = (Math.PI * 2) / wl;
          const omega = Math.PI * 2;
          const pts: string[] = [];
          for (let x = 44; x <= 388; x += 3) {
            const y = baseY - amp * Math.sin(k * (x - 44) - omega * t);
            pts.push(`${x === 44 ? "M" : "L"}${x},${y.toFixed(1)}`);
          }
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute("d", pts.join(" "));
          }
          const earSwing = (amp / 5) * Math.sin(k * (388 - 44) - omega * t);
          if (eardrumRef.current) {
            eardrumRef.current.setAttribute("x1", (412 + earSwing).toFixed(1));
            eardrumRef.current.setAttribute("x2", (412 - earSwing * 0.4).toFixed(1));
          }
        } else if (property === "pitch") {
          const baseY = 104;
          const amp = 30; // CONSTANT amplitude!
          const k = (Math.PI * 2 * activePitch.freqMult) / 140;
          const omega = Math.PI * 2 * activePitch.freqMult;
          const pts: string[] = [];
          for (let x = 96; x <= 440; x += 3) {
            const y = baseY - amp * Math.sin(k * (x - 96) - omega * t);
            pts.push(`${x === 96 ? "M" : "L"}${x},${y.toFixed(1)}`);
          }
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute("d", pts.join(" "));
          }
          const forkVib = 4.5 * Math.sin(omega * t * 1.4);
          if (forkTopRef.current) {
            forkTopRef.current.setAttribute(
              "d",
              `M32,96 L64,${(86 + forkVib).toFixed(1)}`
            );
          }
          if (forkBottomRef.current) {
            forkBottomRef.current.setAttribute(
              "d",
              `M32,112 L64,${(122 - forkVib).toFixed(1)}`
            );
          }
        } else {
          // Timbre: top preview shows fundamental + overtones, bottom shows resultant waveform
          const k = (Math.PI * 2) / 150;
          const omega = Math.PI * 1.8;
          const basePts: string[] = [];
          const overPts: string[] = [];
          const resPts: string[] = [];

          for (let x = 44; x <= 444; x += 3) {
            const arg = k * (x - 44) - omega * t;
            const fundamental = Math.sin(arg);
            const overtone =
              activeTimbre.h2 * Math.sin(2 * arg) +
              activeTimbre.h3 * Math.sin(3 * arg + 0.4) +
              activeTimbre.h4 * Math.sin(4 * arg);

            basePts.push(`${x === 44 ? "M" : "L"}${x},${(54 - 18 * fundamental).toFixed(1)}`);
            overPts.push(`${x === 44 ? "M" : "L"}${x},${(54 - 18 * overtone).toFixed(1)}`);
            resPts.push(
              `${x === 44 ? "M" : "L"}${x},${(148 - 25 * (fundamental + overtone)).toFixed(1)}`
            );
          }

          if (baseToneRef.current) baseToneRef.current.setAttribute("d", basePts.join(" "));
          if (overtoneRef.current) overtoneRef.current.setAttribute("d", overPts.join(" "));
          if (mainWaveRef.current) mainWaveRef.current.setAttribute("d", resPts.join(" "));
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
      dependencies: [property, loudId, pitchId, timbreId, activeLoud, activePitch, activeTimbre],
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
      className="my-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      {property === "loudness" && (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                GSAP অ্যানিমেশন · ১. তীব্রতা বা প্রাবল্য
              </span>
              <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                বিস্তার (A) বাড়লে শব্দের তীব্রতা (I ∝ A²) কীভাবে বাড়ে?
              </h5>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(LOUDNESS_LEVELS) as LoudnessLevel["id"][]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLoudId(id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    loudId === id
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {LOUDNESS_LEVELS[id].label}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-3 rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-950 dark:bg-sky-950/40 dark:text-sky-200">
            {activeLoud.desc}
          </p>

          <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
            <svg viewBox="0 0 470 200" className="w-full max-w-xl" role="img" aria-label="তীব্রতা ও বিস্তারের অ্যানিমেশন">
              <line x1="36" y1="104" x2="395" y2="104" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" />
              <line x1="44" y1={104 - 14 * activeLoud.ampScale} x2="388" y2={104 - 14 * activeLoud.ampScale} stroke="#e2e8f0" strokeDasharray="3 3" />
              <line x1="44" y1={104 + 14 * activeLoud.ampScale} x2="388" y2={104 + 14 * activeLoud.ampScale} stroke="#e2e8f0" strokeDasharray="3 3" />

              {/* Amplitude bracket */}
              <line x1="28" y1="104" x2="28" y2={104 - 14 * activeLoud.ampScale} stroke={activeLoud.color} strokeWidth="2.5" />
              <text x="22" y={104 - 7 * activeLoud.ampScale + 4} textAnchor="end" fontSize="11" fontWeight="700" fill={activeLoud.color}>
                A
              </text>

              <path ref={mainWaveRef} d="M44,104 L388,104" fill="none" stroke={activeLoud.color} strokeWidth="3" strokeLinecap="round" />

              {/* Eardrum */}
              <path d="M406,68 Q432,68 432,104 Q432,140 406,140" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
              <line ref={eardrumRef} x1="412" y1="80" x2="412" y2="128" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
              <text x="418" y="158" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
                কানের পর্দা
              </text>

              <text x="220" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeLoud.color}>
                প্রাবল্য ≈ {toBanglaDigits(activeLoud.db)} dB · তীব্রতা = {toBanglaDigits(activeLoud.ampScale * activeLoud.ampScale)}× গুণ
              </text>
              <text x="220" y="184" textAnchor="middle" fontSize="10.5" fill="#475569">
                লক্ষ করো: কম্পাঙ্ক একই আছে, শুধু বিস্তার (A) বাড়ায় কানের পর্দায় কম্পন ও শব্দ জোরালো হয়েছে!
              </text>
            </svg>
          </div>
        </>
      )}

      {property === "pitch" && (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                GSAP অ্যানিমেশন · ২. তীক্ষ্ণতা বা পীচ
              </span>
              <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                বিস্তার একই রেখে কম্পাঙ্ক (f) বদলালে সুর মোটা বা চিকন হয় কীভাবে?
              </h5>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(PITCH_LEVELS) as PitchLevel["id"][]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPitchId(id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    pitchId === id
                      ? "bg-pink-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {PITCH_LEVELS[id].label}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-3 rounded-lg bg-pink-50 px-3 py-2 text-xs font-semibold text-pink-950 dark:bg-pink-950/40 dark:text-pink-200">
            {activePitch.desc}
          </p>

          <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
            <svg viewBox="0 0 470 200" className="w-full max-w-xl" role="img" aria-label="তীক্ষ্ণতা ও কম্পাঙ্কের অ্যানিমেশন">
              {/* Tuning Fork on left */}
              <rect x="14" y="100" width="18" height="8" rx="3" fill="#475569" />
              <path d="M32,96 L32,112" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
              <path ref={forkTopRef} d="M32,96 L64,86" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
              <path ref={forkBottomRef} d="M32,112 L64,122" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
              <text x="44" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                টিউনিং ফর্ক
              </text>

              <line x1="90" y1="104" x2="446" y2="104" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4 4" />
              <path ref={mainWaveRef} d="M96,104 L440,104" fill="none" stroke={activePitch.color} strokeWidth="3" strokeLinecap="round" />

              <text x="268" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activePitch.color}>
                কম্পাঙ্ক f = {activePitch.hzText} · বিস্তার (উচ্চতা) অপরিবর্তিত!
              </text>
              <text x="268" y="184" textAnchor="middle" fontSize="10.5" fill="#475569">
                কম্পাঙ্ক বাড়লে প্রতি সেকেন্ডে ঢেউয়ের সংখ্যা বাড়ে ও সুর চিকন/তীক্ষ্ণ হয়!
              </text>
            </svg>
          </div>
        </>
      )}

      {property === "timbre" && (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                GSAP অ্যানিমেশন · ৩. গুণ বা জাতি (Timbre)
              </span>
              <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                একই সুরে (৪৪০ Hz) বাজলেও যন্ত্রভেদে তরঙ্গের আকৃতি বদলায় কীভাবে?
              </h5>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(TIMBRE_PRESETS) as TimbrePreset["id"][]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTimbreId(id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    timbreId === id
                      ? "bg-violet-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {TIMBRE_PRESETS[id].label}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-3 rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-950 dark:bg-violet-950/40 dark:text-violet-200">
            {activeTimbre.desc}
          </p>

          <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
            <svg viewBox="0 0 470 205" className="w-full max-w-xl" role="img" aria-label="মূল সুর ও উপসুর মিশে তরঙ্গের আকৃতি পরিবর্তনের অ্যানিমেশন">
              {/* Top: Fundamental + Overtones */}
              <text x="44" y="20" fontSize="10.5" fontWeight="700" fill="#475569">
                উপরের ধাপ: মূল সুর (নীল) + উপসুরসমূহ (কমলা ডটেড)
              </text>
              <line x1="40" y1="54" x2="448" y2="54" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
              <path ref={baseToneRef} d="M44,54 L444,54" fill="none" stroke="#0284c7" strokeWidth="2" opacity="0.8" />
              <path ref={overtoneRef} d="M44,54 L444,54" fill="none" stroke="#f97316" strokeWidth="1.8" strokeDasharray="4 3" />

              {/* Plus arrow */}
              <text x="244" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#64748b">
                ↓ দুটো মিলে তৈরি আসল শব্দ তরঙ্গ (Waveform) ↓
              </text>

              {/* Bottom: Resultant Waveform */}
              <line x1="40" y1="148" x2="448" y2="148" stroke="#94a3b8" strokeWidth="1.3" strokeDasharray="4 4" />
              <path ref={mainWaveRef} d="M44,148 L444,148" fill="none" stroke={activeTimbre.color} strokeWidth="3.2" strokeLinecap="round" />

              <text x="244" y="196" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={activeTimbre.color}>
                এই অনন্য তরঙ্গ-আকৃতির (Timbre) কারণেই আমরা চোখ বন্ধ করে যন্ত্র বা মানুষের গলা চিনতে পারি!
              </text>
            </svg>
          </div>
        </>
      )}

      {/* Playback & Speed Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2.5 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayToggle}
            className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900"
          >
            {isPlaying ? "বিরতি (Pause)" : "চালু (Play)"}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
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
              className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                speed === rate
                  ? "bg-teal-600 text-white"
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
