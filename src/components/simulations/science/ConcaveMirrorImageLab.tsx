"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type LabMode = "rays" | "image" | "uses";
type RayRule = "all" | "parallel" | "focus" | "center";
type PresetCase = "infinity" | "beyondC" | "atC" | "betweenCF" | "atF" | "betweenFP";
type UseCase = "torch" | "dentist" | "solar";

const MODE_META: Record<LabMode, { badge: string; title: string }> = {
  rays: {
    badge: "GSAP অ্যানিমেশন · অবতল দর্পণের রশ্মি-নিয়ম",
    title: "অবতল দর্পণে প্রতিবিম্ব আঁকার প্রধান আলোকরশ্মির নিয়মসমূহ",
  },
  image: {
    badge: "GSAP অ্যানিমেশন · অবতল দর্পণে ৬টি অবস্থানে প্রতিবিম্ব",
    title: "বস্তুর অবস্থান বদলালে প্রতিবিম্ব কীভাবে বাস্তব-উল্টো থেকে অবাস্তব-সোজা হয়?",
  },
  uses: {
    badge: "GSAP অ্যানিমেশন · অবতল দর্পণের বাস্তব ব্যবহার",
    title: "টর্চলাইট, দাঁতের ডাক্তারের আয়না ও সোলার কুকারে অবতল দর্পণ",
  },
};

const RULE_BUTTONS: { id: RayRule; label: string }[] = [
  { id: "all", label: "সবগুলো একসাথে" },
  { id: "parallel", label: "নিয়ম ১: সমান্তরাল → F" },
  { id: "focus", label: "নিয়ম ২: F দিয়ে → সমান্তরাল" },
  { id: "center", label: "নিয়ম ৩: C দিয়ে → একই পথে" },
];

const RULE_NOTES: Record<RayRule, string> = {
  all: "এই ৩টি রশ্মির যেকোনো ২টি যেখানে মিলিত হয়, সেখানেই বাস্তব ও উল্টো (অথবা F-এর ভেতরে রাখলে অবাস্তব ও সোজা) প্রতিবিম্ব গঠিত হয়!",
  parallel: "নিয়ম ১: প্রধান অক্ষের সমান্তরাল রশ্মি অবতল দর্পণে প্রতিফলিত হয়ে সোজা সামনের প্রধান ফোকাস (F) দিয়ে চলে যায়!",
  focus: "নিয়ম ২: প্রধান ফোকাস (F)-এর ভেতর দিয়ে আসা রশ্মি দর্পণে প্রতিফলনের পর প্রধান অক্ষের সমান্তরাল হয়ে ফিরে যায়!",
  center: "নিয়ম ৩: বক্রতার কেন্দ্র (C)-এর ভেতর দিয়ে আসা রশ্মি দর্পণে লম্বভাবে পড়ে এবং ঠিক একই পথে উল্টো দিকে ফিরে যায়!",
};

const CASE_BUTTONS: { id: PresetCase; label: string; distPx?: number }[] = [
  { id: "infinity", label: "১. অসীমে (∞)" },
  { id: "beyondC", label: "২. C-এর বাইরে", distPx: 215 },
  { id: "atC", label: "৩. ঠিক C-তে", distPx: 140 },
  { id: "betweenCF", label: "৪. C ও F-এর মাঝে", distPx: 105 },
  { id: "atF", label: "৫. ঠিক F-এ", distPx: 70 },
  { id: "betweenFP", label: "৬. F ও P-এর মাঝে", distPx: 42 },
];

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

function buildOuterHatch(cx: number, cy: number, r: number, startAngle: number, endAngle: number, count = 13) {
  const marks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < count; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / (count - 1);
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    const x2 = x1 + 7 * Math.cos(a + 0.45);
    const y2 = y1 + 7 * Math.sin(a + 0.45);
    marks.push({ x1, y1, x2, y2 });
  }
  return marks;
}

