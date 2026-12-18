"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const SPEAKER_X = 86;
const SOUND_SPEED = 340; // m/s (at room temp so 17 m = exact 0.10 s)
const BRAIN_PERSIST_ANIM_S = 1.4; // 0.10 s physical -> 1.4 s visual

export function EchoDistanceLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const outWaveRef = useRef<SVGGElement>(null);
  const backWaveRef = useRef<SVGGElement>(null);
  const brainBarRef = useRef<SVGRectElement>(null);
  const impactRingRef = useRef<SVGCircleElement>(null);

  const [distanceM, setDistanceM] = useState<number>(28);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [liveStatus, setLiveStatus] = useState<string>(
    "শব্দ দেয়ালের দিকে যাচ্ছে..."
  );

  const totalDistM = distanceM * 2;
  const roundTripSec = Number((totalDistM / SOUND_SPEED).toFixed(3));
  const isEchoAudible = roundTripSec >= 0.1;

  // Map distance 6..35 m -> wallX 168..436
  const wallX = Math.round(168 + ((distanceM - 6) / (35 - 6)) * (436 - 168));

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const animRoundTrip = roundTripSec * 14; // 0.1 s -> 1.4 s visual
      const tHit = animRoundTrip / 2;
      const loopDur = Math.max(2.6, animRoundTrip + 1.1);
      let lastStage = "";

      const setStage = (key: string, msg: string) => {
        if (lastStage !== key) {
          lastStage = key;
          setLiveStatus(msg);
        }
      };

      const render = () => {
        const t = sim.t;

        // Brain memory persistence bar (0.10 s countdown)
        const persistFrac = Math.max(0, 1 - t / BRAIN_PERSIST_ANIM_S);
        if (brainBarRef.current) {
          brainBarRef.current.setAttribute("width", (persistFrac * 96).toFixed(1));
          brainBarRef.current.setAttribute(
            "fill",
            persistFrac > 0 ? "#10b981" : "#94a3b8"
          );
        }

        if (t < tHit) {
          const p = t / tHit;
          const x = SPEAKER_X + (wallX - SPEAKER_X) * p;
          if (outWaveRef.current) {
            outWaveRef.current.setAttribute("transform", `translate(${x.toFixed(1)}, 122)`);
            outWaveRef.current.setAttribute("opacity", "1");
          }
          if (backWaveRef.current) {
            backWaveRef.current.setAttribute("opacity", "0");
          }
          if (impactRingRef.current) {
            impactRingRef.current.setAttribute("opacity", "0");
          }
          setStage(
            "out",
            "শব্দ দেয়ালের দিকে যাচ্ছে... (মস্তিষ্কে মূল শব্দের রেশ ০.১০ সেকেন্ড পর্যন্ত থাকে)"
          );
        } else if (t <= animRoundTrip) {
          const p = (t - tHit) / tHit;
          const x = wallX - (wallX - SPEAKER_X) * p;
          if (outWaveRef.current) {
            outWaveRef.current.setAttribute("opacity", "0");
          }
          if (backWaveRef.current) {
            backWaveRef.current.setAttribute("transform", `translate(${x.toFixed(1)}, 122)`);
            backWaveRef.current.setAttribute("opacity", "1");
          }
          if (impactRingRef.current) {
            const ringP = Math.min(1, (t - tHit) / 0.35);
            impactRingRef.current.setAttribute("r", (6 + ringP * 22).toFixed(1));
            impactRingRef.current.setAttribute("opacity", (1 - ringP).toFixed(2));
          }
          setStage("back", "শব্দ দেয়ালে প্রতিফলিত হয়ে কানের দিকে ফিরে আসছে!");
        } else {
          if (outWaveRef.current) outWaveRef.current.setAttribute("opacity", "0");
          if (backWaveRef.current) backWaveRef.current.setAttribute("opacity", "0");
          if (impactRingRef.current) impactRingRef.current.setAttribute("opacity", "0");

          if (isEchoAudible) {
            setStage(
              "echo-ok",
              `স্পষ্ট প্রতিধ্বনি! ফিরে আসতে সময় লেগেছে ${toBanglaDigits(
                roundTripSec.toFixed(3)
              )} s (≥ ০.১ s), ততক্ষণে আগের রেশ মুছে গেছে!`
            );
          } else {
            setStage(
              "echo-no",
              `প্রতিধ্বনি শোনা যায়নি! মাত্র ${toBanglaDigits(
                roundTripSec.toFixed(3)
              )} s (< ০.১ s)-এ ফিরে আসায় আগের শব্দের রেশের সাথে মিলে গেছে!`
            );
          }
        }
      };

      render();

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 });
      tl.to(sim, {
        t: loopDur,
        duration: loopDur,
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
      dependencies: [distanceM, wallX, roundTripSec, isEchoAudible],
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
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            GSAP অ্যানিমেশন · শব্দের প্রতিফলন ও প্রতিধ্বনি
          </span>
          <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            কত দূরত্বে প্রতিধ্বনি শোনা যায় এবং কাছে থাকলে কেন যায় না?
          </h5>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "ছোট ঘর (৮ m)", val: 8 },
            { label: "সীমানা (১৭ m)", val: 17 },
            { label: "পাহাড়/মাঠ (৩০ m)", val: 30 },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              onClick={() => {
                setDistanceM(preset.val);
                setIsPlaying(true);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                distanceM === preset.val
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`mb-3 rounded-xl px-3.5 py-2 text-xs font-semibold ${
          isEchoAudible
            ? "bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200"
            : "bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-200"
        }`}
      >
        {liveStatus}
      </div>

      {/* SVG Scene */}
      <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
        <svg
          viewBox="0 0 480 215"
          className="w-full max-w-2xl"
          role="img"
          aria-label="প্রতিধ্বনি শোনার ন্যূনতম দূরত্ব ও ০.১ সেকেন্ড শব্দানুভূতির স্থায়িত্বকাল অ্যানিমেশন"
        >
          {/* Brain persistence meter above speaker */}
          <rect x="20" y="18" width="110" height="36" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="75" y="31" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">
            মস্তিষ্কের রেশ (০.১ s)
          </text>
          <rect x="27" y="37" width="96" height="9" rx="4.5" fill="#e2e8f0" />
          <rect ref={brainBarRef} x="27" y="37" width="96" height="9" rx="4.5" fill="#10b981" />

          {/* Ground */}
          <line x1="24" y1="166" x2="458" y2="166" stroke="#94a3b8" strokeWidth="2" />

          {/* Speaker person */}
          <circle cx="62" cy="106" r="13" fill="#fde68a" stroke="#b45309" strokeWidth="1.8" />
          <rect x="52" y="120" width="20" height="32" rx="6" fill="#0284c7" />
          <line x1="58" y1="152" x2="55" y2="166" stroke="#1e293b" strokeWidth="3" />
          <line x1="66" y1="152" x2="69" y2="166" stroke="#1e293b" strokeWidth="3" />
          <text x="62" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
            উৎস / শ্রোতা
          </text>

          {/* Distance ruler between speaker and wall */}
          <line x1={SPEAKER_X} y1="186" x2={wallX} y2="186" stroke="#475569" strokeWidth="1.6" />
          <line x1={SPEAKER_X} y1="180" x2={SPEAKER_X} y2="192" stroke="#475569" strokeWidth="1.6" />
          <line x1={wallX} y1="180" x2={wallX} y2="192" stroke="#475569" strokeWidth="1.6" />
          <text
            x={(SPEAKER_X + wallX) / 2}
            y="202"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#334155"
          >
            দূরত্ব d = {toBanglaDigits(distanceM)} m (যাওয়া-আসা ২d = {toBanglaDigits(totalDistM)} m)
          </text>

          {/* Reflecting Wall */}
          <rect
            x={wallX}
            y="58"
            width="18"
            height="108"
            rx="3"
            fill="#64748b"
            stroke="#334155"
            strokeWidth="1.8"
          />
          <text x={wallX + 9} y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
            প্রতিফলক দেয়াল
          </text>

          {/* Wall impact ripple */}
          <circle
            ref={impactRingRef}
            cx={wallX}
            cy="122"
            r="8"
            fill="none"
            stroke="#f97316"
            strokeWidth="2.5"
            opacity="0"
          />

          {/* Outgoing Sound Wave (Green) */}
          <g ref={outWaveRef} transform={`translate(${SPEAKER_X}, 122)`}>
            <path d="M-4,-12 Q6,0 -4,12" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
            <path d="M-11,-17 Q1,0 -11,17" fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
            <text x="0" y="-22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#059669">
              মূল শব্দ →
            </text>
          </g>

          {/* Reflected Echo Wave (Orange) */}
          <g ref={backWaveRef} transform={`translate(${wallX}, 122)`} opacity="0">
            <path d="M4,-12 Q-6,0 4,12" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" />
            <path d="M11,-17 Q-1,0 11,17" fill="none" stroke="#fb923c" strokeWidth="2.2" strokeLinecap="round" />
            <text x="0" y="-22" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#c2410c">
              ← প্রতিফলিত শব্দ
            </text>
          </g>
        </svg>
      </div>

      {/* Distance Slider & Readout */}
      <div className="mt-3 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
          <div className="mb-1 flex justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
            <span>দেয়ালের দূরত্ব (d) পরিবর্তন করো</span>
            <span>{toBanglaDigits(distanceM)} মিটার</span>
          </div>
          <input
            type="range"
            min={6}
            max={35}
            step={1}
            value={distanceM}
            onChange={(e) => {
              setDistanceM(Number(e.target.value));
              setIsPlaying(true);
            }}
            aria-label="দেয়ালের দূরত্ব পরিবর্তন"
            className="w-full accent-emerald-600"
          />
          <div className="mt-1 flex justify-between text-[10px] text-slate-500">
            <span>৬ m (খুব কাছে)</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400">১৭ m (ন্যূনতম)</span>
            <span>৩৫ m (অনেক দূরে)</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-slate-100 p-2.5 text-center dark:bg-slate-800">
            <div className="text-[10.5px] text-slate-500 dark:text-slate-400">ফিরে আসার সময়</div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {toBanglaDigits(roundTripSec.toFixed(3))} s
            </div>
          </div>
          <div
            className={`rounded-xl p-2.5 text-center ${
              isEchoAudible
                ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
                : "bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200"
            }`}
          >
            <div className="text-[10.5px] opacity-80">ফলাফল</div>
            <div className="text-xs font-extrabold">
              {isEchoAudible ? "প্রতিধ্বনি শোনা যাবে" : "প্রতিধ্বনি শোনা যাবে না"}
            </div>
          </div>
        </div>
      </div>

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
