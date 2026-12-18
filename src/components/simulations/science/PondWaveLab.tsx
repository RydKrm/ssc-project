"use client";

import React, { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const COLS = 42;
const ROWS = 4;
const START_X = 64;
const COL_GAP = 10.4;
const ROW_BASE_Y = [128, 152, 178, 206] as const;
const ROW_AMP = [14, 9.5, 5.5, 2.5] as const;
const SOURCE_X = 445;
const WAVE_SPEED = 130;
const HIGHLIGHT_COL = 16;

interface ParticleMeta {
  col: number;
  row: number;
  baseX: number;
  baseY: number;
  amp: number;
  isSurface: boolean;
  isHighlighted: boolean;
}

export function PondWaveLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const surfacePathRef = useRef<SVGPathElement>(null);
  const stoneRef = useRef<SVGEllipseElement>(null);
  const boatRef = useRef<SVGGElement>(null);

  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [phaseMsg, setPhaseMsg] = useState<string>(
    "ধাপ ১: স্থির পুকুরে অসংখ্য পানির অণু ও একটি কাগজের নৌকা ভেসে আছে।"
  );

  const particles = useMemo<ParticleMeta[]>(() => {
    const list: ParticleMeta[] = [];
    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        list.push({
          col,
          row,
          baseX: START_X + col * COL_GAP,
          baseY: ROW_BASE_Y[row],
          amp: ROW_AMP[row],
          isSurface: row === 0,
          isHighlighted: row === 0 && col === HIGHLIGHT_COL,
        });
      }
    }
    return list;
  }, []);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const circleEls = gsap.utils.toArray<SVGCircleElement>(".pond-molecule");
      const splashEls = gsap.utils.toArray<SVGCircleElement>(".pond-splash");
      const sim = { t: 0 };
      let lastStage = 0;

      const waveOffsetAt = (x: number, t: number, amp: number) => {
        if (t < 0.7) return 0;
        const dist = Math.abs(x - SOURCE_X);
        const tArrive = 0.7 + dist / WAVE_SPEED;
        if (t <= tArrive) return 0;
        const localT = t - tArrive;
        const fadeIn = Math.min(1, localT / 0.35);
        const damping = Math.exp(-dist * 0.0012);
        return -amp * fadeIn * damping * Math.sin(localT * 6.2);
      };

      const renderFrame = () => {
        const t = sim.t;

        if (t < 0.68 && lastStage !== 1) {
          lastStage = 1;
          setPhaseMsg("ধাপ ১: স্থির পুকুরে অসংখ্য পানির অণু ও একটি কাগজের নৌকা ভেসে আছে।");
        } else if (t >= 0.68 && t < 2.1 && lastStage !== 2) {
          lastStage = 2;
          setPhaseMsg(
            "ধাপ ২: ডান পাশে ঢিল পড়তেই পানির অণুগুলো ওপরে-নিচে কাঁপতে শুরু করেছে!"
          );
        } else if (t >= 2.1 && lastStage !== 3) {
          lastStage = 3;
          setPhaseMsg(
            "ধাপ ৩: লক্ষ করো — পানির অণুগুলোর স্থান পরিবর্তন হচ্ছে না (শুধু ওপর-নিচ), কিন্তু ঢেউয়ের তালে নৌকাটি কাছে আসছে!"
          );
        }

        // Stone position
        if (stoneRef.current) {
          let stoneY = 18;
          let stoneOpacity = 1;
          if (t < 0.7) {
            const p = t / 0.7;
            stoneY = 18 + 110 * p * p;
          } else if (t < 2.3) {
            const p = (t - 0.7) / 1.6;
            stoneY = 128 + 106 * (1 - Math.pow(1 - p, 2));
            stoneOpacity = 0.85;
          } else {
            stoneY = 234;
            stoneOpacity = 0.55;
          }
          stoneRef.current.setAttribute("cy", stoneY.toFixed(1));
          stoneRef.current.setAttribute("opacity", stoneOpacity.toFixed(2));
        }

        // Splash droplets around impact (t = 0.7 .. 1.5)
        splashEls.forEach((el, idx) => {
          if (t >= 0.7 && t <= 1.55) {
            const p = (t - 0.7) / 0.85;
            const dir = idx % 2 === 0 ? -1 : 1;
            const spread = (10 + idx * 7) * dir * p;
            const archY = -28 * Math.sin(p * Math.PI);
            gsap.set(el, {
              attr: {
                cx: SOURCE_X + spread,
                cy: 124 + archY,
                opacity: 1 - p,
              },
            });
          } else {
            gsap.set(el, { attr: { opacity: 0 } });
          }
        });

        // Update all 168 water molecules (ONLY Y changes; X stays strictly fixed!)
        const surfacePts: string[] = [];
        for (let i = 0; i < particles.length; i++) {
          const meta = particles[i];
          const el = circleEls[i];
          const dy = waveOffsetAt(meta.baseX, t, meta.amp);
          const y = meta.baseY + dy;
          if (el) {
            el.setAttribute("cy", y.toFixed(1));
          }
          if (meta.isSurface) {
            surfacePts.push(`${meta.col === 0 ? "M" : "L"}${meta.baseX.toFixed(1)},${y.toFixed(1)}`);
          }
        }

        // Water body fill polygon
        if (surfacePathRef.current && surfacePts.length > 0) {
          const lastX = START_X + (COLS - 1) * COL_GAP;
          const d = `${surfacePts.join(" ")} L${lastX.toFixed(1)},245 L${START_X},245 Z`;
          surfacePathRef.current.setAttribute("d", d);
        }

        // Paper boat rides wave toward left bank (closer to viewer/shore)
        if (boatRef.current) {
          const startBoatX = 350;
          const endBoatX = 118;
          const waveReachBoatT = 0.7 + Math.abs(startBoatX - SOURCE_X) / WAVE_SPEED;
          let boatX = startBoatX;
          if (t > waveReachBoatT) {
            const moveP = Math.min(1, (t - waveReachBoatT) / 6.9);
            const eased = moveP < 0.5 ? 2 * moveP * moveP : 1 - Math.pow(-2 * moveP + 2, 2) / 2;
            boatX = startBoatX - (startBoatX - endBoatX) * eased;
          }
          const boatDy = waveOffsetAt(boatX, t, ROW_AMP[0]);
          const leftDy = waveOffsetAt(boatX - 8, t, ROW_AMP[0]);
          const rightDy = waveOffsetAt(boatX + 8, t, ROW_AMP[0]);
          const slopeDeg = (Math.atan2(rightDy - leftDy, 16) * 180) / Math.PI;
          const boatY = ROW_BASE_Y[0] + boatDy;
          boatRef.current.setAttribute(
            "transform",
            `translate(${boatX.toFixed(1)}, ${boatY.toFixed(1)}) rotate(${(slopeDeg * 0.65).toFixed(1)})`
          );
        }
      };

      renderFrame();

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
      tl.to(sim, {
        t: 9,
        duration: 9,
        ease: "none",
        onUpdate: renderFrame,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [particles], revertOnUpdate: true }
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

  const highlightX = START_X + HIGHLIGHT_COL * COL_GAP;

  return (
    <div
      ref={containerRef}
      className="my-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            GSAP অ্যানিমেশন · পুকুর, পানির অণু ও কাগজের নৌকা
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            ঢিল ফেললে পানির অণু ও নৌকার আচরণ
          </h4>
        </div>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800 dark:bg-sky-950 dark:text-sky-200">
          মোট পানির অণু: {toBanglaDigits(COLS * ROWS)}টি
        </span>
      </div>

      <div className="mb-3 rounded-xl bg-sky-50 px-4 py-2.5 text-xs font-medium leading-relaxed text-sky-950 dark:bg-sky-950/40 dark:text-sky-200">
        {phaseMsg}
      </div>

      <div className="flex justify-center overflow-hidden rounded-xl bg-gradient-to-b from-sky-100 via-sky-50 to-slate-100 p-2 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950">
        <svg
          viewBox="0 0 520 262"
          className="w-full max-w-2xl"
          role="img"
          aria-label="পুকুরে ঢিল পড়লে পানির অসংখ্য অণু ওপর-নিচে কাঁপে এবং কাগজের নৌকা পাড়ের কাছে এগিয়ে আসে"
        >
          {/* Pond water body fill */}
          <path
            ref={surfacePathRef}
            d={`M${START_X},128 L${START_X + (COLS - 1) * COL_GAP},128 L${
              START_X + (COLS - 1) * COL_GAP
            },245 L${START_X},245 Z`}
            fill="#bae6fd"
            opacity="0.55"
          />

          {/* Pond bed */}
          <rect x="48" y="236" width="464" height="16" rx="4" fill="#94a3b8" opacity="0.55" />

          {/* Left grassy bank (near viewer / shore) */}
          <path d="M0,104 L58,104 L74,246 L0,246 Z" fill="#86efac" />
          <path d="M0,104 L58,104 L62,122 L0,122 Z" fill="#22c55e" />
          <text x="30" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803d">
            পুকুরের পাড়
          </text>

          {/* Highlighted molecule vertical guide (shows NO horizontal shift!) */}
          <line
            x1={highlightX}
            y1="82"
            x2={highlightX}
            y2="165"
            stroke="#f59e0b"
            strokeWidth="1.6"
            strokeDasharray="3 3"
          />
          <text
            x={highlightX}
            y="72"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#b45309"
          >
            চিহ্নিত অণু (শুধু ওপর-নিচ)
          </text>

          {/* Label for stone drop spot */}
          <text x={SOURCE_X} y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            ঢিল পড়ার স্থান
          </text>

          {/* 168 Water molecules */}
          {particles.map((p, idx) => (
            <circle
              key={idx}
              className="pond-molecule"
              cx={p.baseX}
              cy={p.baseY}
              r={p.isHighlighted ? 5.2 : p.isSurface ? 3.2 : 2.6}
              fill={
                p.isHighlighted
                  ? "#f59e0b"
                  : p.isSurface
                  ? "#0284c7"
                  : p.row === 1
                  ? "#0ea5e9"
                  : "#38bdf8"
              }
              stroke={p.isHighlighted ? "#92400e" : "none"}
              strokeWidth={p.isHighlighted ? 1.4 : 0}
              opacity={p.isHighlighted ? 1 : p.isSurface ? 0.95 : 0.72}
            />
          ))}

          {/* Falling Pebble / Stone */}
          <ellipse
            ref={stoneRef}
            cx={SOURCE_X}
            cy={18}
            rx="7"
            ry="5.5"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth="1.5"
          />

          {/* Splash droplets */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              className="pond-splash"
              cx={SOURCE_X}
              cy={124}
              r="2.4"
              fill="#0284c7"
              opacity="0"
            />
          ))}

          {/* Origami Paper Boat */}
          <g ref={boatRef} transform="translate(350, 128)">
            {/* Boat hull */}
            <polygon
              points="-22,-4 22,-4 14,5 -14,5"
              fill="#fffbeb"
              stroke="#b45309"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Boat folded sail */}
            <polygon
              points="-11,-4 0,-21 11,-4"
              fill="#fef3c7"
              stroke="#b45309"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <line x1="0" y1="-21" x2="0" y2="-4" stroke="#d97706" strokeWidth="1.2" />
            <text x="0" y="-26" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400e">
              কাগজের নৌকা
            </text>
          </g>

          {/* Direction hint at bottom */}
          <text x="285" y="256" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0369a1">
            ← ঢেউয়ের ধাক্কায় নৌকাটি পাড়ের কাছে এগিয়ে আসে, কিন্তু পানির অণুগুলো নিজ স্থানেই থাকে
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
            পুনরায় ঢিল ফেলো (Replay)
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
