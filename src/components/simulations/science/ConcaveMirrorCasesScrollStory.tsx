"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface CaseStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  note: string;
  isInfinity: boolean;
  distPx: number;
}

const CASE_STEPS: CaseStep[] = [
  {
    id: 0,
    badge: "অবস্থান ১",
    tag: "অসীম (∞)",
    title: "বস্তু যখন অসীম দূরত্বে (∞)",
    body: (
      <div className="space-y-1.5 text-sm">
        <div>
          সূর্য, নক্ষত্র বা বহু দূরের কোনো বস্তু থেকে আসা আলোকরশ্মিগুলো দর্পণে{" "}
          <strong>প্রধান অক্ষের সমান্তরাল</strong> হয়ে আপতিত হয়। প্রতিফলনের পর
          সবগুলো রশ্মিই একসাথে সামনে <strong>প্রধান ফোকাস (F)</strong> বিন্দুতে
          এসে সত্যি সত্যি মিলিত হয়!
        </div>
        <div className="space-y-0.5 border-t border-current/15 pt-1.5 text-xs">
          <div>
            <strong>অবস্থান:</strong> ঠিক প্রধান ফোকাসে (<strong>F-এ</strong>) ·{" "}
            <strong>হিসাব (f = ১৪ cm):</strong> u = ∞ ⇒ <strong>v = ১৪ cm</strong>
          </div>
          <div>
            <strong>প্রকৃতি ও আকার:</strong> <strong>বাস্তব, উল্টো</strong> ও{" "}
            <strong>অত্যন্ত খর্বিত (বিন্দুবৎ)</strong> — কারণ সব আলো এক বিন্দুতে
            জমা হয়েছে।
          </div>
          <div>
            <strong>বাস্তব ব্যবহার:</strong> <strong>সৌরচুল্লি (Solar Cooker)</strong>{" "}
            ও স্যাটেলাইট <strong>ডিশ অ্যান্টেনা</strong> (সব তাপ/সংকেত F-এ জড়ো
            করে)।
          </div>
        </div>
      </div>
    ),
    note: "অবস্থান ১ (∞): সমান্তরাল আলো প্রতিফলিত হয়ে ঠিক F বিন্দুতে বিন্দুবৎ ও বাস্তব প্রতিবিম্ব বানায়।",
    isInfinity: true,
    distPx: 215,
  },
  {
    id: 1,
    badge: "অবস্থান ২",
    tag: "C-এর বাইরে",
    title: "বস্তু যখন বক্রতার কেন্দ্র (C)-এর বাইরে",
    body: (
      <div className="space-y-1.5 text-sm">
        <div>
          বস্তুর মাথা থেকে <strong>১ম রশ্মি (সমান্তরাল → F)</strong> এবং{" "}
          <strong>২য় রশ্মি (মেরু P → সমান কোণ ∠i = ∠r)</strong> প্রতিফলিত হয়ে
          দর্পণের সামনে <strong>C ও F-এর মাঝখানে</strong> প্রধান অক্ষের নিচে
          সত্যি ছেদ করে।
        </div>
        <div className="space-y-0.5 border-t border-current/15 pt-1.5 text-xs">
          <div>
            <strong>অবস্থান:</strong> <strong>C ও F-এর মাঝে</strong> ·{" "}
            <strong>হিসাব (f = ১৪ cm):</strong> u = ৪৩ cm ⇒{" "}
            <strong>v ≈ ২০.৮ cm</strong> (১৪ &lt; ২০.৮ &lt; ২৮)
          </div>
          <div>
            <strong>প্রকৃতি ও আকার:</strong> <strong>বাস্তব, উল্টো</strong> ও{" "}
            <strong>খর্বিত (ছোট)</strong> — বিবর্ধন{" "}
            <strong>|m| = ২০.৮ / ৪৩ ≈ ০.৪৮</strong> (আসলের প্রায় অর্ধেক!)।
          </div>
          <div>
            <strong>কেন বাস্তব ও উল্টো?</strong> রশ্মি দুটি সামনে সত্যি মিলেছে
            (তাই পর্দায় ধরা যাবে = বাস্তব) এবং প্রধান অক্ষের নিচে মিলেছে (তাই
            মাথা নিচে = উল্টো)।
          </div>
        </div>
      </div>
    ),
    note: "অবস্থান ২: প্রতিবিম্ব C ও F-এর মাঝে — বাস্তব, উল্টো ও আকারে প্রায় অর্ধেক ছোট।",
    isInfinity: false,
    distPx: 215,
  },
  {
    id: 2,
    badge: "অবস্থান ৩",
    tag: "ঠিক C-তে",
    title: "বস্তু যখন ঠিক বক্রতার কেন্দ্র (C)-তে",
    body: (
      <div className="space-y-1.5 text-sm">
        <div>
          এটি একটি বিশেষ ভারসাম্যের অবস্থান! বস্তুটিকে ঠিক{" "}
          <strong>C (২f দূরত্ব)</strong>-তে রাখলে সমান্তরাল রশ্মিটি F দিয়ে নেমে
          এবং মেরু P-তে পড়া রশ্মিটি প্রতিফলিত হয়ে ঠিক{" "}
          <strong>C বিন্দুর নিচেই</strong> একে অপরকে ছেদ করে!
        </div>
        <div className="space-y-0.5 border-t border-current/15 pt-1.5 text-xs">
          <div>
            <strong>অবস্থান:</strong> <strong>ঠিক C-তেই</strong> ·{" "}
            <strong>হিসাব (f = ১৪ cm):</strong> u = ২৮ cm ⇒{" "}
            <strong>v = ২৮ cm</strong> (u = v = R)
          </div>
          <div>
            <strong>প্রকৃতি ও আকার:</strong> <strong>বাস্তব, উল্টো</strong> ও{" "}
            <strong>বস্তুর ঠিক সমান আকারের</strong> — বিবর্ধন{" "}
            <strong>|m| = ২৮ / ২৮ = ১</strong>!
          </div>
          <div>
            <strong>মনে রাখার কৌশল:</strong> বস্তু C-তে = প্রতিবিম্বও C-তে;
            কেবল উল্টে যায়, ছোট বা বড় হয় না!
          </div>
        </div>
      </div>
    ),
    note: "অবস্থান ৩: প্রতিবিম্ব ঠিক C-তে — বাস্তব, উল্টো ও মূল বস্তুর হুবহু সমান আকারের!",
    isInfinity: false,
    distPx: 140,
  },
  {
    id: 3,
    badge: "অবস্থান ৪",
    tag: "C ও F-এর মাঝে",
    title: "বস্তু যখন C ও F-এর মাঝে",
    body: (
      <div className="space-y-1.5 text-sm">
        <div>
          বস্তু আরও কাছে (<strong>C ও F-এর মাঝে</strong>) এগিয়ে এলে প্রতিফলিত
          রশ্মি দুটি দর্পণ থেকে আরও দূরে গিয়ে <strong>C-এর বাইরে</strong> একে
          অপরকে ছেদ করে। <em>(লক্ষ করো: এটি অবস্থান ২-এর ঠিক উল্টো!)</em>
        </div>
        <div className="space-y-0.5 border-t border-current/15 pt-1.5 text-xs">
          <div>
            <strong>অবস্থান:</strong> <strong>C-এর বাইরে (দূরে)</strong> ·{" "}
            <strong>হিসাব (f = ১৪ cm):</strong> u = ২১ cm ⇒{" "}
            <strong>v = ৪২ cm</strong> (v &gt; ২৮)
          </div>
          <div>
            <strong>প্রকৃতি ও আকার:</strong> <strong>বাস্তব, উল্টো</strong> ও{" "}
            <strong>বিবর্ধিত (বড়)</strong> — বিবর্ধন{" "}
            <strong>|m| = ৪২ / ২১ = ২</strong> (আসলের <strong>দ্বিগুণ</strong>{" "}
            বড়!)।
          </div>
          <div>
            <strong>বাস্তব ব্যবহার:</strong> <strong>সিনেমা প্রজেক্টর</strong> ও
            ফ্লাডলাইটে ছোট উৎস থেকে পর্দায় বড় বাস্তব ছবি ফেলতে এই নীতি ব্যবহার
            হয়।
          </div>
        </div>
      </div>
    ),
    note: "অবস্থান ৪: প্রতিবিম্ব C-এর বাইরে — বাস্তব, উল্টো ও আসলের দ্বিগুণ বড় (বিবর্ধিত)!",
    isInfinity: false,
    distPx: 105,
  },
  {
    id: 4,
    badge: "অবস্থান ৫",
    tag: "ঠিক F-এ",
    title: "বস্তু যখন ঠিক প্রধান ফোকাস (F)-এ",
    body: (
      <div className="space-y-1.5 text-sm">
        <div>
          বস্তুটিকে ঠিক <strong>প্রধান ফোকাস (F)</strong> বিন্দুতে রাখলে
          প্রতিফলনের পর রশ্মি দুটি <strong>একেবারে সমান্তরাল</strong> হয়ে সামনের
          দিকে ছুটতে থাকে — তাই এরা কাছাকাছি কোথাও না মিলে বহু দূরে{" "}
          <strong>অসীমে</strong> মিলিত হবে বলে ধরা হয়!
        </div>
        <div className="space-y-0.5 border-t border-current/15 pt-1.5 text-xs">
          <div>
            <strong>অবস্থান:</strong> <strong>অসীম দূরত্বে (∞)</strong> ·{" "}
            <strong>হিসাব (f = ১৪ cm):</strong> u = ১৪ cm ⇒ 1/v = ০ ⇒{" "}
            <strong>v = ∞</strong>
          </div>
          <div>
            <strong>প্রকৃতি ও আকার:</strong> <strong>বাস্তব, উল্টো</strong> ও{" "}
            <strong>অত্যন্ত বিবর্ধিত (বিশাল বড়)</strong>।
          </div>
          <div>
            <strong>বাস্তব ব্যবহার:</strong> <strong>টর্চলাইট, সার্চলাইট</strong>{" "}
            ও <strong>গাড়ির হেডলাইট</strong> — বাল্বটি F-এ বসানো থাকে বলে আলো
            সমান্তরাল হয়ে বহু দূর যায়!
          </div>
        </div>
      </div>
    ),
    note: "অবস্থান ৫: প্রতিফলিত রশ্মি সমান্তরাল → প্রতিবিম্ব অসীমে ও অত্যন্ত বড়!",
    isInfinity: false,
    distPx: 70,
  },
  {
    id: 5,
    badge: "অবস্থান ৬",
    tag: "F ও P-এর মাঝে ★",
    title: "বস্তু যখন F ও P-এর মাঝে (সবচেয়ে মজার ব্যতিক্রম!)",
    body: (
      <div className="space-y-1.5 text-sm">
        <div>
          অবতল দর্পণে এই <strong>একমাত্র অবস্থানেই</strong> প্রতিফলিত রশ্মি
          দুটি সামনে আর মিলিত হতে পারে না — বরং ছড়িয়ে পড়ে! তাই চোখ সেগুলোকে{" "}
          <strong>পেছনের দিকে ডটেড রেখায়</strong> বাড়ালে দর্পণের পেছনে{" "}
          <strong>প্রধান অক্ষের ওপরেই</strong> মিলিত হয়!
        </div>
        <div className="space-y-0.5 border-t border-current/15 pt-1.5 text-xs">
          <div>
            <strong>অবস্থান:</strong> <strong>দর্পণের পেছনে</strong> ·{" "}
            <strong>হিসাব (f = ১৪ cm):</strong> u = ৮.৪ cm ⇒{" "}
            <strong>v = −২১ cm</strong> (পেছনে ২১ cm)
          </div>
          <div>
            <strong>প্রকৃতি ও আকার:</strong> <strong>অবাস্তব, সোজা</strong> ও{" "}
            <strong>বিবর্ধিত (বড়)</strong> — বিবর্ধন{" "}
            <strong>|m| = ২১ / ৮.৪ = ২.৫</strong> (আসলের আড়াই গুণ বড়!)।
          </div>
          <div>
            <strong>বাস্তব ব্যবহার:</strong> <strong>দাঁতের ডাক্তারের আয়না</strong>{" "}
            ও <strong>শেভিং/মেকআপ মিরর</strong> — মুখ বা দাঁত খুব কাছে ধরলে
            সোজা ও বিশাল বড় দেখায়!
          </div>
        </div>
      </div>
    ),
    note: "অবস্থান ৬ (ব্যতিক্রম!): একমাত্র এই অবস্থানেই প্রতিবিম্ব আয়নার পেছনে অবাস্তব, সোজা ও বড় ✓",
    isInfinity: false,
    distPx: 42,
  },
];

function buildArcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  steps = 28
): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = startAngle + ((endAngle - startAngle) * i) / steps;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

function buildOuterHatch(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
  count = 12
) {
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
  const t =
    ((p1x - p3x) * (p3y - p4y) - (p1y - p3y) * (p3x - p4x)) / denom;
  return {
    x: p1x + t * (p2x - p1x),
    y: p1y + t * (p2y - p1y),
  };
}

export function ConcaveMirrorCasesScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [isInfinity, setIsInfinity] = useState<boolean>(true);
  const [objDistPx, setObjDistPx] = useState<number>(215);
  const [speed, setSpeed] = useState<number>(0.5);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  useEffect(() => {
    let rafId = 0;

    function updateStepFromScroll() {
      const vh = window.innerHeight;
      const isDesktop = window.innerWidth >= 768;
      const focalY = vh * (isDesktop ? 0.46 : 0.68);

      let closestIdx = 0;
      let minDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveStep((prev) => {
        if (prev !== closestIdx) {
          const next = CASE_STEPS[closestIdx];
          if (next) {
            setIsInfinity(next.isInfinity);
            setObjDistPx(next.distPx);
          }
          return closestIdx;
        }
        return prev;
      });
    }

    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateStepFromScroll();
      });
    }

    updateStepFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Exact geometry matching ConcaveMirrorImageLab (viewBox 540 x 242)
  const imgCy = 126;
  const imgPoleX = 330;
  const imgFPx = 70; // 14 cm (5 px = 1 cm)
  const imgRPx = 140; // 28 cm
  const imgFocusX = imgPoleX - imgFPx; // 260
  const imgCenterX = imgPoleX - imgRPx; // 190
  const drawR = 230;
  const drawCenterX = imgPoleX - drawR;
  const imgArcD = buildArcPath(drawCenterX, imgCy, drawR, -0.28, 0.28);

  const objX = imgPoleX - objDistPx;
  const objHeight = 32;
  const objTopY = imgCy - objHeight; // 94
  const atFocus = !isInfinity && Math.abs(objDistPx - imgFPx) < 6;
  const isVirtual = !isInfinity && !atFocus && objDistPx < imgFPx;

  // Ray 1 (Parallel -> F) and Ray 4 (Pole P -> symmetric)
  const iRay1HitX =
    drawCenterX + Math.sqrt(drawR * drawR - objHeight * objHeight);
  const iRay1HitY = objTopY;
  const iRay1Vx = imgFocusX - iRay1HitX;
  const iRay1Vy = imgCy - iRay1HitY;

  const iRay4RefVx = objX - imgPoleX;
  const iRay4RefVy = objHeight;

  const intersection =
    !isInfinity && !atFocus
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

  const r1FwdK = isVirtual
    ? 1.45
    : atFocus
      ? 2.8
      : Math.max(
          1.2,
          (iRay1HitX - Math.max(30, intersection.x - 24)) /
            Math.max(1, -iRay1Vx)
        );
  const iRay1EndX = iRay1HitX + iRay1Vx * r1FwdK;
  const iRay1EndY = iRay1HitY + iRay1Vy * r1FwdK;

  const r4FwdK = isVirtual
    ? 0.9
    : atFocus
      ? 2.6
      : Math.max(
          1.0,
          (imgPoleX - Math.max(30, intersection.x - 24)) /
            Math.max(1, -iRay4RefVx)
        );
  const iRay4EndX = imgPoleX + iRay4RefVx * r4FwdK;
  const iRay4EndY = imgCy + iRay4RefVy * r4FwdK;

  const infOffsets = [-42, -21, 21, 42];
  const infBeams = infOffsets.map((dy) => {
    const ry = imgCy + dy;
    const hx = drawCenterX + Math.sqrt(drawR * drawR - dy * dy);
    const vx = imgFocusX - hx;
    const vy = imgCy - ry;
    return { ry, hx, endX: hx + vx * 1.45, endY: ry + vy * 1.45 };
  });

  const uCm = (objDistPx / 5).toFixed(objDistPx % 5 === 0 ? 0 : 1);
  const fCm = imgFPx / 5; // 14 cm

  const statusText = isInfinity
    ? "অসীমে (∞): বাস্তব, উল্টো ও বিন্দুবৎ প্রতিবিম্ব (ঠিক F-এ)"
    : atFocus
      ? "ঠিক F-এ: রশ্মি দুটি সমান্তরাল → প্রতিবিম্ব অসীমে (∞) ও অত্যন্ত বিবর্ধিত!"
      : isVirtual
        ? `F ও P-এর মাঝে (u = ${toBanglaDigits(uCm)} cm): আয়নার পেছনে অবাস্তব, সোজা ও বড় প্রতিবিম্ব ✓`
        : Math.abs(objDistPx - imgRPx) <= 4
          ? "ঠিক C-তে (u = ২৮ cm): বাস্তব, উল্টো ও বস্তুর সমান আকারের প্রতিবিম্ব!"
          : objDistPx > imgRPx
            ? `C-এর বাইরে (u = ${toBanglaDigits(uCm)} cm): C ও F-এর মাঝে বাস্তব, উল্টো ও ছোট প্রতিবিম্ব`
            : `C ও F-এর মাঝে (u = ${toBanglaDigits(uCm)} cm): C-এর বাইরে বাস্তব, উল্টো ও বড় প্রতিবিম্ব`;

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const sim = { t: 0 };
      const render = () => {
        const t = sim.t;
        if (isInfinity) {
          const dots =
            stageRef.current?.querySelectorAll<SVGCircleElement>(
              ".cmc-inf-photon"
            ) ?? [];
          dots.forEach((el, idx) => {
            const b = infBeams[idx];
            if (!b) return;
            const p = (t * 0.45 + idx * 0.1) % 1;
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
          const p = (t * 0.45) % 1;
          const p1 =
            stageRef.current?.querySelector<SVGCircleElement>(".cmc-p1");
          const p4 =
            stageRef.current?.querySelector<SVGCircleElement>(".cmc-p4");

          if (p1) {
            if (p < 0.5) {
              const q = p / 0.5;
              p1.setAttribute(
                "cx",
                (objX + (iRay1HitX - objX) * q).toFixed(1)
              );
              p1.setAttribute("cy", iRay1HitY.toFixed(1));
              p1.setAttribute("fill", "#facc15");
            } else {
              const q = (p - 0.5) / 0.5;
              p1.setAttribute(
                "cx",
                (iRay1HitX + (iRay1EndX - iRay1HitX) * q).toFixed(1)
              );
              p1.setAttribute(
                "cy",
                (iRay1HitY + (iRay1EndY - iRay1HitY) * q).toFixed(1)
              );
              p1.setAttribute("fill", "#38bdf8");
            }
          }
          if (p4) {
            if (p < 0.5) {
              const q = p / 0.5;
              p4.setAttribute(
                "cx",
                (objX + (imgPoleX - objX) * q).toFixed(1)
              );
              p4.setAttribute("cy", (objTopY + (imgCy - objTopY) * q).toFixed(1));
              p4.setAttribute("fill", "#fb923c");
            } else {
              const q = (p - 0.5) / 0.5;
              p4.setAttribute(
                "cx",
                (imgPoleX + (iRay4EndX - imgPoleX) * q).toFixed(1)
              );
              p4.setAttribute(
                "cy",
                (imgCy + (iRay4EndY - imgCy) * q).toFixed(1)
              );
              p4.setAttribute("fill", "#34d399");
            }
          }
        }
      };

      render();
      const tl = gsap.timeline({ repeat: -1 });
      tl.to(sim, { t: 5, duration: 5, ease: "none", onUpdate: render });
      tl.timeScale(speed);
      if (!isPlaying) tl.pause();
      tlRef.current = tl;
    },
    { scope: stageRef, dependencies: [isInfinity, objDistPx], revertOnUpdate: true }
  );

  const handleSpeedChange = (nextSpeed: number) => {
    setSpeed(nextSpeed);
    if (tlRef.current) tlRef.current.timeScale(nextSpeed);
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

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = CASE_STEPS[idx];
    if (next) {
      setIsInfinity(next.isInfinity);
      setObjDistPx(next.distPx);
    }
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  const current = CASE_STEPS[activeStep] ?? CASE_STEPS[0];

  return (
    <div
      data-concave-cases-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:gap-8 md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: 6 scrolling case cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {CASE_STEPS.map((step, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;

          return (
            <button
              key={step.id}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => scrollToStep(idx)}
              className={cn(
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left sm:px-5 sm:py-4 transition-all duration-300",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge} / {toBanglaDigits(CASE_STEPS.length)}
                </span>
                <span
                  className={cn(
                    "rounded bg-surface-muted px-1.5 py-0.5 text-[11px] font-semibold transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>

              <div
                className={cn(
                  "text-base font-bold leading-snug transition-colors duration-300",
                  "text-foreground"
                )}
              >
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-sm leading-relaxed transition-colors duration-300",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky GSAP 6-case concave mirror lab */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200 pb-2 sm:mb-3 sm:gap-2 sm:pb-3 dark:border-slate-800">
            <div className="min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                GSAP অ্যানিমেশন · অবতল দর্পণে ৬টি অবস্থান
              </span>
              <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                {current.badge}: {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1" aria-label="অবস্থান সূচক">
              {CASE_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`${s.badge}: ${s.tag}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/50"
                        : "w-2 bg-slate-300 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mb-2 hidden rounded-xl sm:mb-3 sm:block bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-950 dark:bg-amber-950/35 dark:text-amber-200">
            {current.note}
          </div>

          <div className="flex justify-center overflow-hidden rounded-xl bg-slate-950 p-1.5 sm:p-3">
            <svg
              viewBox="0 0 540 242"
              className="w-full"
              role="img"
              aria-label="অবতল দর্পণে ৬টি অবস্থানে প্রতিবিম্ব গঠন"
            >
              {/* Principal Axis */}
              <line
                x1="20"
                y1={imgCy}
                x2="520"
                y2={imgCy}
                stroke="#475569"
                strokeWidth="1.4"
                strokeDasharray="6 4"
              />

              {/* Concave Mirror Arc + Outer Silvering */}
              <path
                d={imgArcD}
                fill="none"
                stroke="#bae6fd"
                strokeWidth="5"
                strokeLinecap="round"
              />
              {buildOuterHatch(drawCenterX, imgCy, drawR, -0.28, 0.28, 12).map(
                (m, i) => (
                  <line
                    key={i}
                    x1={m.x1}
                    y1={m.y1}
                    x2={m.x2}
                    y2={m.y2}
                    stroke="#ef4444"
                    strokeWidth="1.3"
                    opacity="0.85"
                  />
                )
              )}

              {/* Points C, F, P */}
              <circle cx={imgCenterX} cy={imgCy} r="3.8" fill="#f59e0b" />
              <text x={imgCenterX} y={imgCy - 9} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">
                C
              </text>
              <circle cx={imgFocusX} cy={imgCy} r="3.8" fill="#f43f5e" />
              <text x={imgFocusX} y={imgCy - 9} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fda4af">
                F
              </text>
              <circle cx={imgPoleX} cy={imgCy} r="3.6" fill="#22d3ee" />
              <text x={imgPoleX + 12} y={imgCy + 14} textAnchor="middle" fontSize="10" fontWeight="800" fill="#67e8f9">
                P
              </text>

              {isInfinity ? (
                <>
                  {infBeams.map((b, i) => (
                    <g key={i}>
                      <line x1="26" y1={b.ry} x2={b.hx} y2={b.ry} stroke="#fde047" strokeWidth="1.5" opacity="0.65" />
                      <line x1={b.hx} y1={b.ry} x2={b.endX} y2={b.endY} stroke="#38bdf8" strokeWidth="1.7" opacity="0.82" />
                    </g>
                  ))}
                  <circle cx={imgFocusX} cy={imgCy} r="5.5" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.5" />
                  <text x={imgFocusX} y={imgCy + 17} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#7dd3fc">
                    বিন্দুবৎ প্রতিবিম্ব (F-এ)
                  </text>
                  {infBeams.map((_, i) => (
                    <circle key={i} className="cmc-inf-photon" cx="26" cy={imgCy} r="3.8" fill="#facc15" />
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
                  <line x1={objX} y1={iRay1HitY} x2={iRay1HitX} y2={iRay1HitY} stroke="#fde047" strokeWidth="1.6" opacity="0.78" />
                  <line x1={iRay1HitX} y1={iRay1HitY} x2={iRay1EndX} y2={iRay1EndY} stroke="#38bdf8" strokeWidth="1.8" opacity="0.85" />

                  {/* Ray 4: To Pole P -> Symmetric reflection */}
                  <line x1={objX} y1={objTopY} x2={imgPoleX} y2={imgCy} stroke="#fb923c" strokeWidth="1.6" opacity="0.78" />
                  <line x1={imgPoleX} y1={imgCy} x2={iRay4EndX} y2={iRay4EndY} stroke="#34d399" strokeWidth="1.8" opacity="0.85" />

                  {/* Virtual backward extensions when object is between F and P */}
                  {isVirtual && (
                    <>
                      <line x1={iRay1HitX} y1={iRay1HitY} x2={intersection.x} y2={intersection.y} stroke="#7dd3fc" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.8" />
                      <line x1={imgPoleX} y1={imgCy} x2={intersection.x} y2={intersection.y} stroke="#6ee7b7" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.8" />
                      <line x1={intersection.x} y1={imgCy} x2={intersection.x} y2={intersection.y + 4} stroke="#34d399" strokeWidth="3.2" strokeDasharray="3 2" />
                      <polygon
                        points={`${intersection.x},${intersection.y} ${intersection.x - 5},${intersection.y + 9} ${intersection.x + 5},${intersection.y + 9}`}
                        fill="#6ee7b7"
                      />
                      <circle cx={intersection.x} cy={intersection.y} r="2.6" fill="#fde047" />
                      <text x={intersection.x} y={Math.max(18, intersection.y - 7)} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#6ee7b7">
                        অবাস্তব ও বিবর্ধিত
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
                      <circle cx={intersection.x} cy={intersection.y} r="2.6" fill="#fde047" />
                      <text x={intersection.x} y={Math.min(220, intersection.y + 13)} textAnchor="middle" fontSize="9" fontWeight="700" fill="#7dd3fc">
                        প্রতিবিম্ব
                      </text>
                    </g>
                  )}

                  {/* Parallel rays indicator at F */}
                  {atFocus && (
                    <text x="112" y="196" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#fde047">
                      সমান্তরাল রশ্মি → অসীমে (∞) মিলিত হয়
                    </text>
                  )}

                  {/* Animated Photons */}
                  <circle className="cmc-p1" cx={objX} cy={iRay1HitY} r="4" fill="#facc15" />
                  <circle className="cmc-p4" cx={objX} cy={objTopY} r="4" fill="#fb923c" />
                </>
              )}

              <text
                x="270"
                y="232"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill={isVirtual ? "#4ade80" : atFocus ? "#fbbf24" : "#7dd3fc"}
              >
                {statusText}
              </text>
            </svg>
          </div>

          {/* Interactive u Slider */}
          <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50/50 px-2.5 py-1.5 sm:mt-3 sm:px-3 sm:py-2 dark:border-amber-900/40 dark:bg-amber-950/20">
            <div className="mb-1 flex flex-wrap justify-between gap-2 text-xs font-bold text-amber-900 dark:text-amber-200">
              <span>বস্তুর দূরত্ব (u) সরাও (f = {toBanglaDigits(fCm)} cm, R = {toBanglaDigits(fCm * 2)} cm)</span>
              <span>{isInfinity ? "u = অসীম (∞)" : `u = ${toBanglaDigits(uCm)} cm`}</span>
            </div>
            <input
              type="range"
              min={38}
              max={240}
              step={2}
              value={objDistPx}
              onChange={(e) => {
                setIsInfinity(false);
                setObjDistPx(Number(e.target.value));
              }}
              aria-label="দর্পণ থেকে বস্তুর দূরত্ব পরিবর্তন"
              className="w-full accent-amber-600"
            />
          </div>

          {/* Playback & Speed Controls */}
          <div className="mt-3 hidden flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 sm:flex dark:border-slate-800">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-700"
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
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                গতি:
              </span>
              {[0.25, 0.5, 1, 1.5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSpeedChange(s)}
                  className={cn(
                    "rounded-md px-2 py-1 text-xs font-semibold transition",
                    speed === s
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                  )}
                >
                  {toBanglaDigits(s)}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
