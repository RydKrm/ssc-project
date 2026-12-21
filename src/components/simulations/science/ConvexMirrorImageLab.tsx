"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LabMode = "rays" | "image" | "fieldOfView";
type RayRule = "all" | "parallel" | "center" | "focus";
type ObjectPosMode = "finite" | "infinity";

const MODE_META: Record<LabMode, { badge: string; title: string }> = {
  rays: {
    badge: "GSAP অ্যানিমেশন · উত্তল দর্পণের রশ্মি-নিয়ম",
    title: "উত্তল দর্পণে প্রতিবিম্ব আঁকার ৩টি প্রধান আলোকরশ্মির নিয়ম",
  },
  image: {
    badge: "GSAP অ্যানিমেশন · উত্তল দর্পণে প্রতিবিম্ব গঠন",
    title: "বস্তু যেকোনো অবস্থানে রাখলে প্রতিবিম্ব কোথায় ও কেমন হয়?",
  },
  fieldOfView: {
    badge: "GSAP অ্যানিমেশন · দৃষ্টিক্ষেত্র (Field of View)",
    title: "সমতল বনাম উত্তল দর্পণ: গাড়ির সাইড মিররে উত্তল আয়না কেন সেরা?",
  },
};

const RULE_BUTTONS: { id: RayRule; label: string }[] = [
  { id: "all", label: "সবগুলো একসাথে" },
  { id: "parallel", label: "নিয়ম ১: সমান্তরাল রশ্মি" },
  { id: "center", label: "নিয়ম ২: C-মুখী রশ্মি" },
  { id: "focus", label: "নিয়ম ৩: F-মুখী রশ্মি" },
];

const RULE_NOTES: Record<RayRule, string> = {
  all: "তিনটি নিয়মের যেকোনো দুটি রশ্মির পেছনে বাড়ানো ডটেড রেখা যে বিন্দুতে মেলে, ঠিক সেখানেই সোজা ও ছোট অবাস্তব প্রতিবিম্ব গঠিত হয়!",
  parallel: "নিয়ম ১: প্রধান অক্ষের সমান্তরাল রশ্মি উত্তল দর্পণে প্রতিফলিত হয়ে এমনভাবে ছড়িয়ে যায় যেন পেছনের প্রধান ফোকাস (F) থেকে আসছে!",
  center: "নিয়ম ২: বক্রতার কেন্দ্র (C)-এর দিকে আসা রশ্মি দর্পণে লম্বভাবে পড়ে এবং ঠিক একই পথে সোজা পেছনে ফিরে যায়!",
  focus: "নিয়ম ৩: পেছনের প্রধান ফোকাস (F)-এর দিকে আসা রশ্মি প্রতিফলনের পর প্রধান অক্ষের সমান্তরাল হয়ে ফিরে যায়!",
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

function buildInnerHatch(cx: number, cy: number, r: number, startAngle: number, endAngle: number, count = 13) {
  const marks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < count; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / (count - 1);
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    const x2 = x1 - 7 * Math.cos(a + 0.45);
    const y2 = y1 - 7 * Math.sin(a + 0.45);
    marks.push({ x1, y1, x2, y2 });
  }
  return marks;
}

function intersectRayWithLeftCircle(
  x0: number,
  y0: number,
  tx: number,
  ty: number,
  cx: number,
  cy: number,
  r: number
): { x: number; y: number } {
  const dx = tx - x0;
  const dy = ty - y0;
  const a = dx * dx + dy * dy;
  const b = 2 * (dx * (x0 - cx) + dy * (y0 - cy));
  const c = (x0 - cx) * (x0 - cx) + (y0 - cy) * (y0 - cy) - r * r;
  const disc = Math.max(0, b * b - 4 * a * c);
  const s = (-b - Math.sqrt(disc)) / (2 * a);
  return { x: x0 + dx * s, y: y0 + dy * s };
}

function intersectLines(
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  p3x: number,
  p3y: number,
  p4x: number,
  p4y: number
): { x: number; y: number } {
  const denom = (p1x - p2x) * (p3y - p4y) - (p1y - p2y) * (p3x - p4x);
  if (Math.abs(denom) < 1e-6) return { x: p1x, y: p1y };
  const t = ((p1x - p3x) * (p3y - p4y) - (p1y - p3y) * (p3x - p4x)) / denom;
  return {
    x: p1x + t * (p2x - p1x),
    y: p1y + t * (p2y - p1y),
  };
}

