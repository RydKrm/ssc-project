"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type TabMode = "melting" | "boiling";
type BoilingPreset = "mountain" | "sea" | "cooker";

interface BoilingConfig {
  id: BoilingPreset;
  label: string;
  pressure: string;
  boilingPoint: number;
  bubbleSpeed: number;
  thermometerPercent: number;
  lidLocked: boolean;
  summary: string;
}

const BOILING_PRESETS: Record<BoilingPreset, BoilingConfig> = {
  mountain: {
    id: "mountain",
    label: "উঁচু পাহাড়",
    pressure: "০.৭ atm",
    boilingPoint: 90,
    bubbleSpeed: 1.5,
    thermometerPercent: 68,
    lidLocked: false,
    summary: "বায়ুচাপ কম হওয়ায় ৯০°C-তেই পানি ফুটতে শুরু করে; তাপমাত্রা না বাড়ায় রান্না হতে দেরি হয়।",
  },
  sea: {
    id: "sea",
    label: "সমুদ্রপৃষ্ঠ",
    pressure: "১.০ atm",
    boilingPoint: 100,
    bubbleSpeed: 1.15,
    thermometerPercent: 78,
    lidLocked: false,
    summary: "স্বাভাবিক বায়ুচাপে বিশুদ্ধ পানি ঠিক ১০০°C তাপমাত্রায় ফুটতে শুরু করে।",
  },
  cooker: {
    id: "cooker",
    label: "প্রেশার কুকার",
    pressure: "২.০ atm",
    boilingPoint: 120,
    bubbleSpeed: 0.75,
    thermometerPercent: 95,
    lidLocked: true,
    summary: "আবদ্ধ বাষ্প চাপ বাড়িয়ে দেয়, তাই ১২০°C-তে পানি ফোটে ও খাবার খুব দ্রুত সেদ্ধ হয়।",
  },
};

