"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type RangeZone = "infrasound" | "audible" | "ultrasound";

interface ZonePreset {
  id: RangeZone;
  label: string;
  freqLabel: string;
  visualFreq: number;
  waveColor: string;
  humanHears: boolean;
  whoHears: string;
  uses: string;
  summary: string;
}

const ZONE_PRESETS: Record<RangeZone, ZonePreset> = {
  infrasound: {
    id: "infrasound",
    label: "অবশ্রাব্য / শব্দেতর (<২০ Hz)",
    freqLabel: "১০ Hz (খুব ধীর কম্পন)",
    visualFreq: 0.45,
    waveColor: "#d97706",
    humanHears: false,
    whoHears: "হাতি, নীল তিমি ও কুকুর টের পায়",
    uses: "ভূমিকম্প, সুনামি ও দূরপাল্লার যোগাযোগ",
    summary:
      "কম্পাঙ্ক ২০ Hz-এর কম হওয়ায় তরঙ্গ অনেক লম্বা ও ধীর! মানুষের কানের পর্দা এতে সাড়া দেয় না, কিন্তু হাতি ও তিমি অনেক দূর থেকে এটি শুনতে পায়।",
  },
  audible: {
    id: "audible",
    label: "শ্রাব্য শব্দ (২০ – ২০,০০০ Hz)",
    freqLabel: "১,০০০ Hz (মানুষের কানের সীমা)",
    visualFreq: 1.4,
    waveColor: "#059669",
    humanHears: true,
    whoHears: "মানুষের কান স্পষ্ট শুনতে পায়!",
    uses: "কথাবার্তা, গান, পাখির ডাক, বাদ্যযন্ত্র",
    summary:
      "২০ Hz থেকে ২০,০০০ Hz পর্যন্ত কম্পাঙ্ক মানুষের কানের পর্দায় অনুভূতি জাগায় — ফলে আমরা মস্তিষ্কে শব্দ হিসেবে শুনতে পাই!",
  },
  ultrasound: {
    id: "ultrasound",
    label: "শব্দোত্তর / আল্ট্রাসাউন্ড (>২০,০০০ Hz)",
    freqLabel: "৫০,০০০ Hz (অতি দ্রুত কম্পন)",
    visualFreq: 3.4,
    waveColor: "#7c3aed",
    humanHears: false,
    whoHears: "বাদুড়, ডলফিন ও কুকুর শুনতে পায়",
    uses: "আল্ট্রাসনোগ্রাফি, সোনার (সমুদ্র মাপা) ও বাদুড়ের পথচলা",
    summary:
      "কম্পাঙ্ক ২০,০০০ Hz-এর বেশি হওয়ায় মানুষের কানের পর্দা এত দ্রুত কাঁপতে পারে না! কিন্তু বাদুড় ও ডলফিন এর প্রতিধ্বনি দিয়ে অন্ধকারে পথ চলে এবং চিকিৎসায় ব্যবহৃত হয়।",
  },
};

