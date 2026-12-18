"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type PulseMode = "pulse" | "continuous";

const PARTICLE_COUNT = 10;
const START_X = 62;
const GAP_X = 38;
const BASE_Y = 128;

export function TenParticleWaveLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const sourceArmRef = useRef<SVGGElement>(null);
  const energyBadgeRef = useRef<SVGGElement>(null);

  const [mode, setMode] = useState<PulseMode>("pulse");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [statusText, setStatusText] = useState<string>(
    "প্রস্তুতি: ১০টি অণু (১ থেকে ১০) স্থির অবস্থায় পরস্পরের সাথে যুক্ত আছে।"
  );

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const particleEls = gsap.utils.toArray<SVGCircleElement>(".tp-circle");
      const labelEls = gsap.utils.toArray<SVGTextElement>(".tp-label");
      const bondEls = gsap.utils.toArray<SVGLineElement>(".tp-bond");

      const sim = { t: 0 };
      let lastKey = "";

      const updateStatus = (key: string, msg: string) => {
        if (lastKey !== key) {
          lastKey = key;
          setStatusText(msg);
        }
      };

      const renderPulse = (t: number) => {
        const pulseDur = 1.4;
        const stepDelay = 0.56;
        const startT = 0.5;
        const yOffsets = new Array<number>(PARTICLE_COUNT).fill(0);
        const energies = new Array<number>(PARTICLE_COUNT).fill(0);

        let activeTransferFrom = -1; // 1-based particle number giving energy

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const k = PARTICLE_COUNT - 1 - i; // 0 for particle 10 (right end), 9 for particle 1
          const t0 = startT + k * stepDelay;
          const local = t - t0;
          if (local >= 0 && local <= pulseDur) {
            const phase = (local / pulseDur) * Math.PI * 2;
            const dy = -36 * Math.sin(phase);
            yOffsets[i] = dy;
            energies[i] = Math.min(1, Math.sin((local / pulseDur) * Math.PI) * 1.15);
            if (local >= 0.15 && local <= 0.72 && i > 0) {
              activeTransferFrom = i + 1;
            }
          }
        }

        // Source arm motion connected to last particle (index 9, #10)
        const lastY = BASE_Y + yOffsets[PARTICLE_COUNT - 1];
        if (sourceArmRef.current) {
          sourceArmRef.current.setAttribute(
            "transform",
            `translate(0, ${yOffsets[PARTICLE_COUNT - 1].toFixed(1)})`
          );
        }

        // Update particles and their labels
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const y = BASE_Y + yOffsets[i];
          const e = energies[i];
          const circle = particleEls[i];
          const label = labelEls[i];
          if (circle) {
            circle.setAttribute("cy", y.toFixed(1));
            circle.setAttribute(
              "fill",
              e > 0.25 ? "#f97316" : i === PARTICLE_COUNT - 1 ? "#ef4444" : "#38bdf8"
            );
            circle.setAttribute("r", (11 + e * 2.5).toFixed(1));
          }
          if (label) {
            label.setAttribute("y", (y + 4).toFixed(1));
          }
        }

        // Update connecting bonds between i and i+1
        for (let i = 0; i < PARTICLE_COUNT - 1; i++) {
          const bond = bondEls[i];
          if (!bond) continue;
          const y1 = BASE_Y + yOffsets[i];
          const y2 = BASE_Y + yOffsets[i + 1];
          bond.setAttribute("y1", y1.toFixed(1));
          bond.setAttribute("y2", y2.toFixed(1));
          const isTransferring = activeTransferFrom === i + 2;
          bond.setAttribute("stroke", isTransferring ? "#ea580c" : "#94a3b8");
          bond.setAttribute("stroke-width", isTransferring ? "4" : "2.5");
        }

        // Energy packet arrow between active transferring pair
        if (energyBadgeRef.current) {
          if (activeTransferFrom >= 2) {
            const rightIdx = activeTransferFrom - 1;
            const leftIdx = rightIdx - 1;
            const midX = START_X + ((rightIdx + leftIdx) / 2) * GAP_X;
            const midY =
              BASE_Y + (yOffsets[rightIdx] + yOffsets[leftIdx]) / 2 - 22;
            energyBadgeRef.current.setAttribute(
              "transform",
              `translate(${midX.toFixed(1)}, ${midY.toFixed(1)})`
            );
            energyBadgeRef.current.setAttribute("opacity", "1");
          } else {
            energyBadgeRef.current.setAttribute("opacity", "0");
          }
        }

        // Status text
        if (t < startT) {
          updateStatus(
            "init",
            "প্রস্তুতি: ১০টি অণু (১ থেকে ১০) সাম্যাবস্থায় স্থির হয়ে পরস্পরের সাথে যুক্ত আছে।"
          );
        } else if (t < startT + stepDelay) {
          updateStatus(
            "src",
            "ধাপ ১: উৎস (Source) ডান প্রান্তের শেষ অণু (১০ নম্বর)-কে আন্দোলিত করে শক্তি দিচ্ছে!"
          );
        } else if (activeTransferFrom >= 2) {
          updateStatus(
            `tx-${activeTransferFrom}`,
            `ধাপ ২: ${toBanglaDigits(activeTransferFrom)} নম্বর অণুটি সংযোগের টানে তার পাশের ${toBanglaDigits(
              activeTransferFrom - 1
            )} নম্বর অণুকে শক্তি প্রদান করছে ←`
          );
        } else if (t > startT + 9 * stepDelay + 0.9) {
          updateStatus(
            "done",
            "ফলাফল: শক্তি ১০ নম্বর অণু থেকে ১ নম্বর অণু পর্যন্ত পৌঁছে গেছে — কিন্তু একটি অণুও নিজ স্থান বদল করেনি!"
          );
        }

        // Avoid unused warning for lastY if not needed elsewhere
        void lastY;
      };

      const renderContinuous = (t: number) => {
        const startT = 0.3;
        const stepDelay = 0.32;
        const yOffsets = new Array<number>(PARTICLE_COUNT).fill(0);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const k = PARTICLE_COUNT - 1 - i;
          const tArrive = startT + k * stepDelay;
          if (t > tArrive) {
            const local = t - tArrive;
            const env = Math.min(1, local / 0.28);
            yOffsets[i] = -32 * env * Math.sin(local * 4.4);
          }
        }

        if (sourceArmRef.current) {
          sourceArmRef.current.setAttribute(
            "transform",
            `translate(0, ${yOffsets[PARTICLE_COUNT - 1].toFixed(1)})`
          );
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const y = BASE_Y + yOffsets[i];
          const intensity = Math.abs(yOffsets[i]) / 32;
          const circle = particleEls[i];
          const label = labelEls[i];
          if (circle) {
            circle.setAttribute("cy", y.toFixed(1));
            circle.setAttribute(
              "fill",
              i === PARTICLE_COUNT - 1
                ? "#ef4444"
                : intensity > 0.35
                ? "#f97316"
                : "#38bdf8"
            );
            circle.setAttribute("r", (11 + intensity * 2).toFixed(1));
          }
          if (label) {
            label.setAttribute("y", (y + 4).toFixed(1));
          }
        }

        for (let i = 0; i < PARTICLE_COUNT - 1; i++) {
          const bond = bondEls[i];
          if (!bond) continue;
          bond.setAttribute("y1", (BASE_Y + yOffsets[i]).toFixed(1));
          bond.setAttribute("y2", (BASE_Y + yOffsets[i + 1]).toFixed(1));
          const active = Math.abs(yOffsets[i]) + Math.abs(yOffsets[i + 1]) > 14;
          bond.setAttribute("stroke", active ? "#f59e0b" : "#94a3b8");
          bond.setAttribute("stroke-width", active ? "3.5" : "2.5");
        }

        if (energyBadgeRef.current) {
          energyBadgeRef.current.setAttribute("opacity", "0");
        }

        updateStatus(
          "cont",
          "টানা কম্পন: উৎস শেষের ১০ নম্বর অণুকে অনবরত কাঁপাচ্ছে, আর প্রতিটি অণু পাশের অণুকে শক্তি দিয়ে পূর্ণ তরঙ্গ তৈরি করছে!"
        );
      };

      const renderFrame = () => {
        if (mode === "pulse") {
          renderPulse(sim.t);
        } else {
          renderContinuous(sim.t);
        }
      };

      renderFrame();

      const totalDuration = mode === "pulse" ? 8.2 : 7.0;
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: mode === "pulse" ? 1.0 : 0.2,
      });
      tl.to(sim, {
        t: totalDuration,
        duration: totalDuration,
        ease: "none",
        onUpdate: renderFrame,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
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
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
            GSAP অ্যানিমেশন · ১০টি অণুতে শক্তি হাতবদল
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            শেষের অণু থেকে পাশের অণুতে শক্তি স্থানান্তর
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("pulse");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === "pulse"
                ? "bg-orange-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ১. একটি কম্পন (ধাপে ধাপে দেখো)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("continuous");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === "continuous"
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ২. টানা কম্পন (চলমান তরঙ্গ)
          </button>
        </div>
      </div>

      <div className="mb-3 rounded-xl bg-orange-50 px-4 py-2.5 text-xs font-semibold leading-relaxed text-orange-950 dark:bg-orange-950/40 dark:text-orange-200">
        {statusText}
      </div>

      <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
        <svg
          viewBox="0 0 500 225"
          className="w-full max-w-2xl"
          role="img"
          aria-label="১০টি অণুর শেষেরটি উৎস থেকে আন্দোলিত হয়ে পাশের অণুগুলোতে শক্তি স্থানান্তর করার অ্যানিমেশন"
        >
          {/* Equilibrium dashed line */}
          <line
            x1="40"
            y1={BASE_Y}
            x2="430"
            y2={BASE_Y}
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Vertical movement track for every particle so fixed X is crystal clear */}
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
            <line
              key={`track-${i}`}
              x1={START_X + i * GAP_X}
              y1="78"
              x2={START_X + i * GAP_X}
              y2="178"
              stroke="#e2e8f0"
              strokeWidth="1.2"
              strokeDasharray="2 3"
            />
          ))}

          {/* Connecting elastic bonds (9 links between 10 particles) */}
          {Array.from({ length: PARTICLE_COUNT - 1 }).map((_, i) => (
            <line
              key={`bond-${i}`}
              className="tp-bond"
              x1={START_X + i * GAP_X}
              y1={BASE_Y}
              x2={START_X + (i + 1) * GAP_X}
              y2={BASE_Y}
              stroke="#94a3b8"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          ))}

          {/* Source track & oscillator arm attached to particle #10 (last one) */}
          <line
            x1="458"
            y1="66"
            x2="458"
            y2="190"
            stroke="#64748b"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <g ref={sourceArmRef}>
            <line
              x1={START_X + (PARTICLE_COUNT - 1) * GAP_X + 12}
              y1={BASE_Y}
              x2="458"
              y2={BASE_Y}
              stroke="#dc2626"
              strokeWidth="3"
            />
            <rect
              x="444"
              y={BASE_Y - 14}
              width="28"
              height="28"
              rx="6"
              fill="#dc2626"
              stroke="#991b1b"
              strokeWidth="1.5"
            />
            <text
              x="458"
              y={BASE_Y + 4}
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fill="#ffffff"
            >
              উৎস
            </text>
          </g>
          <text x="458" y="206" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
            কম্পনের উৎস
          </text>

          {/* 10 Particles (numbered ১ to ১০) */}
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
            const x = START_X + i * GAP_X;
            const isLast = i === PARTICLE_COUNT - 1;
            return (
              <g key={`p-${i}`}>
                <circle
                  className="tp-circle"
                  cx={x}
                  cy={BASE_Y}
                  r="11"
                  fill={isLast ? "#ef4444" : "#38bdf8"}
                  stroke={isLast ? "#991b1b" : "#0369a1"}
                  strokeWidth="2"
                />
                <text
                  className="tp-label"
                  x={x}
                  y={BASE_Y + 4}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#ffffff"
                  pointerEvents="none"
                >
                  {toBanglaDigits(i + 1)}
                </text>
              </g>
            );
          })}

          {/* Dynamic Energy Transfer Badge */}
          <g ref={energyBadgeRef} opacity="0">
            <rect x="-24" y="-12" width="48" height="20" rx="10" fill="#ea580c" />
            <text x="0" y="2" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
              ← শক্তি
            </text>
          </g>

          {/* Top direction arrow */}
          <text x="232" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ea580c">
            ← শেষের অণু (১০) থেকে পাশের অণুতে শক্তি প্রবাহ (১০ → ৯ → ... → ১)
          </text>

          {/* Bottom hint */}
          <text x="232" y="206" textAnchor="middle" fontSize="10.5" fill="#475569">
            ডটেড লাইন দেখো: প্রতিটি অণু নিজ স্থানেই ওপর-নিচে কাঁপে, কেবল শক্তি পাশের অণুতে যায়!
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
                  ? "bg-orange-600 text-white"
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
