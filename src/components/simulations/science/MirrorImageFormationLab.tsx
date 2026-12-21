"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LabMode = "mirror" | "image" | "fullLength" | "lateral";

const MODE_META: Record<LabMode, { badge: string; title: string }> = {
  mirror: {
    badge: "GSAP অ্যানিমেশন · আয়না কী?",
    title: "সাধারণ কাচ বনাম আয়না (রুপালি প্রলেপ কীভাবে আলো ফেরায়)",
  },
  image: {
    badge: "GSAP অ্যানিমেশন · প্রতিবিম্ব তৈরি",
    title: "আয়নায় প্রতিবিম্ব কীভাবে গঠিত হয় (বস্তু ও প্রতিবিম্বের দূরত্ব সমান)",
  },
  fullLength: {
    badge: "GSAP অ্যানিমেশন · পূর্ণদৈর্ঘ্য প্রতিবিম্ব",
    title: "পূর্ণদৈর্ঘ্য প্রতিবিম্ব দেখতে আয়নার দৈর্ঘ্য অর্ধেক (H/2) হতে হয় কেন?",
  },
  lateral: {
    badge: "GSAP অ্যানিমেশন · পার্শ্ব পরিবর্তন",
    title: "সমতল দর্পণে প্রতিবিম্ব (ডান-বাম) উল্টে যায় কেন?",
  },
};