export function AudibleRangeLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const wavePathRef = useRef<SVGPathElement>(null);
  const eardrumRef = useRef<SVGLineElement>(null);
  const specialPingRef = useRef<SVGCircleElement>(null);

  const [zone, setZone] = useState<RangeZone>("audible");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const active = ZONE_PRESETS[zone];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;
        const baseY = 104;
        const amp = zone === "infrasound" ? 30 : zone === "audible" ? 26 : 20;
        const k = (Math.PI * 2 * active.visualFreq) / 145;
        const omega = Math.PI * 2 * active.visualFreq;

        const pts: string[] = [];
        for (let x = 38; x <= 325; x += 3) {
          const y = baseY - amp * Math.sin(k * (x - 38) - omega * t);
          pts.push(`${x === 38 ? "M" : "L"}${x},${y.toFixed(1)}`);
        }
        if (wavePathRef.current) {
          wavePathRef.current.setAttribute("d", pts.join(" "));
        }

        // Human Eardrum ONLY vibrates cleanly in Audible mode
        if (eardrumRef.current) {
          const swing = active.humanHears ? 5 * Math.sin(omega * t) : 0;
          eardrumRef.current.setAttribute("x1", (366 + swing).toFixed(1));
          eardrumRef.current.setAttribute("x2", (366 - swing * 0.4).toFixed(1));
        }

        // Special animal/sonar receiver ping for infrasound & ultrasound
        if (specialPingRef.current) {
          if (!active.humanHears) {
            const pulse = 0.5 + 0.5 * Math.sin(t * 4);
            specialPingRef.current.setAttribute("r", (16 + pulse * 8).toFixed(1));
            specialPingRef.current.setAttribute("opacity", (0.7 - pulse * 0.5).toFixed(2));
          } else {
            specialPingRef.current.setAttribute("opacity", "0");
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
    { scope: containerRef, dependencies: [zone, active], revertOnUpdate: true }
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
            GSAP অ্যানিমেশন · শ্রাব্যতার পাল্লা
          </span>
          <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            অবশ্রাব্য, শ্রাব্য ও শব্দোত্তর তরঙ্গ — মানুষ কোনটি শোনে?
          </h5>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(ZONE_PRESETS) as RangeZone[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setZone(key);
                setIsPlaying(true);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                zone === key
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {ZONE_PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Spectrum bar showing 0 - 20 Hz - 20,000 Hz - >20,000 Hz */}
      <div className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1.5 text-center text-[11px] font-bold dark:bg-slate-800">
        <div
          className={`rounded-lg py-1.5 ${
            zone === "infrasound"
              ? "bg-amber-500 text-white"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          অবশ্রাব্য (&lt; ২০ Hz)
        </div>
        <div
          className={`rounded-lg py-1.5 ${
            zone === "audible"
              ? "bg-emerald-600 text-white"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          শ্রাব্য (২০ – ২০,০০০ Hz)
        </div>
        <div
          className={`rounded-lg py-1.5 ${
            zone === "ultrasound"
              ? "bg-violet-600 text-white"
              : "text-slate-600 dark:text-slate-300"
          }`}
        >
          শব্দোত্তর (&gt; ২০,০০০ Hz)
        </div>
      </div>

      <p className="mb-3 rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 dark:bg-slate-800/80 dark:text-slate-200">
        {active.summary}
      </p>

      <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
        <svg viewBox="0 0 470 200" className="w-full max-w-2xl" role="img" aria-label="শ্রাব্যতার পাল্লা এবং অবশ্রাব্য ও শব্দোত্তর তরঙ্গ অ্যানিমেশন">
          {/* Axis */}
          <line x1="34" y1="104" x2="328" y2="104" stroke="#cbd5e1" strokeWidth="1.4" strokeDasharray="4 4" />

          {/* Moving wave */}
          <path
            ref={wavePathRef}
            d="M38,104 L325,104"
            fill="none"
            stroke={active.waveColor}
            strokeWidth="3"
            strokeLinecap="round"
          />

          <text x="180" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={active.waveColor}>
            কম্পাঙ্ক: {active.freqLabel}
          </text>

          {/* Receiver Box 1: Human Ear */}
          <rect
            x="344"
            y="26"
            width="112"
            height="76"
            rx="10"
            fill={active.humanHears ? "#ecfdf5" : "#fef2f2"}
            stroke={active.humanHears ? "#10b981" : "#f87171"}
            strokeWidth="1.8"
          />
          <path d="M358,48 Q380,48 380,66 Q380,84 358,84" fill="none" stroke="#f59e0b" strokeWidth="2.2" />
          <line
            ref={eardrumRef}
            x1="366"
            y1="54"
            x2="366"
            y2="78"
            stroke={active.humanHears ? "#059669" : "#94a3b8"}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text
            x="418"
            y="58"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill={active.humanHears ? "#047857" : "#dc2626"}
          >
            মানুষের কান
          </text>
          <text
            x="418"
            y="74"
            textAnchor="middle"
            fontSize="10"
            fontWeight="800"
            fill={active.humanHears ? "#059669" : "#dc2626"}
          >
            {active.humanHears ? "শুনতে পায় ✓" : "শোনে না ✗"}
          </text>

          {/* Receiver Box 2: Animals / Technology */}
          <rect
            x="344"
            y="112"
            width="112"
            height="72"
            rx="10"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <circle
            ref={specialPingRef}
            cx="370"
            cy="148"
            r="16"
            fill="none"
            stroke={active.waveColor}
            strokeWidth="2"
            opacity="0"
          />
          <circle cx="370" cy="148" r="10" fill={active.waveColor} opacity="0.2" />
          <text x="400" y="132" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">
            {zone === "infrasound" ? "হাতি / নীল তিমি" : zone === "ultrasound" ? "বাদুড় / ডলফিন" : "দৈনন্দিন জীবন"}
          </text>
          <text x="400" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={active.waveColor}>
            {zone === "infrasound" ? "টের পায় ✓" : zone === "ultrasound" ? "ব্যবহার করে ✓" : "কথা ও সংগীত ✓"}
          </text>
          <text x="400" y="168" textAnchor="middle" fontSize="8.8" fill="#64748b">
            {zone === "infrasound" ? "ভূমিকম্প-সুনামি" : zone === "ultrasound" ? "আল্ট্রাসনোগ্রাফি" : "১০০–৪০০০ Hz"}
          </text>

          <text x="180" y="184" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
            কাজে লাগে: {active.uses}
          </text>
        </svg>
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