export function PressureMeltingBoilingLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [tab, setTab] = useState<TabMode>("melting");
  const [preset, setPreset] = useState<BoilingPreset>("mountain");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [meltingPhaseText, setMeltingPhaseText] = useState<string>(
    "তারের নিচে চাপে গলনাঙ্ক ০°C-এর নিচে নামায় বরফ গলছে..."
  );

  const activePreset = BOILING_PRESETS[preset];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      if (tab === "melting") {
        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 1.2,
          defaults: { ease: "sine.inOut" },
        });

        tl.set(".wire-assembly", { y: 0 })
          .set(".melt-seam", { y: 0, opacity: 0.95 })
          .set(".refreeze-trail", { scaleY: 0, opacity: 0.85, transformOrigin: "top center" })
          .set(".drop-water", { opacity: 0, y: 0 })
          .call(() =>
            setMeltingPhaseText(
              "ধাপ ১: তারের নিচে বেশি চাপে বরফের গলনাঙ্ক কমে যাওয়ায় বরফ গলে পানি হচ্ছে।"
            )
          )
          .to(
            ".wire-assembly",
            {
              y: 42,
              duration: 2.2,
            },
            0
          )
          .to(
            ".melt-seam",
            {
              y: 42,
              duration: 2.2,
            },
            0
          )
          .to(
            ".refreeze-trail",
            {
              scaleY: 0.45,
              duration: 2.2,
            },
            0
          )
          .to(
            ".drop-water",
            {
              opacity: 1,
              y: 8,
              duration: 0.8,
              stagger: 0.25,
            },
            0.6
          )
          .call(() =>
            setMeltingPhaseText(
              "ধাপ ২: তারের ওপরে চাপ সরে যাওয়ায় পানি আবার ০°C-এ জমে অখণ্ড বরফে পরিণত হচ্ছে।"
            )
          )
          .to(
            ".wire-assembly",
            {
              y: 96,
              duration: 2.6,
            },
            2.2
          )
          .to(
            ".melt-seam",
            {
              y: 96,
              duration: 2.6,
            },
            2.2
          )
          .to(
            ".refreeze-trail",
            {
              scaleY: 1,
              duration: 2.6,
            },
            2.2
          )
          .call(() =>
            setMeltingPhaseText(
              "ধাপ ৩: তার পুরো বরফ ভেদ করে নিচে নেমে গেছে, কিন্তু ওপরে জমাট বেঁধে বরফ অখণ্ডই রয়েছে!"
            )
          )
          .to(
            ".wire-assembly",
            {
              y: 122,
              duration: 1.0,
            },
            4.8
          )
          .to(
            ".melt-seam",
            {
              opacity: 0,
              duration: 0.5,
            },
            5.0
          )
          .to(
            ".drop-water",
            {
              opacity: 0,
              duration: 0.4,
            },
            5.0
          );

        tl.timeScale(speed);
        if (!isPlaying) {
          tl.pause();
        }
        tlRef.current = tl;
      } else {
        const bubbleDur = activePreset.bubbleSpeed;
        const tl = gsap.timeline({ repeat: -1 });

        tl.fromTo(
          ".boil-bubble",
          { y: 0, opacity: 0.9, scale: 0.7 },
          {
            y: -64,
            opacity: 0,
            scale: 1.15,
            duration: bubbleDur,
            stagger: { each: bubbleDur / 6, repeat: -1 },
            ease: "power1.out",
          },
          0
        )
          .fromTo(
            ".steam-puff",
            { y: 0, opacity: 0.75, scale: 0.8 },
            {
              y: -36,
              opacity: 0,
              scale: 1.3,
              duration: bubbleDur * 1.1,
              stagger: { each: 0.3, repeat: -1 },
              ease: "sine.out",
            },
            0
          )
          .to(
            ".cooker-valve",
            {
              y: activePreset.lidLocked ? -5 : 0,
              duration: 0.25,
              repeat: -1,
              yoyo: true,
              ease: "power1.inOut",
            },
            0
          );

        tl.timeScale(speed);
        if (!isPlaying) {
          tl.pause();
        }
        tlRef.current = tl;
      }
    },
    { scope: containerRef, dependencies: [tab, preset], revertOnUpdate: true }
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
          <span className="text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            GSAP অ্যানিমেশন · অধ্যায় ৬.৭
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            গলনাঙ্ক ও স্ফুটনাঙ্কের ওপর চাপের প্রভাব ল্যাব
          </h4>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setTab("melting");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === "melting"
                ? "bg-sky-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ১. তার ও বরফ (পুনঃশিলীভবন)
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("boiling");
              setIsPlaying(true);
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              tab === "boiling"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            ২. চাপ ও স্ফুটনাঙ্ক (পাহাড় বনাম কুকার)
          </button>
        </div>
      </div>

      {tab === "melting" ? (
        <div className="space-y-4">
          <div className="rounded-xl bg-sky-50 px-4 py-2.5 text-sm font-medium text-sky-900 dark:bg-sky-950/40 dark:text-sky-200">
            {meltingPhaseText}
          </div>

          <div className="flex justify-center rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
            <svg
              viewBox="0 0 420 265"
              className="w-full max-w-md"
              role="img"
              aria-label="তার এবং ওজন দিয়ে বরফ খণ্ড ভেদ করার অ্যানিমেশন"
            >
              {/* Stand / Table */}
              <rect x="45" y="190" width="90" height="12" rx="3" fill="#64748b" />
              <rect x="285" y="190" width="90" height="12" rx="3" fill="#64748b" />
              <rect x="65" y="202" width="14" height="52" rx="2" fill="#475569" />
              <rect x="341" y="202" width="14" height="52" rx="2" fill="#475569" />

              {/* Ice Block */}
              <rect
                x="120"
                y="70"
                width="180"
                height="120"
                rx="8"
                fill="#bae6fd"
                stroke="#0284c7"
                strokeWidth="2.5"
              />
              {/* Ice shine */}
              <path
                d="M134 84 L165 84 L134 115 Z"
                fill="#e0f2fe"
                opacity="0.7"
              />
              <text
                x="210"
                y="56"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#0369a1"
              >
                অখণ্ড বরফ খণ্ড (০°C)
              </text>

              {/* Refrozen trail above wire */}
              <rect
                className="refreeze-trail"
                x="208"
                y="70"
                width="4"
                height="120"
                fill="#7dd3fc"
              />

              {/* Liquid water seam directly beneath wire */}
              <rect
                className="melt-seam"
                x="122"
                y="69"
                width="176"
                height="4"
                rx="2"
                fill="#0ea5e9"
              />

              {/* Wire + Two Weights Assembly */}
              <g className="wire-assembly">
                {/* Left vertical wire */}
                <line
                  x1="110"
                  y1="71"
                  x2="110"
                  y2="132"
                  stroke="#334155"
                  strokeWidth="2.2"
                />
                {/* Horizontal cutting wire */}
                <line
                  x1="110"
                  y1="71"
                  x2="310"
                  y2="71"
                  stroke="#ef4444"
                  strokeWidth="2.6"
                />
                {/* Right vertical wire */}
                <line
                  x1="310"
                  y1="71"
                  x2="310"
                  y2="132"
                  stroke="#334155"
                  strokeWidth="2.2"
                />

                {/* Left Weight */}
                <rect
                  x="92"
                  y="132"
                  width="36"
                  height="28"
                  rx="4"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <text
                  x="110"
                  y="150"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#f8fafc"
                >
                  W
                </text>

                {/* Right Weight */}
                <rect
                  x="292"
                  y="132"
                  width="36"
                  height="28"
                  rx="4"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <text
                  x="310"
                  y="150"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#f8fafc"
                >
                  W
                </text>
              </g>

              {/* Water droplets escaping slightly */}
              <circle className="drop-water" cx="195" cy="193" r="3.5" fill="#0284c7" />
              <circle className="drop-water" cx="225" cy="193" r="3.5" fill="#0284c7" />

              {/* Legend labels */}
              <text x="210" y="226" textAnchor="middle" fontSize="11" fill="#475569">
                লাল তারের নিচে বেশি চাপ → গলনাঙ্ক হ্রাস → বরফ গলে
              </text>
              <text x="210" y="244" textAnchor="middle" fontSize="11" fill="#0369a1">
                তারের ওপরে চাপ শূন্য → পুনরায় জমে বরফ অখণ্ড থাকে
              </text>
            </svg>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(BOILING_PRESETS) as BoilingPreset[]).map((key) => {
              const item = BOILING_PRESETS[key];
              const selected = preset === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setPreset(key);
                    setIsPlaying(true);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? "border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {item.label} ({item.pressure})
                </button>
              );
            })}
          </div>

          <div className="grid gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-950 md:grid-cols-[1.3fr_1fr]">
            <svg
              viewBox="0 0 360 220"
              className="w-full"
              role="img"
              aria-label="চাপ অনুযায়ী পানির স্ফুটনাঙ্ক পরিবর্তনের অ্যানিমেশন"
            >
              {/* Burner flame */}
              <path
                d="M145 198 Q155 178 165 198 Q175 174 185 198 Q195 178 205 198 Z"
                fill="#f97316"
              />
              <rect x="115" y="198" width="130" height="8" rx="3" fill="#475569" />

              {/* Pot body */}
              <rect
                x="110"
                y="90"
                width="140"
                height="95"
                rx="10"
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="3"
              />
              {/* Water inside pot */}
              <rect
                x="114"
                y="122"
                width="132"
                height="59"
                rx="6"
                fill="#38bdf8"
                opacity="0.75"
              />

              {/* Bubbles */}
              <circle className="boil-bubble" cx="135" cy="172" r="5" fill="#e0f2fe" />
              <circle className="boil-bubble" cx="158" cy="175" r="4" fill="#e0f2fe" />
              <circle className="boil-bubble" cx="180" cy="170" r="6" fill="#e0f2fe" />
              <circle className="boil-bubble" cx="204" cy="174" r="4.5" fill="#e0f2fe" />
              <circle className="boil-bubble" cx="224" cy="171" r="5" fill="#e0f2fe" />

              {/* Lid for pressure cooker vs open pot */}
              {activePreset.lidLocked ? (
                <g>
                  <rect
                    x="104"
                    y="80"
                    width="152"
                    height="12"
                    rx="5"
                    fill="#334155"
                  />
                  <rect
                    className="cooker-valve"
                    x="173"
                    y="66"
                    width="14"
                    height="14"
                    rx="2"
                    fill="#dc2626"
                  />
                  <circle className="steam-puff" cx="180" cy="58" r="5" fill="#cbd5e1" />
                  <circle className="steam-puff" cx="185" cy="54" r="4" fill="#cbd5e1" />
                </g>
              ) : (
                <g>
                  <circle className="steam-puff" cx="145" cy="108" r="7" fill="#cbd5e1" />
                  <circle className="steam-puff" cx="180" cy="104" r="8" fill="#cbd5e1" />
                  <circle className="steam-puff" cx="212" cy="108" r="6.5" fill="#cbd5e1" />
                </g>
              )}

              {/* Thermometer on right */}
              <rect
                x="285"
                y="45"
                width="18"
                height="125"
                rx="9"
                fill="#ffffff"
                stroke="#475569"
                strokeWidth="2"
              />
              <circle cx="294" cy="174" r="14" fill="#ef4444" stroke="#475569" strokeWidth="2" />
              <rect
                x="290"
                y={165 - activePreset.thermometerPercent}
                width="8"
                height={activePreset.thermometerPercent + 8}
                rx="4"
                fill="#ef4444"
              />
              <text
                x="294"
                y="34"
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill="#dc2626"
              >
                {toBanglaDigits(activePreset.boilingPoint)}°C
              </text>
            </svg>

            <div className="flex flex-col justify-center space-y-3">
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-xs text-slate-500 dark:text-slate-400">পরিবেশের চাপ</div>
                <div className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {activePreset.pressure}
                </div>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/50 dark:bg-amber-950/30">
                <div className="text-xs text-amber-700 dark:text-amber-300">পানির স্ফুটনাঙ্ক</div>
                <div className="text-xl font-extrabold text-amber-800 dark:text-amber-200">
                  {toBanglaDigits(activePreset.boilingPoint)}°C
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {activePreset.summary}
              </p>
            </div>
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
