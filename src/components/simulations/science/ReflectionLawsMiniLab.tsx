"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LawType = "first" | "second";

export function ReflectionLawsMiniLab({ law = "first" }: { law?: LawType }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  // Refs for First Law (3D isometric plane rotation)
  const planePolyRef = useRef<SVGPolygonElement>(null);
  const incRay1Ref = useRef<SVGLineElement>(null);
  const refRay1Ref = useRef<SVGLineElement>(null);
  const photon1Ref = useRef<SVGCircleElement>(null);
  const labelARef = useRef<SVGTextElement>(null);
  const labelBRef = useRef<SVGTextElement>(null);

  // Refs for Second Law (Equal angles sweep)
  const incRay2Ref = useRef<SVGLineElement>(null);
  const refRay2Ref = useRef<SVGLineElement>(null);
  const incArc2Ref = useRef<SVGPathElement>(null);
  const refArc2Ref = useRef<SVGPathElement>(null);
  const photon2Ref = useRef<SVGCircleElement>(null);
  const labelI2Ref = useRef<SVGTextElement>(null);
  const labelR2Ref = useRef<SVGTextElement>(null);

  const [planeMode, setPlaneMode] = useState<"auto" | number>("auto");
  const [angleMode, setAngleMode] = useState<"auto" | number>("auto");
  const [liveDeg, setLiveDeg] = useState<number>(40);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      if (law === "first") {
        const ox = 242;
        const oy = 156;
        const planeH = 114;

        const renderFirst = () => {
          const t = sim.t;
          const phiDeg =
            planeMode === "auto" ? Math.sin(t * 0.95) * 42 : planeMode;
          const phi = (phiDeg * Math.PI) / 180;
          const dx = 128 * Math.cos(phi);
          const dy = 36 * Math.sin(phi);

          // Plane corners (lying perpendicular on mirror through O)
          const p1x = ox - dx;
          const p1y = oy - dy;
          const p2x = ox + dx;
          const p2y = oy + dy;
          const p3x = p2x;
          const p3y = p2y - planeH;
          const p4x = p1x;
          const p4y = p1y - planeH;

          if (planePolyRef.current) {
            planePolyRef.current.setAttribute(
              "points",
              `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(
                1
              )},${p3y.toFixed(1)} ${p4x.toFixed(1)},${p4y.toFixed(1)}`
            );
          }

          const ax = ox - dx * 0.78;
          const ay = oy - dy * 0.78 - 94;
          const bx = ox + dx * 0.78;
          const by = oy + dy * 0.78 - 94;

          if (incRay1Ref.current) {
            incRay1Ref.current.setAttribute("x1", ax.toFixed(1));
            incRay1Ref.current.setAttribute("y1", ay.toFixed(1));
          }
          if (refRay1Ref.current) {
            refRay1Ref.current.setAttribute("x2", bx.toFixed(1));
            refRay1Ref.current.setAttribute("y2", by.toFixed(1));
          }
          if (labelARef.current) {
            labelARef.current.setAttribute("x", (ax - 8).toFixed(1));
            labelARef.current.setAttribute("y", (ay - 6).toFixed(1));
          }
          if (labelBRef.current) {
            labelBRef.current.setAttribute("x", (bx + 8).toFixed(1));
            labelBRef.current.setAttribute("y", (by - 6).toFixed(1));
          }

          const p = (t * 0.48) % 1;
          if (photon1Ref.current) {
            if (p < 0.5) {
              const q = p / 0.5;
              photon1Ref.current.setAttribute("cx", (ax + (ox - ax) * q).toFixed(1));
              photon1Ref.current.setAttribute("cy", (ay + (oy - ay) * q).toFixed(1));
              photon1Ref.current.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              photon1Ref.current.setAttribute("cx", (ox + (bx - ox) * q).toFixed(1));
              photon1Ref.current.setAttribute("cy", (oy + (by - oy) * q).toFixed(1));
              photon1Ref.current.setAttribute("fill", "#38bdf8");
            }
          }
        };

        renderFirst();

        const tl = gsap.timeline({ repeat: -1 });
        tl.to(sim, {
          t: Math.PI * 2 * 2,
          duration: 12,
          ease: "none",
          onUpdate: renderFirst,
        });
        tl.timeScale(speed);
        if (!isPlaying) tl.pause();
        tlRef.current = tl;
      } else {
        const cx = 235;
        const cy = 166;
        const rayLen = 128;
        const arcR = 46;
        let lastInt = -1;

        const renderSecond = () => {
          const t = sim.t;
          const deg =
            angleMode === "auto"
              ? 36 + 30 * Math.sin(t * 1.1)
              : angleMode;
          const rounded = Math.round(deg);
          if (rounded !== lastInt) {
            lastInt = rounded;
            setLiveDeg(rounded);
          }

          const rad = (deg * Math.PI) / 180;
          const ax = cx - rayLen * Math.sin(rad);
          const ay = cy - rayLen * Math.cos(rad);
          const bx = cx + rayLen * Math.sin(rad);
          const by = cy - rayLen * Math.cos(rad);

          if (incRay2Ref.current) {
            incRay2Ref.current.setAttribute("x1", ax.toFixed(1));
            incRay2Ref.current.setAttribute("y1", ay.toFixed(1));
          }
          if (refRay2Ref.current) {
            refRay2Ref.current.setAttribute("x2", bx.toFixed(1));
            refRay2Ref.current.setAttribute("y2", by.toFixed(1));
          }

          if (incArc2Ref.current && refArc2Ref.current) {
            if (deg > 1) {
              const iax = cx - arcR * Math.sin(rad);
              const iay = cy - arcR * Math.cos(rad);
              const rax = cx + arcR * Math.sin(rad);
              const ray = cy - arcR * Math.cos(rad);
              incArc2Ref.current.setAttribute(
                "d",
                `M${cx},${cy - arcR} A${arcR},${arcR} 0 0,0 ${iax.toFixed(1)},${iay.toFixed(1)} L${cx},${cy} Z`
              );
              refArc2Ref.current.setAttribute(
                "d",
                `M${cx},${cy - arcR} A${arcR},${arcR} 0 0,1 ${rax.toFixed(1)},${ray.toFixed(1)} L${cx},${cy} Z`
              );
            } else {
              incArc2Ref.current.setAttribute("d", "");
              refArc2Ref.current.setAttribute("d", "");
            }
          }

          if (labelI2Ref.current && labelR2Ref.current) {
            if (deg > 6) {
              labelI2Ref.current.setAttribute("x", (cx - (arcR + 22) * Math.sin(rad / 2)).toFixed(1));
              labelI2Ref.current.setAttribute("y", (cy - (arcR + 18) * Math.cos(rad / 2)).toFixed(1));
              labelI2Ref.current.setAttribute("opacity", "1");
              labelR2Ref.current.setAttribute("x", (cx + (arcR + 22) * Math.sin(rad / 2)).toFixed(1));
              labelR2Ref.current.setAttribute("y", (cy - (arcR + 18) * Math.cos(rad / 2)).toFixed(1));
              labelR2Ref.current.setAttribute("opacity", "1");
            } else {
              labelI2Ref.current.setAttribute("opacity", "0");
              labelR2Ref.current.setAttribute("opacity", "0");
            }
          }

          const p = (t * 0.55) % 1;
          if (photon2Ref.current) {
            if (p < 0.5) {
              const q = p / 0.5;
              photon2Ref.current.setAttribute("cx", (ax + (cx - ax) * q).toFixed(1));
              photon2Ref.current.setAttribute("cy", (ay + (cy - ay) * q).toFixed(1));
              photon2Ref.current.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              photon2Ref.current.setAttribute("cx", (cx + (bx - cx) * q).toFixed(1));
              photon2Ref.current.setAttribute("cy", (cy + (by - cy) * q).toFixed(1));
              photon2Ref.current.setAttribute("fill", "#38bdf8");
            }
          }
        };

        renderSecond();

        const tl = gsap.timeline({ repeat: -1 });
        tl.to(sim, {
          t: Math.PI * 2 * 2,
          duration: 11,
          ease: "none",
          onUpdate: renderSecond,
        });
        tl.timeScale(speed);
        if (!isPlaying) tl.pause();
        tlRef.current = tl;
      }
    },
    { scope: containerRef, dependencies: [law, planeMode, angleMode], revertOnUpdate: true }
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
      {law === "first" ? (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                GSAP অ্যানিমেশন · প্রথম সূত্র (৩ডি সমতল)
              </span>
              <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                আপতিত রশ্মি, অভিলম্ব ও প্রতিফলিত রশ্মি সর্বদা একই সমতলে থাকে
              </h5>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "অটো ঘূর্ণন", val: "auto" as const },
                { label: "সোজা (০°)", val: 0 },
                { label: "কাত (+৩৫°)", val: 35 },
              ].map((btn) => (
                <button
                  key={String(btn.val)}
                  type="button"
                  onClick={() => setPlaneMode(btn.val)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    planeMode === btn.val
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <p className="mb-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200">
            দেখো: সবুজাভ কাচের মতো &quot;আপতন সমতল&quot;-টি যেদিকেই ঘোরানো হোক, হলুদ আপতিত রশ্মি, খাড়া অভিলম্ব ও নীল প্রতিফলিত রশ্মি — তিনটিই একসাথে ওই একই সমতলের ভেতরেই থাকে!
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-2">
            <svg viewBox="0 0 470 212" className="w-full max-w-2xl" role="img" aria-label="প্রতিফলনের প্রথম সূত্রের ৩ডি সমতল অ্যানিমেশন">
              {/* 3D Isometric Mirror Base */}
              <polygon
                points="68,184 352,184 416,130 132,130"
                fill="#bae6fd"
                opacity="0.32"
                stroke="#38bdf8"
                strokeWidth="2"
              />
              <text x="108" y="176" fontSize="10" fontWeight="700" fill="#7dd3fc">
                সমতল আয়না (MM&apos;)
              </text>

              {/* Rotating Vertical Plane of Incidence */}
              <polygon
                ref={planePolyRef}
                points="114,156 370,156 370,42 114,42"
                fill="#10b981"
                opacity="0.16"
                stroke="#34d399"
                strokeWidth="1.6"
              />
              <text x="242" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6ee7b7">
                আপতন সমতল (একই সমতল প্লেট)
              </text>

              {/* Normal ON */}
              <line x1="242" y1="42" x2="242" y2="156" stroke="#10b981" strokeWidth="2.2" strokeDasharray="4 4" />
              <text x="242" y="36" textAnchor="middle" fontSize="10" fontWeight="700" fill="#34d399">
                N (অভিলম্ব)
              </text>

              {/* Incident & Reflected Rays inside the plane */}
              <line ref={incRay1Ref} x1="142" y1="62" x2="242" y2="156" stroke="#facc15" strokeWidth="2.8" strokeLinecap="round" />
              <line ref={refRay1Ref} x1="242" y1="156" x2="342" y2="62" stroke="#38bdf8" strokeWidth="2.8" strokeLinecap="round" />

              {/* Point O */}
              <circle cx="242" cy="156" r="4.5" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.4" />
              <text x="242" y="170" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fda4af">
                O
              </text>

              <text ref={labelARef} x="134" y="56" textAnchor="end" fontSize="10" fontWeight="700" fill="#fde047">
                আপতিত রশ্মি
              </text>
              <text ref={labelBRef} x="350" y="56" textAnchor="start" fontSize="10" fontWeight="700" fill="#7dd3fc">
                প্রতিফলিত রশ্মি
              </text>

              {/* Animated Photon */}
              <circle ref={photon1Ref} cx="142" cy="62" r="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />

              <text x="235" y="202" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                তিনটি রেখাই সবুজ সমতলের ভেতরে বন্দি — কোনো রশ্মি সমতল ছেড়ে বাইরে যায় না!
              </text>
            </svg>
          </div>
        </>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                GSAP অ্যানিমেশন · দ্বিতীয় সূত্র (∠i = ∠r)
              </span>
              <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                আপতন কোণ যত বাড়ে বা কমে, প্রতিফলন কোণও ঠিক ততটাই সমান থাকে
              </h5>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "অটো সুইপ", val: "auto" as const },
                { label: "০°", val: 0 },
                { label: "৩০°", val: 30 },
                { label: "৪৫°", val: 45 },
                { label: "৬০°", val: 60 },
              ].map((btn) => (
                <button
                  key={String(btn.val)}
                  type="button"
                  onClick={() => setAngleMode(btn.val)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    angleMode === btn.val
                      ? "bg-sky-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-lg bg-amber-50 p-2 dark:bg-amber-950/30">
              <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                আপতন কোণ (∠i) = {toBanglaDigits(liveDeg)}°
              </span>
            </div>
            <div className="rounded-lg bg-sky-50 p-2 dark:bg-sky-950/30">
              <span className="text-xs font-bold text-sky-800 dark:text-sky-300">
                প্রতিফলন কোণ (∠r) = {toBanglaDigits(liveDeg)}°
              </span>
            </div>
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-2">
            <svg viewBox="0 0 470 205" className="w-full max-w-2xl" role="img" aria-label="প্রতিফলনের দ্বিতীয় সূত্র আপতন কোণ সমান প্রতিফলন কোণ অ্যানিমেশন">
              {/* Mirror */}
              <rect x="46" y="166" width="378" height="14" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
              <text x="235" y="195" textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">
                {liveDeg === 0
                  ? "খাড়া ০° কোণে পড়লে ঠিক একই পথে ফিরে যায় (∠i = ∠r = ০°)"
                  : `অভিলম্বের দুই পাশে ডানার মতো সমান কোণ তৈরি হচ্ছে: ∠i = ${toBanglaDigits(liveDeg)}° এবং ∠r = ${toBanglaDigits(liveDeg)}°`}
              </text>

              {/* Normal */}
              <line x1="235" y1="30" x2="235" y2="166" stroke="#10b981" strokeWidth="2" strokeDasharray="5 4" />
              <text x="235" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#34d399">
                অভিলম্ব (N)
              </text>

              {/* Dynamic Angle Arcs */}
              <path ref={incArc2Ref} d="" fill="#facc15" opacity="0.25" />
              <path ref={refArc2Ref} d="" fill="#38bdf8" opacity="0.25" />
              <text ref={labelI2Ref} x="200" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fde047">
                i = {toBanglaDigits(liveDeg)}°
              </text>
              <text ref={labelR2Ref} x="270" y="110" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                r = {toBanglaDigits(liveDeg)}°
              </text>

              {/* Dynamic Rays */}
              <line ref={incRay2Ref} x1="145" y1="76" x2="235" y2="166" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
              <line ref={refRay2Ref} x1="235" y1="166" x2="325" y2="76" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />

              <circle cx="235" cy="166" r="5" fill="#f43f5e" stroke="#ffffff" strokeWidth="1.4" />
              <circle ref={photon2Ref} cx="145" cy="76" r="4.5" fill="#facc15" stroke="#ffffff" strokeWidth="1.2" />
            </svg>
          </div>
        </>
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
