"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export type WaveQuantityType =
  | "oscillation"
  | "period"
  | "frequency"
  | "amplitude"
  | "phase"
  | "wavelength"
  | "velocity";

interface MetaInfo {
  badge: string;
  title: string;
  hint: string;
  accent: string;
}

const META: Record<WaveQuantityType, MetaInfo> = {
  oscillation: {
    badge: "১. পূর্ণ স্পন্দন",
    title: "একটি পূর্ণ স্পন্দন (Complete Oscillation) কীভাবে সম্পন্ন হয়",
    hint: "হলুদ কণাটি লক্ষ করো: সাম্যাবস্থা → শীর্ষ → সাম্যাবস্থা → তলদেশ → সাম্যাবস্থায় (একই দিকে) ফিরলেই ১টি পূর্ণ স্পন্দন হয়।",
    accent: "text-amber-600 dark:text-amber-400",
  },
  period: {
    badge: "২. পর্যায়কাল (T)",
    title: "একটি পূর্ণ স্পন্দন সম্পন্ন হতে যে সময় লাগে = পর্যায়কাল (T)",
    hint: "স্টপওয়াচ দেখো: কণাটি একবার পুরো দোলন শেষ করতে ঠিক কত সেকেন্ড সময় নিচ্ছে সেটাই পর্যায়কাল।",
    accent: "text-indigo-600 dark:text-indigo-400",
  },
  frequency: {
    badge: "৩. কম্পাঙ্ক (f)",
    title: "প্রতি ১ সেকেন্ডে কয়টি পূর্ণ স্পন্দন হয় = কম্পাঙ্ক (f)",
    hint: "দুটো তরঙ্গেরই সময় ১ সেকেন্ড করে চলতে দেখো — উপরের তরঙ্গে ১ সেকেন্ডে ১টি, আর নিচের তরঙ্গে ১ সেকেন্ডে ৩টি স্পন্দন হয়!",
    accent: "text-violet-600 dark:text-violet-400",
  },
  amplitude: {
    badge: "৪. বিস্তার (A)",
    title: "সাম্যাবস্থা থেকে একদিকের সর্বোচ্চ সরণ = বিস্তার (A)",
    hint: "গোলাপি তীর দেখো: মাঝের ডটেড রেখা (সাম্যাবস্থা) থেকে তরঙ্গশীর্ষ পর্যন্ত সর্বোচ্চ দূরত্বই বিস্তার (A)।",
    accent: "text-pink-600 dark:text-pink-400",
  },
  phase: {
    badge: "৫. দশা (Phase)",
    title: "সমদশা বনাম বিপরীত দশা সম্পন্ন কণা",
    hint: "নীল কণা P₁ ও P₂ একই সাথে ওপরে-নিচে কাঁপে (সমদশা); কিন্তু লাল কণা P₃ ঠিক উল্টো দিকে কাঁপে (বিপরীত দশা)!",
    accent: "text-cyan-600 dark:text-cyan-400",
  },
  wavelength: {
    badge: "৬. তরঙ্গদৈর্ঘ্য (λ)",
    title: "পরপর দুটি তরঙ্গশীর্ষের মধ্যবর্তী দূরত্ব = তরঙ্গদৈর্ঘ্য (λ)",
    hint: "নীল স্কেল দেখো: পরপর দুটি উঁচু চূড়ার (Crest) মাঝের দূরত্বই ১টি তরঙ্গদৈর্ঘ্য λ (এবং ১ পূর্ণ স্পন্দনে তরঙ্গ ঠিক λ দূরত্বই এগোয়)।",
    accent: "text-sky-600 dark:text-sky-400",
  },
  velocity: {
    badge: "৭. তরঙ্গবেগ (v)",
    title: "প্রতি ১ সেকেন্ডে তরঙ্গ যতটুকু দূরত্ব অতিক্রম করে = তরঙ্গবেগ (v)",
    hint: "সবুজ চূড়াটি মিটার স্কেল ধরে সামনের দিকে ছুটছে — প্রতি সেকেন্ডে যত মিটার এগোয় সেটাই তরঙ্গবেগ v।",
    accent: "text-emerald-600 dark:text-emerald-400",
  },
};

const START_X = 46;
const END_X = 446;