function intersectRayWithRightCircle(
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
  const s = (-b + Math.sqrt(disc)) / (2 * a);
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

export function ConcaveMirrorImageLab({ mode = "image" }: { mode?: LabMode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [activeRule, setActiveRule] = useState<RayRule>("all");
  const [isInfinity, setIsInfinity] = useState<boolean>(false);
  const [objDistPx, setObjDistPx] = useState<number>(215); // 38..240 px (f = 70 px, R = 140 px)
  const [useCase, setUseCase] = useState<UseCase>("torch");
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const meta = MODE_META[mode];

  // Geometry for mode === "rays"
  const raysCy = 118;
  const raysPoleX = 415;
  const raysRPx = 150;
  const raysCenterX = raysPoleX - raysRPx; // 265
  const raysFocusX = raysPoleX - raysRPx / 2; // 340
  const raysArcD = buildArcPath(raysCenterX, raysCy, raysRPx, -0.45, 0.45);
  const raysObjX = 160;
  const raysObjTopY = raysCy - 40; // 78
  const r1HitX = raysCenterX + Math.sqrt(raysRPx * raysRPx - 40 * 40);
  const r1HitY = raysObjTopY;
  const r1EndX = r1HitX + (raysFocusX - r1HitX) * 2.1;
  const r1EndY = r1HitY + (raysCy - r1HitY) * 2.1;
  const r2Hit = intersectRayWithRightCircle(raysObjX, raysObjTopY, raysFocusX, raysCy, raysCenterX, raysCy, raysRPx);
  const r3Hit = intersectRayWithRightCircle(raysObjX, raysObjTopY, raysCenterX, raysCy, raysCenterX, raysCy, raysRPx);
  const raysPreviewTip = intersectLines(r1HitX, r1HitY, raysFocusX, raysCy, r2Hit.x, r2Hit.y, 120, r2Hit.y);

  // Geometry for mode === "image" (viewBox 540 x 246)
  const imgCy = 126;
  const imgPoleX = 330;
  const imgFPx = 70; // 14 cm (5 px = 1 cm)
  const imgRPx = 140; // 28 cm
  const imgFocusX = imgPoleX - imgFPx; // 260
  const imgCenterX = imgPoleX - imgRPx; // 190
  // Gentle visual arc so sagitta stays small (~2 px) for clean textbook paraxial intersection
  const drawR = 230;
  const drawCenterX = imgPoleX - drawR;
  const imgArcD = buildArcPath(drawCenterX, imgCy, drawR, -0.28, 0.28);

  const objX = imgPoleX - objDistPx;
  const objHeight = 32;
  const objTopY = imgCy - objHeight; // 94
  const atFocus = !isInfinity && Math.abs(objDistPx - imgFPx) < 6;
  const isVirtual = !isInfinity && !atFocus && objDistPx < imgFPx;

  // Ray 1 (Parallel -> F) and Ray 4 (Pole P -> equal angle)
  const iRay1HitX = drawCenterX + Math.sqrt(drawR * drawR - objHeight * objHeight);
  const iRay1HitY = objTopY;
  const iRay1Vx = imgFocusX - iRay1HitX;
  const iRay1Vy = imgCy - iRay1HitY;

  // Ray 4 hits Pole P = (imgPoleX, imgCy), reflects with symmetric slope
  const iRay4RefVx = objX - imgPoleX;
  const iRay4RefVy = objHeight; // downward-left (+objHeight for dx = objX - imgPoleX)

  const intersection = !isInfinity && !atFocus
    ? intersectLines(
        iRay1HitX,
        iRay1HitY,
        imgFocusX,
        imgCy,
        imgPoleX,
        imgCy,
        imgPoleX + iRay4RefVx,
        imgCy + iRay4RefVy
      )
    : { x: imgFocusX, y: imgCy };

  // Extend reflected rays cleanly
  const r1FwdK = isVirtual ? 1.45 : Math.max(1.2, (iRay1HitX - Math.max(30, intersection.x - 24)) / Math.max(1, -iRay1Vx));
  const iRay1EndX = iRay1HitX + iRay1Vx * r1FwdK;
  const iRay1EndY = iRay1HitY + iRay1Vy * r1FwdK;

  const r4FwdK = isVirtual ? 0.9 : Math.max(1.0, (imgPoleX - Math.max(30, intersection.x - 24)) / Math.max(1, -iRay4RefVx));
  const iRay4EndX = imgPoleX + iRay4RefVx * r4FwdK;
  const iRay4EndY = imgCy + iRay4RefVy * r4FwdK;

  // Infinity beams
  const infOffsets = [-42, -21, 21, 42];
  const infBeams = infOffsets.map((dy) => {
    const ry = imgCy + dy;
    const hx = drawCenterX + Math.sqrt(drawR * drawR - dy * dy);
    const vx = imgFocusX - hx;
    const vy = imgCy - ry;
    return { ry, hx, endX: hx + vx * 1.45, endY: ry + vy * 1.45 };
  });

  // Determine current active preset label
  const activePreset: PresetCase | null = isInfinity
    ? "infinity"
    : objDistPx >= 205
    ? "beyondC"
    : Math.abs(objDistPx - 140) <= 4
    ? "atC"
    : objDistPx > 76 && objDistPx < 136
    ? "betweenCF"
    : atFocus
    ? "atF"
    : objDistPx < 64
    ? "betweenFP"
    : null;

  // Physics numbers for status bar
  const uCm = Math.round(objDistPx / 5);
  const fCm = 14;
  const vCm = !atFocus && !isInfinity ? (uCm * fCm) / (uCm - fCm) : Infinity;
  const mag = !atFocus && !isInfinity ? Math.abs(vCm / uCm) : Infinity;

  const getStatusText = () => {
    if (isInfinity) {
      return {
        color: "#38bdf8",
        text: "অবস্থান ১ (অসীম): প্রতিবিম্ব F-এ · বাস্তব, উল্টো ও অত্যন্ত খর্বিত (বিন্দুবৎ)",
      };
    }
    if (atFocus) {
      return {
        color: "#fbbf24",
        text: "অবস্থান ৫ (বস্তু ঠিক F-এ): প্রতিফলিত রশ্মি সমান্তরাল → প্রতিবিম্ব অসীম দূরত্বে (∞), বাস্তব, উল্টো ও অত্যন্ত বিবর্ধিত!",
      };
    }
    if (isVirtual) {
      return {
        color: "#34d399",
        text: `অবস্থান ৬ (F ও P-এর মাঝে): প্রতিবিম্ব আয়নার পেছনে (v = ${toBanglaDigits(Math.abs(vCm).toFixed(1))} cm) · অবাস্তব, সোজা ও বিবর্ধিত (${toBanglaDigits(mag.toFixed(1))} গুণ বড়)!`,
      };
    }
    if (Math.abs(objDistPx - imgRPx) <= 5) {
      return {
        color: "#38bdf8",
        text: `অবস্থান ৩ (ঠিক C-তে): প্রতিবিম্ব ঠিক C-তেই (v = ${toBanglaDigits(vCm.toFixed(1))} cm) · বাস্তব, উল্টো ও বস্তুর সমান আকারের (m = ১)!`,
      };
    }
    if (objDistPx > imgRPx) {
      return {
        color: "#38bdf8",
        text: `অবস্থান ২ (C-এর বাইরে): প্রতিবিম্ব C ও F-এর মাঝে (v = ${toBanglaDigits(vCm.toFixed(1))} cm) · বাস্তব, উল্টো ও খর্বিত (m = ${toBanglaDigits(mag.toFixed(2))})`,
      };
    }
    return {
      color: "#a78bfa",
      text: `অবস্থান ৪ (C ও F-এর মাঝে): প্রতিবিম্ব C-এর বাইরে (v = ${toBanglaDigits(vCm.toFixed(1))} cm) · বাস্তব, উল্টো ও বিবর্ধিত (${toBanglaDigits(mag.toFixed(2))} গুণ বড়)!`,
    };
  };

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
          const p1 = containerRef.current?.querySelector<SVGCircleElement>(".cr-p1");
          const p2 = containerRef.current?.querySelector<SVGCircleElement>(".cr-p2");
          const p3 = containerRef.current?.querySelector<SVGCircleElement>(".cr-p3");
          if (p1) {
            if (p < 0.5) {
              const q = p / 0.5;
              p1.setAttribute("cx", (raysObjX + (r1HitX - raysObjX) * q).toFixed(1));
              p1.setAttribute("cy", r1HitY.toFixed(1));
              p1.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p1.setAttribute("cx", (r1HitX + (r1EndX - r1HitX) * q).toFixed(1));
              p1.setAttribute("cy", (r1HitY + (r1EndY - r1HitY) * q).toFixed(1));
              p1.setAttribute("fill", "#38bdf8");
            }
          }
          if (p2) {
            if (p < 0.5) {
              const q = p / 0.5;
              p2.setAttribute("cx", (raysObjX + (r2Hit.x - raysObjX) * q).toFixed(1));
              p2.setAttribute("cy", (raysObjTopY + (r2Hit.y - raysObjTopY) * q).toFixed(1));
              p2.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p2.setAttribute("cx", (r2Hit.x + (100 - r2Hit.x) * q).toFixed(1));
              p2.setAttribute("cy", r2Hit.y.toFixed(1));
              p2.setAttribute("fill", "#34d399");
            }
          }
          if (p3) {
            if (p < 0.5) {
              const q = p / 0.5;
              p3.setAttribute("cx", (raysObjX + (r3Hit.x - raysObjX) * q).toFixed(1));
              p3.setAttribute("cy", (raysObjTopY + (r3Hit.y - raysObjTopY) * q).toFixed(1));
              p3.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p3.setAttribute("cx", (r3Hit.x + (raysObjX - r3Hit.x) * q).toFixed(1));
              p3.setAttribute("cy", (r3Hit.y + (raysObjTopY - r3Hit.y) * q).toFixed(1));
              p3.setAttribute("fill", "#f472b6");
            }
          }
        } else if (mode === "image") {
          if (isInfinity) {
            const infPhotons = gsap.utils.toArray<SVGCircleElement>(".cm-inf-photon");
            infPhotons.forEach((el, idx) => {
              const b = infBeams[idx % infBeams.length];
              const p = (t * 0.44 + (idx % 2) * 0.08) % 1;
              if (p < 0.5) {
                const q = p / 0.5;
                el.setAttribute("cx", (26 + (b.hx - 26) * q).toFixed(1));
                el.setAttribute("cy", b.ry.toFixed(1));
                el.setAttribute("fill", "#facc15");
              } else {
                const q = (p - 0.5) / 0.5;
                el.setAttribute("cx", (b.hx + (b.endX - b.hx) * q).toFixed(1));
                el.setAttribute("cy", (b.ry + (b.endY - b.ry) * q).toFixed(1));
                el.setAttribute("fill", "#38bdf8");
              }
            });
          } else {
            const p = (t * 0.42) % 1;
            const p1 = containerRef.current?.querySelector<SVGCircleElement>(".cm-p1");
            const p4 = containerRef.current?.querySelector<SVGCircleElement>(".cm-p4");
            if (p1) {
              if (p < 0.5) {
                const q = p / 0.5;
                p1.setAttribute("cx", (objX + (iRay1HitX - objX) * q).toFixed(1));
                p1.setAttribute("cy", iRay1HitY.toFixed(1));
                p1.setAttribute("fill", "#facc15");
              } else {
                const q = (p - 0.5) / 0.5;
                p1.setAttribute("cx", (iRay1HitX + (iRay1EndX - iRay1HitX) * q).toFixed(1));
                p1.setAttribute("cy", (iRay1HitY + (iRay1EndY - iRay1HitY) * q).toFixed(1));
                p1.setAttribute("fill", "#38bdf8");
              }
            }
            if (p4) {
              if (p < 0.5) {
                const q = p / 0.5;
                p4.setAttribute("cx", (objX + (imgPoleX - objX) * q).toFixed(1));
                p4.setAttribute("cy", (objTopY + (imgCy - objTopY) * q).toFixed(1));
                p4.setAttribute("fill", "#fb923c");
              } else {
                const q = (p - 0.5) / 0.5;
                p4.setAttribute("cx", (imgPoleX + (iRay4EndX - imgPoleX) * q).toFixed(1));
                p4.setAttribute("cy", (imgCy + (iRay4EndY - imgCy) * q).toFixed(1));
                p4.setAttribute("fill", "#34d399");
              }
            }
          }
        } else {
          // mode === "uses"
          const usePhotons = gsap.utils.toArray<SVGCircleElement>(".cm-use-photon");
          const offsets = [-36, -18, 18, 36];
          const uCy = 108;
          const uR = 120;
          const uPoleX = 115;
          const uCx = uPoleX + uR; // 235 (faces right!)
          const uFx = uPoleX + uR / 2; // 175
          usePhotons.forEach((el, idx) => {
            const dy = offsets[idx % offsets.length];
            const ry = uCy + dy;
            const hx = uCx - Math.sqrt(uR * uR - dy * dy);
            const p = (t * 0.44 + (idx % 2) * 0.08) % 1;
            if (useCase === "torch") {
              // Bulb at F=(175, 108) -> hits mirror (hx, ry) -> parallel beam to right (460, ry)
              if (p < 0.4) {
                const q = p / 0.4;
                el.setAttribute("cx", (uFx + (hx - uFx) * q).toFixed(1));
                el.setAttribute("cy", (uCy + (ry - uCy) * q).toFixed(1));
                el.setAttribute("fill", "#fde047");
              } else {
                const q = (p - 0.4) / 0.6;
                el.setAttribute("cx", (hx + (460 - hx) * q).toFixed(1));
                el.setAttribute("cy", ry.toFixed(1));
                el.setAttribute("fill", "#38bdf8");
              }
            } else if (useCase === "solar") {
              // Sun rays from right (460, ry) -> mirror (hx, ry) -> focuses at F=(175, 108)
              if (p < 0.55) {
                const q = p / 0.55;
                el.setAttribute("cx", (460 + (hx - 460) * q).toFixed(1));
                el.setAttribute("cy", ry.toFixed(1));
                el.setAttribute("fill", "#facc15");
              } else {
                const q = (p - 0.55) / 0.45;
                el.setAttribute("cx", (hx + (uFx - hx) * q).toFixed(1));
                el.setAttribute("cy", (ry + (uCy - ry) * q).toFixed(1));
                el.setAttribute("fill", "#ef4444");
              }
            } else {
              // Dentist mirror: tooth between F and P (at x = 352) facing left concave mirror at poleX=390
              const dCy = 108;
              const dPoleX = 388;
              const dToothX = 354;
              const dToothY = 82;
              const dHitY = idx % 2 === 0 ? 82 : dCy;
              const dHitX = idx % 2 === 0 ? 385 : dPoleX;
              const dEndX = 240;
              const dEndY = idx % 2 === 0 ? 148 : 148;
              if (p < 0.45) {
                const q = p / 0.45;
                el.setAttribute("cx", (dToothX + (dHitX - dToothX) * q).toFixed(1));
                el.setAttribute("cy", (dToothY + (dHitY - dToothY) * q).toFixed(1));
                el.setAttribute("fill", "#facc15");
              } else {
                const q = (p - 0.45) / 0.55;
                el.setAttribute("cx", (dHitX + (dEndX - dHitX) * q).toFixed(1));
                el.setAttribute("cy", (dHitY + (dEndY - dHitY) * q).toFixed(1));
                el.setAttribute("fill", "#34d399");
              }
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
      dependencies: [mode, activeRule, isInfinity, objDistPx, useCase],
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

  const statusInfo = getStatusText();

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

        {mode === "uses" && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setUseCase("torch")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                useCase === "torch"
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              টর্চ ও হেডলাইট
            </button>
            <button
              type="button"
              onClick={() => setUseCase("dentist")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                useCase === "dentist"
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              ডেন্টিস্ট / শেভিং মিরর
            </button>
            <button
              type="button"
              onClick={() => setUseCase("solar")}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                useCase === "solar"
                  ? "bg-amber-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              সোলার কুকার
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
                    ? "bg-cyan-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {RULE_NOTES[activeRule]}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 500 228" className="w-full max-w-2xl" role="img" aria-label="অবতল দর্পণে প্রতিবিম্ব গঠনের আলোকরশ্মির নিয়ম">
              {/* Principal Axis */}
              <line x1="22" y1={raysCy} x2="460" y2={raysCy} stroke="#475569" strokeWidth="1.4" strokeDasharray="6 4" />

              {/* Concave Mirror + Outer Silvering */}
              <path d={raysArcD} fill="none" stroke="#bae6fd" strokeWidth="5" strokeLinecap="round" />
              {buildOuterHatch(raysCenterX, raysCy, raysRPx, -0.45, 0.45, 13).map((m, i) => (
                <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.3" opacity="0.85" />
              ))}

              {/* Points C, F, P */}
              <circle cx={raysCenterX} cy={raysCy} r="3.8" fill="#f59e0b" />
              <text x={raysCenterX} y={raysCy - 8} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">C</text>
              <circle cx={raysFocusX} cy={raysCy} r="3.8" fill="#f43f5e" />
              <text x={raysFocusX} y={raysCy - 8} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">F</text>
              <circle cx={raysPoleX} cy={raysCy} r="3.6" fill="#22d3ee" />
              <text x={raysPoleX + 12} y={raysCy + 14} textAnchor="middle" fontSize="10" fontWeight="800" fill="#67e8f9">P</text>

              {/* Object Arrow */}
              <line x1={raysObjX} y1={raysCy} x2={raysObjX} y2={raysObjTopY + 5} stroke="#f59e0b" strokeWidth="3.2" strokeLinecap="round" />
              <polygon points={`${raysObjX},${raysObjTopY} ${raysObjX - 5},${raysObjTopY + 9} ${raysObjX + 5},${raysObjTopY + 9}`} fill="#fde047" />
              <text x={raysObjX} y={raysCy + 15} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fde047">বস্তু</text>

              {/* Rule 1: Parallel -> through F */}
              {(activeRule === "all" || activeRule === "parallel") && (
                <g>
                  <line x1={raysObjX} y1={r1HitY} x2={r1HitX} y2={r1HitY} stroke="#fde047" strokeWidth="1.7" opacity="0.78" />
                  <line x1={r1HitX} y1={r1HitY} x2={r1EndX} y2={r1EndY} stroke="#38bdf8" strokeWidth="1.8" opacity="0.88" />
                  <circle className="cr-p1" cx={raysObjX} cy={r1HitY} r="4" fill="#facc15" />
                </g>
              )}

              {/* Rule 2: Through F -> Reflects parallel */}
              {(activeRule === "all" || activeRule === "focus") && (
                <g>
                  <line x1={raysObjX} y1={raysObjTopY} x2={r2Hit.x} y2={r2Hit.y} stroke="#fde047" strokeWidth="1.6" opacity="0.78" />
                  <line x1={r2Hit.x} y1={r2Hit.y} x2="100" y2={r2Hit.y} stroke="#34d399" strokeWidth="1.8" opacity="0.88" />
                  <circle className="cr-p2" cx={raysObjX} cy={raysObjTopY} r="4" fill="#facc15" />
                </g>
              )}

              {/* Rule 3: Through C -> Reflects straight back */}
              {(activeRule === "all" || activeRule === "center") && (
                <g>
                  <line x1={raysObjX} y1={raysObjTopY} x2={r3Hit.x} y2={r3Hit.y} stroke="#f472b6" strokeWidth="1.8" opacity="0.85" />
                  <circle className="cr-p3" cx={raysObjX} cy={raysObjTopY} r="4" fill="#facc15" />
                </g>
              )}

              {/* Preview Inverted Image in "all" */}
              {activeRule === "all" && (
                <g>
                  <line x1={raysPreviewTip.x} y1={raysCy} x2={raysPreviewTip.x} y2={raysPreviewTip.y - 3} stroke="#38bdf8" strokeWidth="2.8" />
                  <polygon
                    points={`${raysPreviewTip.x},${raysPreviewTip.y} ${raysPreviewTip.x - 4},${raysPreviewTip.y - 7} ${raysPreviewTip.x + 4},${raysPreviewTip.y - 7}`}
                    fill="#38bdf8"
                  />
                  <text x={raysPreviewTip.x} y={raysPreviewTip.y + 13} textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#7dd3fc">
                    বাস্তব প্রতিবিম্ব
                  </text>
                </g>
              )}

              <text x="250" y="216" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#94a3b8">
                অবতল দর্পণে প্রতিফলিত রশ্মিগুলো সত্যিই একে অপরকে ছেদ করলে বাস্তব ও উল্টো প্রতিবিম্ব তৈরি হয়
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === "image" && (
        <div className="space-y-3">
          {/* 6 Case Presets */}
          <div className="flex flex-wrap gap-1.5">
            {CASE_BUTTONS.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  if (btn.id === "infinity") {
                    setIsInfinity(true);
                  } else {
                    setIsInfinity(false);
                    if (btn.distPx) setObjDistPx(btn.distPx);
                  }
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  activePreset === btn.id
                    ? "bg-amber-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 540 242" className="w-full max-w-2xl" role="img" aria-label="অবতল দর্পণে ৬টি অবস্থানে প্রতিবিম্ব গঠন">
              {/* Principal Axis */}
              <line x1="20" y1={imgCy} x2="520" y2={imgCy} stroke="#475569" strokeWidth="1.4" strokeDasharray="6 4" />

              {/* Concave Mirror Arc + Outer Silvering */}
              <path d={imgArcD} fill="none" stroke="#bae6fd" strokeWidth="5" strokeLinecap="round" />
              {buildOuterHatch(drawCenterX, imgCy, drawR, -0.28, 0.28, 12).map((m, i) => (
                <line key={i} x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke="#ef4444" strokeWidth="1.3" opacity="0.85" />
              ))}

              {/* Points C, F, P */}
              <circle cx={imgCenterX} cy={imgCy} r="3.8" fill="#f59e0b" />
              <text x={imgCenterX} y={imgCy - 9} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">C</text>
              <circle cx={imgFocusX} cy={imgCy} r="3.8" fill="#f43f5e" />
              <text x={imgFocusX} y={imgCy - 9} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">F</text>
              <circle cx={imgPoleX} cy={imgCy} r="3.6" fill="#22d3ee" />
              <text x={imgPoleX + 12} y={imgCy + 14} textAnchor="middle" fontSize="10" fontWeight="800" fill="#67e8f9">P</text>

              {isInfinity ? (
                <>
                  {infBeams.map((b, i) => (
                    <g key={i}>
                      <line x1="26" y1={b.ry} x2={b.hx} y2={b.ry} stroke="#fde047" strokeWidth="1.5" opacity="0.65" />
                      <line x1={b.hx} y1={b.ry} x2={b.endX} y2={b.endY} stroke="#38bdf8" strokeWidth="1.6" opacity="0.78" />
                    </g>
                  ))}
                  <circle cx={imgFocusX} cy={imgCy} r="5.5" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.5" />
                  <text x={imgFocusX} y={imgCy + 17} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7dd3fc">
                    বিন্দুবৎ প্রতিবিম্ব (F-এ)
                  </text>
                  {infBeams.map((_, i) => (
                    <circle key={i} className="cm-inf-photon" cx="26" cy={imgCy} r="3.8" fill="#facc15" />
                  ))}
                </>
              ) : (
                <>
                  {/* Object Arrow */}
                  <line x1={objX} y1={imgCy} x2={objX} y2={objTopY + 5} stroke="#f59e0b" strokeWidth="3.4" strokeLinecap="round" />
                  <polygon points={`${objX},${objTopY} ${objX - 5},${objTopY + 9} ${objX + 5},${objTopY + 9}`} fill="#fde047" />
                  <text x={objX} y={imgCy - 40} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#fde047">
                    বস্তু ({toBanglaDigits(uCm)} cm)
                  </text>

                  {/* Ray 1: Parallel -> through F */}
                  <line x1={objX} y1={iRay1HitY} x2={iRay1HitX} y2={iRay1HitY} stroke="#fde047" strokeWidth="1.6" opacity="0.72" />
                  <line x1={iRay1HitX} y1={iRay1HitY} x2={iRay1EndX} y2={iRay1EndY} stroke="#38bdf8" strokeWidth="1.7" opacity="0.82" />

                  {/* Ray 4: To Pole P -> Symmetric reflection */}
                  <line x1={objX} y1={objTopY} x2={imgPoleX} y2={imgCy} stroke="#fb923c" strokeWidth="1.6" opacity="0.72" />
                  <line x1={imgPoleX} y1={imgCy} x2={iRay4EndX} y2={iRay4EndY} stroke="#34d399" strokeWidth="1.7" opacity="0.82" />

                  {/* Virtual backward extensions when object is between F and P */}
                  {isVirtual && (
                    <>
                      <line x1={iRay1HitX} y1={iRay1HitY} x2={intersection.x} y2={intersection.y} stroke="#7dd3fc" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.78" />
                      <line x1={imgPoleX} y1={imgCy} x2={intersection.x} y2={intersection.y} stroke="#6ee7b7" strokeWidth="1.3" strokeDasharray="4 4" opacity="0.78" />
                      <line x1={intersection.x} y1={imgCy} x2={intersection.x} y2={intersection.y + 4} stroke="#34d399" strokeWidth="3.2" strokeDasharray="3 2" />
                      <polygon
                        points={`${intersection.x},${intersection.y} ${intersection.x - 5},${intersection.y + 9} ${intersection.x + 5},${intersection.y + 9}`}
                        fill="#6ee7b7"
                      />
                      <text x={intersection.x} y={Math.max(18, intersection.y - 7)} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#6ee7b7">
                        অবাস্তব ও বিবর্ধিত প্রতিবিম্ব
                      </text>
                    </>
                  )}

                  {/* Real inverted image when u > f */}
                  {!isVirtual && !atFocus && intersection.x >= 26 && intersection.y <= 218 && (
                    <g>
                      <line x1={intersection.x} y1={imgCy} x2={intersection.x} y2={intersection.y - 4} stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
                      <polygon
                        points={`${intersection.x},${intersection.y} ${intersection.x - 5},${intersection.y - 9} ${intersection.x + 5},${intersection.y - 9}`}
                        fill="#38bdf8"
                      />
                      <text x={intersection.x} y={Math.min(220, intersection.y + 13)} textAnchor="middle" fontSize="9" fontWeight="700" fill="#7dd3fc">
                        প্রতিবিম্ব
                      </text>
                    </g>
                  )}

                  {/* Animated Photons */}
                  <circle className="cm-p1" cx={objX} cy={iRay1HitY} r="4" fill="#facc15" />
                  <circle className="cm-p4" cx={objX} cy={objTopY} r="4" fill="#fb923c" />
                </>
              )}

              <text x="270" y="232" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={statusInfo.color}>
                {statusInfo.text}
              </text>
            </svg>
          </div>

          {!isInfinity && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900/40 dark:bg-amber-950/20">
              <div className="mb-1 flex flex-wrap justify-between gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
                <span>দর্পণ থেকে বস্তুর দূরত্ব (u) সরিয়ে দেখো (যেখানে f = ১৪ cm, R = ২৮ cm)</span>
                <span>বস্তুর দূরত্ব u = {toBanglaDigits(uCm)} cm</span>
              </div>
              <input
                type="range"
                min={38}
                max={240}
                step={2}
                value={objDistPx}
                onChange={(e) => setObjDistPx(Number(e.target.value))}
                aria-label="অবতল দর্পণ থেকে বস্তুর দূরত্ব পরিবর্তন"
                className="w-full accent-amber-600"
              />
            </div>
          )}
        </div>
      )}

      {mode === "uses" && (
        <div className="space-y-3">
          <p className="rounded-xl bg-cyan-50 px-4 py-2 text-xs font-semibold text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200">
            {useCase === "torch"
              ? "টর্চলাইট ও গাড়ির হেডলাইট: বাল্বটি ঠিক ফোকাস (F) বিন্দুতে বসানো হয়! ফলে প্রতিফলিত আলো সমান্তরাল রশ্মিগুচ্ছ হয়ে বহু দূর পর্যন্ত যায়।"
              : useCase === "dentist"
              ? "ডেন্টিস্ট বা শেভিং মিরর: দাঁত বা মুখকে F ও P-এর মাঝে রাখা হয় — এতে আয়নার ভেতরে সোজা এবং অনেক বড় (বিবর্ধিত) প্রতিবিম্ব দেখা যায়!"
              : "সোলার কুকার: সূর্য থেকে আসা সমান্তরাল তাপ ও আলোকরশ্মি দর্পণে প্রতিফলিত হয়ে ঠিক ফোকাস (F) বিন্দুতে জমা হয় — এতে প্রচণ্ড তাপ তৈরি হয়!"}
          </p>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg viewBox="0 0 500 212" className="w-full max-w-2xl" role="img" aria-label="অবতল দর্পণের বাস্তব ব্যবহার">
              {useCase !== "dentist" ? (
                <>
                  {/* Concave Mirror facing RIGHT at poleX=115, centerX=235, focusX=175 */}
                  <line x1="65" y1="108" x2="472" y2="108" stroke="#334155" strokeWidth="1.2" strokeDasharray="5 4" />
                  <path d={buildArcPath(235, 108, 120, Math.PI - 0.44, Math.PI + 0.44)} fill="none" stroke="#bae6fd" strokeWidth="5.5" strokeLinecap="round" />
                  <circle cx="175" cy="108" r="4" fill="#f43f5e" />
                  <text x="175" y="124" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fda4af">F</text>

                  {useCase === "torch" ? (
                    <>
                      {/* Bulb at F */}
                      <circle cx="175" cy="108" r="8" fill="#fde047" opacity="0.9" />
                      <text x="175" y="94" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fde047">বাল্ব (F-এ)</text>
                      {[-36, -18, 18, 36].map((dy, i) => {
                        const ry = 108 + dy;
                        const hx = 235 - Math.sqrt(120 * 120 - dy * dy);
                        return (
                          <g key={i}>
                            <line x1="175" y1="108" x2={hx} y2={ry} stroke="#fde047" strokeWidth="1.4" opacity="0.55" />
                            <line x1={hx} y1={ry} x2="460" y2={ry} stroke="#38bdf8" strokeWidth="1.7" opacity="0.72" />
                          </g>
                        );
                      })}
                      <text x="330" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">
                        সমান্তরাল আলোকরশ্মি বহু দূর পর্যন্ত পৌঁছায় →
                      </text>
                    </>
                  ) : (
                    <>
                      {/* Cooking pot / solar focal target at F */}
                      <rect x="163" y="97" width="24" height="22" rx="4" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.5" />
                      <text x="175" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fca5a5">হাঁড়ি / উত্তপ্ত বিন্দু (F)</text>
                      {[-36, -18, 18, 36].map((dy, i) => {
                        const ry = 108 + dy;
                        const hx = 235 - Math.sqrt(120 * 120 - dy * dy);
                        return (
                          <g key={i}>
                            <line x1="460" y1={ry} x2={hx} y2={ry} stroke="#facc15" strokeWidth="1.5" opacity="0.6" />
                            <line x1={hx} y1={ry} x2="175" y2="108" stroke="#ef4444" strokeWidth="1.7" opacity="0.75" />
                          </g>
                        );
                      })}
                      <text x="330" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fca5a5">
                        সূর্যের সব তাপ একসাথে F বিন্দুতে জড়ো হচ্ছে!
                      </text>
                    </>
                  )}
                  {[-36, -18, 18, 36].map((_, i) => (
                    <circle key={i} className="cm-use-photon" cx="175" cy="108" r="3.8" fill="#facc15" />
                  ))}
                </>
              ) : (
                <>
                  {/* Dentist / Shaving Mirror: Concave at poleX=388 facing LEFT, F=310, tooth at 354 */}
                  <line x1="210" y1="108" x2="480" y2="108" stroke="#334155" strokeWidth="1.2" strokeDasharray="5 4" />
                  <path d={buildArcPath(232, 108, 156, -0.38, 0.38)} fill="none" stroke="#bae6fd" strokeWidth="5.5" strokeLinecap="round" />
                  <circle cx="310" cy="108" r="3.6" fill="#f43f5e" />
                  <text x="310" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fda4af">F</text>
                  {/* Small real tooth between F and P */}
                  <rect x="348" y="82" width="12" height="26" rx="4" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.4" />
                  <text x="354" y="75" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#fde047">দাঁত (আসল)</text>
                  {/* Giant magnified virtual upright tooth behind mirror */}
                  <rect x="424" y="42" width="30" height="66" rx="8" fill="#a7f3d0" stroke="#34d399" strokeWidth="1.8" strokeDasharray="4 2" opacity="0.72" />
                  <text x="439" y="34" textAnchor="middle" fontSize="9" fontWeight="700" fill="#6ee7b7">অনেক বড় প্রতিবিম্ব ✓</text>
                  {/* Eye looking */}
                  <ellipse cx="236" cy="148" rx="12" ry="7" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.3" />
                  <circle cx="240" cy="148" r="3.4" fill="#059669" />
                  <text x="236" y="166" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#cbd5e1">ডাক্তারের চোখ</text>
                  {/* Sight rays */}
                  <line x1="354" y1="82" x2="385" y2="82" stroke="#facc15" strokeWidth="1.4" opacity="0.65" />
                  <line x1="385" y1="82" x2="240" y2="148" stroke="#34d399" strokeWidth="1.5" opacity="0.75" />
                  <line x1="385" y1="82" x2="439" y2="42" stroke="#6ee7b7" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                  <line x1="354" y1="82" x2="388" y2="108" stroke="#facc15" strokeWidth="1.4" opacity="0.65" />
                  <line x1="388" y1="108" x2="240" y2="148" stroke="#34d399" strokeWidth="1.5" opacity="0.75" />
                  <line x1="388" y1="108" x2="439" y2="42" stroke="#6ee7b7" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                  {[0, 1].map((i) => (
                    <circle key={i} className="cm-use-photon" cx="354" cy="82" r="3.8" fill="#facc15" />
                  ))}
                  <text x="250" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#6ee7b7">
                    বস্তু F ও P-এর ভেতরে থাকলে আয়নায় সোজা ও অনেক বড় দেখায়!
                  </text>
                </>
              )}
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
