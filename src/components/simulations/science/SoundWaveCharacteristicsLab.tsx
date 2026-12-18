"use client";

import React, { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TabMode = "longitudinal" | "characteristics" | "voice";
type TimbreType = "pure" | "complex";
type VoiceProfileId = "child" | "woman" | "man" | "shout";

interface VoiceProfile {
  id: VoiceProfileId;
  label: string;
  freqHz: number;
  cordLength: number;
  cordThickness: number;
  ampPx: number;
  color: string;
  summary: string;
}

const VOICE_PROFILES: Record<VoiceProfileId, VoiceProfile> = {
  child: {
    id: "child",
    label: "শিশুর কণ্ঠ (~৩০০ Hz)",
    freqHz: 300,
    cordLength: 36,
    cordThickness: 3,
    ampPx: 24,
    color: "#ec4899",
    summary: "খাটো ও পাতলা স্বরতন্ত্রী খুব দ্রুত কাঁপে (উচ্চ কম্পাঙ্ক), তাই কণ্ঠ চিকন ও কোমল শোনায়।",
  },
  woman: {
    id: "woman",
    label: "নারীর কণ্ঠ (~২১০ Hz)",
    freqHz: 210,
    cordLength: 48,
    cordThickness: 4,
    ampPx: 28,
    color: "#8b5cf6",
    summary: "তুলনামূলক খাটো ও সরু স্বরতন্ত্রীর কারণে কম্পাঙ্ক বেশি থাকে, ফলে কণ্ঠ সুরেলা ও তীক্ষ্ণ হয়।",
  },
  man: {
    id: "man",
    label: "পুরুষের কণ্ঠ (~১২০ Hz)",
    freqHz: 120,
    cordLength: 72,
    cordThickness: 7.5,
    ampPx: 28,
    color: "#0284c7",
    summary: "বয়ঃসন্ধিকালে স্বরতন্ত্রী লম্বা ও পুরু হয়ে যায়, তাই ধীরে কাঁপে (কম্পাঙ্ক কম) এবং কণ্ঠ ভারী/গম্ভীর হয়।",
  },
  shout: {
    id: "shout",
    label: "চিৎকার / জোরালো কণ্ঠ",
    freqHz: 180,
    cordLength: 58,
    cordThickness: 5.5,
    ampPx: 44,
    color: "#dc2626",
    summary: "ফুসফুস থেকে প্রবল বেগে বাতাস বের হওয়ায় স্বরতন্ত্রীর কম্পনের বিস্তার (A) অনেক বেড়ে যায় — শব্দ জোরে শোনায়!",
  },
};

const AIR_COLS = 22;
const AIR_ROWS = 4;

export function SoundWaveCharacteristicsLab({
  defaultTab = "longitudinal",
}: {
  defaultTab?: TabMode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const speakerRef = useRef<SVGGElement>(null);
  const eardrumRef = useRef<SVGLineElement>(null);
  const pressurePathRef = useRef<SVGPathElement>(null);

  const charWaveRef = useRef<SVGPathElement>(null);
  const voiceWaveRef = useRef<SVGPathElement>(null);
  const topCordRef = useRef<SVGPathElement>(null);
  const bottomCordRef = useRef<SVGPathElement>(null);

  const [tab, setTab] = useState<TabMode>(defaultTab);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Characteristics tab controls
  const [ampVal, setAmpVal] = useState<number>(30); // 14..44
  const [freqScale, setFreqScale] = useState<number>(1.2); // 0.6..2.4
  const [timbre, setTimbre] = useState<TimbreType>("pure");

  // Voice tab controls
  const [voiceId, setVoiceId] = useState<VoiceProfileId>("man");

  const airParticles = useMemo(() => {
    const arr: Array<{ col: number; row: number; baseX: number; baseY: number }> = [];
    for (let r = 0; r < AIR_ROWS; r++) {
      for (let c = 0; c < AIR_COLS; c++) {
        arr.push({
          col: c,
          row: r,
          baseX: 92 + c * 14.5,
          baseY: 42 + r * 20,
        });
      }
    }
    return arr;
  }, []);

  const activeVoice = VOICE_PROFILES[voiceId];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (tab === "longitudinal") {
          const circles = gsap.utils.toArray<SVGCircleElement>(".air-particle");
          const wl = 110;
          const k = (Math.PI * 2) / wl;
          const omega = Math.PI * 2.2;
          const dispAmp = 9.5;

          const spkDx = Math.sin(omega * t) * 6;
          if (speakerRef.current) {
            speakerRef.current.setAttribute("transform", `translate(${spkDx.toFixed(1)}, 0)`);
          }

          for (let i = 0; i < airParticles.length; i++) {
            const p = airParticles[i];
            const el = circles[i];
            const dx = dispAmp * Math.sin(k * (p.baseX - 92) - omega * t);
            if (el) {
              el.setAttribute("cx", (p.baseX + dx).toFixed(1));
            }
          }

          // Eardrum vibrates slightly when compression arrives at right end (x = 408)
          const earDx = 3.8 * Math.sin(k * (408 - 92) - omega * t);
          if (eardrumRef.current) {
            eardrumRef.current.setAttribute("x1", (426 + earDx).toFixed(1));
            eardrumRef.current.setAttribute("x2", (426 - earDx * 0.4).toFixed(1));
          }

          // Pressure / density curve below air tube (max pressure where -cos or derivative -> -cos(k x - w t))
          const pts: string[] = [];
          for (let x = 92; x <= 405; x += 4) {
            const pVal = -Math.cos(k * (x - 92) - omega * t);
            const y = 165 - pVal * 22;
            pts.push(`${x === 92 ? "M" : "L"}${x},${y.toFixed(1)}`);
          }
          if (pressurePathRef.current) {
            pressurePathRef.current.setAttribute("d", pts.join(" "));
          }
        } else if (tab === "characteristics") {
          const pts: string[] = [];
          const baseY = 105;
          const k = (Math.PI * 2 * freqScale) / 150;
          const omega = Math.PI * 2 * freqScale;
          for (let x = 42; x <= 442; x += 3) {
            const arg = k * (x - 42) - omega * t;
            const harmonic =
              timbre === "complex"
                ? 0.35 * Math.sin(2 * arg) + 0.2 * Math.sin(3 * arg + 0.5)
                : 0;
            const y = baseY - ampVal * (Math.sin(arg) + harmonic * 0.7);
            pts.push(`${x === 42 ? "M" : "L"}${x},${y.toFixed(1)}`);
          }
          if (charWaveRef.current) {
            charWaveRef.current.setAttribute("d", pts.join(" "));
          }
        } else {
          // Sleek vibrating string model + voice sound wave
          const omega = (activeVoice.freqHz / 120) * Math.PI * 2.2;
          const swingX = Math.sin(omega * t) * (activeVoice.ampPx * 0.42);
          const halfLen = activeVoice.cordLength * 0.62;
          const cy = 104;
          const cx = 82;

          if (topCordRef.current) {
            topCordRef.current.setAttribute(
              "d",
              `M${cx},${cy - halfLen} Q${(cx + swingX).toFixed(1)},${cy} ${cx},${cy + halfLen}`
            );
          }
          if (bottomCordRef.current) {
            bottomCordRef.current.setAttribute(
              "d",
              `M${cx},${cy - halfLen} Q${(cx - swingX).toFixed(1)},${cy} ${cx},${cy + halfLen}`
            );
          }

          const airDots = gsap.utils.toArray<SVGCircleElement>(".voice-air-dot");
          airDots.forEach((dot, idx) => {
            const p = ((t * (voiceId === "shout" ? 1.5 : 0.9) + idx * 0.25) % 1);
            const dy = 148 - p * 88;
            dot.setAttribute("cy", dy.toFixed(1));
            dot.setAttribute("opacity", Math.sin(p * Math.PI).toFixed(2));
          });

          const pts: string[] = [];
          const k = (Math.PI * 2 * (activeVoice.freqHz / 140)) / 125;
          for (let x = 152; x <= 446; x += 3) {
            const arg = k * (x - 152) - omega * t;
            // Rich vocal harmonics
            const wave =
              Math.sin(arg) + 0.3 * Math.sin(2 * arg + 0.4) + 0.15 * Math.sin(3 * arg);
            const y = cy - activeVoice.ampPx * 0.72 * wave;
            pts.push(`${x === 152 ? "M" : "L"}${x},${y.toFixed(1)}`);
          }
          if (voiceWaveRef.current) {
            voiceWaveRef.current.setAttribute("d", pts.join(" "));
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
      dependencies: [tab, ampVal, freqScale, timbre, voiceId, airParticles, activeVoice],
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

  const loudnessLabel =
    ampVal < 22 ? "আস্তে / মৃদু শব্দ" : ampVal < 35 ? "স্বাভাবিক প্রাবল্য" : "জোরালো শব্দ";
  const pitchLabel =
    freqScale < 1.0 ? "গম্ভীর / মোটা সুর" : freqScale < 1.7 ? "মাঝারি সুর" : "চিকন / তীক্ষ্ণ সুর";

  return (
    <div
      ref={containerRef}
      className="my-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
            GSAP অ্যানিমেশন · শব্দ তরঙ্গ ও মানবকণ্ঠ
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            শব্দ তরঙ্গের সঞ্চালন, বৈশিষ্ট্য ও কণ্ঠস্বরের পরিবর্তন ল্যাব
          </h4>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "longitudinal", label: "১. শব্দ কীভাবে চলে" },
            { id: "characteristics", label: "২. তীব্রতা, তীক্ষ্ণতা ও গুণ" },
            { id: "voice", label: "৩. মানুষের কণ্ঠ পরিবর্তন" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id as TabMode);
                setIsPlaying(true);
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                tab === item.id
                  ? "bg-teal-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "longitudinal" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-teal-50 px-4 py-2.5 text-xs font-medium text-teal-950 dark:bg-teal-950/40 dark:text-teal-200">
            স্পিকারের পর্দা কাঁপলে বাতাসের অণুগুলো সামনে-পিছনে ধাক্কা খেয়ে <strong>সংকোচন (ঘন স্তর)</strong>{" "}
            ও <strong>প্রসারণ (হালকা স্তর)</strong> তৈরি করে, যা ডান পাশের কানের পর্দায় আঘাত করে!
          </p>

          <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
            <svg
              viewBox="0 0 470 210"
              className="w-full max-w-2xl"
              role="img"
              aria-label="শব্দ তরঙ্গের সংকোচন-প্রসারণ ও কানের পর্দায় পৌঁছানোর অ্যানিমেশন"
            >
              {/* Air tube */}
              <rect
                x="84"
                y="24"
                width="330"
                height="96"
                rx="8"
                fill="#f1f5f9"
                stroke="#cbd5e1"
                strokeWidth="1.8"
              />

              {/* Speaker on left */}
              <g ref={speakerRef}>
                <rect x="26" y="54" width="22" height="36" rx="3" fill="#334155" />
                <polygon points="48,54 74,36 74,108 48,90" fill="#0f766e" />
                <line x1="74" y1="36" x2="74" y2="108" stroke="#14b8a6" strokeWidth="3.5" />
              </g>
              <text x="48" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">
                শব্দ উৎস
              </text>

              {/* Air molecules */}
              {airParticles.map((p, idx) => (
                <circle
                  key={idx}
                  className="air-particle"
                  cx={p.baseX}
                  cy={p.baseY}
                  r="2.8"
                  fill={p.col % 4 === 0 ? "#0284c7" : "#0ea5e9"}
                  opacity="0.88"
                />
              ))}

              {/* Eardrum on right */}
              <path
                d="M420,40 Q442,40 442,72 Q442,104 420,104"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
              />
              <line
                ref={eardrumRef}
                x1="426"
                y1="52"
                x2="426"
                y2="92"
                stroke="#dc2626"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <text x="434" y="124" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
                কানের পর্দা
              </text>

              {/* Pressure wave below */}
              <line
                x1="92"
                y1="165"
                x2="405"
                y2="165"
                stroke="#94a3b8"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <path
                ref={pressurePathRef}
                d="M92,165 L405,165"
                fill="none"
                stroke="#0d9488"
                strokeWidth="2.5"
              />
              <text x="248" y="200" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
                উঁচু অংশ = সংকোচন (চাপ বেশি) · নিচু অংশ = প্রসারণ (চাপ কম)
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === "characteristics" && (
        <div className="space-y-4">
          <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
            <svg
              viewBox="0 0 470 205"
              className="w-full max-w-2xl"
              role="img"
              aria-label="শব্দের তীব্রতা, তীক্ষ্ণতা ও গুণ (Timbre) প্রদর্শনের গ্রাফ"
            >
              <line
                x1="34"
                y1="105"
                x2="446"
                y2="105"
                stroke="#94a3b8"
                strokeWidth="1.4"
                strokeDasharray="5 4"
              />
              <path
                ref={charWaveRef}
                d="M42,105 L442,105"
                fill="none"
                stroke={timbre === "pure" ? "#0284c7" : "#7c3aed"}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x="240" y="28" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#334155">
                {loudnessLabel} · {pitchLabel} ·{" "}
                {timbre === "pure" ? "বিশুদ্ধ সুর (বাঁশি)" : "মিশ্র সুর / উপসুরযুক্ত (মানুষের কণ্ঠ)"}
              </text>
              <text x="240" y="186" textAnchor="middle" fontSize="10.5" fill="#64748b">
                বিস্তার (A) বদলালে জোরে/আস্তে হয় · কম্পাঙ্ক (f) বদলালে মোটা/চিকন হয় · তরঙ্গের আকার বদলালে গুণ (Timbre) বদলায়
              </text>
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-pink-200 bg-pink-50/50 p-3 dark:border-pink-900/40 dark:bg-pink-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-pink-800 dark:text-pink-300">
                <span>তীব্রতা / প্রাবল্য (বিস্তার A)</span>
                <span>{loudnessLabel}</span>
              </div>
              <input
                type="range"
                min={14}
                max={44}
                step={2}
                value={ampVal}
                onChange={(e) => setAmpVal(Number(e.target.value))}
                aria-label="তীব্রতা পরিবর্তন"
                className="w-full accent-pink-600"
              />
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900/40 dark:bg-sky-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-sky-800 dark:text-sky-300">
                <span>তীক্ষ্ণতা / পীচ (কম্পাঙ্ক f)</span>
                <span>{pitchLabel}</span>
              </div>
              <input
                type="range"
                min={0.6}
                max={2.4}
                step={0.2}
                value={freqScale}
                onChange={(e) => setFreqScale(Number(e.target.value))}
                aria-label="তীক্ষ্ণতা পরিবর্তন"
                className="w-full accent-sky-600"
              />
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-violet-200 bg-violet-50/50 p-3 dark:border-violet-900/40 dark:bg-violet-950/20">
              <span className="text-xs font-bold text-violet-800 dark:text-violet-300">
                গুণ / জাতি (Timbre)
              </span>
              <div className="mt-1.5 flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setTimbre("pure")}
                  className={`flex-1 rounded-md py-1 text-xs font-semibold ${
                    timbre === "pure"
                      ? "bg-violet-600 text-white"
                      : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  বাঁশি (বিশুদ্ধ)
                </button>
                <button
                  type="button"
                  onClick={() => setTimbre("complex")}
                  className={`flex-1 rounded-md py-1 text-xs font-semibold ${
                    timbre === "complex"
                      ? "bg-violet-600 text-white"
                      : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  কণ্ঠ (উপসুরসহ)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "voice" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(VOICE_PROFILES) as VoiceProfileId[]).map((id) => {
              const p = VOICE_PROFILES[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setVoiceId(id);
                    setIsPlaying(true);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    voiceId === id
                      ? "border-teal-600 bg-teal-50 text-teal-900 dark:bg-teal-950/50 dark:text-teal-200"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200">
            {activeVoice.summary}
          </div>

          <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
            <svg
              viewBox="0 0 470 205"
              className="w-full max-w-2xl"
              role="img"
              aria-label="মানুষের স্বরতন্ত্রীর দৈর্ঘ্য ও পুরুত্ব অনুযায়ী কণ্ঠস্বরের তরঙ্গ পরিবর্তন"
            >
              {/* Sleek Resonator / Tensioned String Frame on left */}
              <rect
                x="22"
                y="42"
                width="120"
                height="124"
                rx="14"
                fill="#f8fafc"
                stroke="#cbd5e1"
                strokeWidth="1.8"
              />
              <text x="82" y="30" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
                তন্ত্রী / তারের মডেল
              </text>

              {/* Rising airflow dots from lungs */}
              {[66, 77, 87, 98].map((xPos, idx) => (
                <circle
                  key={idx}
                  className="voice-air-dot"
                  cx={xPos}
                  cy="140"
                  r="2.4"
                  fill="#38bdf8"
                  opacity="0.7"
                />
              ))}

              {/* Standing-wave envelope & active vibrating string */}
              <path
                ref={bottomCordRef}
                d={`M82,${104 - activeVoice.cordLength * 0.62} Q82,104 82,${
                  104 + activeVoice.cordLength * 0.62
                }`}
                fill="none"
                stroke={activeVoice.color}
                strokeWidth={activeVoice.cordThickness}
                strokeLinecap="round"
                opacity="0.25"
              />
              <path
                ref={topCordRef}
                d={`M82,${104 - activeVoice.cordLength * 0.62} Q82,104 82,${
                  104 + activeVoice.cordLength * 0.62
                }`}
                fill="none"
                stroke={activeVoice.color}
                strokeWidth={activeVoice.cordThickness}
                strokeLinecap="round"
              />

              {/* Top & Bottom Anchor Pegs */}
              <rect
                x="62"
                y={104 - activeVoice.cordLength * 0.62 - 6}
                width="40"
                height="7"
                rx="3.5"
                fill="#334155"
              />
              <rect
                x="62"
                y={104 + activeVoice.cordLength * 0.62 - 1}
                width="40"
                height="7"
                rx="3.5"
                fill="#334155"
              />

              {/* Thickness & length summary */}
              <text x="82" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                {voiceId === "man"
                  ? "লম্বা ও মোটা তন্ত্রী"
                  : voiceId === "child"
                  ? "খাটো ও সরু তন্ত্রী"
                  : "মাঝারি তন্ত্রী"}
              </text>

              {/* Sound Wave emitted to the right */}
              <line
                x1="152"
                y1="105"
                x2="446"
                y2="105"
                stroke="#cbd5e1"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <path
                ref={voiceWaveRef}
                d="M152,105 L446,105"
                fill="none"
                stroke={activeVoice.color}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text x="300" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={activeVoice.color}>
                উৎপন্ন কণ্ঠ তরঙ্গ · কম্পাঙ্ক ≈ {toBanglaDigits(activeVoice.freqHz)} Hz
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
