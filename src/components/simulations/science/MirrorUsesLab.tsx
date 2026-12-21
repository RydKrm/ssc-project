"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LabMode = "periscope" | "mountainTurn";
type TurnMirrorMode = "none" | "plane" | "convex";

const MODE_META: Record<LabMode, { badge: string; title: string }> = {
  periscope: {
    badge: "GSAP অ্যানিমেশন · পেরিস্কোপ (সাধারণ আয়না)",
    title: "৪৫° কোণে দুটি সমতল আয়না কীভাবে দেয়ালের ওপাশ দেখায়?",
  },
  mountainTurn: {
    badge: "GSAP অ্যানিমেশন · পাহাড়ি রাস্তার অদৃশ্য বাঁক",
    title: "পাহাড়ের আড়ালে থাকা গাড়ি বাঁকের আয়না দিয়ে কীভাবে দেখা যায়?",
  },
};

export function MirrorUsesLab({ mode = "periscope" }: { mode?: LabMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [periscopeAngleOk, setPeriscopeAngleOk] = useState<boolean>(true);
  const [turnMirror, setTurnMirror] = useState<TurnMirrorMode>("convex");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const meta = MODE_META[mode];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (mode === "periscope") {
          const p = (t * 0.42) % 1;
          const ph = containerRef.current?.querySelector<SVGCircleElement>(".peri-photon");
          if (!ph) return;
          // Object at (388, 56) -> Top mirror at (180, 56) -> Bottom mirror at (180, 172) -> Eye at (80, 172)
          if (periscopeAngleOk) {
            if (p < 0.4) {
              const q = p / 0.4;
              ph.setAttribute("cx", (388 + (180 - 388) * q).toFixed(1));
              ph.setAttribute("cy", "56");
              ph.setAttribute("fill", "#facc15");
              ph.setAttribute("opacity", "1");
            } else if (p < 0.72) {
              const q = (p - 0.4) / 0.32;
              ph.setAttribute("cx", "180");
              ph.setAttribute("cy", (56 + (172 - 56) * q).toFixed(1));
              ph.setAttribute("fill", "#38bdf8");
              ph.setAttribute("opacity", "1");
            } else {
              const q = (p - 0.72) / 0.28;
              ph.setAttribute("cx", (180 + (80 - 180) * q).toFixed(1));
              ph.setAttribute("cy", "172");
              ph.setAttribute("fill", "#34d399");
              ph.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
            }
          } else {
            // Wrong 30° angle: reflects down-left (-0.5, 0.866) hitting side wall around (128, 146)
            if (p < 0.5) {
              const q = p / 0.5;
              ph.setAttribute("cx", (388 + (180 - 388) * q).toFixed(1));
              ph.setAttribute("cy", "56");
              ph.setAttribute("fill", "#facc15");
              ph.setAttribute("opacity", "1");
            } else {
              const q = (p - 0.5) / 0.5;
              ph.setAttribute("cx", (180 + (128 - 180) * q).toFixed(1));
              ph.setAttribute("cy", (56 + (146 - 56) * q).toFixed(1));
              ph.setAttribute("fill", "#f87171");
              ph.setAttribute("opacity", (q > 0.7 ? (1 - q) / 0.3 : 1).toFixed(2));
            }
          }
        } else {
          // mode === "mountainTurn"
          const p = (t * 0.44) % 1;
          const ph1 = containerRef.current?.querySelector<SVGCircleElement>(".mt-p1");
          const ph2 = containerRef.current?.querySelector<SVGCircleElement>(".mt-p2");
          if (turnMirror === "none") {
            if (ph1) {
              if (p < 0.65) {
                const q = p / 0.65;
                ph1.setAttribute("cx", (84 + (192 - 84) * q).toFixed(1));
                ph1.setAttribute("cy", (72 + (130 - 72) * q).toFixed(1));
                ph1.setAttribute("fill", "#f87171");
                ph1.setAttribute("opacity", "1");
              } else {
                const q = (p - 0.65) / 0.35;
                ph1.setAttribute("cx", "192");
                ph1.setAttribute("cy", "130");
                ph1.setAttribute("opacity", Math.max(0, 1 - q * 2).toFixed(2));
              }
            }
          } else {
            // Car B (84, 72) -> Corner mirror (342, 46) -> Driver A (328, 182)
            if (ph1) {
              if (p < 0.55) {
                const q = p / 0.55;
                ph1.setAttribute("cx", (84 + (342 - 84) * q).toFixed(1));
                ph1.setAttribute("cy", (72 + (46 - 72) * q).toFixed(1));
                ph1.setAttribute("fill", "#facc15");
                ph1.setAttribute("opacity", "1");
              } else {
                const q = (p - 0.55) / 0.45;
                ph1.setAttribute("cx", (342 + (328 - 342) * q).toFixed(1));
                ph1.setAttribute("cy", (46 + (182 - 46) * q).toFixed(1));
                ph1.setAttribute("fill", turnMirror === "convex" ? "#34d399" : "#38bdf8");
                ph1.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
              }
            }
            if (ph2 && turnMirror === "convex") {
              // Extra biker at (165, 92) -> Mirror (348, 52) -> Driver A (328, 182)
              if (p < 0.55) {
                const q = p / 0.55;
                ph2.setAttribute("cx", (165 + (348 - 165) * q).toFixed(1));
                ph2.setAttribute("cy", (92 + (52 - 92) * q).toFixed(1));
                ph2.setAttribute("fill", "#fb923c");
                ph2.setAttribute("opacity", "1");
              } else {
                const q = (p - 0.55) / 0.45;
                ph2.setAttribute("cx", (348 + (328 - 348) * q).toFixed(1));
                ph2.setAttribute("cy", (52 + (182 - 52) * q).toFixed(1));
                ph2.setAttribute("fill", "#34d399");
                ph2.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
              }
            }
          }
        }
      };

      render();

      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, {
        t: 5,
        duration: 5,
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
      dependencies: [mode, periscopeAngleOk, turnMirror],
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
      className="my-6 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm sm:my-8 sm:p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            {meta.badge}
          </span>
          <h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {meta.title}
          </h4>
        </div>

        {mode === "periscope" && (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setPeriscopeAngleOk(true)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                periscopeAngleOk
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              সঠিক কোণ (৪৫°)
            </button>
            <button
              type="button"
              onClick={() => setPeriscopeAngleOk(false)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                !periscopeAngleOk
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              ভুল কোণ (৩০°)
            </button>
          </div>
        )}

        {mode === "mountainTurn" && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTurnMirror("none")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                turnMirror === "none"
                  ? "bg-rose-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              আয়না ছাড়া
            </button>
            <button
              type="button"
              onClick={() => setTurnMirror("plane")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                turnMirror === "plane"
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              সমতল আয়না (৪৫°)
            </button>
            <button
              type="button"
              onClick={() => setTurnMirror("convex")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                turnMirror === "convex"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              বড় উত্তল আয়না
            </button>
          </div>
        )}
      </div>

      {mode === "periscope" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {periscopeAngleOk
              ? "পেরিস্কোপের দুটি সমতল আয়না ঠিক ৪৫° কোণে থাকায় আলো দুইবার ৯০° কোণে বাঁক নিয়ে দেয়ালের ওপর দিয়ে সোজা চোখে পৌঁছে যায়!"
              : "আয়নাটি ৪৫°-এর বদলে ৩০° কোণে বসালে প্রতিফলিত আলো নিচের আয়নায় না পৌঁছে নলের দেয়ালে ধাক্কা খেয়ে হারিয়ে যায়!"}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 480 220" className="w-full max-w-2xl" role="img" aria-label="৪৫ ডিগ্রি কোণে দুটি সমতল আয়না দিয়ে তৈরি পেরিস্কোপ">
              {/* Ground */}
              <line x1="20" y1="204" x2="460" y2="204" stroke="#334155" strokeWidth="1.6" />

              {/* High Wall blocking direct sight */}
              <rect x="234" y="76" width="26" height="128" rx="3" fill="#475569" stroke="#64748b" strokeWidth="1.4" />
              <text x="247" y="142" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#e2e8f0" transform="rotate(-90 247 142)">
                উঁচু দেয়াল (সরাসরি দেখা যায় না)
              </text>

              {/* Periscope Tube Housing (Z-shape) */}
              <path
                d="M214,34 L156,34 L156,150 L114,150 L114,194 L204,194 L204,78 L214,78"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
                opacity="0.38"
              />

              {/* Object on top right behind the wall */}
              <line x1="398" y1="100" x2="398" y2="56" stroke="#94a3b8" strokeWidth="2.5" />
              <polygon points="398,42 426,54 398,66" fill="#facc15" />
              <text x="406" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">
                লক্ষ্যবস্তু (ওপাশে)
              </text>

              {/* Top Mirror at (180, 56): 45° vs 30° */}
              {periscopeAngleOk ? (
                <>
                  <line x1="164" y1="72" x2="196" y2="40" stroke="#bae6fd" strokeWidth="4.5" strokeLinecap="round" />
                  <text x="148" y="42" textAnchor="end" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
                    আয়না ১ (৪৫°)
                  </text>
                </>
              ) : (
                <>
                  <line x1="162" y1="66" x2="198" y2="46" stroke="#fca5a5" strokeWidth="4.5" strokeLinecap="round" />
                  <text x="148" y="42" textAnchor="end" fontSize="8.8" fontWeight="700" fill="#fca5a5">
                    আয়না ১ (৩০° ✗)
                  </text>
                </>
              )}

              {/* Bottom Mirror at (180, 172): 45° */}
              <line x1="164" y1="188" x2="196" y2="156" stroke="#bae6fd" strokeWidth="4.5" strokeLinecap="round" />
              <text x="208" y="186" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
                আয়না ২ (৪৫°)
              </text>

              {/* Observer Eye at (80, 172) */}
              <ellipse cx="80" cy="172" rx="14" ry="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.4" />
              <circle cx="84" cy="172" r="4" fill="#0284c7" />
              <text x="80" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">
                দর্শকের চোখ
              </text>

              {/* Light Ray Paths */}
              <line x1="388" y1="56" x2="180" y2="56" stroke="#fde047" strokeWidth="1.7" opacity="0.72" />
              {periscopeAngleOk ? (
                <>
                  <line x1="180" y1="56" x2="180" y2="172" stroke="#38bdf8" strokeWidth="1.7" opacity="0.82" />
                  <line x1="180" y1="172" x2="94" y2="172" stroke="#34d399" strokeWidth="1.8" opacity="0.85" />
                </>
              ) : (
                <>
                  <line x1="180" y1="56" x2="128" y2="146" stroke="#f87171" strokeWidth="1.7" strokeDasharray="4 3" opacity="0.88" />
                  <text x="128" y="146" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ef4444">
                    ✕
                  </text>
                </>
              )}

              {/* Animated Photon */}
              <circle className="peri-photon" cx="388" cy="56" r="4.2" fill="#facc15" />

              <text x="240" y="216" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={periscopeAngleOk ? "#34d399" : "#fca5a5"}>
                {periscopeAngleOk
                  ? "দেয়াল থাকা সত্ত্বেও দুটি ৪৫° সমতল আয়নায় প্রতিফলিত হয়ে ওপাশের দৃশ্য সোজা চোখে দেখা যায় ✓"
                  : "ভুল কোণের কারণে আলো নিচের আয়নায় পৌঁছায়নি — কিছু দেখা যাচ্ছে না ✗"}
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === "mountainTurn" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-950 dark:bg-amber-950/35 dark:text-amber-200">
            {turnMirror === "none"
              ? "বাঁকের কোণায় আয়না না থাকলে মাঝের পাহাড়ের আড়ালে থাকা গাড়িটিকে কোনো চালকই দেখতে পান না — ফলে দুর্ঘটনার ঝুঁকি থাকে!"
              : turnMirror === "plane"
              ? "বাঁকে ৪৫° কোণে বড় সমতল আয়না বসালে ৯০° মোড়ের ওপার থেকে আসা গাড়িটি সহজেই দেখা যায়!"
              : "বাঁকে বড় উত্তল আয়না বসালে দৃষ্টিক্ষেত্র আরও অনেক চওড়া হয় — ফলে ওপারের গাড়ির পাশাপাশি কাছাকাছি থাকা মোটরসাইকেল বা পথচারীকেও চালক একসাথে দেখতে পান!"}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 500 228" className="w-full max-w-2xl" role="img" aria-label="পাহাড়ি রাস্তার অদৃশ্য বাঁকে আয়নার ব্যবহার">
              {/* Asphalt L-Bend Road */}
              <path d="M24,32 L362,32 L362,212 L274,212 L274,114 L24,114 Z" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
              {/* Road Center Dashed Lines */}
              <line x1="28" y1="73" x2="318" y2="73" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="8 6" opacity="0.55" />
              <line x1="318" y1="73" x2="318" y2="208" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="8 6" opacity="0.55" />

              {/* Blocking Mountain Cliff inside the bend */}
              <polygon
                points="24,122 262,122 262,212 24,212"
                fill="#451a03"
                stroke="#92400e"
                strokeWidth="1.8"
              />
              <polygon points="56,212 118,142 178,212" fill="#78350f" opacity="0.7" />
              <polygon points="138,212 204,134 256,212" fill="#92400e" opacity="0.6" />
              <text x="142" y="178" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fde68a">
                উঁচু পাহাড় (দৃষ্টি আড়াল করে)
              </text>

              {/* Corner Mirror at top-right (342, 46) */}
              {turnMirror === "plane" && (
                <>
                  <line x1="316" y1="20" x2="368" y2="72" stroke="#bae6fd" strokeWidth="5" strokeLinecap="round" />
                  <text x="380" y="34" fontSize="9" fontWeight="700" fill="#7dd3fc">
                    সমতল আয়না (৪৫°)
                  </text>
                </>
              )}
              {turnMirror === "convex" && (
                <>
                  {/* Bulging convex road mirror facing down-left */}
                  <path d="M318,24 Q334,54 366,68" fill="none" stroke="#34d399" strokeWidth="5.5" strokeLinecap="round" />
                  <text x="378" y="34" fontSize="9" fontWeight="700" fill="#6ee7b7">
                    বড় উত্তল আয়না
                  </text>
                  {/* Wide Field of View highlight */}
                  <polygon points="338,44 64,46 146,108 324,186" fill="#34d399" opacity="0.1" />
                </>
              )}

              {/* Car A (Bottom, going up) */}
              <rect x="314" y="168" width="24" height="34" rx="5" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.4" />
              <text x="404" y="186" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7dd3fc">
                গাড়ি A (উপরে উঠছে ↑)
              </text>

              {/* Car B (Left, coming right toward blind bend) */}
              <rect x="64" y="60" width="36" height="22" rx="5" fill="#facc15" stroke="#fef08a" strokeWidth="1.4" />
              <text x="82" y="52" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fde047">
                গাড়ি B (আসছে →)
              </text>

              {/* Extra Biker visible in Wide Convex Mirror */}
              {turnMirror === "convex" && (
                <>
                  <circle cx="165" cy="92" r="6" fill="#fb923c" />
                  <text x="165" y="108" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fdba74">
                    বাইক (তাও দেখা যায় ✓)
                  </text>
                </>
              )}

              {/* Light / Sight Rays */}
              {turnMirror === "none" ? (
                <>
                  <line x1="84" y1="72" x2="192" y2="130" stroke="#f87171" strokeWidth="1.7" strokeDasharray="4 3" />
                  <text x="192" y="132" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ef4444">
                    ✕
                  </text>
                </>
              ) : (
                <>
                  <line x1="84" y1="72" x2="342" y2="46" stroke="#fde047" strokeWidth="1.6" opacity="0.72" />
                  <line x1="342" y1="46" x2="328" y2="182" stroke={turnMirror === "convex" ? "#34d399" : "#38bdf8"} strokeWidth="1.7" opacity="0.82" />
                  {turnMirror === "convex" && (
                    <>
                      <line x1="165" y1="92" x2="348" y2="52" stroke="#fb923c" strokeWidth="1.4" opacity="0.65" />
                      <line x1="348" y1="52" x2="328" y2="182" stroke="#34d399" strokeWidth="1.5" opacity="0.75" />
                    </>
                  )}
                </>
              )}

              {/* Animated Photons */}
              <circle className="mt-p1" cx="84" cy="72" r="4" fill="#facc15" />
              {turnMirror === "convex" && <circle className="mt-p2" cx="165" cy="92" r="3.8" fill="#fb923c" />}

              <text
                x="250"
                y="224"
                textAnchor="middle"
                fontSize="9.3"
                fontWeight="700"
                fill={turnMirror === "none" ? "#f87171" : "#34d399"}
              >
                {turnMirror === "none"
                  ? "✗ আয়না না থাকায় গাড়ি A ও গাড়ি B কেউ কাউকে দেখতে পাচ্ছে না (সংঘর্ষ ঝুঁকি!)"
                  : turnMirror === "plane"
                  ? "✓ ৪৫° সমতল আয়নায় প্রতিফলনের ফলে গাড়ি A বাঁকের ওপারের গাড়ি B-কে দেখতে পাচ্ছে!"
                  : "✓ বড় উত্তল আয়নায় গাড়ি B ও বাইক — দুই-ই বিস্তৃত জায়গাজুড়ে নিরাপদে দেখা যাচ্ছে!"}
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
            className="rounded-lg bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-cyan-700"
          >
            {isPlaying ? "বিরতি (Pause)" : "চালু (Play)"}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            আবার শুরু
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">গতি:</span>
          {[0.25, 0.5, 1, 1.5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSpeedChange(s)}
              className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                speed === s
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {toBanglaDigits(s)}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
