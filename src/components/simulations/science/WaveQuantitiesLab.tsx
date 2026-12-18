"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

const SVG_WIDTH = 480;
const WAVE_START_X = 48;
const WAVE_END_X = 456;
const BASE_Y = 128;

export function WaveQuantitiesLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const wavePathRef = useRef<SVGPathElement>(null);
  const particleRef = useRef<SVGCircleElement>(null);
  const ampLineRef = useRef<SVGLineElement>(null);
  const cycleDotRef = useRef<SVGCircleElement>(null);

  const [amplitudePx, setAmplitudePx] = useState<number>(36); // 20..52 px -> represents 0.2..0.52 m
  const [wavelengthPx, setWavelengthPx] = useState<number>(130); // 80..180 px -> represents 1.6..3.6 m
  const [frequencyHz, setFrequencyHz] = useState<number>(1.0); // 0.5..2.0 Hz
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [cycleCount, setCycleCount] = useState<number>(0);

  // Derived real-world-friendly numbers (scale: 50px = 1 m for wavelength, 100px = 1 m for amplitude)
  const ampMeters = Number((amplitudePx / 100).toFixed(2));
  const wavelengthMeters = Number((wavelengthPx / 50).toFixed(2));
  const periodSec = Number((1 / frequencyHz).toFixed(2));
  const velocityMs = Number((frequencyHz * wavelengthMeters).toFixed(2));

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const k = (Math.PI * 2) / wavelengthPx;
      const omega = Math.PI * 2 * frequencyHz;
      const particleX = WAVE_START_X + 95;
      let lastCycles = -1;

      const renderFrame = () => {
        const t = sim.t;
        const pts: string[] = [];
        for (let x = WAVE_START_X; x <= WAVE_END_X; x += 4) {
          const y = BASE_Y - amplitudePx * Math.sin(k * (x - WAVE_START_X) - omega * t);
          pts.push(`${x === WAVE_START_X ? "M" : "L"}${x},${y.toFixed(1)}`);
        }

        if (wavePathRef.current) {
          wavePathRef.current.setAttribute("d", pts.join(" "));
        }

        const py = BASE_Y - amplitudePx * Math.sin(k * (particleX - WAVE_START_X) - omega * t);
        if (particleRef.current) {
          particleRef.current.setAttribute("cy", py.toFixed(1));
        }
        if (ampLineRef.current) {
          ampLineRef.current.setAttribute("y2", py.toFixed(1));
        }
        if (cycleDotRef.current) {
          const phase = (omega * t) % (Math.PI * 2);
          const cx = 428 + 16 * Math.cos(phase - Math.PI / 2);
          const cy = 36 + 16 * Math.sin(phase - Math.PI / 2);
          cycleDotRef.current.setAttribute("cx", cx.toFixed(1));
          cycleDotRef.current.setAttribute("cy", cy.toFixed(1));
        }

        const completed = Math.floor(frequencyHz * t);
        if (completed !== lastCycles) {
          lastCycles = completed;
          setCycleCount(completed);
        }
      };

      renderFrame();

      const loopDuration = 8;
      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: loopDuration,
        duration: loopDuration,
        ease: "none",
        onUpdate: renderFrame,
      });

      tl.timeScale(speed);
      if (!isPlaying) {
        tl.pause();
      }
      tlRef.current = tl;
    },
    {
      scope: containerRef,
      dependencies: [amplitudePx, wavelengthPx, frequencyHz],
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

  // Visual markers for wavelength bracket between two consecutive crests (approx static reference)
  const crest1X = WAVE_START_X + wavelengthPx * 0.25;
  const crest2X = crest1X + wavelengthPx;
  const showSecondCrest = crest2X <= WAVE_END_X - 10;

  return (
    <div
      ref={containerRef}
      className="my-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
            GSAP অ্যানিমেশন · তরঙ্গ-সংশ্লিষ্ট রাশি
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            বিস্তার, তরঙ্গদৈর্ঘ্য, কম্পাঙ্ক, পর্যায়কাল ও তরঙ্গবেগ ল্যাব
          </h4>
        </div>
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-800 dark:bg-violet-950 dark:text-violet-200">
          সম্পন্ন পূর্ণ স্পন্দন: {toBanglaDigits(cycleCount)}টি
        </span>
      </div>

      {/* Live SVG Canvas */}
      <div className="flex justify-center rounded-xl bg-slate-50 p-3 dark:bg-slate-950">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} 230`}
          className="w-full max-w-2xl"
          role="img"
          aria-label="তরঙ্গের বিস্তার, তরঙ্গদৈর্ঘ্য, কম্পাঙ্ক ও পূর্ণ স্পন্দন প্রদর্শনের লাইভ গ্রাফ"
        >
          {/* Equilibrium Line */}
          <line
            x1={WAVE_START_X - 12}
            y1={BASE_Y}
            x2={WAVE_END_X + 12}
            y2={BASE_Y}
            stroke="#94a3b8"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />
          <text x="16" y={BASE_Y + 4} fontSize="10" fontWeight="700" fill="#64748b">
            সাম্যাবস্থা
          </text>

          {/* Amplitude ceiling & floor guide lines */}
          <line
            x1={WAVE_START_X}
            y1={BASE_Y - amplitudePx}
            x2={WAVE_END_X}
            y2={BASE_Y - amplitudePx}
            stroke="#e2e8f0"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <line
            x1={WAVE_START_X}
            y1={BASE_Y + amplitudePx}
            x2={WAVE_END_X}
            y2={BASE_Y + amplitudePx}
            stroke="#e2e8f0"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />

          {/* Amplitude Double Arrow Indicator on left */}
          <line
            x1="34"
            y1={BASE_Y}
            x2="34"
            y2={BASE_Y - amplitudePx}
            stroke="#ec4899"
            strokeWidth="2.2"
          />
          <circle cx="34" cy={BASE_Y - amplitudePx} r="2.5" fill="#ec4899" />
          <text
            x="24"
            y={BASE_Y - amplitudePx / 2 + 4}
            textAnchor="end"
            fontSize="11"
            fontWeight="700"
            fill="#db2777"
          >
            A
          </text>

          {/* Wavelength Reference Ruler Bar at top */}
          {showSecondCrest && (
            <g>
              <line
                x1={crest1X}
                y1="42"
                x2={crest2X}
                y2="42"
                stroke="#0284c7"
                strokeWidth="2.2"
              />
              <line x1={crest1X} y1="36" x2={crest1X} y2="48" stroke="#0284c7" strokeWidth="2.2" />
              <line x1={crest2X} y1="36" x2={crest2X} y2="48" stroke="#0284c7" strokeWidth="2.2" />
              <rect
                x={(crest1X + crest2X) / 2 - 48}
                y="18"
                width="96"
                height="18"
                rx="6"
                fill="#e0f2fe"
              />
              <text
                x={(crest1X + crest2X) / 2}
                y="30"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#0369a1"
              >
                তরঙ্গদৈর্ঘ্য (λ) = {toBanglaDigits(wavelengthMeters)} m
              </text>
            </g>
          )}

          {/* Phase / Cycle Dial at top right */}
          <circle cx="428" cy="36" r="16" fill="none" stroke="#cbd5e1" strokeWidth="2" />
          <circle ref={cycleDotRef} cx="428" cy="20" r="4" fill="#7c3aed" />
          <text x="428" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6d28d9">
            দশা (Phase)
          </text>

          {/* Live Moving Sine Wave */}
          <path
            ref={wavePathRef}
            d={`M${WAVE_START_X},${BASE_Y} L${WAVE_END_X},${BASE_Y}`}
            fill="none"
            stroke="#7c3aed"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Marked Oscillating Particle + vertical displacement line */}
          <line
            x1={WAVE_START_X + 95}
            y1={BASE_Y - amplitudePx - 8}
            x2={WAVE_START_X + 95}
            y2={BASE_Y + amplitudePx + 8}
            stroke="#f59e0b"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <line
            ref={ampLineRef}
            x1={WAVE_START_X + 95}
            y1={BASE_Y}
            x2={WAVE_START_X + 95}
            y2={BASE_Y}
            stroke="#ec4899"
            strokeWidth="2.5"
          />
          <circle
            ref={particleRef}
            cx={WAVE_START_X + 95}
            cy={BASE_Y}
            r="7"
            fill="#f59e0b"
            stroke="#92400e"
            strokeWidth="2"
          />
          <text
            x={WAVE_START_X + 95}
            y="206"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="#b45309"
          >
            কণা (শুধু ওপর-নিচ কাঁপে)
          </text>

          <text x="345" y="206" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6d28d9">
            তরঙ্গবেগ v = fλ = {toBanglaDigits(velocityMs)} m/s →
          </text>
        </svg>
      </div>

      {/* Interactive Sliders */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-pink-200 bg-pink-50/50 p-3 dark:border-pink-900/40 dark:bg-pink-950/20">
          <div className="mb-1 flex items-center justify-between text-xs font-bold text-pink-800 dark:text-pink-300">
            <span>বিস্তার (A)</span>
            <span>{toBanglaDigits(ampMeters)} m</span>
          </div>
          <input
            type="range"
            min={20}
            max={52}
            step={2}
            value={amplitudePx}
            onChange={(e) => setAmplitudePx(Number(e.target.value))}
            aria-label="বিস্তার পরিবর্তন"
            className="w-full accent-pink-600"
          />
        </div>

        <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900/40 dark:bg-sky-950/20">
          <div className="mb-1 flex items-center justify-between text-xs font-bold text-sky-800 dark:text-sky-300">
            <span>তরঙ্গদৈর্ঘ্য (λ)</span>
            <span>{toBanglaDigits(wavelengthMeters)} m</span>
          </div>
          <input
            type="range"
            min={80}
            max={180}
            step={5}
            value={wavelengthPx}
            onChange={(e) => setWavelengthPx(Number(e.target.value))}
            aria-label="তরঙ্গদৈর্ঘ্য পরিবর্তন"
            className="w-full accent-sky-600"
          />
        </div>

        <div className="rounded-xl border border-violet-200 bg-violet-50/50 p-3 dark:border-violet-900/40 dark:bg-violet-950/20">
          <div className="mb-1 flex items-center justify-between text-xs font-bold text-violet-800 dark:text-violet-300">
            <span>কম্পাঙ্ক (f)</span>
            <span>{toBanglaDigits(frequencyHz)} Hz</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={2.0}
            step={0.25}
            value={frequencyHz}
            onChange={(e) => setFrequencyHz(Number(e.target.value))}
            aria-label="কম্পাঙ্ক পরিবর্তন"
            className="w-full accent-violet-600"
          />
        </div>
      </div>

      {/* Calculated Relationships Readout */}
      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-lg bg-slate-100 p-2.5 text-center dark:bg-slate-800">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">পর্যায়কাল (T = 1/f)</div>
          <div className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
            {toBanglaDigits(periodSec)} s
          </div>
        </div>
        <div className="rounded-lg bg-slate-100 p-2.5 text-center dark:bg-slate-800">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">কম্পাঙ্ক (f)</div>
          <div className="text-sm font-extrabold text-violet-700 dark:text-violet-300">
            {toBanglaDigits(frequencyHz)} Hz
          </div>
        </div>
        <div className="rounded-lg bg-slate-100 p-2.5 text-center dark:bg-slate-800">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">তরঙ্গদৈর্ঘ্য (λ)</div>
          <div className="text-sm font-extrabold text-sky-700 dark:text-sky-300">
            {toBanglaDigits(wavelengthMeters)} m
          </div>
        </div>
        <div className="rounded-lg bg-emerald-50 p-2.5 text-center dark:bg-emerald-950/40">
          <div className="text-[11px] text-emerald-700 dark:text-emerald-300">তরঙ্গবেগ (v = fλ)</div>
          <div className="text-sm font-extrabold text-emerald-800 dark:text-emerald-200">
            {toBanglaDigits(velocityMs)} m/s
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
                  ? "bg-violet-600 text-white"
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
