"use client";

import React, { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TabMode = "temperature" | "density" | "states";
type DensityId = "humid" | "dry" | "co2";

interface DensityPreset {
  id: DensityId;
  label: string;
  densityText: string;
  speedMs: number;
  pulseFactor: number;
  particleRadius: number;
  color: string;
  summary: string;
}

const DENSITY_PRESETS: Record<DensityId, DensityPreset> = {
  humid: {
    id: "humid",
    label: "হালকা / আর্দ্র বাতাস (কম ঘনত্ব)",
    densityText: "অপেক্ষাকৃত কম (হালকা জলীয় বাষ্পযুক্ত)",
    speedMs: 348,
    pulseFactor: 1.25,
    particleRadius: 3.4,
    color: "#0ea5e9",
    summary:
      "বাতাসে জলীয় বাষ্প মিশলে গড় ঘনত্ব কমে যায় — অণুগুলো হালকা হওয়ায় ধাক্কা দ্রুত পৌঁছে ও শব্দের বেগ বাড়ে!",
  },
  dry: {
    id: "dry",
    label: "শুষ্ক বাতাস (স্বাভাবিক ঘনত্ব)",
    densityText: "১.২৯ kg/m³ (০°C)",
    speedMs: 332,
    pulseFactor: 1.0,
    particleRadius: 4.4,
    color: "#6366f1",
    summary:
      "শুষ্ক বাতাসে নাইট্রোজেন ও অক্সিজেন অণু থাকে; এর স্বাভাবিক ঘনত্বে শব্দের বেগ ৩৩২ m/s।",
  },
  co2: {
    id: "co2",
    label: "ভারী গ্যাস CO₂ (বেশি ঘনত্ব)",
    densityText: "১.৯৮ kg/m³ (ভারী অণু)",
    speedMs: 259,
    pulseFactor: 0.72,
    particleRadius: 6.2,
    color: "#d97706",
    summary:
      "ঘনত্ব বেশি হলে ও অণু ভারী হলে তারা নড়তে দেরি করে — ফলে ধাক্কা পৌঁছাতে সময় লাগে এবং শব্দের বেগ কমে যায়!",
  },
};

export function SoundSpeedMediumLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const pulseTempRef = useRef<SVGRectElement>(null);
  const pulseDensRef = useRef<SVGRectElement>(null);
  const airRaceRef = useRef<SVGCircleElement>(null);
  const waterRaceRef = useRef<SVGCircleElement>(null);
  const ironRaceRef = useRef<SVGCircleElement>(null);

  const [tab, setTab] = useState<TabMode>("temperature");
  const [tempC, setTempC] = useState<number>(25);
  const [densityId, setDensityId] = useState<DensityId>("humid");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const tempK = tempC + 273;
  const soundSpeedAtTemp = Number((332 * Math.sqrt(tempK / 273)).toFixed(1));
  const activeDensity = DENSITY_PRESETS[densityId];

  const gasParticles = useMemo(() => {
    const arr: Array<{ baseX: number; baseY: number; phase: number }> = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 14; c++) {
        arr.push({
          baseX: 64 + c * 26,
          baseY: 54 + r * 26,
          phase: r * 1.1 + c * 0.7,
        });
      }
    }
    return arr;
  }, []);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (tab === "temperature") {
          const circles = gsap.utils.toArray<SVGCircleElement>(".temp-particle");
          // Higher temp -> stronger & faster thermal jitter
          const jitterAmp = 2 + (tempC / 45) * 4.5;
          const jitterFreq = 4 + (tempC / 45) * 7;

          // Sound pulse travels across track x=52..418
          const pulseTravelRatio = 0.65 + (soundSpeedAtTemp - 332) / 40; // ~0.65 to 1.35
          const cycleT = (t * pulseTravelRatio) % 3.2;
          const progress = Math.min(1, cycleT / 2.4);
          const pulseX = 52 + progress * 366;

          if (pulseTempRef.current) {
            pulseTempRef.current.setAttribute("x", pulseX.toFixed(1));
          }

          for (let i = 0; i < gasParticles.length; i++) {
            const p = gasParticles[i];
            const el = circles[i];
            const distFromPulse = Math.abs(p.baseX - pulseX);
            const kick = distFromPulse < 24 ? (1 - distFromPulse / 24) * 7 : 0;
            const dx = jitterAmp * Math.sin(t * jitterFreq + p.phase) + kick;
            const dy = jitterAmp * Math.cos(t * jitterFreq * 0.9 + p.phase);
            if (el) {
              el.setAttribute("cx", (p.baseX + dx).toFixed(1));
              el.setAttribute("cy", (p.baseY + dy).toFixed(1));
              el.setAttribute("fill", distFromPulse < 24 ? "#ef4444" : "#f59e0b");
            }
          }
        } else if (tab === "density") {
          const circles = gsap.utils.toArray<SVGCircleElement>(".dens-particle");
          const cycleT = (t * activeDensity.pulseFactor) % 3.2;
          const progress = Math.min(1, cycleT / 2.4);
          const pulseX = 52 + progress * 366;

          if (pulseDensRef.current) {
            pulseDensRef.current.setAttribute("x", pulseX.toFixed(1));
          }

          for (let i = 0; i < gasParticles.length; i++) {
            const p = gasParticles[i];
            const el = circles[i];
            const distFromPulse = Math.abs(p.baseX - pulseX);
            const kick = distFromPulse < 24 ? (1 - distFromPulse / 24) * 6.5 : 0;
            const jitter = activeDensity.pulseFactor * 2.5;
            const dx = jitter * Math.sin(t * 5 + p.phase) + kick;
            if (el) {
              el.setAttribute("cx", (p.baseX + dx).toFixed(1));
              el.setAttribute(
                "fill",
                distFromPulse < 24 ? "#ec4899" : activeDensity.color
              );
            }
          }
        } else {
          // 4-track race: Vacuum (0), Air (332), Water (1493), Iron (5130)
          const cycleT = t % 4.2;
          const airP = Math.min(1, cycleT / 3.6);
          const waterP = Math.min(1, cycleT / 1.3);
          const ironP = Math.min(1, cycleT / 0.48);

          if (airRaceRef.current) {
            airRaceRef.current.setAttribute("cx", (98 + airP * 320).toFixed(1));
          }
          if (waterRaceRef.current) {
            waterRaceRef.current.setAttribute("cx", (98 + waterP * 320).toFixed(1));
          }
          if (ironRaceRef.current) {
            ironRaceRef.current.setAttribute("cx", (98 + ironP * 320).toFixed(1));
          }
        }
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: 6.4,
        duration: 6.4,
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
      dependencies: [tab, tempC, soundSpeedAtTemp, densityId, activeDensity, gasParticles],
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
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            GSAP অ্যানিমেশন · মাধ্যম, তাপমাত্রা ও ঘনত্ব
          </span>
          <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            তাপমাত্রা, ঘনত্ব ও মাধ্যমভেদে শব্দের বেগের সম্পর্ক ল্যাব
          </h5>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "temperature", label: "১. তাপমাত্রার প্রভাব" },
            { id: "density", label: "২. ঘনত্বের প্রভাব" },
            { id: "states", label: "৩. শূন্যস্থান-বায়ু-পানি-লোহা" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id as TabMode);
                setIsPlaying(true);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                tab === item.id
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "temperature" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
            <div className="min-w-[180px] flex-1">
              <div className="mb-1 flex justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
                <span>বাতাসের তাপমাত্রা: {toBanglaDigits(tempC)}°C ({toBanglaDigits(tempK)} K)</span>
                <span>শব্দের বেগ: {toBanglaDigits(soundSpeedAtTemp)} m/s</span>
              </div>
              <input
                type="range"
                min={0}
                max={45}
                step={1}
                value={tempC}
                onChange={(e) => setTempC(Number(e.target.value))}
                aria-label="তাপমাত্রা পরিবর্তন"
                className="w-full accent-amber-600"
              />
            </div>

            <div className="flex gap-1.5">
              {[
                { label: "০°C", val: 0 },
                { label: "২০°C", val: 20 },
                { label: "৪৫°C", val: 45 },
              ].map((p) => (
                <button
                  key={p.val}
                  type="button"
                  onClick={() => setTempC(p.val)}
                  className={`rounded-md px-2 py-1 text-xs font-semibold ${
                    tempC === p.val
                      ? "bg-amber-600 text-white"
                      : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
            <svg viewBox="0 0 470 190" className="w-full max-w-xl" role="img" aria-label="তাপমাত্রা বাড়লে শব্দের বেগ বৃদ্ধির অ্যানিমেশন">
              <rect x="46" y="34" width="384" height="122" rx="10" fill="#fffbeb" stroke="#fcd34d" strokeWidth="1.8" />
              <rect ref={pulseTempRef} x="52" y="38" width="22" height="114" rx="6" fill="#ef4444" opacity="0.18" />

              {gasParticles.map((p, idx) => (
                <circle
                  key={idx}
                  className="temp-particle"
                  cx={p.baseX}
                  cy={p.baseY}
                  r="4"
                  fill="#f59e0b"
                />
              ))}

              <text x="238" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
                তাপমাত্রা বেশি → অণুর গতিবেগ বেশি → শব্দের ধাক্কা দ্রুত পৌঁছে (v = {toBanglaDigits(soundSpeedAtTemp)} m/s)
              </text>
              <text x="238" y="176" textAnchor="middle" fontSize="10.5" fill="#475569">
                প্রতি ১°C তাপমাত্রা বৃদ্ধিতে বাতাসে শব্দের বেগ প্রায় ০.৬ m/s করে বাড়ে!
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === "density" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(DENSITY_PRESETS) as DensityId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setDensityId(id)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  densityId === id
                    ? "border-sky-600 bg-sky-50 text-sky-900 dark:bg-sky-950/50 dark:text-sky-200"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {DENSITY_PRESETS[id].label}
              </button>
            ))}
          </div>

          <p className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-950 dark:bg-sky-950/40 dark:text-sky-200">
            {activeDensity.summary}
          </p>

          <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
            <svg viewBox="0 0 470 190" className="w-full max-w-xl" role="img" aria-label="গ্যাসের ঘনত্ব ও শব্দের বেগের সম্পর্ক">
              <rect x="46" y="34" width="384" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.8" />
              <rect ref={pulseDensRef} x="52" y="38" width="22" height="114" rx="6" fill="#ec4899" opacity="0.2" />

              {gasParticles.map((p, idx) => (
                <circle
                  key={idx}
                  className="dens-particle"
                  cx={p.baseX}
                  cy={p.baseY}
                  r={activeDensity.particleRadius}
                  fill={activeDensity.color}
                />
              ))}

              <text x="238" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill={activeDensity.color}>
                ঘনত্ব: {activeDensity.densityText} → শব্দের বেগ ≈ {toBanglaDigits(activeDensity.speedMs)} m/s
              </text>
              <text x="238" y="176" textAnchor="middle" fontSize="10.5" fill="#475569">
                অণু হালকা ও ঘনত্ব কম হলে ধাক্কা দ্রুত এগোয়, আর ভারী হলে শব্দের বেগ কমে!
              </text>
            </svg>
          </div>
        </div>
      )}

      {tab === "states" && (
        <div className="space-y-3">
          <p className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
            একই সাথে ৪টি মাধ্যমে শব্দ ছাড়া হলো: শূন্যস্থানে কোনো কণা নেই বলে শব্দ মোটেও এগোয় না; কঠিনে (লোহা) স্থিতিস্থাপকতা প্রবল হওয়ায় শব্দ সবার আগে পৌঁছে!
          </p>

          <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
            <svg viewBox="0 0 470 205" className="w-full max-w-xl" role="img" aria-label="শূন্যস্থান, বায়ু, পানি ও লোহায় শব্দের বেগের তুলনা">
              {/* Row 1: Vacuum */}
              <text x="16" y="38" fontSize="10.5" fontWeight="700" fill="#64748b">শূন্যস্থান</text>
              <rect x="92" y="24" width="336" height="22" rx="6" fill="#e2e8f0" />
              <circle cx="98" cy="35" r="5" fill="#94a3b8" />
              <text x="260" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
                ০ m/s (কণা নেই, শব্দ চলে না!)
              </text>

              {/* Row 2: Air */}
              <text x="16" y="80" fontSize="10.5" fontWeight="700" fill="#0284c7">বায়ু (০°C)</text>
              <rect x="92" y="66" width="336" height="22" rx="6" fill="#e0f2fe" />
              <circle ref={airRaceRef} cx="98" cy="77" r="6" fill="#0284c7" />
              <text x="436" y="80" fontSize="9.5" fontWeight="700" fill="#0369a1">৩৩২</text>

              {/* Row 3: Water */}
              <text x="16" y="122" fontSize="10.5" fontWeight="700" fill="#0d9488">পানি (২৫°C)</text>
              <rect x="92" y="108" width="336" height="22" rx="6" fill="#ccfbf1" />
              <circle ref={waterRaceRef} cx="98" cy="119" r="6" fill="#0d9488" />
              <text x="436" y="122" fontSize="9.5" fontWeight="700" fill="#0f766e">১৪৯৩</text>

              {/* Row 4: Iron */}
              <text x="16" y="164" fontSize="10.5" fontWeight="700" fill="#b45309">লোহা (কঠিন)</text>
              <rect x="92" y="150" width="336" height="22" rx="6" fill="#fef3c7" />
              <circle ref={ironRaceRef} cx="98" cy="161" r="6" fill="#d97706" />
              <text x="436" y="164" fontSize="9.5" fontWeight="700" fill="#b45309">৫১৩০</text>

              <text x="260" y="194" textAnchor="middle" fontSize="10.5" fill="#475569">
                কঠিনে অণুগুলো সবচেয়ে শক্ত ও গায়ে গায়ে লাগানো থাকায় ধাক্কা মুহূর্তেই পৌঁছায়!
              </text>
            </svg>
          </div>
        </div>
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