export function WaveQuantityMiniLab({ quantity }: { quantity: WaveQuantityType }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const mainWaveRef = useRef<SVGPathElement>(null);
  const secondWaveRef = useRef<SVGPathElement>(null);
  const marker1Ref = useRef<SVGCircleElement>(null);
  const marker2Ref = useRef<SVGCircleElement>(null);
  const marker3Ref = useRef<SVGCircleElement>(null);
  const extraLineRef = useRef<SVGLineElement>(null);
  const rulerGroupRef = useRef<SVGGElement>(null);
  const ringProgressRef = useRef<SVGCircleElement>(null);

  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [periodVal, setPeriodVal] = useState<number>(2); // For period mode: 1s or 2s
  const [ampVal, setAmpVal] = useState<number>(40); // For amplitude mode: 22px vs 42px
  const [liveReadout, setLiveReadout] = useState<string>("");

  const info = META[quantity];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const buildSinePath = (
        baseY: number,
        amp: number,
        wavelength: number,
        omega: number,
        t: number
      ) => {
        const k = (Math.PI * 2) / wavelength;
        const pts: string[] = [];
        for (let x = START_X; x <= END_X; x += 4) {
          const y = baseY - amp * Math.sin(k * (x - START_X) - omega * t);
          pts.push(`${x === START_X ? "M" : "L"}${x},${y.toFixed(1)}`);
        }
        return pts.join(" ");
      };

      const render = () => {
        const t = sim.t;

        if (quantity === "oscillation") {
          const baseY = 115;
          const amp = 36;
          const wl = 140;
          const omega = Math.PI; // T = 2s
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute(
              "d",
              buildSinePath(baseY, amp, wl, omega, t)
            );
          }
          const px = START_X + 70; // sin(pi)=0 -> starts at equilibrium going UP at t=0
          const k = (Math.PI * 2) / wl;
          const arg = k * (px - START_X) - omega * t;
          const py = baseY - amp * Math.sin(arg);
          if (marker1Ref.current) {
            marker1Ref.current.setAttribute("cy", py.toFixed(1));
          }
          const cycleFrac = (t % 2) / 2;
          const circ = 2 * Math.PI * 18;
          if (ringProgressRef.current) {
            ringProgressRef.current.setAttribute(
              "stroke-dashoffset",
              (circ * (1 - cycleFrac)).toFixed(1)
            );
          }
          const stage =
            cycleFrac < 0.25
              ? "১/৪ অংশ: সাম্যাবস্থা → শীর্ষের দিকে"
              : cycleFrac < 0.5
              ? "২/৪ অংশ: শীর্ষ → সাম্যাবস্থায় নামছে"
              : cycleFrac < 0.75
              ? "৩/৪ অংশ: সাম্যাবস্থা → তলদেশের দিকে"
              : "৪/৪ অংশ: তলদেশ → সাম্যাবস্থায় ফিরছে (১ পূর্ণ স্পন্দন শেষ!)";
          setLiveReadout(
            `${stage} · সম্পন্ন স্পন্দন: ${toBanglaDigits(Math.floor(t / 2))}টি`
          );
        } else if (quantity === "period") {
          const baseY = 115;
          const amp = 34;
          const wl = 140;
          const T = periodVal;
          const omega = (Math.PI * 2) / T;
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute(
              "d",
              buildSinePath(baseY, amp, wl, omega, t)
            );
          }
          const px = START_X + 70;
          const k = (Math.PI * 2) / wl;
          const py = baseY - amp * Math.sin(k * (px - START_X) - omega * t);
          if (marker1Ref.current) {
            marker1Ref.current.setAttribute("cy", py.toFixed(1));
          }
          const elapsedInCycle = t % T;
          const completed = Math.floor(t / T);
          setLiveReadout(
            `চলমান সময়: ${toBanglaDigits(elapsedInCycle.toFixed(2))} s | পর্যায়কাল T = ${toBanglaDigits(
              T
            )} s (পূর্ণ স্পন্দন: ${toBanglaDigits(completed)}টি)`
          );
        } else if (quantity === "frequency") {
          // Two waves: top f=1 Hz, bottom f=3 Hz
          const wl = 120;
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute(
              "d",
              buildSinePath(68, 22, wl, Math.PI * 2 * 1, t)
            );
          }
          if (secondWaveRef.current) {
            secondWaveRef.current.setAttribute(
              "d",
              buildSinePath(158, 22, wl, Math.PI * 2 * 3, t)
            );
          }
          const k = (Math.PI * 2) / wl;
          const py1 = 68 - 22 * Math.sin(k * 120 - Math.PI * 2 * 1 * t);
          const py2 = 158 - 22 * Math.sin(k * 120 - Math.PI * 2 * 3 * t);
          if (marker1Ref.current) marker1Ref.current.setAttribute("cy", py1.toFixed(1));
          if (marker2Ref.current) marker2Ref.current.setAttribute("cy", py2.toFixed(1));
          const secMod = t % 1;
          const count1 = Math.floor(t * 1);
          const count3 = Math.floor(t * 3);
          setLiveReadout(
            `১ সেকেন্ড সময় (${toBanglaDigits(secMod.toFixed(2))} s): উপরের তরঙ্গে ${toBanglaDigits(
              count1
            )}টি বনাম নিচের তরঙ্গে ${toBanglaDigits(count3)}টি স্পন্দন`
          );
        } else if (quantity === "amplitude") {
          const baseY = 115;
          const wl = 140;
          const omega = Math.PI * 1.4;
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute(
              "d",
              buildSinePath(baseY, ampVal, wl, omega, t)
            );
          }
          const k = (Math.PI * 2) / wl;
          const py = baseY - ampVal * Math.sin(k * 95 - omega * t);
          if (marker1Ref.current) marker1Ref.current.setAttribute("cy", py.toFixed(1));
          if (extraLineRef.current) extraLineRef.current.setAttribute("y2", py.toFixed(1));
          const meters = (ampVal / 100).toFixed(2);
          setLiveReadout(
            `বিস্তার A = ${toBanglaDigits(meters)} m (সাম্যাবস্থা থেকে একদিকের সর্বোচ্চ উচ্চতা)`
          );
        } else if (quantity === "phase") {
          const baseY = 115;
          const amp = 34;
          const wl = 150;
          const omega = Math.PI * 1.4;
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute(
              "d",
              buildSinePath(baseY, amp, wl, omega, t)
            );
          }
          const k = (Math.PI * 2) / wl;
          const x1 = START_X + 60;
          const x2 = x1 + wl; // same phase (1 wavelength apart)
          const x3 = x1 + wl / 2; // opposite phase (half wavelength apart)
          const y1 = baseY - amp * Math.sin(k * (x1 - START_X) - omega * t);
          const y2 = baseY - amp * Math.sin(k * (x2 - START_X) - omega * t);
          const y3 = baseY - amp * Math.sin(k * (x3 - START_X) - omega * t);
          if (marker1Ref.current) marker1Ref.current.setAttribute("cy", y1.toFixed(1));
          if (marker2Ref.current) marker2Ref.current.setAttribute("cy", y2.toFixed(1));
          if (marker3Ref.current) marker3Ref.current.setAttribute("cy", y3.toFixed(1));
          setLiveReadout(
            "P₁ ও P₂ সর্বদা একই অবস্থায় থাকে (সমদশা); P₃ ঠিক উল্টো অবস্থায় থাকে (বিপরীত দশা)!"
          );
        } else if (quantity === "wavelength") {
          const baseY = 122;
          const amp = 34;
          const wl = 140;
          const omega = Math.PI * 1.2;
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute(
              "d",
              buildSinePath(baseY, amp, wl, omega, t)
            );
          }
          // Track a moving crest c1 = START_X + wl*0.25 + ((omega*t)/k) % wl
          const speedPx = (omega * wl) / (Math.PI * 2);
          let c1 = START_X + wl * 0.25 + ((speedPx * t) % wl);
          if (c1 + wl > END_X - 8) {
            c1 -= wl;
          }
          const c2 = c1 + wl;
          if (rulerGroupRef.current) {
            rulerGroupRef.current.setAttribute(
              "transform",
              `translate(${(c1 - START_X).toFixed(1)}, 0)`
            );
          }
          if (marker1Ref.current) {
            marker1Ref.current.setAttribute("cx", c1.toFixed(1));
            marker1Ref.current.setAttribute("cy", (baseY - amp).toFixed(1));
          }
          if (marker2Ref.current) {
            marker2Ref.current.setAttribute("cx", c2.toFixed(1));
            marker2Ref.current.setAttribute("cy", (baseY - amp).toFixed(1));
          }
          setLiveReadout(
            "পরপর দুটি তরঙ্গশীর্ষের (Crest) মধ্যবর্তী দূরত্ব সর্বদা স্থির = ১ তরঙ্গদৈর্ঘ্য (λ)"
          );
        } else if (quantity === "velocity") {
          const baseY = 115;
          const amp = 30;
          const wl = 120;
          const vPx = 60; // 60 px/s -> represents 1 m/s (or 120px = 2m, speed = 1 m/s -> wait let's use 100px = 1m so 1m/s!)
          const omega = (Math.PI * 2 * vPx) / wl;
          if (mainWaveRef.current) {
            mainWaveRef.current.setAttribute(
              "d",
              buildSinePath(baseY, amp, wl, omega, t)
            );
          }
          // Crest starts near START_X + 30 and glides across the 400px track (4 meters scale: 100px = 1m)
          const cycleT = t % 6;
          const crestX = START_X + 30 + vPx * cycleT;
          if (marker1Ref.current) {
            marker1Ref.current.setAttribute("cx", crestX.toFixed(1));
            marker1Ref.current.setAttribute("cy", (baseY - amp).toFixed(1));
          }
          const bobY = baseY - amp * Math.sin(((Math.PI * 2) / wl) * 180 - omega * t);
          if (marker2Ref.current) {
            marker2Ref.current.setAttribute("cy", bobY.toFixed(1));
          }
          const distMeters = ((vPx * cycleT) / 30).toFixed(1); // 30px = 1m => v = 2.0 m/s
          setLiveReadout(
            `সময় t = ${toBanglaDigits(cycleT.toFixed(1))} s · তরঙ্গের অতিক্রান্ত দূরত্ব = ${toBanglaDigits(
              distMeters
            )} m (বেগ v = ২.০ m/s)`
          );
        }
      };

      render();

      const duration = quantity === "velocity" ? 6 : 6;
      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: duration,
        duration,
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
      dependencies: [quantity, periodVal, ampVal],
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
          <span className={`text-xs font-bold uppercase tracking-wider ${info.accent}`}>
            GSAP অ্যানিমেশন · {info.badge}
          </span>
          <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {info.title}
          </h5>
        </div>

        {quantity === "period" && (
          <div className="flex gap-1.5">
            {[1, 2].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setPeriodVal(val)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  periodVal === val
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                T = {toBanglaDigits(val)} s
              </button>
            ))}
          </div>
        )}

        {quantity === "amplitude" && (
          <div className="flex gap-1.5">
            {[
              { label: "ছোট (০.২২ m)", val: 22 },
              { label: "বড় (০.৪২ m)", val: 42 },
            ].map((item) => (
              <button
                key={item.val}
                type="button"
                onClick={() => setAmpVal(item.val)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                  ampVal === item.val
                    ? "bg-pink-600 text-white"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="mb-2.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
        {info.hint}
      </p>

      <div className="flex justify-center rounded-xl bg-slate-50 p-2 dark:bg-slate-950">
        <svg viewBox="0 0 480 205" className="w-full max-w-xl" role="img" aria-label={info.title}>
          {quantity === "frequency" ? (
            <>
              {/* Top wave axis f = 1 Hz */}
              <line
                x1={START_X}
                y1="68"
                x2={END_X}
                y2="68"
                stroke="#cbd5e1"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <text x="16" y="42" fontSize="11" fontWeight="700" fill="#6d28d9">
                ধীর কম্পন: f = ১ Hz
              </text>
              <path
                ref={mainWaveRef}
                d={`M${START_X},68 L${END_X},68`}
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2.8"
              />
              <circle
                ref={marker1Ref}
                cx={START_X + 120}
                cy="68"
                r="6"
                fill="#f59e0b"
                stroke="#92400e"
                strokeWidth="1.5"
              />

              {/* Bottom wave axis f = 3 Hz */}
              <line
                x1={START_X}
                y1="158"
                x2={END_X}
                y2="158"
                stroke="#cbd5e1"
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <text x="16" y="132" fontSize="11" fontWeight="700" fill="#dc2626">
                দ্রুত কম্পন: f = ৩ Hz
              </text>
              <path
                ref={secondWaveRef}
                d={`M${START_X},158 L${END_X},158`}
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.8"
              />
              <circle
                ref={marker2Ref}
                cx={START_X + 120}
                cy="158"
                r="6"
                fill="#f59e0b"
                stroke="#92400e"
                strokeWidth="1.5"
              />
            </>
          ) : (
            <>
              {/* Standard single-wave equilibrium */}
              <line
                x1={START_X - 10}
                y1={quantity === "wavelength" ? 122 : 115}
                x2={END_X + 10}
                y2={quantity === "wavelength" ? 122 : 115}
                stroke="#94a3b8"
                strokeWidth="1.5"
                strokeDasharray="5 4"
              />

              {/* Amplitude visual guides */}
              {quantity === "amplitude" && (
                <>
                  <line
                    x1={START_X}
                    y1={115 - ampVal}
                    x2={END_X}
                    y2={115 - ampVal}
                    stroke="#fbcfe8"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={START_X}
                    y1={115 + ampVal}
                    x2={END_X}
                    y2={115 + ampVal}
                    stroke="#fbcfe8"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="28"
                    y1="115"
                    x2="28"
                    y2={115 - ampVal}
                    stroke="#db2777"
                    strokeWidth="2.5"
                  />
                  <text
                    x="22"
                    y={115 - ampVal / 2 + 4}
                    textAnchor="end"
                    fontSize="11"
                    fontWeight="700"
                    fill="#db2777"
                  >
                    A
                  </text>
                </>
              )}

              {/* Wave path */}
              <path
                ref={mainWaveRef}
                d={`M${START_X},115 L${END_X},115`}
                fill="none"
                stroke="#6366f1"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Mode-specific overlays */}
              {quantity === "oscillation" && (
                <>
                  <line
                    x1={START_X + 70}
                    y1="68"
                    x2={START_X + 70}
                    y2="162"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle
                    ref={marker1Ref}
                    cx={START_X + 70}
                    cy="115"
                    r="7"
                    fill="#f59e0b"
                    stroke="#92400e"
                    strokeWidth="2"
                  />
                  {/* Cycle progress ring */}
                  <circle cx="425" cy="40" r="18" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                  <circle
                    ref={ringProgressRef}
                    cx="425"
                    cy="40"
                    r="18"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="4"
                    strokeDasharray={2 * Math.PI * 18}
                    strokeDashoffset={2 * Math.PI * 18}
                    transform="rotate(-90 425 40)"
                  />
                  <text x="425" y="70" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b45309">
                    ১ পূর্ণ স্পন্দন
                  </text>
                </>
              )}

              {quantity === "period" && (
                <>
                  <line
                    x1={START_X + 70}
                    y1="70"
                    x2={START_X + 70}
                    y2="160"
                    stroke="#6366f1"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle
                    ref={marker1Ref}
                    cx={START_X + 70}
                    cy="115"
                    r="7"
                    fill="#4f46e5"
                    stroke="#312e81"
                    strokeWidth="2"
                  />
                  <text
                    x={START_X + 70}
                    y="178"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#4338ca"
                  >
                    ১টি পূর্ণ দোলনে সময় = T
                  </text>
                </>
              )}

              {quantity === "amplitude" && (
                <>
                  <line
                    x1={START_X + 95}
                    y1="62"
                    x2={START_X + 95}
                    y2="168"
                    stroke="#f472b6"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <line
                    ref={extraLineRef}
                    x1={START_X + 95}
                    y1="115"
                    x2={START_X + 95}
                    y2="115"
                    stroke="#db2777"
                    strokeWidth="3"
                  />
                  <circle
                    ref={marker1Ref}
                    cx={START_X + 95}
                    cy="115"
                    r="7"
                    fill="#ec4899"
                    stroke="#9d174d"
                    strokeWidth="2"
                  />
                </>
              )}

              {quantity === "phase" && (
                <>
                  {/* P1 & P2 same phase (150px apart) */}
                  <line
                    x1={START_X + 60}
                    y1="72"
                    x2={START_X + 60}
                    y2="158"
                    stroke="#0284c7"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={START_X + 210}
                    y1="72"
                    x2={START_X + 210}
                    y2="158"
                    stroke="#0284c7"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={START_X + 135}
                    y1="72"
                    x2={START_X + 135}
                    y2="158"
                    stroke="#dc2626"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <circle
                    ref={marker1Ref}
                    cx={START_X + 60}
                    cy="115"
                    r="6.5"
                    fill="#0284c7"
                    stroke="#0c4a6e"
                    strokeWidth="1.8"
                  />
                  <text
                    x={START_X + 60}
                    y="176"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#0369a1"
                  >
                    P₁ (সমদশা)
                  </text>

                  <circle
                    ref={marker3Ref}
                    cx={START_X + 135}
                    cy="115"
                    r="6.5"
                    fill="#ef4444"
                    stroke="#7f1d1d"
                    strokeWidth="1.8"
                  />
                  <text
                    x={START_X + 135}
                    y="176"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#dc2626"
                  >
                    P₃ (বিপরীত)
                  </text>

                  <circle
                    ref={marker2Ref}
                    cx={START_X + 210}
                    cy="115"
                    r="6.5"
                    fill="#0284c7"
                    stroke="#0c4a6e"
                    strokeWidth="1.8"
                  />
                  <text
                    x={START_X + 210}
                    y="176"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#0369a1"
                  >
                    P₂ (সমদশা)
                  </text>
                </>
              )}

              {quantity === "wavelength" && (
                <>
                  <g ref={rulerGroupRef}>
                    <line
                      x1={START_X}
                      y1="56"
                      x2={START_X + 140}
                      y2="56"
                      stroke="#0284c7"
                      strokeWidth="2.4"
                    />
                    <line x1={START_X} y1="48" x2={START_X} y2="64" stroke="#0284c7" strokeWidth="2.4" />
                    <line
                      x1={START_X + 140}
                      y1="48"
                      x2={START_X + 140}
                      y2="64"
                      stroke="#0284c7"
                      strokeWidth="2.4"
                    />
                    <rect x={START_X + 44} y="30" width="52" height="18" rx="6" fill="#e0f2fe" />
                    <text
                      x={START_X + 70}
                      y="43"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fill="#0369a1"
                    >
                      λ দৈর্ঘ্য
                    </text>
                  </g>
                  <circle
                    ref={marker1Ref}
                    cx={START_X}
                    cy="88"
                    r="5.5"
                    fill="#0ea5e9"
                    stroke="#0369a1"
                    strokeWidth="2"
                  />
                  <circle
                    ref={marker2Ref}
                    cx={START_X + 140}
                    cy="88"
                    r="5.5"
                    fill="#0ea5e9"
                    stroke="#0369a1"
                    strokeWidth="2"
                  />
                </>
              )}

              {quantity === "velocity" && (
                <>
                  {/* Meter track at bottom */}
                  <line x1={START_X + 30} y1="176" x2={END_X} y2="176" stroke="#64748b" strokeWidth="2" />
                  {[0, 2, 4, 6, 8, 10, 12].map((m) => {
                    const x = START_X + 30 + m * 30;
                    if (x > END_X) return null;
                    return (
                      <g key={m}>
                        <line x1={x} y1="171" x2={x} y2="181" stroke="#475569" strokeWidth="1.5" />
                        <text x={x} y="194" textAnchor="middle" fontSize="9.5" fill="#475569">
                          {toBanglaDigits(m)}m
                        </text>
                      </g>
                    );
                  })}

                  {/* Stationary vertical particle */}
                  <circle
                    ref={marker2Ref}
                    cx={START_X + 180}
                    cy="115"
                    r="5.5"
                    fill="#f59e0b"
                    stroke="#92400e"
                    strokeWidth="1.5"
                  />

                  {/* Moving wave crest velocity marker */}
                  <circle
                    ref={marker1Ref}
                    cx={START_X + 30}
                    cy="85"
                    r="7"
                    fill="#10b981"
                    stroke="#065f46"
                    strokeWidth="2"
                  />
                </>
              )}
            </>
          )}
        </svg>
      </div>

      {/* Live readout */}
      <div className="mt-2.5 rounded-lg bg-slate-100 px-3 py-2 text-center text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
        {liveReadout}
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
