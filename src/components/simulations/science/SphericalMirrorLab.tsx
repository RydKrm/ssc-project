"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LabMode = "types" | "terms";
type MirrorType = "concave" | "convex";
type TermId = "all" | "pole" | "center" | "radius" | "axes" | "focus" | "aperture";

const MODE_META: Record<LabMode, { badge: string; title: string }> = {
  types: {
    badge: "GSAP অ্যানিমেশন · গোলীয় দর্পণের প্রকারভেদ",
    title: "কাচের গোলক থেকে অবতল ও উত্তল দর্পণ এবং আলো ফেরানোর ধরন",
  },
  terms: {
    badge: "GSAP অ্যানিমেশন · গোলীয় দর্পণের রাশিমালা",
    title: "মেরু (P), বক্রতার কেন্দ্র (C), ফোকাস (F), প্রধান অক্ষ ও উন্মেষ",
  },
};

const TERM_BUTTONS: { id: TermId; label: string }[] = [
  { id: "all", label: "সব একসাথে" },
  { id: "pole", label: "মেরু (P)" },
  { id: "center", label: "বক্রতার কেন্দ্র (C)" },
  { id: "radius", label: "ব্যাসার্ধ (R)" },
  { id: "axes", label: "প্রধান ও গৌণ অক্ষ" },
  { id: "focus", label: "ফোকাস (F) ও f" },
  { id: "aperture", label: "উন্মেষ (M₁M₂)" },
];

const TERM_NOTES: Record<TermId, string> = {
  all: "সমান্তরাল আলোকরশ্মি দর্পণে প্রতিফলিত হয়ে ফোকাস (F)-এ মিলিত হয় (অবতল) বা ফোকাস থেকে ছড়িয়ে আসছে মনে হয় (উত্তল)। নিচের যেকোনো রাশিতে ক্লিক করে আলাদাভাবে দেখে নাও!",
  pole: "মেরু (P): গোলীয় দর্পণের প্রতিফলক পৃষ্ঠের ঠিক মধ্যবিন্দুই হলো মেরু। সব দূরত্ব এই মেরু থেকেই মাপা হয়।",
  center: "বক্রতার কেন্দ্র (C): দর্পণটি যে ফাঁপা গোলকের অংশ, তার কেন্দ্রই বক্রতার কেন্দ্র। অবতল দর্পণে C সামনে এবং উত্তল দর্পণে C পেছনে থাকে।",
  radius: "বক্রতার ব্যাসার্ধ (R): মেরু (P) থেকে বক্রতার কেন্দ্র (C) পর্যন্ত দূরত্ব। দর্পণের ওপর C থেকে টানা যেকোনো সরলরেখাই দর্পণের অভিলম্ব!",
  axes: "প্রধান অক্ষ (P ও C যুক্তকারী সরলরেখা) এবং গৌণ অক্ষ (P ছাড়া দর্পণের অন্য কোনো বিন্দু ও C যুক্তকারী সরলরেখা)।",
  focus: "প্রধান ফোকাস (F) ও ফোকাস দূরত্ব (f): প্রধান অক্ষের সমান্তরাল রশ্মি প্রতিফলনের পর F বিন্দুতে মিলিত হয় বা সেখান থেকে আসছে মনে হয়। সবসময় f = R / ২!",
  aperture: "উন্মেষ বা দ্বার (M₁M₂): দর্পণের প্রতিফলক অংশের দুই প্রান্তের সরাসরি প্রস্থ বা ব্যাস।",
};

function buildArcPath(cx: number, cy: number, r: number, startAngle: number, endAngle: number, steps = 28): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function buildHatchMarks(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  side: "outer" | "inner",
  count = 13
): { x1: number; y1: number; x2: number; y2: number }[] {
  const marks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const dir = side === "outer" ? 1 : -1;
  for (let i = 0; i < count; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / (count - 1);
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    const x2 = x1 + dir * 7 * Math.cos(a + 0.45);
    const y2 = y1 + dir * 7 * Math.sin(a + 0.45);
    marks.push({ x1, y1, x2, y2 });
  }
  return marks;
}

