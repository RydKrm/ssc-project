"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type WaveMode = "transverse" | "longitudinal";

const TRANSVERSE_COUNT = 21;
const LONGITUDINAL_COUNT = 18;
const HIGHLIGHT_TRANSVERSE_IDX = 9;
const HIGHLIGHT_LONGITUDINAL_IDX = 7;

export function WaveFormationLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const wavePathRef = useRef<SVGPathElement>(null);

  const [mode, setMode] = useState<WaveMode>("transverse");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      if (mode === "transverse") {
        const particles = gsap.utils.toArray<SVGCircleElement>(".t-particle");
        const startX = 56;
        const gap = 17;
        const baseY = 120;
        const amplitude = 36;
        const phaseObj = { phase: 0 };

        const updateRopePath = () => {
          const pts: string[] = [];
          particles.forEach((el, idx) => {
            const x = startX + idx * gap;
            // Energy ripple propagates from left to right gradually in first half cycle
            const waveFront = Math.min(1, Math.max(0, (phaseObj.phase * 1.4) - idx * 0.16));
            const y =
              baseY -
              Math.sin(phaseObj.phase - idx * 0.42) * amplitude * waveFront;
            gsap.set(el, { attr: { cy: y } });
            pts.push(`${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
          });

          if (wavePathRef.current && pts.length > 0) {
            wavePathRef.current.setAttribute("d", pts.join(" "));
          }

          // Move hand/source piston with first particle
          const sourceY = baseY - Math.sin(phaseObj.phase) * amplitude * Math.min(1, phaseObj.phase * 1.4);
          gsap.set(".t-source-handle", { attr: { cy: sourceY } });
        };

        const tl = gsap.timeline({ repeat: -1 });
        tl.to(phaseObj, {
          phase: Math.PI * 6,
          duration: 6,
          ease: "none",
          onUpdate: updateRopePath,
        }).fromTo(
          ".energy-arrow",
          { x: 0, opacity: 0.25 },
          { x: 240, opacity: 1, duration: 2.8, ease: "sine.inOut", repeat: 1 },
          0
        );

        tl.timeScale(speed);
        if (!isPlaying) {
          tl.pause();
        }
        tlRef.current = tl;
      } else {
        const particles = gsap.utils.toArray<SVGCircleElement>(".l-particle");
        const startX = 68;
        const gap = 18;
        const amplitude = 11;
        const phaseObj = { phase: 0 };

        const updateLongitudinal = () => {
          particles.forEach((el, idx) => {
            const base = startX + idx * gap;
            const waveFront = Math.min(1, Math.max(0, phaseObj.phase * 1.4 - idx * 0.16));
            const dx = Math.sin(phaseObj.phase - idx * 0.55) * amplitude * waveFront;
            gsap.set(el, { attr: { cx: base + dx } });
          });
          const pistonDx = Math.sin(phaseObj.phase) * amplitude * Math.min(1, phaseObj.phase * 1.4);
          gsap.set(".l-piston", { x: pistonDx });
        };

        const tl = gsap.timeline({ repeat: -1 });
        tl.to(phaseObj, {
          phase: Math.PI * 6,
          duration: 6,
          ease: "none",
          onUpdate: updateLongitudinal,
        }).fromTo(
          ".energy-arrow-l",
          { x: 0, opacity: 0.25 },
          { x: 230, opacity: 1, duration: 2.8, ease: "sine.inOut", repeat: 1 },
          0
        );

        tl.timeScale(speed);
        if (!isPlaying) {
          tl.pause();
        }
        tlRef.current = tl;
      }
    },
    { scope: containerRef, dependencies: [mode], revertOnUpdate: true }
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
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            GSAP অ্যানিমেশন · তরঙ্গ ও শক্তি
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            তরঙ্গ কীভাবে তৈরি হয় ও এগিয়ে চলে (লাইভ ল্যাব)
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("transverse");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === "transverse"
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ১. দড়ি / পানির ঢেউ (ওপর-নিচ কম্পন)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("longitudinal");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === "longitudinal"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ২. স্প্রিং / শব্দের ঢেউ (ধাক্কা দিয়ে এগোনো)
          </button>
        </div>
      </div>

      {mode === "transverse" ? (
        <div className="space-y-3">
          <div className="rounded-xl bg-indigo-50 px-4 py-2.5 text-xs font-medium leading-relaxed text-indigo-950 dark:bg-indigo-950/40 dark:text-indigo-200">
            লক্ষ করো: <span className="font-bold text-amber-600 dark:text-amber-400">হলুদ কণাটি</span> কেবল
            ডটেড রেখা বরাবর <strong>ওপর-নিচে</strong> দুলছে — মোটেও ডানে সরে যাচ্ছে না! অথচ শক্তি (ঢেউ) বাম থেকে ডানে এগিয়ে যাচ্ছে।
          </div>

          <div className="flex justify-center rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
            <svg
              viewBox="0 0 440 230"
              className="w-full max-w-xl"
              role="img"
              aria-label="দড়ি বা পানির তরঙ্গ সৃষ্টি ও কণার ওপর-নিচ কম্পনের অ্যানিমেশন"
            >
              {/* Equilibrium dashed line */}
              <line
                x1="45"
                y1="120"
                x2="412"
                y2="120"
                stroke="#cbd5e1"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Highlighted particle vertical track */}
              <line
                x1={56 + HIGHLIGHT_TRANSVERSE_IDX * 17}
                y1="72"
                x2={56 + HIGHLIGHT_TRANSVERSE_IDX * 17}
                y2="168"
                stroke="#f59e0b"
                strokeWidth="1.8"
                strokeDasharray="3 3"
              />
              <text
                x={56 + HIGHLIGHT_TRANSVERSE_IDX * 17}
                y="62"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#d97706"
              >
                চিহ্নিত কণা (শুধু ওপর-নিচ কাঁপে)
              </text>

              {/* Connecting rope / medium curve */}
              <path
                ref={wavePathRef}
                d="M56,120 L396,120"
                fill="none"
                stroke="#6366f1"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Source oscillator */}
              <line x1="32" y1="68" x2="32" y2="172" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
              <circle
                className="t-source-handle"
                cx="32"
                cy="120"
                r="8"
                fill="#ef4444"
                stroke="#991b1b"
                strokeWidth="2"
              />
              <text x="32" y="190" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
                উৎসের কম্পন
              </text>

              {/* Particles */}
              {Array.from({ length: TRANSVERSE_COUNT }).map((_, idx) => {
                const isHighlighted = idx === HIGHLIGHT_TRANSVERSE_IDX;
                return (
                  <circle
                    key={idx}
                    className="t-particle"
                    cx={56 + idx * 17}
                    cy={120}
                    r={isHighlighted ? 7.5 : 4.5}
                    fill={isHighlighted ? "#f59e0b" : "#38bdf8"}
                    stroke={isHighlighted ? "#b45309" : "#0284c7"}
                    strokeWidth={isHighlighted ? 2 : 1.2}
                  />
                );
              })}

              {/* Energy propagation arrow */}
              <g className="energy-arrow">
                <line
                  x1="75"
                  y1="32"
                  x2="135"
                  y2="32"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <polygon points="135,27 147,32 135,37" fill="#059669" />
              </g>
              <text x="225" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
                শক্তি এগিয়ে যাওয়ার দিক (তরঙ্গ প্রবাহ →)
              </text>

              {/* Bottom note */}
              <text x="240" y="214" textAnchor="middle" fontSize="11" fill="#475569">
                প্রতিটি কণা পাশের কণাকে টেনে তুলে শক্তি পৌঁছে দেয় — কেউ জায়গা ছেড়ে চলে যায় না!
              </text>
            </svg>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-medium leading-relaxed text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200">
            লক্ষ করো: বাম পাশের পিস্টন ধাক্কা দিলে কণাগুলো পরপর পাশের কণাকে ধাক্কা দেয়।{" "}
            <span className="font-bold text-amber-600 dark:text-amber-400">হলুদ কণাটি</span> কেবল
            নিজের জায়গায় সামনে-পিছনে কাঁপে, কিন্তু ধাক্কার ঢেউ (শক্তি) ডানে ছুটে যায়!
          </div>

          <div className="flex justify-center rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
            <svg
              viewBox="0 0 440 210"
              className="w-full max-w-xl"
              role="img"
              aria-label="স্প্রিং বা শব্দের তরঙ্গ সৃষ্টি ও কণার সামনে-পিছনে কম্পনের অ্যানিমেশন"
            >
              {/* Pipe / guide box */}
              <rect
                x="52"
                y="75"
                width="354"
                height="74"
                rx="10"
                fill="#f1f5f9"
                stroke="#cbd5e1"
                strokeWidth="2"
              />

              {/* Highlighted longitudinal particle home range */}
              <line
                x1={68 + HIGHLIGHT_LONGITUDINAL_IDX * 18 - 13}
                y1="112"
                x2={68 + HIGHLIGHT_LONGITUDINAL_IDX * 18 + 13}
                y2="112"
                stroke="#f59e0b"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <text
                x={68 + HIGHLIGHT_LONGITUDINAL_IDX * 18}
                y="62"
                textAnchor="middle"
                fontSize="11"
                fontWeight="700"
                fill="#d97706"
              >
                চিহ্নিত কণা (সামনে-পিছনে কাঁপে)
              </text>

              {/* Vibrating piston source */}
              <g className="l-piston">
                <rect x="24" y="98" width="22" height="28" rx="4" fill="#ef4444" />
                <line x1="46" y1="112" x2="58" y2="112" stroke="#991b1b" strokeWidth="4" />
              </g>
              <text x="35" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
                ধাক্কা (উৎস)
              </text>

              {/* Longitudinal particles */}
              {Array.from({ length: LONGITUDINAL_COUNT }).map((_, idx) => {
                const isHighlighted = idx === HIGHLIGHT_LONGITUDINAL_IDX;
                return (
                  <circle
                    key={idx}
                    className="l-particle"
                    cx={68 + idx * 18}
                    cy={112}
                    r={isHighlighted ? 7.5 : 5}
                    fill={isHighlighted ? "#f59e0b" : "#10b981"}
                    stroke={isHighlighted ? "#b45309" : "#047857"}
                    strokeWidth={isHighlighted ? 2 : 1.2}
                  />
                );
              })}

              {/* Energy arrow */}
              <g className="energy-arrow-l">
                <line
                  x1="75"
                  y1="30"
                  x2="135"
                  y2="30"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <polygon points="135,25 147,30 135,35" fill="#059669" />
              </g>
              <text x="230" y="18" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">
                সংকোচন-প্রসারণ ও শক্তি প্রবাহের দিক →
              </text>

              <text x="235" y="190" textAnchor="middle" fontSize="11" fill="#475569">
                এভাবেই বাতাসের কণা পরস্পরকে ধাক্কা দিয়ে শব্দ তরঙ্গ কানে পৌঁছে দেয়!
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