export function ConvexMirrorImageLab({ mode = "image" }: { mode?: LabMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [activeRule, setActiveRule] = useState<RayRule>("all");
  const [objMode, setObjMode] = useState<ObjectPosMode>("finite");
  const [objDistPx, setObjDistPx] = useState<number>(120); // 45..205 px -> 9..41 cm
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const meta = MODE_META[mode];

  // Shared convex mirror geometry for "rays" and "image"
  const cy = 122;
  const poleX = 272;
  const rPx = 140; // 28 cm (5 px = 1 cm)
  const fPx = rPx / 2; // 70 px (14 cm)
  const focusX = poleX + fPx; // 342
  const centerX = poleX + rPx; // 412
  const arcHalfA = 0.46;
  const arcStart = Math.PI - arcHalfA;
  const arcEnd = Math.PI + arcHalfA;
  const mirrorArcD = buildArcPath(centerX, cy, rPx, arcStart, arcEnd);

  // Geometry for mode === "rays"
  const rayObjX = 148;
  const rayObjTopY = cy - 44; // 78
  // Rule 1: parallel at y = rayObjTopY
  const r1HitX = centerX - Math.sqrt(rPx * rPx - (rayObjTopY - cy) * (rayObjTopY - cy));
  const r1HitY = rayObjTopY;
  const r1Vx = r1HitX - focusX;
  const r1Vy = r1HitY - cy;
  const r1K = Math.min((r1HitX - 38) / Math.max(1, -r1Vx), (r1HitY - 18) / Math.max(1, -r1Vy), 1.4);
  const r1EndX = r1HitX + r1Vx * r1K;
  const r1EndY = r1HitY + r1Vy * r1K;

  // Rule 2: aimed at C = (centerX, cy)
  const r2Hit = intersectRayWithLeftCircle(rayObjX, rayObjTopY, centerX, cy, centerX, cy, rPx);

  // Rule 3: aimed at F = (focusX, cy)
  const r3Hit = intersectRayWithLeftCircle(rayObjX, rayObjTopY, focusX, cy, centerX, cy, rPx);

  // Geometry for mode === "image" (finite)
  const imgObjX = poleX - objDistPx;
  const imgObjTopY = cy - 46;
  const iRay1HitX = centerX - Math.sqrt(rPx * rPx - (imgObjTopY - cy) * (imgObjTopY - cy));
  const iRay1HitY = imgObjTopY;
  const iRay1Vx = iRay1HitX - focusX;
  const iRay1Vy = iRay1HitY - cy;
  const iRay1K = Math.min((iRay1HitX - 30) / Math.max(1, -iRay1Vx), (iRay1HitY - 18) / Math.max(1, -iRay1Vy), 1.35);
  const iRay1EndX = iRay1HitX + iRay1Vx * iRay1K;
  const iRay1EndY = iRay1HitY + iRay1Vy * iRay1K;

  const iRay2Hit = intersectRayWithLeftCircle(imgObjX, imgObjTopY, centerX, cy, centerX, cy, rPx);
  const virtualTip = intersectLines(iRay1HitX, iRay1HitY, focusX, cy, imgObjX, imgObjTopY, centerX, cy);

  // Paraxial textbook numbers for display
  const uCm = Math.round(objDistPx / 5);
  const fCm = Math.round(fPx / 5); // 14 cm
  const vCm = (uCm * fCm) / (uCm + fCm);
  const mag = vCm / uCm;

  // Infinity beams
  const infOffsets = [-42, -21, 21, 42];
  const infBeams = infOffsets.map((dy) => {
    const ry = cy + dy;
    const hx = centerX - Math.sqrt(rPx * rPx - dy * dy);
    const vx = hx - focusX;
    const vy = ry - cy;
    const k = Math.min((hx - 28) / Math.max(1, -vx), vy < 0 ? (ry - 18) / (-vy) : (214 - ry) / Math.max(1, vy), 1.3);
    return { ry, hx, endX: hx + vx * k, endY: ry + vy * k };
  });

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };

      const render = () => {
        const t = sim.t;

        if (mode === "rays") {
          const p = (t * 0.42) % 1;
          const p1 = containerRef.current?.querySelector<SVGCircleElement>(".ray-p1");
          const p2 = containerRef.current?.querySelector<SVGCircleElement>(".ray-p2");
          const p3 = containerRef.current?.querySelector<SVGCircleElement>(".ray-p3");

          if (p1) {
            if (p < 0.5) {
              const q = p / 0.5;
              p1.setAttribute("cx", (rayObjX + (r1HitX - rayObjX) * q).toFixed(1));
              p1.setAttribute("cy", r1HitY.toFixed(1));
              p1.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p1.setAttribute("cx", (r1HitX + (r1EndX - r1HitX) * q).toFixed(1));
              p1.setAttribute("cy", (r1HitY + (r1EndY - r1HitY) * q).toFixed(1));
              p1.setAttribute("fill", "#34d399");
            }
          }
          if (p2) {
            if (p < 0.5) {
              const q = p / 0.5;
              p2.setAttribute("cx", (rayObjX + (r2Hit.x - rayObjX) * q).toFixed(1));
              p2.setAttribute("cy", (rayObjTopY + (r2Hit.y - rayObjTopY) * q).toFixed(1));
              p2.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p2.setAttribute("cx", (r2Hit.x + (rayObjX - 55 - r2Hit.x) * q).toFixed(1));
              p2.setAttribute("cy", (r2Hit.y + (rayObjTopY - 9.5 - r2Hit.y) * q).toFixed(1));
              p2.setAttribute("fill", "#38bdf8");
            }
          }
          if (p3) {
            if (p < 0.5) {
              const q = p / 0.5;
              p3.setAttribute("cx", (rayObjX + (r3Hit.x - rayObjX) * q).toFixed(1));
              p3.setAttribute("cy", (rayObjTopY + (r3Hit.y - rayObjTopY) * q).toFixed(1));
              p3.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p3.setAttribute("cx", (r3Hit.x + (44 - r3Hit.x) * q).toFixed(1));
              p3.setAttribute("cy", r3Hit.y.toFixed(1));
              p3.setAttribute("fill", "#f472b6");
            }
          }
        } else if (mode === "image") {
          if (objMode === "finite") {
            const p = (t * 0.44) % 1;
            const p1 = containerRef.current?.querySelector<SVGCircleElement>(".img-p1");
            const p2 = containerRef.current?.querySelector<SVGCircleElement>(".img-p2");
            if (p1) {
              if (p < 0.5) {
                const q = p / 0.5;
                p1.setAttribute("cx", (imgObjX + (iRay1HitX - imgObjX) * q).toFixed(1));
                p1.setAttribute("cy", iRay1HitY.toFixed(1));
                p1.setAttribute("fill", "#facc15");
              } else {
                const q = (p - 0.5) / 0.5;
                p1.setAttribute("cx", (iRay1HitX + (iRay1EndX - iRay1HitX) * q).toFixed(1));
                p1.setAttribute("cy", (iRay1HitY + (iRay1EndY - iRay1HitY) * q).toFixed(1));
                p1.setAttribute("fill", "#34d399");
              }
            }
            if (p2) {
              if (p < 0.5) {
                const q = p / 0.5;
                p2.setAttribute("cx", (imgObjX + (iRay2Hit.x - imgObjX) * q).toFixed(1));
                p2.setAttribute("cy", (imgObjTopY + (iRay2Hit.y - imgObjTopY) * q).toFixed(1));
                p2.setAttribute("fill", "#fb923c");
              } else {
                const q = (p - 0.5) / 0.5;
                p2.setAttribute("cx", (iRay2Hit.x + (Math.max(24, imgObjX - 40) - iRay2Hit.x) * q).toFixed(1));
                p2.setAttribute("cy", (iRay2Hit.y + (imgObjTopY - (iRay2Hit.y - imgObjTopY) * 0.35 - iRay2Hit.y) * q).toFixed(1));
                p2.setAttribute("fill", "#38bdf8");
              }
            }
          } else {
            const infPhotons = gsap.utils.toArray<SVGCircleElement>(".inf-photon");
            infPhotons.forEach((el, idx) => {
              const b = infBeams[idx % infBeams.length];
              const p = (t * 0.45 + (idx % 2) * 0.08) % 1;
              if (p < 0.5) {
                const q = p / 0.5;
                el.setAttribute("cx", (28 + (b.hx - 28) * q).toFixed(1));
                el.setAttribute("cy", b.ry.toFixed(1));
                el.setAttribute("fill", "#facc15");
              } else {
                const q = (p - 0.5) / 0.5;
                el.setAttribute("cx", (b.hx + (b.endX - b.hx) * q).toFixed(1));
                el.setAttribute("cy", (b.ry + (b.endY - b.ry) * q).toFixed(1));
                el.setAttribute("fill", "#34d399");
              }
            });
          }
        } else {
          // mode === "fieldOfView"
          const p = (t * 0.44) % 1;
          const fovPlane = containerRef.current?.querySelector<SVGCircleElement>(".fov-plane-p");
          const fovConvexTop = containerRef.current?.querySelector<SVGCircleElement>(".fov-conv-top");
          const fovConvexBot = containerRef.current?.querySelector<SVGCircleElement>(".fov-conv-bot");
          // Left plane mirror: vehicle at (56, 108) -> mirror (188, 108) -> eye (112, 166)
          if (fovPlane) {
            if (p < 0.5) {
              const q = p / 0.5;
              fovPlane.setAttribute("cx", (56 + (188 - 56) * q).toFixed(1));
              fovPlane.setAttribute("cy", (108 + (122 - 108) * q).toFixed(1));
              fovPlane.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              fovPlane.setAttribute("cx", (188 + (112 - 188) * q).toFixed(1));
              fovPlane.setAttribute("cy", (122 + (166 - 122) * q).toFixed(1));
              fovPlane.setAttribute("fill", "#38bdf8");
            }
          }
          // Right convex mirror: center car (308, 108) -> mirror (429.2, 120) -> eye (362, 166)
          if (fovConvexTop) {
            if (p < 0.5) {
              const q = p / 0.5;
              fovConvexTop.setAttribute("cx", (308 + (429.2 - 308) * q).toFixed(1));
              fovConvexTop.setAttribute("cy", (108 + (120 - 108) * q).toFixed(1));
              fovConvexTop.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              fovConvexTop.setAttribute("cx", (429.2 + (362 - 429.2) * q).toFixed(1));
              fovConvexTop.setAttribute("cy", (120 + (166 - 120) * q).toFixed(1));
              fovConvexTop.setAttribute("fill", "#34d399");
            }
          }
          // Wide side-lane car (290, 50) -> top of convex mirror (434.5, 82) -> eye (362, 166)
          if (fovConvexBot) {
            if (p < 0.5) {
              const q = p / 0.5;
              fovConvexBot.setAttribute("cx", (290 + (434.5 - 290) * q).toFixed(1));
              fovConvexBot.setAttribute("cy", (50 + (82 - 50) * q).toFixed(1));
              fovConvexBot.setAttribute("fill", "#fb923c");
            } else {
              const q = (p - 0.5) / 0.5;
              fovConvexBot.setAttribute("cx", (434.5 + (362 - 434.5) * q).toFixed(1));
              fovConvexBot.setAttribute("cy", (82 + (166 - 82) * q).toFixed(1));
              fovConvexBot.setAttribute("fill", "#34d399");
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
      dependencies: [mode, activeRule, objMode, objDistPx],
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

        {mode === "image" && (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setObjMode("finite")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                objMode === "finite"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              অসীম ও মেরুর মাঝে
            </button>
            <button
              type="button"
              onClick={() => setObjMode("infinity")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                objMode === "infinity"
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              অসীম দূরত্বে (∞)
            </button>
          </div>
        )}
      </div>

      {mode === "rays" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {RULE_BUTTONS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setActiveRule(btn.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  activeRule === btn.id
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <p className="rounded-xl bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-200">
            {RULE_NOTES[activeRule]}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 500 228" className="w-full max-w-2xl" role="img" aria-label="উত্তল দর্পণে প্রতিবিম্ব গঠনের তিনটি আলোকরশ্মির নিয়ম">
              {/* Principal Axis */}
              <line x1="22" y1={cy} x2="476" y2={cy} stroke="#475569" strokeWidth="1.4" strokeDasharray="6 4" />

              {/* Convex Mirror Arc + Inner Silvering */}
              <path d={mirrorArcD} fill="none" stroke="#a7f3d0" strokeWidth="5" strokeLinecap="round" />
              {buildInnerHatch(centerX, cy, rPx, arcStart, arcEnd, 13).map((m, i) => (
                <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.3" opacity="0.85" />
              ))}

              {/* Key Points P, F, C */}
              <circle cx={poleX} cy={cy} r="3.6" fill="#22d3ee" />
              <text x={poleX - 10} y={cy + 15} textAnchor="middle" fontSize="10" fontWeight="800" fill="#67e8f9">P</text>
              <circle cx={focusX} cy={cy} r="3.8" fill="#f43f5e" />
              <text x={focusX} y={cy + 15} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">F</text>
              <circle cx={centerX} cy={cy} r="3.8" fill="#f59e0b" />
              <text x={centerX} y={cy + 15} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">C</text>

              {/* Source Object Arrow */}
              <line x1={rayObjX} y1={cy} x2={rayObjX} y2={rayObjTopY + 4} stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
              <polygon points={`${rayObjX},${rayObjTopY} ${rayObjX - 5},${rayObjTopY + 9} ${rayObjX + 5},${rayObjTopY + 9}`} fill="#fde047" />
              <text x={rayObjX} y={cy + 15} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fde047">বস্তু</text>

              {/* Rule 1: Parallel -> Diverges from F */}
              {(activeRule === "all" || activeRule === "parallel") && (
                <g>
                  <line x1={rayObjX} y1={r1HitY} x2={r1HitX} y2={r1HitY} stroke="#fde047" strokeWidth="1.7" opacity="0.78" />
                  <line x1={r1HitX} y1={r1HitY} x2={r1EndX} y2={r1EndY} stroke="#34d399" strokeWidth="1.8" opacity="0.88" />
                  <line x1={r1HitX} y1={r1HitY} x2={focusX} y2={cy} stroke="#6ee7b7" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.75" />
                  <circle className="ray-p1" cx={rayObjX} cy={r1HitY} r="4" fill="#facc15" />
                </g>
              )}

              {/* Rule 2: Aimed at C -> Bounces back along same line */}
              {(activeRule === "all" || activeRule === "center") && (
                <g>
                  <line x1={rayObjX - 55} y1={rayObjTopY - 9.5} x2={r2Hit.x} y2={r2Hit.y} stroke="#38bdf8" strokeWidth="1.7" opacity="0.82" />
                  <line x1={r2Hit.x} y1={r2Hit.y} x2={centerX} y2={cy} stroke="#7dd3fc" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.75" />
                  <circle className="ray-p2" cx={rayObjX} cy={rayObjTopY} r="4" fill="#facc15" />
                </g>
              )}

              {/* Rule 3: Aimed at F -> Reflects parallel to principal axis */}
              {(activeRule === "all" || activeRule === "focus") && (
                <g>
                  <line x1={rayObjX} y1={rayObjTopY} x2={r3Hit.x} y2={r3Hit.y} stroke="#fde047" strokeWidth="1.6" opacity="0.78" />
                  <line x1={r3Hit.x} y1={r3Hit.y} x2="44" y2={r3Hit.y} stroke="#f472b6" strokeWidth="1.8" opacity="0.88" />
                  <line x1={r3Hit.x} y1={r3Hit.y} x2={focusX} y2={cy} stroke="#f9a8d4" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.75" />
                  <circle className="ray-p3" cx={rayObjX} cy={rayObjTopY} r="4" fill="#facc15" />
                </g>
              )}

              {/* Virtual Image when "all" is shown */}
              {activeRule === "all" && (() => {
                const tip = intersectLines(r1HitX, r1HitY, focusX, cy, rayObjX, rayObjTopY, centerX, cy);
                return (
                  <g opacity="0.85">
                    <line x1={tip.x} y1={cy} x2={tip.x} y2={tip.y + 3} stroke="#38bdf8" strokeWidth="2.4" strokeDasharray="3 2" />
                    <polygon points={`${tip.x},${tip.y} ${tip.x - 3.5},${tip.y + 6} ${tip.x + 3.5},${tip.y + 6}`} fill="#bae6fd" />
                    <text x={tip.x} y={tip.y - 7} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#bae6fd">প্রতিবিম্ব</text>
                  </g>
                );
              })()}

              <text x="250" y="216" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
                উত্তল দর্পণের পেছনের ডটেড রশ্মিগুলো যেখানে মেলে, সেখানেই অবাস্তব ও সোজা প্রতিবিম্ব তৈরি হয়
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === "image" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {objMode === "finite"
              ? "স্লাইডার সরিয়ে বস্তুকে আয়নার সামনে যেকোনো দূরত্বে রাখো — প্রতিবিম্ব সবসময় আয়নার পেছনে মেরু (P) ও ফোকাস (F)-এর মাঝেই সোজা, অবাস্তব ও আকারে ছোট থাকে!"
              : "বস্তু অসীম দূরত্বে থাকলে সমান্তরাল রশ্মিগুচ্ছ উত্তল দর্পণে প্রতিফলিত হয়ে ছড়িয়ে যায় এবং ঠিক ফোকাস (F) বিন্দুতে অত্যন্ত ছোট (বিন্দুবৎ) প্রতিবিম্ব তৈরি করে!"}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 500 228" className="w-full max-w-2xl" role="img" aria-label="উত্তল দর্পণে প্রতিবিম্বের অবস্থান, আকৃতি ও প্রকৃতি">
              {/* Principal Axis */}
              <line x1="22" y1={cy} x2="476" y2={cy} stroke="#475569" strokeWidth="1.4" strokeDasharray="6 4" />

              {/* Convex Mirror Arc + Inner Silvering */}
              <path d={mirrorArcD} fill="none" stroke="#a7f3d0" strokeWidth="5" strokeLinecap="round" />
              {buildInnerHatch(centerX, cy, rPx, arcStart, arcEnd, 13).map((m, i) => (
                <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.3" opacity="0.85" />
              ))}

              {/* Key Points P, F, C */}
              <circle cx={poleX} cy={cy} r="3.6" fill="#22d3ee" />
              <text x={poleX - 10} y={cy + 15} textAnchor="middle" fontSize="10" fontWeight="800" fill="#67e8f9">P</text>
              <circle cx={focusX} cy={cy} r="4" fill="#f43f5e" />
              <text x={focusX} y={cy + 16} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">F</text>
              <circle cx={centerX} cy={cy} r="3.6" fill="#f59e0b" />
              <text x={centerX} y={cy + 15} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">C</text>

              {objMode === "finite" ? (
                <>
                  {/* Real Object Arrow */}
                  <line x1={imgObjX} y1={cy} x2={imgObjX} y2={imgObjTopY + 5} stroke="#f59e0b" strokeWidth="3.6" strokeLinecap="round" />
                  <polygon points={`${imgObjX},${imgObjTopY} ${imgObjX - 5.5},${imgObjTopY + 10} ${imgObjX + 5.5},${imgObjTopY + 10}`} fill="#fde047" />
                  <text x={imgObjX} y={cy + 16} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">
                    বস্তু (u = {toBanglaDigits(uCm)} cm)
                  </text>

                  {/* Ray 1: Parallel -> Diverges as if from F */}
                  <line x1={imgObjX} y1={iRay1HitY} x2={iRay1HitX} y2={iRay1HitY} stroke="#fde047" strokeWidth="1.6" opacity="0.72" />
                  <line x1={iRay1HitX} y1={iRay1HitY} x2={iRay1EndX} y2={iRay1EndY} stroke="#34d399" strokeWidth="1.8" opacity="0.82" />
                  <line x1={iRay1HitX} y1={iRay1HitY} x2={focusX} y2={cy} stroke="#6ee7b7" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.75" />

                  {/* Ray 2: Aimed at C -> Reflects straight back */}
                  <line x1={Math.max(24, imgObjX - 40)} y1={imgObjTopY - (iRay2Hit.y - imgObjTopY) * 0.35} x2={iRay2Hit.x} y2={iRay2Hit.y} stroke="#38bdf8" strokeWidth="1.6" opacity="0.78" />
                  <line x1={iRay2Hit.x} y1={iRay2Hit.y} x2={centerX} y2={cy} stroke="#7dd3fc" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.75" />

                  {/* Virtual Upright Diminished Image between P and F */}
                  <line x1={virtualTip.x} y1={cy} x2={virtualTip.x} y2={virtualTip.y + 3} stroke="#38bdf8" strokeWidth="2.8" strokeDasharray="3 2" />
                  <polygon
                    points={`${virtualTip.x},${virtualTip.y} ${virtualTip.x - 4},${virtualTip.y + 7} ${virtualTip.x + 4},${virtualTip.y + 7}`}
                    fill="#bae6fd"
                  />
                  <text x={virtualTip.x} y={virtualTip.y - 8} textAnchor="middle" fontSize="9" fontWeight="700" fill="#bae6fd">
                    প্রতিবিম্ব
                  </text>

                  {/* Animated Photons */}
                  <circle className="img-p1" cx={imgObjX} cy={iRay1HitY} r="4" fill="#facc15" />
                  <circle className="img-p2" cx={imgObjX} cy={imgObjTopY} r="4" fill="#fb923c" />

                  <text x="250" y="216" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#34d399">
                    প্রতিবিম্ব: P ও F-এর মাঝে (v = {toBanglaDigits(vCm.toFixed(1))} cm) · সোজা · অবাস্তব · ছোট (বিবর্ধন m = {toBanglaDigits(mag.toFixed(2))})
                  </text>
                </>
              ) : (
                <>
                  {infBeams.map((b, i) => (
                    <g key={i}>
                      <line x1="28" y1={b.ry} x2={b.hx} y2={b.ry} stroke="#fde047" strokeWidth="1.5" opacity="0.65" />
                      <line x1={b.hx} y1={b.ry} x2={b.endX} y2={b.endY} stroke="#34d399" strokeWidth="1.6" opacity="0.78" />
                      <line x1={b.hx} y1={b.ry} x2={focusX} y2={cy} stroke="#6ee7b7" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.65" />
                    </g>
                  ))}
                  <circle cx={focusX} cy={cy} r="5.5" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.5" />
                  <text x={focusX} y={cy - 12} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#bae6fd">
                    বিন্দুবৎ প্রতিবিম্ব (F-এ)
                  </text>
                  {infBeams.map((_, i) => (
                    <circle key={i} className="inf-photon" cx="28" cy={cy} r="3.8" fill="#facc15" />
                  ))}
                  <text x="250" y="216" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fbbf24">
                    অসীম থেকে আসা আলো উত্তল দর্পণে প্রতিফলিত হয়ে F-এ অত্যন্ত খর্বিত (বিন্দুবৎ), সোজা ও অবাস্তব প্রতিবিম্ব বানায়
                  </text>
                </>
              )}
            </svg>
          </div>

          {objMode === "finite" && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
              <div className="mb-1 flex flex-wrap justify-between gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
                <span>দর্পণ থেকে বস্তুর দূরত্ব (u) পরিবর্তন করো (যেখানে f = {toBanglaDigits(fCm)} cm)</span>
                <span>u = {toBanglaDigits(uCm)} cm → v = {toBanglaDigits(vCm.toFixed(1))} cm (P ও F-এর ভেতরেই!)</span>
              </div>
              <input
                type="range"
                min={45}
                max={205}
                step={5}
                value={objDistPx}
                onChange={(e) => setObjDistPx(Number(e.target.value))}
                aria-label="উত্তল দর্পণ থেকে বস্তুর দূরত্ব পরিবর্তন"
                className="w-full accent-amber-600"
              />
            </div>
          )}
        </div>
      )}

      {mode === "fieldOfView" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-200">
            দুটো আয়নার আকার ঠিক সমান হলেও সমতল আয়না কেবল সরু জায়গা দেখায় (পাশের গাড়িটি মিস হয়!), কিন্তু উত্তল আয়নার ফোলা পৃষ্ঠ অনেক বড় দৃষ্টিক্ষেত্র (Wide Field of View) দেওয়ায় পাশের লেনের গাড়িও স্পষ্ট ধরা পড়ে!
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 500 212" className="w-full max-w-2xl" role="img" aria-label="সমতল বনাম উত্তল দর্পণের দৃষ্টিক্ষেত্র তুলনা">
              <line x1="250" y1="12" x2="250" y2="198" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 4" />

              {/* LEFT: Plane Mirror Narrow Field of View */}
              <text x="125" y="20" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#7dd3fc">
                সমতল আয়না (সরু দৃষ্টিক্ষেত্র)
              </text>
              {/* Narrow sight cone */}
              <polygon points="188,88 30,52 30,148 188,152" fill="#38bdf8" opacity="0.12" />
              <line x1="188" y1="88" x2="30" y2="52" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
              <line x1="188" y1="152" x2="30" y2="148" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.65" />
              {/* Plane mirror */}
              <rect x="188" y="88" width="6" height="64" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.4" />
              {/* Center car (visible) */}
              <rect x="44" y="100" width="24" height="15" rx="3" fill="#facc15" />
              <text x="56" y="126" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fde047">গাড়ি ১ ✓</text>
              {/* Side car (MISSED!) */}
              <rect x="34" y="34" width="24" height="15" rx="3" fill="#f87171" opacity="0.85" />
              <text x="86" y="45" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fca5a5">গাড়ি ২ মিস ✗</text>
              {/* Driver eye */}
              <ellipse cx="112" cy="166" rx="11" ry="6.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
              <circle cx="115" cy="166" r="3" fill="#0284c7" />
              <text x="112" y="182" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cbd5e1">চালকের চোখ</text>
              {/* Sight lines */}
              <line x1="56" y1="108" x2="188" y2="122" stroke="#fde047" strokeWidth="1.4" opacity="0.6" />
              <line x1="188" y1="122" x2="112" y2="166" stroke="#38bdf8" strokeWidth="1.5" opacity="0.7" />
              <circle className="fov-plane-p" cx="56" cy="108" r="3.6" fill="#facc15" />
              <text x="125" y="198" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fca5a5">
                পাশের লেনের গাড়ি আয়নায় দেখা যায় না!
              </text>

              {/* RIGHT: Convex Mirror Wide Field of View */}
              <text x="375" y="20" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#34d399">
                উত্তল আয়না (বিশাল দৃষ্টিক্ষেত্র)
              </text>
              {/* Wide sight cone */}
              <polygon points="434.5,82 266,30 266,172 434.5,146" fill="#34d399" opacity="0.14" />
              <line x1="434.5" y1="82" x2="266" y2="30" stroke="#34d399" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
              <line x1="434.5" y1="146" x2="266" y2="172" stroke="#34d399" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
              {/* Convex mirror of same height 64px */}
              <path d={buildArcPath(525, 114, 96, Math.PI - 0.34, Math.PI + 0.34)} fill="none" stroke="#a7f3d0" strokeWidth="5" strokeLinecap="round" />
              {/* Center car (visible) */}
              <rect x="296" y="100" width="24" height="15" rx="3" fill="#facc15" />
              <text x="308" y="126" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fde047">গাড়ি ১ ✓</text>
              {/* Side car (ALSO VISIBLE!) */}
              <rect x="278" y="42" width="24" height="15" rx="3" fill="#34d399" />
              <text x="332" y="51" textAnchor="middle" fontSize="8" fontWeight="700" fill="#6ee7b7">গাড়ি ২-ও দেখা যায় ✓</text>
              {/* Driver eye */}
              <ellipse cx="362" cy="166" rx="11" ry="6.5" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
              <circle cx="365" cy="166" r="3" fill="#059669" />
              <text x="362" y="182" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#cbd5e1">চালকের চোখ</text>
              {/* Sight lines */}
              <line x1="308" y1="108" x2="429.2" y2="120" stroke="#fde047" strokeWidth="1.3" opacity="0.55" />
              <line x1="429.2" y1="120" x2="362" y2="166" stroke="#34d399" strokeWidth="1.4" opacity="0.7" />
              <line x1="290" y1="50" x2="434.5" y2="82" stroke="#fb923c" strokeWidth="1.3" opacity="0.6" />
              <line x1="434.5" y1="82" x2="362" y2="166" stroke="#34d399" strokeWidth="1.4" opacity="0.7" />
              <circle className="fov-conv-top" cx="308" cy="108" r="3.6" fill="#facc15" />
              <circle className="fov-conv-bot" cx="290" cy="50" r="3.6" fill="#fb923c" />
              <text x="375" y="198" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#6ee7b7">
                ছোট আয়নাতেই পুরো রাস্তার বিস্তৃত দৃশ্য দেখা যায়!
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