export function SphericalMirrorLab({ mode = "types" }: { mode?: LabMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [typesView, setTypesView] = useState<"compare" | "slice">("compare");
  const [sliceMirror, setSliceMirror] = useState<MirrorType>("concave");
  const [mirrorType, setMirrorType] = useState<MirrorType>("concave");
  const [activeTerm, setActiveTerm] = useState<TermId>("all");
  const [radiusPx, setRadiusPx] = useState<number>(130); // 100..160 px -> 20..32 cm
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const meta = MODE_META[mode];

  // Geometry for mode === "terms"
  const termsCy = 115;
  const isConcave = mirrorType === "concave";
  const poleX = isConcave ? 368 : 186;
  const centerX = isConcave ? poleX - radiusPx : poleX + radiusPx;
  const focusX = isConcave ? poleX - radiusPx / 2 : poleX + radiusPx / 2;
  const halfHeight = 62;
  const halfAngle = Math.asin(Math.min(0.62, halfHeight / radiusPx));
  const arcStart = isConcave ? -halfAngle : Math.PI - halfAngle;
  const arcEnd = isConcave ? halfAngle : Math.PI + halfAngle;
  const mirrorArcD = buildArcPath(centerX, termsCy, radiusPx, arcStart, arcEnd);
  const m1x = centerX + radiusPx * Math.cos(arcStart);
  const m1y = termsCy + radiusPx * Math.sin(arcStart);
  const m2x = centerX + radiusPx * Math.cos(arcEnd);
  const m2y = termsCy + radiusPx * Math.sin(arcEnd);

  const rayOffsets = [-38, -19, 19, 38];
  const termsRays = rayOffsets.map((dy) => {
    const ry = termsCy + dy;
    const dxOnCircle = Math.sqrt(Math.max(0, radiusPx * radiusPx - dy * dy));
    const hitX = isConcave ? centerX + dxOnCircle : centerX - dxOnCircle;
    if (isConcave) {
      // Goes through focus (focusX, termsCy) and slightly beyond
      const vx = focusX - hitX;
      const vy = termsCy - ry;
      const extX = hitX + vx * 1.38;
      const extY = ry + vy * 1.38;
      return { startX: 44, hitX, ry, endX: extX, endY: extY, focusX, focusY: termsCy };
    }
    // Convex: virtual extension from (focusX, termsCy) -> (hitX, ry) outward to left
    const vx = hitX - focusX;
    const vy = ry - termsCy;
    const kX = (hitX - 34) / Math.max(1, -vx);
    const kY = vy < 0 ? (ry - 22) / (-vy) : (208 - ry) / Math.max(1, vy);
    const k = Math.min(kX, kY, 1.35);
    const extX = hitX + vx * k;
    const extY = ry + vy * k;
    return { startX: 34, hitX, ry, endX: extX, endY: extY, focusX, focusY: termsCy };
  });

  // Geometry for mode === "types" (side-by-side compare view)
  const cmpCy = 108;
  const cmpR = 76;
  const cmpHalfA = 0.62;
  // Left box: Concave (poleX=192, centerX=116, focusX=154)
  const lcPoleX = 192;
  const lcCx = lcPoleX - cmpR;
  const lcFx = lcPoleX - cmpR / 2;
  const lcArcD = buildArcPath(lcCx, cmpCy, cmpR, -cmpHalfA, cmpHalfA);
  // Right box: Convex (poleX=334, centerX=410, focusX=372)
  const rcPoleX = 334;
  const rcCx = rcPoleX + cmpR;
  const rcFx = rcPoleX + cmpR / 2;
  const rcArcD = buildArcPath(rcCx, cmpCy, cmpR, Math.PI - cmpHalfA, Math.PI + cmpHalfA);

  const cmpOffsets = [-28, -14, 14, 28];

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (mode === "types") {
          if (typesView === "compare") {
            const concPhotons = gsap.utils.toArray<SVGCircleElement>(".cmp-conc-photon");
            concPhotons.forEach((el, idx) => {
              const dy = cmpOffsets[idx % cmpOffsets.length];
              const ry = cmpCy + dy;
              const hitX = lcCx + Math.sqrt(cmpR * cmpR - dy * dy);
              const vx = lcFx - hitX;
              const vy = cmpCy - ry;
              const endX = hitX + vx * 1.4;
              const endY = ry + vy * 1.4;
              const p = (t * 0.45 + (idx % 2) * 0.08) % 1;
              if (p < 0.5) {
                const q = p / 0.5;
                el.setAttribute("cx", (26 + (hitX - 26) * q).toFixed(1));
                el.setAttribute("cy", ry.toFixed(1));
                el.setAttribute("fill", "#facc15");
                el.setAttribute("opacity", (q < 0.1 ? q / 0.1 : 1).toFixed(2));
              } else {
                const q = (p - 0.5) / 0.5;
                el.setAttribute("cx", (hitX + (endX - hitX) * q).toFixed(1));
                el.setAttribute("cy", (ry + (endY - ry) * q).toFixed(1));
                el.setAttribute("fill", "#38bdf8");
                el.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
              }
            });

            const convPhotons = gsap.utils.toArray<SVGCircleElement>(".cmp-conv-photon");
            convPhotons.forEach((el, idx) => {
              const dy = cmpOffsets[idx % cmpOffsets.length];
              const ry = cmpCy + dy;
              const hitX = rcCx - Math.sqrt(cmpR * cmpR - dy * dy);
              const vx = hitX - rcFx;
              const vy = ry - cmpCy;
              const k = Math.min((hitX - 262) / Math.max(1, -vx), 1.35);
              const endX = hitX + vx * k;
              const endY = ry + vy * k;
              const p = (t * 0.45 + (idx % 2) * 0.08) % 1;
              if (p < 0.5) {
                const q = p / 0.5;
                el.setAttribute("cx", (262 + (hitX - 262) * q).toFixed(1));
                el.setAttribute("cy", ry.toFixed(1));
                el.setAttribute("fill", "#facc15");
                el.setAttribute("opacity", (q < 0.1 ? q / 0.1 : 1).toFixed(2));
              } else {
                const q = (p - 0.5) / 0.5;
                el.setAttribute("cx", (hitX + (endX - hitX) * q).toFixed(1));
                el.setAttribute("cy", (ry + (endY - ry) * q).toFixed(1));
                el.setAttribute("fill", "#34d399");
                el.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
              }
            });
          } else {
            // Slice view photons hitting the cut spherical cap
            const slicePhotons = gsap.utils.toArray<SVGCircleElement>(".slice-photon");
            const sCy = 104;
            const sR = 72;
            const sCx = 235;
            const sFx = sliceMirror === "concave" ? sCx + sR / 2 : sCx - sR / 2;
            slicePhotons.forEach((el, idx) => {
              const dy = cmpOffsets[idx % cmpOffsets.length];
              const ry = sCy + dy;
              const hitX =
                sliceMirror === "concave"
                  ? sCx + Math.sqrt(sR * sR - dy * dy)
                  : sCx - Math.sqrt(sR * sR - dy * dy);
              const p = (t * 0.45 + (idx % 2) * 0.08) % 1;
              if (sliceMirror === "concave") {
                const startX = 60;
                const vx = sFx - hitX;
                const vy = sCy - ry;
                const endX = hitX + vx * 1.4;
                const endY = ry + vy * 1.4;
                if (p < 0.5) {
                  const q = p / 0.5;
                  el.setAttribute("cx", (startX + (hitX - startX) * q).toFixed(1));
                  el.setAttribute("cy", ry.toFixed(1));
                  el.setAttribute("fill", "#facc15");
                } else {
                  const q = (p - 0.5) / 0.5;
                  el.setAttribute("cx", (hitX + (endX - hitX) * q).toFixed(1));
                  el.setAttribute("cy", (ry + (endY - ry) * q).toFixed(1));
                  el.setAttribute("fill", "#38bdf8");
                }
              } else {
                const startX = 36;
                const vx = hitX - sFx;
                const vy = ry - sCy;
                const k = Math.min((hitX - startX) / Math.max(1, -vx), 1.35);
                const endX = hitX + vx * k;
                const endY = ry + vy * k;
                if (p < 0.5) {
                  const q = p / 0.5;
                  el.setAttribute("cx", (startX + (hitX - startX) * q).toFixed(1));
                  el.setAttribute("cy", ry.toFixed(1));
                  el.setAttribute("fill", "#facc15");
                } else {
                  const q = (p - 0.5) / 0.5;
                  el.setAttribute("cx", (hitX + (endX - hitX) * q).toFixed(1));
                  el.setAttribute("cy", (ry + (endY - ry) * q).toFixed(1));
                  el.setAttribute("fill", "#34d399");
                }
              }
              el.setAttribute("opacity", (p > 0.9 ? (1 - p) / 0.1 : 1).toFixed(2));
            });
          }
        } else {
          // mode === "terms"
          const termPhotons = gsap.utils.toArray<SVGCircleElement>(".terms-photon");
          termPhotons.forEach((el, idx) => {
            const ray = termsRays[idx % termsRays.length];
            const p = (t * 0.44 + (idx % 2) * 0.08) % 1;
            if (p < 0.5) {
              const q = p / 0.5;
              el.setAttribute("cx", (ray.startX + (ray.hitX - ray.startX) * q).toFixed(1));
              el.setAttribute("cy", ray.ry.toFixed(1));
              el.setAttribute("fill", "#facc15");
              el.setAttribute("opacity", (q < 0.1 ? q / 0.1 : 1).toFixed(2));
            } else {
              const q = (p - 0.5) / 0.5;
              el.setAttribute("cx", (ray.hitX + (ray.endX - ray.hitX) * q).toFixed(1));
              el.setAttribute("cy", (ray.ry + (ray.endY - ray.ry) * q).toFixed(1));
              el.setAttribute("fill", isConcave ? "#38bdf8" : "#34d399");
              el.setAttribute("opacity", (q > 0.85 ? (1 - q) / 0.15 : 1).toFixed(2));
            }
          });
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
      dependencies: [mode, typesView, sliceMirror, mirrorType, radiusPx, isConcave, poleX, centerX, focusX],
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

  const isHighlighted = (term: TermId) => activeTerm === "all" || activeTerm === term;
  const radiusCm = Math.round(radiusPx / 5);
  const focusCm = (radiusCm / 2).toFixed(1);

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

        {mode === "types" && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTypesView("compare")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                typesView === "compare"
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              অবতল বনাম উত্তল
            </button>
            <button
              type="button"
              onClick={() => setTypesView("slice")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                typesView === "slice"
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              গোলক কেটে তৈরি
            </button>
          </div>
        )}

        {mode === "terms" && (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setMirrorType("concave")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                mirrorType === "concave"
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              অবতল দর্পণ
            </button>
            <button
              type="button"
              onClick={() => setMirrorType("convex")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                mirrorType === "convex"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              উত্তল দর্পণ
            </button>
          </div>
        )}
      </div>

      {mode === "types" && (
        <div className="space-y-3">
          {typesView === "slice" && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-950 dark:bg-amber-950/30 dark:text-amber-200">
              <span>
                একটি ফাঁপা কাচের গোলকের এক অংশ কেটে কোন পৃষ্ঠে রুপালি প্রলেপ দিচ্ছ, তার ওপর নির্ভর করে এটি অবতল নাকি উত্তল দর্পণ হবে:
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setSliceMirror("concave")}
                  className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                    sliceMirror === "concave"
                      ? "bg-cyan-600 text-white"
                      : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  বাইরে প্রলেপ → অবতল
                </button>
                <button
                  type="button"
                  onClick={() => setSliceMirror("convex")}
                  className={`rounded-md px-2.5 py-1 text-xs font-bold transition ${
                    sliceMirror === "convex"
                      ? "bg-emerald-600 text-white"
                      : "bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  ভেতরে প্রলেপ → উত্তল
                </button>
              </div>
            </div>
          )}

          {typesView === "compare" && (
            <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
              একই সমান্তরাল আলোর রশ্মি অবতল দর্পণে এক বিন্দুতে জড়ো (অভিসারী) হয়, আর উত্তল দর্পণে চারদিকে ছড়িয়ে পড়ে (অপসারী)!
            </p>
          )}

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            {typesView === "compare" ? (
              <svg viewBox="0 0 500 212" className="w-full max-w-2xl" role="img" aria-label="অবতল ও উত্তল দর্পণে আলোর প্রতিফলন তুলনা">
                {/* Divider */}
                <line x1="250" y1="14" x2="250" y2="198" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 4" />

                {/* LEFT: Concave Mirror */}
                <text x="125" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#38bdf8">
                  অবতল দর্পণ (অভিসারী)
                </text>
                <line x1="22" y1={cmpCy} x2="224" y2={cmpCy} stroke="#334155" strokeWidth="1.2" strokeDasharray="4 3" />
                <path d={lcArcD} fill="none" stroke="#bae6fd" strokeWidth="4.5" strokeLinecap="round" />
                {buildHatchMarks(lcCx, cmpCy, cmpR, -cmpHalfA, cmpHalfA, "outer", 11).map((m, i) => (
                  <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.3" opacity="0.85" />
                ))}
                {/* Concave rays */}
                {cmpOffsets.map((dy, i) => {
                  const ry = cmpCy + dy;
                  const hitX = lcCx + Math.sqrt(cmpR * cmpR - dy * dy);
                  const vx = lcFx - hitX;
                  const vy = cmpCy - ry;
                  return (
                    <g key={i}>
                      <line x1="26" y1={ry} x2={hitX} y2={ry} stroke="#fde047" strokeWidth="1.4" opacity="0.5" />
                      <line x1={hitX} y1={ry} x2={hitX + vx * 1.4} y2={ry + vy * 1.4} stroke="#38bdf8" strokeWidth="1.5" opacity="0.65" />
                    </g>
                  );
                })}
                <circle cx={lcFx} cy={cmpCy} r="3.5" fill="#f43f5e" />
                <text x={lcFx} y={cmpCy + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fda4af">
                  F (মিলিত হয়)
                </text>
                {cmpOffsets.map((_, i) => (
                  <circle key={i} className="cmp-conc-photon" cx="26" cy={cmpCy} r="3.6" fill="#facc15" />
                ))}
                <text x="125" y="198" textAnchor="middle" fontSize="9" fontWeight="600" fill="#94a3b8">
                  ভেতরের বাঁকা পৃষ্ঠ প্রতিফলক · বাইরে প্রলেপ
                </text>

                {/* RIGHT: Convex Mirror */}
                <text x="375" y="20" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#34d399">
                  উত্তল দর্পণ (অপসারী)
                </text>
                <line x1="260" y1={cmpCy} x2="478" y2={cmpCy} stroke="#334155" strokeWidth="1.2" strokeDasharray="4 3" />
                <path d={rcArcD} fill="none" stroke="#a7f3d0" strokeWidth="4.5" strokeLinecap="round" />
                {buildHatchMarks(rcCx, cmpCy, cmpR, Math.PI - cmpHalfA, Math.PI + cmpHalfA, "inner", 11).map((m, i) => (
                  <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.3" opacity="0.85" />
                ))}
                {/* Convex rays */}
                {cmpOffsets.map((dy, i) => {
                  const ry = cmpCy + dy;
                  const hitX = rcCx - Math.sqrt(cmpR * cmpR - dy * dy);
                  const vx = hitX - rcFx;
                  const vy = ry - cmpCy;
                  const k = Math.min((hitX - 262) / Math.max(1, -vx), 1.35);
                  return (
                    <g key={i}>
                      <line x1="262" y1={ry} x2={hitX} y2={ry} stroke="#fde047" strokeWidth="1.4" opacity="0.5" />
                      <line x1={hitX} y1={ry} x2={hitX + vx * k} y2={ry + vy * k} stroke="#34d399" strokeWidth="1.5" opacity="0.68" />
                      <line x1={hitX} y1={ry} x2={rcFx} y2={cmpCy} stroke="#6ee7b7" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.55" />
                    </g>
                  );
                })}
                <circle cx={rcFx} cy={cmpCy} r="3.5" fill="#f43f5e" />
                <text x={rcFx + 6} y={cmpCy + 14} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fda4af">
                  F (ছড়িয়ে পড়ে)
                </text>
                {cmpOffsets.map((_, i) => (
                  <circle key={i} className="cmp-conv-photon" cx="262" cy={cmpCy} r="3.6" fill="#facc15" />
                ))}
                <text x="375" y="198" textAnchor="middle" fontSize="9" fontWeight="600" fill="#94a3b8">
                  বাইরের ফোলা পৃষ্ঠ প্রতিফলক · ভেতরে প্রলেপ
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 470 212" className="w-full max-w-2xl" role="img" aria-label="ফাঁপা কাচের গোলক কেটে অবতল ও উত্তল দর্পণ তৈরি">
                {/* Full dashed hollow glass sphere */}
                <circle cx="235" cy="104" r="72" fill="#0f172a" stroke="#475569" strokeWidth="1.6" strokeDasharray="5 4" />
                <circle cx="235" cy="104" r="3.2" fill="#cbd5e1" />
                <text x="235" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#94a3b8">
                  গোলকের কেন্দ্র (C)
                </text>
                <text x="235" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e2e8f0">
                  {sliceMirror === "concave"
                    ? "গোলকের ডান অংশ কেটে বাইরে প্রলেপ → অবতল দর্পণ"
                    : "গোলকের বাম অংশ কেটে ভেতরে প্রলেপ → উত্তল দর্পণ"}
                </text>

                {sliceMirror === "concave" ? (
                  <>
                    <path d={buildArcPath(235, 104, 72, -0.66, 0.66)} fill="none" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
                    {buildHatchMarks(235, 104, 72, -0.66, 0.66, "outer", 12).map((m, i) => (
                      <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.5" />
                    ))}
                    <text x="326" y="106" fontSize="9" fontWeight="700" fill="#fca5a5">
                      বাইরে প্রলেপ
                    </text>
                    {cmpOffsets.map((dy, i) => {
                      const ry = 104 + dy;
                      const hitX = 235 + Math.sqrt(72 * 72 - dy * dy);
                      const fx = 235 + 36;
                      return (
                        <g key={i}>
                          <line x1="60" y1={ry} x2={hitX} y2={ry} stroke="#fde047" strokeWidth="1.3" opacity="0.45" />
                          <line x1={hitX} y1={ry} x2={hitX + (fx - hitX) * 1.4} y2={ry + (104 - ry) * 1.4} stroke="#38bdf8" strokeWidth="1.4" opacity="0.65" />
                        </g>
                      );
                    })}
                  </>
                ) : (
                  <>
                    <path d={buildArcPath(235, 104, 72, Math.PI - 0.66, Math.PI + 0.66)} fill="none" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
                    {buildHatchMarks(235, 104, 72, Math.PI - 0.66, Math.PI + 0.66, "inner", 12).map((m, i) => (
                      <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.5" />
                    ))}
                    <text x="192" y="120" fontSize="9" fontWeight="700" fill="#fca5a5">
                      ভেতরে প্রলেপ
                    </text>
                    {cmpOffsets.map((dy, i) => {
                      const ry = 104 + dy;
                      const hitX = 235 - Math.sqrt(72 * 72 - dy * dy);
                      const fx = 235 - 36;
                      const vx = hitX - fx;
                      const vy = ry - 104;
                      const k = Math.min((hitX - 36) / Math.max(1, -vx), 1.35);
                      return (
                        <g key={i}>
                          <line x1="36" y1={ry} x2={hitX} y2={ry} stroke="#fde047" strokeWidth="1.3" opacity="0.45" />
                          <line x1={hitX} y1={ry} x2={hitX + vx * k} y2={ry + vy * k} stroke="#34d399" strokeWidth="1.4" opacity="0.65" />
                          <line x1={hitX} y1={ry} x2={fx} y2={104} stroke="#6ee7b7" strokeWidth="1.1" strokeDasharray="3 3" opacity="0.5" />
                        </g>
                      );
                    })}
                  </>
                )}

                {cmpOffsets.map((_, i) => (
                  <circle key={i} className="slice-photon" cx="40" cy="104" r="3.6" fill="#facc15" />
                ))}

                <text x="235" y="198" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
                  দর্পণটি আসলেই একটি বড় ফাঁপা গোলকের ছোট একটি কাটা অংশ!
                </text>
              </svg>
            )}
          </div>
        </div>
      )}

      {mode === "terms" && (
        <div className="space-y-3">
          {/* Interactive Term Filter Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {TERM_BUTTONS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveTerm(btn.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  activeTerm === btn.id
                    ? "bg-amber-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {TERM_NOTES[activeTerm]}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 500 236" className="w-full max-w-2xl" role="img" aria-label="গোলীয় দর্পণের বিভিন্ন রাশি: মেরু, বক্রতার কেন্দ্র, ব্যাসার্ধ, প্রধান অক্ষ, ফোকাস ও উন্মেষ">
              {/* Principal Axis */}
              <line
                x1="20"
                y1={termsCy}
                x2="480"
                y2={termsCy}
                stroke={isHighlighted("axes") ? "#94a3b8" : "#334155"}
                strokeWidth={activeTerm === "axes" ? 2.4 : 1.5}
                strokeDasharray="6 4"
              />
              {isHighlighted("axes") && (
                <text
                  x={isConcave ? "70" : "430"}
                  y={termsCy - 8}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill={activeTerm === "axes" ? "#fde047" : "#94a3b8"}
                >
                  প্রধান অক্ষ
                </text>
              )}

              {/* Secondary Axis (through C and upper mirror point) */}
              {isHighlighted("axes") && (
                <>
                  {(() => {
                    const secAngle = isConcave ? -0.44 : Math.PI + 0.44;
                    const bx = centerX + radiusPx * Math.cos(secAngle);
                    const by = termsCy + radiusPx * Math.sin(secAngle);
                    const dx = bx - centerX;
                    const dy = by - termsCy;
                    return (
                      <>
                        <line
                          x1={centerX - dx * 0.45}
                          y1={termsCy - dy * 0.45}
                          x2={bx + dx * 0.35}
                          y2={by + dy * 0.35}
                          stroke="#c084fc"
                          strokeWidth={activeTerm === "axes" ? 2.1 : 1.3}
                          strokeDasharray="4 4"
                          opacity={activeTerm === "axes" ? 1 : 0.75}
                        />
                        <text
                          x={bx + dx * 0.2}
                          y={by + dy * 0.2 - 7}
                          fontSize="8.8"
                          fontWeight="700"
                          fill="#d8b4fe"
                        >
                          গৌণ অক্ষ
                        </text>
                      </>
                    );
                  })()}
                </>
              )}

              {/* Spherical Mirror Arc + Silvering Hatching */}
              <path
                d={mirrorArcD}
                fill="none"
                stroke={isConcave ? "#bae6fd" : "#a7f3d0"}
                strokeWidth="5"
                strokeLinecap="round"
              />
              {buildHatchMarks(centerX, termsCy, radiusPx, arcStart, arcEnd, isConcave ? "outer" : "inner", 15).map((m, i) => (
                <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.4" opacity="0.85" />
              ))}

              {/* Aperture (M1M2) */}
              <line
                x1={m1x}
                y1={m1y}
                x2={m2x}
                y2={m2y}
                stroke={activeTerm === "aperture" ? "#f472b6" : "#475569"}
                strokeWidth={activeTerm === "aperture" ? 2.4 : 1.2}
                strokeDasharray="3 3"
                opacity={isHighlighted("aperture") ? 0.9 : 0.25}
              />
              {isHighlighted("aperture") && (
                <>
                  <circle cx={m1x} cy={m1y} r="3" fill="#f472b6" />
                  <circle cx={m2x} cy={m2y} r="3" fill="#f472b6" />
                  <text x={m1x + 8} y={m1y - 4} fontSize="9.5" fontWeight="700" fill="#f9a8d4">
                    M₁
                  </text>
                  <text x={m2x + 8} y={m2y + 10} fontSize="9.5" fontWeight="700" fill="#f9a8d4">
                    M₂ (উন্মেষ)
                  </text>
                </>
              )}

              {/* Radius of Curvature R & Focal Length f dimension brackets at bottom */}
              {isHighlighted("radius") && (
                <g>
                  <line x1={centerX} y1={termsCy} x2={centerX} y2="195" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                  <line x1={poleX} y1={termsCy} x2={poleX} y2="195" stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                  <line x1={centerX} y1="191" x2={poleX} y2="191" stroke="#fbbf24" strokeWidth="2" />
                  <text
                    x={(centerX + poleX) / 2}
                    y="204"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="#fde047"
                  >
                    বক্রতার ব্যাসার্ধ (R) = {toBanglaDigits(radiusCm)} cm
                  </text>
                </g>
              )}

              {isHighlighted("focus") && (
                <g>
                  <line x1={focusX} y1={termsCy} x2={focusX} y2="173" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
                  <line x1={poleX} y1={termsCy} x2={poleX} y2="173" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
                  <line x1={focusX} y1="168" x2={poleX} y2="168" stroke="#38bdf8" strokeWidth="2" />
                  <text
                    x={(focusX + poleX) / 2}
                    y="163"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="#7dd3fc"
                  >
                    f = R/২ = {toBanglaDigits(focusCm)} cm
                  </text>
                </g>
              )}

              {/* Parallel Incident & Reflected Rays */}
              {termsRays.map((ray, i) => (
                <g key={i} opacity={activeTerm === "all" || activeTerm === "focus" ? 1 : 0.35}>
                  <line x1={ray.startX} y1={ray.ry} x2={ray.hitX} y2={ray.ry} stroke="#fde047" strokeWidth="1.5" opacity="0.6" />
                  <line
                    x1={ray.hitX}
                    y1={ray.ry}
                    x2={ray.endX}
                    y2={ray.endY}
                    stroke={isConcave ? "#38bdf8" : "#34d399"}
                    strokeWidth="1.6"
                    opacity="0.72"
                  />
                  {!isConcave && (
                    <line
                      x1={ray.hitX}
                      y1={ray.ry}
                      x2={focusX}
                      y2={termsCy}
                      stroke="#6ee7b7"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      opacity="0.65"
                    />
                  )}
                </g>
              ))}

              {/* Key Points: C, F, P */}
              <g opacity={isHighlighted("center") || isHighlighted("radius") ? 1 : 0.35}>
                <circle cx={centerX} cy={termsCy} r={activeTerm === "center" ? 5.5 : 4} fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.2" />
                <text x={centerX} y={termsCy + 16} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fde047">
                  C
                </text>
                {activeTerm === "center" && (
                  <text x={centerX} y={termsCy - 12} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fde047">
                    বক্রতার কেন্দ্র
                  </text>
                )}
              </g>

              <g opacity={isHighlighted("focus") ? 1 : 0.35}>
                <circle cx={focusX} cy={termsCy} r={activeTerm === "focus" ? 5.5 : 4} fill="#f43f5e" stroke="#ffe4e6" strokeWidth="1.2" />
                <text x={focusX} y={termsCy + 16} textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fda4af">
                  F
                </text>
                {activeTerm === "focus" && (
                  <text x={focusX} y={termsCy - 12} textAnchor="middle" fontSize="9" fontWeight="700" fill="#fda4af">
                    প্রধান ফোকাস
                  </text>
                )}
              </g>

              <g opacity={isHighlighted("pole") || isHighlighted("radius") || isHighlighted("focus") ? 1 : 0.35}>
                <circle cx={poleX} cy={termsCy} r={activeTerm === "pole" ? 5.5 : 4} fill="#22d3ee" stroke="#ecfeff" strokeWidth="1.2" />
                <text
                  x={isConcave ? poleX + 12 : poleX - 12}
                  y={termsCy + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="800"
                  fill="#67e8f9"
                >
                  P
                </text>
                {activeTerm === "pole" && (
                  <text x={poleX} y={termsCy - 12} textAnchor="middle" fontSize="9" fontWeight="700" fill="#67e8f9">
                    মেরু
                  </text>
                )}
              </g>

              {/* Animated Photons */}
              {termsRays.map((_, i) => (
                <circle key={i} className="terms-photon" cx="40" cy={termsCy} r="3.8" fill="#facc15" />
              ))}

              <text x="250" y="224" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
                {isConcave
                  ? `অবতল দর্পণ: C ও F দর্পণের সামনে (বাস্তব ফোকাস) · f = R / ২ = ${toBanglaDigits(focusCm)} cm`
                  : `উত্তল দর্পণ: C ও F দর্পণের পেছনে (অবাস্তব ফোকাস) · f = R / ২ = ${toBanglaDigits(focusCm)} cm`}
              </text>
            </svg>
          </div>

          {/* Radius Slider (proves f = R/2 live!) */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
            <div className="mb-1 flex flex-wrap justify-between gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
              <span>বক্রতার ব্যাসার্ধ (R) পরিবর্তন করে দেখো</span>
              <span>
                R = {toBanglaDigits(radiusCm)} cm → ফোকাস দূরত্ব f = R/২ = {toBanglaDigits(focusCm)} cm
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={160}
              step={5}
              value={radiusPx}
              onChange={(e) => setRadiusPx(Number(e.target.value))}
              aria-label="বক্রতার ব্যাসার্ধ পরিবর্তন"
              className="w-full accent-amber-600"
            />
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
