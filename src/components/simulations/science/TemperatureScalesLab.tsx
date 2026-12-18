"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export function TemperatureScalesLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [celsius, setCelsius] = useState(50); // 0..100
  const [isAuto, setIsAuto] = useState(true);
  const [speed, setSpeed] = useState<0.25 | 0.5 | 1>(0.5);

  useGSAP(
    () => {
      if (!isAuto) return;
      const proxy = { c: 0 };
      const tl = gsap.timeline({
        repeat: -1,
        yoyo: true,
        repeatDelay: 0.8,
      });

      tl.to(proxy, {
        c: 100,
        duration: 5.5,
        ease: "power1.inOut",
        onUpdate: () => setCelsius(Math.round(proxy.c)),
      });

      tl.timeScale(speed);
      tlRef.current = tl;
    },
    { scope: containerRef, dependencies: [isAuto], revertOnUpdate: true }
  );

  function changeSpeed(newSpeed: 0.25 | 0.5 | 1) {
    setSpeed(newSpeed);
    tlRef.current?.timeScale(newSpeed);
  }

  function handleSliderChange(val: number) {
    setIsAuto(false);
    tlRef.current?.pause();
    setCelsius(val);
  }

  function handlePreset(val: number) {
    setIsAuto(false);
    tlRef.current?.pause();
    setCelsius(val);
  }

  function toggleAuto() {
    setIsAuto((prev) => !prev);
  }

  function replay() {
    setCelsius(0);
    setIsAuto(true);
    tlRef.current?.restart();
  }

  const fahrenheit = +(celsius * 1.8 + 32).toFixed(1);
  const kelvin = celsius + 273;
  const frac = celsius / 100; // 0..1

  // Thermometer tube: y=42 (100°C / 212°F / 373K) to y=152 (0°C / 32°F / 273K)
  const levelY = 152 - frac * 110;

  const scales = [
    {
      name: "সেলসিয়াস (°C)",
      x: 130,
      color: "#2563eb",
      low: "০°C",
      high: "১০০°C",
      val: `${toBanglaDigits(celsius)}°C`,
    },
    {
      name: "ফারেনহাইট (°F)",
      x: 280,
      color: "#e11d48",
      low: "৩২°F",
      high: "২১২°F",
      val: `${toBanglaDigits(fahrenheit)}°F`,
    },
    {
      name: "কেলভিন (K)",
      x: 430,
      color: "#10b981",
      low: "২৭৩ K",
      high: "৩৭৩ K",
      val: `${toBanglaDigits(kelvin)} K`,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div>
          <span className="inline-block text-[11px] font-semibold text-accent">
            GSAP অ্যানিমেশন · তাপমাত্রার তিনটি স্কেল পাশাপাশি
          </span>
          <h4 className="text-sm font-bold text-foreground sm:text-base">
            তাপমাত্রা বদলালে সেলসিয়াস, ফারেনহাইট ও কেলভিন স্কেলে পাঠ কীভাবে বদলায়?
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {([0.25, 0.5, 1] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => changeSpeed(s)}
              className={`rounded-lg border px-2 py-1 text-[11px] font-mono transition-colors ${
                speed === s
                  ? "border-accent bg-accent/10 font-bold text-accent"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              {toBanglaDigits(s)}x
            </button>
          ))}
          <button
            type="button"
            onClick={toggleAuto}
            aria-label={isAuto ? "থামান" : "চালান"}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong"
          >
            {isAuto ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="আবার দেখান"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-3 p-4">
        {/* Slider + Presets */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="temp-scale-slider" className="font-semibold text-foreground">
              তাপমাত্রা পরিবর্তন করো:
            </label>
            <span className="font-mono font-bold text-accent">
              {toBanglaDigits(celsius)}°C = {toBanglaDigits(fahrenheit)}°F = {toBanglaDigits(kelvin)} K
            </span>
          </div>
          <input
            id="temp-scale-slider"
            type="range"
            min={0}
            max={100}
            step={1}
            value={celsius}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "বরফ গলনাঙ্ক (০°C)", v: 0 },
              { label: "মানুষের দেহ (৩৭°C)", v: 37 },
              { label: "মাঝামাঝি (৫০°C)", v: 50 },
              { label: "পানি স্ফুটনাঙ্ক (১০০°C)", v: 100 },
            ].map((p) => (
              <button
                key={p.v}
                type="button"
                onClick={() => handlePreset(p.v)}
                className={`rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                  celsius === p.v
                    ? "border-accent bg-accent/10 font-semibold text-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <svg
          viewBox="0 0 560 205"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="পাশাপাশি সেলসিয়াস, ফারেনহাইট ও কেলভিন স্কেলের অ্যানিমেশন"
        >
          {/* Upper & lower fixed point guide lines */}
          <line x1={70} y1={42} x2={495} y2={42} stroke="currentColor" strokeOpacity={0.2} strokeDasharray="4 3" />
          <text x={64} y={45} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>
            ঊর্ধ্বস্থিরাঙ্ক
          </text>
          <line x1={70} y1={152} x2={495} y2={152} stroke="currentColor" strokeOpacity={0.2} strokeDasharray="4 3" />
          <text x={64} y={155} textAnchor="end" fontSize={8.5} fill="currentColor" opacity={0.7}>
            নিম্নস্থিরাঙ্ক
          </text>

          {/* Horizontal equal-level dashed line linking all 3 thermometers */}
          <line
            x1={115}
            y1={levelY}
            x2={455}
            y2={levelY}
            stroke="#f97316"
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />

          {/* 3 Side-by-Side Thermometers */}
          {scales.map((s) => (
            <g key={s.name}>
              <text x={s.x} y={24} textAnchor="middle" fontSize={10} fontWeight="bold" fill={s.color}>
                {s.name}
              </text>

              {/* Tube */}
              <rect
                x={s.x - 8}
                y={34}
                width={16}
                height={128}
                rx={8}
                fill="currentColor"
                fillOpacity={0.08}
                stroke="currentColor"
                strokeOpacity={0.45}
                strokeWidth={1.6}
              />

              {/* Bulb */}
              <circle cx={s.x} cy={166} r={11} fill={s.color} />

              {/* Mercury column */}
              <rect
                x={s.x - 4}
                y={levelY}
                width={8}
                height={166 - levelY}
                rx={4}
                fill={s.color}
              />

              {/* Fixed point labels */}
              <text x={s.x + 15} y={45} fontSize={8.8} fontWeight="bold" fill="currentColor" opacity={0.75}>
                {s.high}
              </text>
              <text x={s.x + 15} y={155} fontSize={8.8} fontWeight="bold" fill="currentColor" opacity={0.75}>
                {s.low}
              </text>

              {/* Live reading badge */}
              <text x={s.x} y={194} textAnchor="middle" fontSize={11} fontWeight="bold" fill={s.color}>
                {s.val}
              </text>
            </g>
          ))}
        </svg>

        <div className="rounded-xl border border-border bg-surface-muted/40 px-3 py-2 text-xs">
          <span className="font-semibold text-foreground">সমান অনুপাত: </span>
          <span className="font-mono text-accent">
            ({toBanglaDigits(celsius)}−০)/১০০ = ({toBanglaDigits(fahrenheit)}−৩২)/১৮০ = ({toBanglaDigits(kelvin)}−২৭৩)/১০০ ={" "}
            <strong>{toBanglaDigits(frac.toFixed(2))}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