export function MirrorImageFormationLab({ mode = "image" }: { mode?: LabMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const pulse1Ref = useRef<SVGCircleElement>(null);
  const pulse2Ref = useRef<SVGCircleElement>(null);

  const [hasSilvering, setHasSilvering] = useState<boolean>(true);
  const [objDist, setObjDist] = useState<number>(110); // 65..155 px
  const [eyeDist, setEyeDist] = useState<number>(145); // 75..195 px
  const [eyeY, setEyeY] = useState<number>(50); // 36..104 px
  const [personHeightCm, setPersonHeightCm] = useState<number>(160); // 140..200 cm
  const [mirrorLenCm, setMirrorLenCm] = useState<number>(80); // 50..110 cm (fixed when height changes!)
  const [personDistPx, setPersonDistPx] = useState<number>(125); // 75..165 px
  const [lateralView, setLateralView] = useState<"letter" | "person">("letter");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const meta = MODE_META[mode];

  // Mirror X position for "image" mode
  const mirrorX = 240;
  const objX = mirrorX - objDist;
  const imgX = mirrorX + objDist;
  const tipY = 122; // Candle flame tip
  const eyeX = mirrorX - eyeDist;
  const eye1Y = eyeY - 8;
  const eye2Y = eyeY + 8;

  // Exact physics: reflected ray (mirrorX, hitY) -> (eyeX, eyeTargetY) is strictly collinear
  // with virtual image (imgX, tipY), which guarantees angle of incidence == angle of reflection!
  const hit1Y = tipY + ((eye1Y - tipY) * (mirrorX - imgX)) / (eyeX - imgX);
  const hit2Y = tipY + ((eye2Y - tipY) * (mirrorX - imgX)) / (eyeX - imgX);

  // Full-length mirror geometry: mirror position & length stay FIXED when person height changes!
  const flFootY = 182;
  const flHeightPx = (personHeightCm / 200) * 120;
  const flHeadY = flFootY - flHeightPx;
  const flEyeY = flHeadY + 14;
  const flPersonX = mirrorX - personDistPx;
  const flImgX = mirrorX + personDistPx;
  const flM1ReqY = (flHeadY + flEyeY) / 2;
  const flM2ReqY = (flFootY + flEyeY) / 2;

  // Fixed wall mirror span (depends ONLY on mirrorLenCm, centered at 117 which matches 1.60 m person)
  const flMirrorLenPx = (mirrorLenCm / 200) * 120;
  const flMirrorCenterY = 117;
  const flMirrorTopY = flMirrorCenterY - flMirrorLenPx / 2;
  const flMirrorBottomY = flMirrorCenterY + flMirrorLenPx / 2;

  const flHeadVisible = flM1ReqY >= flMirrorTopY - 0.5 && flM1ReqY <= flMirrorBottomY + 0.5;
  const flFootVisible = flM2ReqY >= flMirrorTopY - 0.5 && flM2ReqY <= flMirrorBottomY + 0.5;
  const flFullBodyVisible = flHeadVisible && flFootVisible;

  // Exact portion of the person's body [flHeadY..flFootY] actually reflected by the fixed mirror
  const flVisTopY = Math.max(flHeadY, Math.min(flFootY, 2 * flMirrorTopY - flEyeY));
  const flVisBotY = Math.max(flHeadY, Math.min(flFootY, 2 * flMirrorBottomY - flEyeY));
  const flHasVisibleSpan = flVisBotY > flVisTopY + 1;

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (mode === "mirror") {
          const photons = gsap.utils.toArray<SVGCircleElement>(".mir-photon");
          photons.forEach((el, idx) => {
            const p = (t * 0.45 + idx * 0.16) % 1;
            const sy = 56 + (idx % 3) * 16;
            const sx = 64;
            const mx = 232;
            const my = 114 + (idx % 3) * 12;

            if (p < 0.5) {
              const q = p / 0.5;
              el.setAttribute("cx", (sx + (mx - sx) * q).toFixed(1));
              el.setAttribute("cy", (sy + (my - sy) * q).toFixed(1));
              el.setAttribute("fill", "#facc15");
              el.setAttribute("opacity", (q < 0.1 ? q / 0.1 : 1).toFixed(2));
            } else {
              const q = (p - 0.5) / 0.5;
              if (hasSilvering) {
                // Bounce back to left-bottom
                const ex = 64;
                const ey = 172 + (idx % 3) * 8;
                el.setAttribute("cx", (mx + (ex - mx) * q).toFixed(1));
                el.setAttribute("cy", (my + (ey - my) * q).toFixed(1));
                el.setAttribute("fill", "#38bdf8");
                el.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
              } else {
                // Mostly passes straight through plain glass!
                const ex = 415;
                const ey = 165 + (idx % 3) * 10;
                el.setAttribute("cx", (mx + (ex - mx) * q).toFixed(1));
                el.setAttribute("cy", (my + (ey - my) * q).toFixed(1));
                el.setAttribute("fill", "#fde047");
                el.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 0.85).toFixed(2));
              }
            }
          });
        } else if (mode === "image") {
          const p = (t * 0.45) % 1;
          if (pulse1Ref.current) {
            if (p < 0.5) {
              const q = p / 0.5;
              pulse1Ref.current.setAttribute("cx", (objX + (mirrorX - objX) * q).toFixed(1));
              pulse1Ref.current.setAttribute("cy", (tipY + (hit1Y - tipY) * q).toFixed(1));
              pulse1Ref.current.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              pulse1Ref.current.setAttribute("cx", (mirrorX + (eyeX - mirrorX) * q).toFixed(1));
              pulse1Ref.current.setAttribute("cy", (hit1Y + (eye1Y - hit1Y) * q).toFixed(1));
              pulse1Ref.current.setAttribute("fill", "#38bdf8");
            }
          }
          if (pulse2Ref.current) {
            if (p < 0.5) {
              const q = p / 0.5;
              pulse2Ref.current.setAttribute("cx", (objX + (mirrorX - objX) * q).toFixed(1));
              pulse2Ref.current.setAttribute("cy", (tipY + (hit2Y - tipY) * q).toFixed(1));
              pulse2Ref.current.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              pulse2Ref.current.setAttribute("cx", (mirrorX + (eyeX - mirrorX) * q).toFixed(1));
              pulse2Ref.current.setAttribute("cy", (hit2Y + (eye2Y - hit2Y) * q).toFixed(1));
              pulse2Ref.current.setAttribute("fill", "#38bdf8");
            }
          }
        } else if (mode === "fullLength") {
          const p = (t * 0.44) % 1;
          // Top ray: Head -> M1_req (-> Eye only if mirror reaches M1_req!)
          if (pulse1Ref.current) {
            if (flHeadVisible) {
              pulse1Ref.current.setAttribute("opacity", "1");
              if (p < 0.5) {
                const q = p / 0.5;
                pulse1Ref.current.setAttribute("cx", (flPersonX + (mirrorX - flPersonX) * q).toFixed(1));
                pulse1Ref.current.setAttribute("cy", (flHeadY + (flM1ReqY - flHeadY) * q).toFixed(1));
                pulse1Ref.current.setAttribute("fill", "#facc15");
              } else {
                const q = (p - 0.5) / 0.5;
                pulse1Ref.current.setAttribute("cx", (mirrorX + (flPersonX - mirrorX) * q).toFixed(1));
                pulse1Ref.current.setAttribute("cy", (flM1ReqY + (flEyeY - flM1ReqY) * q).toFixed(1));
                pulse1Ref.current.setAttribute("fill", "#38bdf8");
              }
            } else {
              if (p < 0.5) {
                const q = p / 0.5;
                pulse1Ref.current.setAttribute("cx", (flPersonX + (mirrorX - flPersonX) * q).toFixed(1));
                pulse1Ref.current.setAttribute("cy", (flHeadY + (flM1ReqY - flHeadY) * q).toFixed(1));
                pulse1Ref.current.setAttribute("fill", "#f87171");
                pulse1Ref.current.setAttribute("opacity", "1");
              } else {
                const q = (p - 0.5) / 0.5;
                pulse1Ref.current.setAttribute("cx", mirrorX.toFixed(1));
                pulse1Ref.current.setAttribute("cy", flM1ReqY.toFixed(1));
                pulse1Ref.current.setAttribute("fill", "#f87171");
                pulse1Ref.current.setAttribute("opacity", Math.max(0, 1 - q * 2.5).toFixed(2));
              }
            }
          }
          // Bottom ray: Foot -> M2_req (-> Eye only if mirror reaches M2_req!)
          if (pulse2Ref.current) {
            if (flFootVisible) {
              pulse2Ref.current.setAttribute("opacity", "1");
              if (p < 0.5) {
                const q = p / 0.5;
                pulse2Ref.current.setAttribute("cx", (flPersonX + (mirrorX - flPersonX) * q).toFixed(1));
                pulse2Ref.current.setAttribute("cy", (flFootY + (flM2ReqY - flFootY) * q).toFixed(1));
                pulse2Ref.current.setAttribute("fill", "#fb923c");
              } else {
                const q = (p - 0.5) / 0.5;
                pulse2Ref.current.setAttribute("cx", (mirrorX + (flPersonX - mirrorX) * q).toFixed(1));
                pulse2Ref.current.setAttribute("cy", (flM2ReqY + (flEyeY - flM2ReqY) * q).toFixed(1));
                pulse2Ref.current.setAttribute("fill", "#34d399");
              }
            } else {
              if (p < 0.5) {
                const q = p / 0.5;
                pulse2Ref.current.setAttribute("cx", (flPersonX + (mirrorX - flPersonX) * q).toFixed(1));
                pulse2Ref.current.setAttribute("cy", (flFootY + (flM2ReqY - flFootY) * q).toFixed(1));
                pulse2Ref.current.setAttribute("fill", "#f87171");
                pulse2Ref.current.setAttribute("opacity", "1");
              } else {
                const q = (p - 0.5) / 0.5;
                pulse2Ref.current.setAttribute("cx", mirrorX.toFixed(1));
                pulse2Ref.current.setAttribute("cy", flM2ReqY.toFixed(1));
                pulse2Ref.current.setAttribute("fill", "#f87171");
                pulse2Ref.current.setAttribute("opacity", Math.max(0, 1 - q * 2.5).toFixed(2));
              }
            }
          }
        } else {
          // Lateral inversion mode: show front point (near mirror) & back point (far from mirror) mapping!
          const p = (t * 0.44) % 1;
          const nearX = lateralView === "letter" ? 156 : 168;
          const nearY = lateralView === "letter" ? 84 : 74;
          const farX = lateralView === "letter" ? 114 : 114;
          const farY = lateralView === "letter" ? 128 : 132;
          const imgNearX = mirrorX + (mirrorX - nearX);
          const imgFarX = mirrorX + (mirrorX - farX);

          if (pulse1Ref.current) {
            if (p < 0.5) {
              const q = p / 0.5;
              pulse1Ref.current.setAttribute("cx", (nearX + (mirrorX - nearX) * q).toFixed(1));
              pulse1Ref.current.setAttribute("cy", nearY.toFixed(1));
              pulse1Ref.current.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              pulse1Ref.current.setAttribute("cx", (mirrorX + (imgNearX - mirrorX) * q).toFixed(1));
              pulse1Ref.current.setAttribute("cy", nearY.toFixed(1));
              pulse1Ref.current.setAttribute("fill", "#38bdf8");
            }
          }
          if (pulse2Ref.current) {
            if (p < 0.5) {
              const q = p / 0.5;
              pulse2Ref.current.setAttribute("cx", (farX + (mirrorX - farX) * q).toFixed(1));
              pulse2Ref.current.setAttribute("cy", farY.toFixed(1));
              pulse2Ref.current.setAttribute("fill", "#fb923c");
            } else {
              const q = (p - 0.5) / 0.5;
              pulse2Ref.current.setAttribute("cx", (mirrorX + (imgFarX - mirrorX) * q).toFixed(1));
              pulse2Ref.current.setAttribute("cy", farY.toFixed(1));
              pulse2Ref.current.setAttribute("fill", "#34d399");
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
      dependencies: [
        mode,
        hasSilvering,
        objDist,
        eyeDist,
        eyeY,
        personHeightCm,
        mirrorLenCm,
        personDistPx,
        lateralView,
        objX,
        eyeX,
        hit1Y,
        hit2Y,
        eye1Y,
        eye2Y,
        flPersonX,
        flHeadY,
        flEyeY,
        flM1ReqY,
        flM2ReqY,
        flHeadVisible,
        flFootVisible,
      ],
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

  const distMeters = Number((objDist / 35).toFixed(1));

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

        {mode === "mirror" && (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setHasSilvering(false)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                !hasSilvering
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              সাধারণ স্বচ্ছ কাচ
            </button>
            <button
              type="button"
              onClick={() => setHasSilvering(true)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                hasSilvering
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              আয়না (রুপালি প্রলেপসহ)
            </button>
          </div>
        )}

        {mode === "lateral" && (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setLateralView("letter")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                lateralView === "letter"
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              অক্ষরের উল্টো প্রতিবিম্ব (R)
            </button>
            <button
              type="button"
              onClick={() => setLateralView("person")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                lateralView === "person"
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              মুখোমুখি হাতের পরীক্ষা
            </button>
          </div>
        )}
      </div>

      {mode === "mirror" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {hasSilvering
              ? "কাচের পিছনে রুপালি প্রলেপ (Silvering) লাগানো থাকায় ফোটনগুলো আর ওপারে যেতে পারে না — প্রায় সব আলো সুন্দরভাবে ফেরত চলে আসে! এটাই আয়না।"
              : "সাধারণ কাচের পিছনে প্রলেপ না থাকলে বেশিরভাগ আলো কাচ ভেদ করে সোজা ওপারে চলে যায় — তাই স্পষ্ট আয়নার মতো প্রতিফলন হয় না।"}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 470 205" className="w-full max-w-2xl" role="img" aria-label="সাধারণ কাচ বনাম রুপালি প্রলেপ দেওয়া আয়নায় আলোর পথ">
              {/* Vertical Glass Slab */}
              <rect x="228" y="34" width="14" height="140" rx="2" fill="#bae6fd" opacity="0.5" stroke="#38bdf8" strokeWidth="1.5" />
              {hasSilvering && (
                <>
                  {/* Silver coating */}
                  <rect x="242" y="34" width="5" height="140" fill="#e2e8f0" />
                  {/* Red protective paint */}
                  <rect x="247" y="34" width="5" height="140" fill="#dc2626" />
                  <text x="275" y="102" fontSize="9.5" fontWeight="700" fill="#cbd5e1">
                    ← রুপালি প্রলেপ
                  </text>
                  <text x="275" y="116" fontSize="9" fontWeight="600" fill="#fca5a5">
                    ও লাল সুরক্ষা রঙ
                  </text>
                </>
              )}
              <text x="235" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7dd3fc">
                {hasSilvering ? "আয়না (কাচ + রুপালি প্রলেপ)" : "শুধু স্বচ্ছ কাচ (কোনো প্রলেপ নেই)"}
              </text>

              {/* Torch */}
              <rect x="20" y="54" width="38" height="22" rx="4" fill="#475569" stroke="#cbd5e1" strokeWidth="1.4" />
              <text x="40" y="92" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">
                আলো
              </text>

              {/* Path guides */}
              <line x1="64" y1="68" x2="232" y2="122" stroke="#fde047" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.35" />
              {hasSilvering ? (
                <line x1="232" y1="122" x2="64" y2="176" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.45" />
              ) : (
                <line x1="232" y1="122" x2="415" y2="175" stroke="#fde047" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.35" />
              )}

              {/* 6 Animated Photons */}
              {Array.from({ length: 6 }).map((_, i) => (
                <circle key={i} className="mir-photon" cx="64" cy="68" r="4.5" fill="#facc15" opacity="0" />
              ))}

              <text x="235" y="194" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={hasSilvering ? "#38bdf8" : "#fcd34d"}>
                {hasSilvering
                  ? "ফলাফল: প্রায় সব আলো ফেরত আসায় স্পষ্ট আয়না হিসেবে কাজ করছে ✓"
                  : "ফলাফল: বেশিরভাগ আলো ওপারে বেরিয়ে গেছে (আয়না হয়নি) ✗"}
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === "image" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            বস্তু থেকে আলো আয়নায় ধাক্কা খেয়ে চোখে ঢোকে। চোখ সেই আলোকে সোজা পেছনে বাড়িয়ে দিলে আয়নার ঠিক ভেতরে সমান দূরত্বে প্রতিবিম্ব দেখতে পায়!
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 470 218" className="w-full max-w-2xl" role="img" aria-label="সমতল আয়নায় আলোর প্রতিফলনে প্রতিবিম্ব গঠন">
              {/* Mirror line at x = 240 */}
              <rect x={mirrorX - 3} y="24" width="6" height="150" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
              {/* Hatching on back of mirror */}
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1={mirrorX + 3}
                  y1={28 + i * 12}
                  x2={mirrorX + 10}
                  y2={35 + i * 12}
                  stroke="#64748b"
                  strokeWidth="1.4"
                />
              ))}
              <text x={mirrorX} y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                সমতল আয়না
              </text>

              {/* Base line */}
              <line x1="20" y1="168" x2="450" y2="168" stroke="#334155" strokeWidth="1.4" />

              {/* Real Object (Candle) on left at objX */}
              <rect x={objX - 6} y="128" width="12" height="40" rx="2" fill="#f59e0b" />
              <path
                d={`M${objX},112 Q${objX + 6},122 ${objX},128 Q${objX - 6},122 ${objX},112 Z`}
                fill="#fde047"
              />
              <text x={objX} y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                বস্তু ({toBanglaDigits(distMeters)} m)
              </text>

              {/* Virtual Image (Candle) behind mirror at imgX */}
              <g opacity="0.68">
                <rect x={imgX - 6} y="128" width="12" height="40" rx="2" fill="#38bdf8" strokeDasharray="3 2" stroke="#bae6fd" />
                <path
                  d={`M${imgX},112 Q${imgX + 6},122 ${imgX},128 Q${imgX - 6},122 ${imgX},112 Z`}
                  fill="#bae6fd"
                />
              </g>
              <text x={imgX} y="184" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                প্রতিবিম্ব ({toBanglaDigits(distMeters)} m)
              </text>

              {/* Human Eye on top-left */}
              <path
                d={`M${eyeX - 18},${eyeY} Q${eyeX},${eyeY - 14} ${eyeX + 18},${eyeY} Q${eyeX},${eyeY + 14} ${eyeX - 18},${eyeY} Z`}
                fill="#ffffff"
                stroke="#94a3b8"
                strokeWidth="1.6"
              />
              <circle cx={eyeX + 4} cy={eyeY} r="5.5" fill="#0284c7" />
              <text x={eyeX} y={eyeY - 18} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">
                চোখ
              </text>

              {/* Normal line at first incidence point to show angle law holds! */}
              <line
                x1={mirrorX - 38}
                y1={hit1Y}
                x2={mirrorX}
                y2={hit1Y}
                stroke="#10b981"
                strokeWidth="1.2"
                strokeDasharray="3 3"
                opacity="0.7"
              />

              {/* Incident rays (Yellow) */}
              <line x1={objX} y1={tipY} x2={mirrorX} y2={hit1Y} stroke="#fde047" strokeWidth="1.6" opacity="0.7" />
              <line x1={objX} y1={tipY} x2={mirrorX} y2={hit2Y} stroke="#fde047" strokeWidth="1.6" opacity="0.7" />

              {/* Reflected rays to Eye (Cyan) */}
              <line x1={mirrorX} y1={hit1Y} x2={eyeX} y2={eye1Y} stroke="#38bdf8" strokeWidth="1.8" opacity="0.85" />
              <line x1={mirrorX} y1={hit2Y} x2={eyeX} y2={eye2Y} stroke="#38bdf8" strokeWidth="1.8" opacity="0.85" />

              {/* Virtual Backward Extensions behind mirror (Dashed) */}
              <line
                x1={mirrorX}
                y1={hit1Y}
                x2={imgX}
                y2={tipY}
                stroke="#7dd3fc"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              <line
                x1={mirrorX}
                y1={hit2Y}
                x2={imgX}
                y2={tipY}
                stroke="#7dd3fc"
                strokeWidth="1.4"
                strokeDasharray="4 4"
                opacity="0.7"
              />

              {/* Animated light pulses */}
              <circle ref={pulse1Ref} cx={objX} cy={tipY} r="4.2" fill="#facc15" />
              <circle ref={pulse2Ref} cx={objX} cy={tipY} r="4.2" fill="#facc15" />

              <text x="235" y="206" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="#94a3b8">
                চোখ যেখানেই সরাও, প্রতিফলনের নিয়ম (∠i = ∠r) মেনেই প্রতিবিম্ব ঠিক {toBanglaDigits(distMeters)} m পেছনে গঠিত হয়!
              </text>
            </svg>
          </div>

          {/* Object & Eye Position Sliders */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
                <span>মোমবাতির দূরত্ব</span>
                <span>{toBanglaDigits(distMeters)} m</span>
              </div>
              <input
                type="range"
                min={65}
                max={155}
                step={5}
                value={objDist}
                onChange={(e) => setObjDist(Number(e.target.value))}
                aria-label="মোমবাতির দূরত্ব পরিবর্তন"
                className="w-full accent-amber-600"
              />
            </div>

            <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 p-3 dark:border-cyan-900/40 dark:bg-cyan-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-cyan-900 dark:text-cyan-200">
                <span>চোখের দূরত্ব (সামনে-পিছনে)</span>
                <span>{toBanglaDigits((eyeDist / 35).toFixed(1))} m</span>
              </div>
              <input
                type="range"
                min={75}
                max={195}
                step={5}
                value={eyeDist}
                onChange={(e) => setEyeDist(Number(e.target.value))}
                aria-label="চোখের অনুভূমিক দূরত্ব পরিবর্তন"
                className="w-full accent-cyan-600"
              />
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900/40 dark:bg-sky-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-sky-900 dark:text-sky-200">
                <span>চোখের উচ্চতা (ওপর-নিচ)</span>
                <span>{eyeY < 55 ? "উঁচু" : eyeY < 82 ? "মাঝারি" : "নিচু"}</span>
              </div>
              <input
                type="range"
                min={36}
                max={104}
                step={2}
                value={eyeY}
                onChange={(e) => setEyeY(Number(e.target.value))}
                aria-label="চোখের উচ্চতা পরিবর্তন"
                className="w-full accent-sky-600"
              />
            </div>
          </div>
        </div>
      )}

      {mode === "fullLength" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            দেয়ালে লাগানো আয়নাটি স্থির! ব্যক্তির উচ্চতা (H) বাড়িয়ে দেখো — আয়নার দৈর্ঘ্য যদি ব্যক্তির উচ্চতার অর্ধেকের (H/২) চেয়ে কম হয়, তবে মাথা বা পায়ের আলো আয়নার বাইরে দেয়ালে গিয়ে ধাক্কা খায় এবং পুরো শরীর দেখা যায় না!
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 470 218"
              className="w-full max-w-2xl"
              role="img"
              aria-label="পূর্ণদৈর্ঘ্য প্রতিবিম্ব দেখার জন্য আয়নার উচ্চতা ব্যক্তির উচ্চতার অর্ধেক হওয়ার প্রমাণ"
            >
              <defs>
                <clipPath id="fl-visible-body-clip">
                  <rect
                    x={flImgX - 24}
                    y={flVisTopY}
                    width="48"
                    height={Math.max(0, flVisBotY - flVisTopY)}
                  />
                </clipPath>
              </defs>

              {/* Floor */}
              <line x1="24" y1={flFootY} x2="446" y2={flFootY} stroke="#475569" strokeWidth="1.6" />

              {/* Full Wall behind mirror (dark slate) */}
              <rect x={mirrorX - 2} y="24" width="4" height={flFootY - 24} fill="#334155" />
              <text x={mirrorX} y="16" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
                দেয়াল ও স্থির আয়না ({toBanglaDigits((mirrorLenCm / 100).toFixed(2))} m)
              </text>

              {/* Fixed Wall Mirror Segment (does NOT grow when person height increases!) */}
              <rect
                x={mirrorX - 3.5}
                y={flMirrorTopY}
                width="7"
                height={flMirrorBottomY - flMirrorTopY}
                rx="2"
                fill="#38bdf8"
                stroke="#bae6fd"
                strokeWidth="1.5"
              />
              <text x={mirrorX - 10} y={flMirrorTopY + 4} textAnchor="end" fontSize="9" fontWeight="700" fill="#7dd3fc">
                আয়নার শীর্ষ
              </text>
              <text x={mirrorX - 10} y={flMirrorBottomY + 4} textAnchor="end" fontSize="9" fontWeight="700" fill="#6ee7b7">
                আয়নার নিচ
              </text>

              {/* Person Standing at flPersonX */}
              <circle cx={flPersonX} cy={flHeadY + 11} r="11" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.6" />
              <circle cx={flPersonX + 4} cy={flEyeY} r="2.2" fill="#0f172a" />
              <line x1={flPersonX} y1={flHeadY + 22} x2={flPersonX} y2={flFootY - 22} stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
              <line x1={flPersonX} y1={flFootY - 22} x2={flPersonX - 7} y2={flFootY} stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
              <line x1={flPersonX} y1={flFootY - 22} x2={flPersonX + 7} y2={flFootY} stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />
              <text x={flPersonX} y={flFootY + 16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">
                ব্যক্তি (H = {toBanglaDigits((personHeightCm / 100).toFixed(2))} m)
              </text>

              {/* Virtual Image Standing at flImgX: faint red cut-off silhouette underneath + bright cyan visible clipped region */}
              <g opacity="0.22">
                <circle cx={flImgX} cy={flHeadY + 11} r="11" fill="#f87171" stroke="#fca5a5" strokeWidth="1.4" strokeDasharray="3 2" />
                <line x1={flImgX} y1={flHeadY + 22} x2={flImgX} y2={flFootY - 22} stroke="#f87171" strokeWidth="4" strokeLinecap="round" />
                <line x1={flImgX} y1={flFootY - 22} x2={flImgX - 7} y2={flFootY} stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
                <line x1={flImgX} y1={flFootY - 22} x2={flImgX + 7} y2={flFootY} stroke="#f87171" strokeWidth="3" strokeLinecap="round" />
              </g>

              {flHasVisibleSpan && (
                <g clipPath="url(#fl-visible-body-clip)" opacity="0.8">
                  <circle cx={flImgX} cy={flHeadY + 11} r="11" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.4" />
                  <line x1={flImgX} y1={flHeadY + 22} x2={flImgX} y2={flFootY - 22} stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
                  <line x1={flImgX} y1={flFootY - 22} x2={flImgX - 7} y2={flFootY} stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                  <line x1={flImgX} y1={flFootY - 22} x2={flImgX + 7} y2={flFootY} stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                </g>
              )}

              {/* Cut-off marker lines on Virtual Image */}
              {!flHeadVisible && flHasVisibleSpan && (
                <>
                  <line x1={flImgX - 18} y1={flVisTopY} x2={flImgX + 18} y2={flVisTopY} stroke="#f87171" strokeWidth="1.4" strokeDasharray="3 2" />
                  <text x={flImgX + 18} y={flHeadY + 12} fontSize="8.5" fontWeight="700" fill="#fca5a5">
                    মাথা কাটা ✗
                  </text>
                </>
              )}
              {!flFootVisible && flHasVisibleSpan && (
                <>
                  <line x1={flImgX - 18} y1={flVisBotY} x2={flImgX + 18} y2={flVisBotY} stroke="#f87171" strokeWidth="1.4" strokeDasharray="3 2" />
                  <text x={flImgX + 18} y={flFootY - 6} fontSize="8.5" fontWeight="700" fill="#fca5a5">
                    পা কাটা ✗
                  </text>
                </>
              )}

              <text x={flImgX} y={flFootY + 16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={flFullBodyVisible ? "#7dd3fc" : "#fca5a5"}>
                {flFullBodyVisible ? "পূর্ণ প্রতিবিম্ব ✓" : "আংশিক প্রতিবিম্ব ✗"}
              </text>

              {/* Top Ray: Head -> M1_req -> Eye (or misses mirror on bare wall!) */}
              {flHeadVisible ? (
                <>
                  <line x1={flPersonX} y1={flHeadY} x2={mirrorX} y2={flM1ReqY} stroke="#fde047" strokeWidth="1.6" opacity="0.72" />
                  <line x1={mirrorX} y1={flM1ReqY} x2={flPersonX} y2={flEyeY} stroke="#38bdf8" strokeWidth="1.7" opacity="0.82" />
                  <line x1={mirrorX} y1={flM1ReqY} x2={flImgX} y2={flHeadY} stroke="#7dd3fc" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.72" />
                </>
              ) : (
                <>
                  <line x1={flPersonX} y1={flHeadY} x2={mirrorX} y2={flM1ReqY} stroke="#f87171" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />
                  <text x={mirrorX} y={flM1ReqY + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill="#ef4444">
                    ✕
                  </text>
                  <text x={mirrorX + 9} y={flM1ReqY + 3} fontSize="8.2" fontWeight="700" fill="#fca5a5">
                    আয়না নেই!
                  </text>
                </>
              )}

              {/* Bottom Ray: Foot -> M2_req -> Eye (or misses mirror on bare wall!) */}
              {flFootVisible ? (
                <>
                  <line x1={flPersonX} y1={flFootY} x2={mirrorX} y2={flM2ReqY} stroke="#fb923c" strokeWidth="1.6" opacity="0.72" />
                  <line x1={mirrorX} y1={flM2ReqY} x2={flPersonX} y2={flEyeY} stroke="#34d399" strokeWidth="1.7" opacity="0.82" />
                  <line x1={mirrorX} y1={flM2ReqY} x2={flImgX} y2={flFootY} stroke="#6ee7b7" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.72" />
                </>
              ) : (
                <>
                  <line x1={flPersonX} y1={flFootY} x2={mirrorX} y2={flM2ReqY} stroke="#f87171" strokeWidth="1.6" strokeDasharray="4 3" opacity="0.85" />
                  <text x={mirrorX} y={flM2ReqY + 4} textAnchor="middle" fontSize="11" fontWeight="900" fill="#ef4444">
                    ✕
                  </text>
                  <text x={mirrorX + 9} y={flM2ReqY + 3} fontSize="8.2" fontWeight="700" fill="#fca5a5">
                    আয়না নেই!
                  </text>
                </>
              )}

              {/* Animated photons */}
              <circle ref={pulse1Ref} cx={flPersonX} cy={flHeadY} r="4" fill="#facc15" />
              <circle ref={pulse2Ref} cx={flPersonX} cy={flFootY} r="4" fill="#fb923c" />

              <text
                x="235"
                y="209"
                textAnchor="middle"
                fontSize="9.8"
                fontWeight="700"
                fill={flFullBodyVisible ? "#34d399" : mirrorLenCm < personHeightCm / 2 ? "#f87171" : "#fbbf24"}
              >
                {flFullBodyVisible
                  ? `✓ সম্পূর্ণ শরীর দেখা যাচ্ছে! (স্থির আয়না ${toBanglaDigits((mirrorLenCm / 100).toFixed(2))} m ≥ প্রয়োজনীয় H/২ = ${toBanglaDigits((personHeightCm / 200).toFixed(2))} m)`
                  : mirrorLenCm < personHeightCm / 2
                  ? `✗ আয়না অর্ধেকের কম (${toBanglaDigits((mirrorLenCm / 100).toFixed(2))} m < H/২ = ${toBanglaDigits((personHeightCm / 200).toFixed(2))} m) — পুরো শরীর দেখা যাচ্ছে না!`
                  : `✗ আয়নার মাপ যথেষ্ট (${toBanglaDigits((mirrorLenCm / 100).toFixed(2))} m ≥ ${toBanglaDigits((personHeightCm / 200).toFixed(2))} m), কিন্তু দেয়ালে উঁচুতে থাকায় পা কাটছে!`}
              </text>
            </svg>
          </div>

          {/* Sliders for Person Height, Fixed Mirror Length & Distance */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-amber-900 dark:text-amber-200">
                <span>ব্যক্তির উচ্চতা (H)</span>
                <span>{toBanglaDigits((personHeightCm / 100).toFixed(2))} m (লাগে {toBanglaDigits((personHeightCm / 200).toFixed(2))} m)</span>
              </div>
              <input
                type="range"
                min={140}
                max={200}
                step={4}
                value={personHeightCm}
                onChange={(e) => setPersonHeightCm(Number(e.target.value))}
                aria-label="ব্যক্তির উচ্চতা পরিবর্তন"
                className="w-full accent-amber-600"
              />
            </div>

            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900/40 dark:bg-sky-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-sky-900 dark:text-sky-200">
                <span>স্থির আয়নার দৈর্ঘ্য</span>
                <span>{toBanglaDigits((mirrorLenCm / 100).toFixed(2))} m</span>
              </div>
              <input
                type="range"
                min={50}
                max={110}
                step={5}
                value={mirrorLenCm}
                onChange={(e) => setMirrorLenCm(Number(e.target.value))}
                aria-label="আয়নার দৈর্ঘ্য পরিবর্তন"
                className="w-full accent-sky-600"
              />
            </div>

            <div className="rounded-xl border border-cyan-200 bg-cyan-50/50 p-3 dark:border-cyan-900/40 dark:bg-cyan-950/20">
              <div className="mb-1 flex justify-between text-xs font-bold text-cyan-900 dark:text-cyan-200">
                <span>আয়না থেকে দূরত্ব</span>
                <span>{toBanglaDigits((personDistPx / 45).toFixed(1))} m</span>
              </div>
              <input
                type="range"
                min={75}
                max={165}
                step={5}
                value={personDistPx}
                onChange={(e) => setPersonDistPx(Number(e.target.value))}
                aria-label="আয়না থেকে ব্যক্তির দূরত্ব পরিবর্তন"
                className="w-full accent-cyan-600"
              />
            </div>
          </div>
        </div>
      )}

      {mode === "lateral" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {lateralView === "letter"
              ? "বস্তুর যে অংশ আয়নার কাছে থাকে, তার প্রতিবিম্বও আয়নার কাছেই তৈরি হয়; আর দূরের অংশ তৈরি হয় দূরে! তাই আয়নায় লেখাটি সামনে-পেছনে (ডান-বামে) উল্টে যায়।"
              : "ওপর-নিচ নয় — আয়না মূলত সামনে-পেছনে উল্টে দেয়! তুমি আয়নার দিকে মুখ করলে প্রতিবিম্বটি তোমার দিকে মুখ করে তাকায় — তাই একই পাশের লাল হাতটি ওর ডান থেকে বাম হয়ে যায়!"}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 470 205" className="w-full max-w-2xl" role="img" aria-label="সমতল দর্পণে প্রতিবিম্বের পার্শ্ব পরিবর্তন">
              {/* Mirror at x=240 */}
              <rect x={mirrorX - 3} y="24" width="6" height="146" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
              <text x={mirrorX} y="16" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                সমতল আয়না
              </text>

              {lateralView === "letter" ? (
                <>
                  {/* Real Letter R facing right */}
                  <text
                    x="135"
                    y="132"
                    textAnchor="middle"
                    fontSize="74"
                    fontWeight="800"
                    fill="#fde047"
                  >
                    R
                  </text>
                  <text x="135" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    আসল অক্ষর (R)
                  </text>

                  {/* Mirrored Letter R behind mirror */}
                  <g transform={`translate(${mirrorX * 2}, 0) scale(-1, 1)`}>
                    <text
                      x="135"
                      y="132"
                      textAnchor="middle"
                      fontSize="74"
                      fontWeight="800"
                      fill="#7dd3fc"
                      opacity="0.82"
                    >
                      R
                    </text>
                  </g>
                  <text x="345" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    আয়নায় উল্টানো প্রতিবিম্ব
                  </text>

                  {/* Near point mapping (belly of R) */}
                  <line x1="156" y1="84" x2="324" y2="84" stroke="#facc15" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.55" />
                  <circle cx="156" cy="84" r="4" fill="#facc15" />
                  <circle cx="324" cy="84" r="4" fill="#38bdf8" />
                  <text x="156" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fde047">
                    কাছের অংশ
                  </text>
                  <text x="324" y="68" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7dd3fc">
                    আয়নার কাছেই!
                  </text>

                  {/* Far point mapping (stem of R) */}
                  <line x1="114" y1="128" x2="366" y2="128" stroke="#fb923c" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.55" />
                  <circle cx="114" cy="128" r="4" fill="#fb923c" />
                  <circle cx="366" cy="128" r="4" fill="#34d399" />
                  <text x="114" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fb923c">
                    দূরের অংশ
                  </text>
                  <text x="366" y="148" textAnchor="middle" fontSize="9" fontWeight="700" fill="#6ee7b7">
                    দূরেই!
                  </text>
                </>
              ) : (
                <>
                  {/* Top-down / side view of person facing mirror (right) vs image facing person (left) */}
                  {/* Real person on left facing right (nose toward mirror) */}
                  <circle cx="140" cy="102" r="22" fill="#fde68a" stroke="#f59e0b" strokeWidth="2" />
                  {/* Nose pointing right (closer to mirror!) */}
                  <polygon points="161,96 172,102 161,108" fill="#f59e0b" />
                  {/* Top-side hand (Red = person's Left or Right depending on facing! Facing right: Top=Left, Bottom=Right) */}
                  <circle cx="148" cy="72" r="7" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
                  <circle cx="148" cy="132" r="7" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.2" />
                  <text x="104" y="75" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#fca5a5">
                    বাম হাত (লাল)
                  </text>
                  <text x="104" y="135" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#93c5fd">
                    ডান হাত (নীল)
                  </text>
                  <text x="140" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fde047">
                    তুমি (মুখ আয়নার দিকে →)
                  </text>

                  {/* Virtual Image facing left (toward real person!) */}
                  <g opacity="0.82">
                    <circle cx="340" cy="102" r="22" fill="#bae6fd" stroke="#38bdf8" strokeWidth="2" />
                    {/* Nose pointing left (closer to mirror!) */}
                    <polygon points="319,96 308,102 319,108" fill="#38bdf8" />
                    {/* Same side hands! Top is still Red, Bottom is still Blue — but since Image faces LEFT, Top=Image's RIGHT hand! */}
                    <circle cx="332" cy="72" r="7" fill="#ef4444" stroke="#ffffff" strokeWidth="1.2" />
                    <circle cx="332" cy="132" r="7" fill="#3b82f6" stroke="#ffffff" strokeWidth="1.2" />
                  </g>
                  <text x="372" y="75" textAnchor="start" fontSize="9.5" fontWeight="700" fill="#fca5a5">
                    প্রতিবিম্বের ডান হাত!
                  </text>
                  <text x="372" y="135" textAnchor="start" fontSize="9.5" fontWeight="700" fill="#93c5fd">
                    প্রতিবিম্বের বাম হাত!
                  </text>
                  <text x="340" y="162" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7dd3fc">
                    প্রতিবিম্ব (← মুখ তোমার দিকে)
                  </text>

                  <line x1="168" y1="74" x2="312" y2="74" stroke="#facc15" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.45" />
                  <line x1="114" y1="132" x2="366" y2="132" stroke="#fb923c" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.45" />
                </>
              )}

              <circle ref={pulse1Ref} cx="156" cy="84" r="4" fill="#facc15" />
              <circle ref={pulse2Ref} cx="114" cy="128" r="4" fill="#fb923c" />

              <text x="235" y="192" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">
                আয়না প্রতিটি বিন্দুকে সমান দূরত্বে রেখে সামনে-পেছনে উল্টে দেয় — একেই বলে পার্শ্ব পরিবর্তন!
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
                  ? "bg-cyan-600 text-white"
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
