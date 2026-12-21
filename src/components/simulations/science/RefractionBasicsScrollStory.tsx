"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn, toBanglaDigits } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

type DirectionMode = "air-to-water" | "water-to-air";

const N_AIR = 1.0;
const N_WATER = 1.33;
const CX = 235;
const CY = 108;
const RAY_LEN = 94;

function degToRad(d: number) {
  return (d * Math.PI) / 180;
}

function radToDeg(r: number) {
  return (r * 180) / Math.PI;
}

function computeSnell(mode: DirectionMode, angleDeg: number) {
  const n1 = mode === "air-to-water" ? N_AIR : N_WATER;
  const n2 = mode === "air-to-water" ? N_WATER : N_AIR;
  const sinR = Math.min(0.999, (n1 / n2) * Math.sin(degToRad(angleDeg)));
  const rDeg = radToDeg(Math.asin(sinR));
  const delta = Math.abs(angleDeg - rDeg);
  return { rDeg, delta };
}

function buildArcPath(
  cx: number,
  cy: number,
  radius: number,
  startDeg: number,
  endDeg: number
) {
  const s = degToRad(startDeg);
  const e = degToRad(endDeg);
  const x1 = cx + radius * Math.cos(s);
  const y1 = cy + radius * Math.sin(s);
  const x2 = cx + radius * Math.cos(e);
  const y2 = cy + radius * Math.sin(e);
  const sweep = endDeg >= startDeg ? 1 : 0;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 0 ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

interface RefBasicStep {
  id: number;
  badge: string;
  tag: string;
  title: string;
  body: React.ReactNode;
  caption: string;
  presetMode?: DirectionMode;
  presetAngle?: number;
}

const STEPS: RefBasicStep[] = [
  {
    id: 0,
    badge: "পরিচিতি",
    tag: "দুই মাধ্যম",
    title: "দুটি স্বচ্ছ মাধ্যমের সীমানাকে বলে বিভেদতল",
    body: (
      <>
        ধরো ওপরে <strong>বায়ু (হালকা মাধ্যম)</strong> আর নিচে{" "}
        <strong>পানি (ঘন মাধ্যম)</strong>। যে তলটি বায়ু ও পানিকে আলাদা করে
        রাখে তাকে বলে <strong>বিভেদতল</strong>। আপতন বিন্দুতে বিভেদতলের ওপর
        আঁকা খাড়া লম্বরেখাটিকে বলা হয় <strong>অভিলম্ব (Normal)</strong>।
      </>
    ),
    caption: "বায়ু হালকা মাধ্যম (বেগ বেশি), পানি ঘন মাধ্যম (বেগ কম) — মাঝখানে বিভেদতল।",
    presetMode: "air-to-water",
    presetAngle: 45,
  },
  {
    id: 1,
    badge: "কী?",
    tag: "সংজ্ঞা",
    title: "তির্যকভাবে ঢুকলেই আলো দিক বদলে বেঁকে যায়!",
    body: (
      <>
        আলো যখন এক স্বচ্ছ মাধ্যম (বায়ু) থেকে অন্য স্বচ্ছ মাধ্যমে (পানি){" "}
        <strong>তির্যকভাবে (বাঁকা হয়ে)</strong> প্রবেশ করে, তখন বিভেদতলে এসে
        এর <strong>দিক পরিবর্তন</strong> হয়। আলোর এই বেঁকে যাওয়ার ঘটনাকেই বলে{" "}
        <strong>আলোর প্রতিসরণ (Refraction of Light)</strong>! বায়ু থেকে পানিতে
        ঢুকলে আলো অভিলম্বের <strong>দিকে</strong> বেঁকে যায় (
        <span className="font-mono text-[0.92em]">i = 45° → r ≈ 32°</span>)।
      </>
    ),
    caption: "ডট দেওয়া সোজা পথ ছেড়ে আলো অভিলম্বের দিকে বেঁকে গেছে — এটিই আলোর প্রতিসরণ ✓",
    presetMode: "air-to-water",
    presetAngle: 45,
  },
  {
    id: 2,
    badge: "কেন? (উদাহরণ)",
    tag: "রাস্তা ও কাদা",
    title: "সহজ উদাহরণ: পাকা রাস্তা থেকে কাদায় গাড়ি চালালে কী হয়?",
    body: (
      <>
        আলো বেঁকে যাওয়া বুঝতে একটা চেনা দৃশ্য ভাবো! একটি খেলনা গাড়ি{" "}
        <strong>মসৃণ পাকা রাস্তা</strong> থেকে{" "}
        <strong>নরম কাদামাটিতে</strong> বাঁকা (তির্যক) হয়ে ঢুকছে:
        <br />
        • প্রথমে দুটো চাকাই রাস্তায় থাকে → গাড়ি সোজা চলে।
        <br />• সীমানায় পৌঁছালেই গাড়ির <strong>ডান চাকাটি আগে কাদায়</strong> ঢুকে{" "}
        <strong>ধীর</strong> হয়ে যায়!
        <br />• কিন্তু <strong>বাম চাকাটি</strong> তখনও পাকা রাস্তায়{" "}
        <strong>দ্রুত</strong> ঘুরতে থাকে বলে সেটি এগিয়ে যায় — ফলে পুরো গাড়িটি
        আপনা-আপনি <strong>ডান দিকে ঘুরে যায়</strong>!
        <br />• দুটো চাকা কাদায় ঢোকার পর আবার নতুন সোজা পথে চলতে থাকে।
      </>
    ),
    caption: "গাড়ির এক চাকা আগে কাদায় ধীর হয়, অন্য চাকা রাস্তায় দ্রুত থাকে — তাই গাড়ি ঘুরে যায়!",
    presetMode: "air-to-water",
    presetAngle: 45,
  },
  {
    id: 3,
    badge: "কেন? (আলো)",
    tag: "ফোটনের সারি",
    title: "ঠিক গাড়ির মতোই, আলোর এক প্রান্ত আগে পানিতে ঢোকে!",
    body: (
      <>
        আলোর রশ্মি আসলে খুব সরু একটি সুতা নয় — এতে পাশাপাশি অনেক{" "}
        <strong>ফোটন কণা</strong> (ছোট্ট সৈন্যের সারির মতো) একসাথে ছুটে আসে।
        যখন এই সারিটি <strong>তির্যকভাবে</strong> পানির গায়ে পড়ে, তখন:
        <br />• <strong>প্রথম ফোটনটি</strong> সবার আগে পানিতে ঢুকে{" "}
        <strong>ধীর</strong> হয়ে যায়।
        <br />• তখনও পাশের ফোটনগুলো <strong>বায়ুতে দ্রুত</strong> এগোতে থাকে!
        <br />• এভাবে একে একে সব ফোটন পানিতে ঢোকার সময় পুরো সারিটি{" "}
        <strong>কাত হয়ে অভিলম্বের দিকে</strong> ঘুরে যায়!
      </>
    ),
    caption: "একে একে প্রতিটি ফোটন পানিতে ঢুকে ধীর হচ্ছে — ফলে পুরো সারিটি ঘুরে যাচ্ছে ✓",
    presetMode: "air-to-water",
    presetAngle: 45,
  },
  {
    id: 4,
    badge: "কেন? (হিসাব)",
    tag: "অসমান পথ",
    title: "একই সময়ে এক পাশ কম, অন্য পাশ বেশি পথ যায়!",
    body: (
      <>
        এবার ওই মুহূর্তটা থামিয়ে দেখো: ঠিক যে সময়ে বাম পাশের প্রান্তটি (
        <strong>A</strong>) পানিতে ঢুকে <strong>ধীর বেগে ছোট পথ</strong>{" "}
        পেরোয়, ঠিক সেই <strong>একই সময়ে</strong> ডান পাশের প্রান্তটি (
        <strong>B</strong>) বায়ুতে থেকে <strong>দ্রুত বেগে বড় পথ</strong>{" "}
        পেরিয়ে আসে!
        <br />
        <br />
        দুই পাশের অতিক্রান্ত পথ সমান নয় বলেই তাদের সংযোগকারী রেখাটি আগের চেয়ে
        বেশি শুয়ে/কাত হয়ে যায় — আর ঠিক এ কারণেই{" "}
        <strong>আলো সোজা না গিয়ে বেঁকে যায়</strong>!
      </>
    ),
    caption: "একই সময়ে বায়ুতে বড় পথ, পানিতে ছোট পথ — তাই আলোর দিক ঘুরে যায় ✓",
    presetMode: "air-to-water",
    presetAngle: 45,
  },
  {
    id: 5,
    badge: "উল্টো পথ",
    tag: "ঘন → হালকা",
    title: "পানি থেকে বায়ুতে গেলে ঠিক উল্টো ঘটনা ঘটে!",
    body: (
      <>
        এবার গাড়ির উদাহরণটাই উল্টে ভাবো: <strong>কাদামাটি (পানি)</strong> থেকে{" "}
        <strong>পাকা রাস্তায় (বায়ু)</strong> বাঁকা হয়ে বের হলে যে চাকাটি{" "}
        <strong>আগে বায়ুতে বেরোয়</strong>, সেটি হঠাৎ <strong>দ্রুত</strong>{" "}
        হয়ে এগিয়ে যায় — আর অন্য প্রান্ত তখনও পানিতে ধীর থাকে! তাই এবার পুরো
        রশ্মিটি অভিলম্ব থেকে <strong>দূরে সরে যায়</strong> (
        <span className="font-mono text-[0.92em]">i = 32° → r ≈ 45°</span>)।
      </>
    ),
    caption: "পানিতে ধীর, বায়ুতে দ্রুত — তাই বের হওয়ার সময় রশ্মি অভিলম্ব থেকে দূরে বাঁকে ✓",
    presetMode: "water-to-air",
    presetAngle: 32,
  },
  {
    id: 6,
    badge: "কখন হয় না?",
    tag: "ব্যতিক্রম (i = 0°)",
    title: "লম্বভাবে পড়লে দুই পাশ একসাথে ঢোকে, তাই বাঁকে না!",
    body: (
      <>
        গাড়িটি যদি রাস্তার সীমানায় <strong>একদম সোজা লম্বভাবে</strong> ঢোকে,
        তাহলে দুই চাকাই <strong>একই মুহূর্তে</strong> কাদায় পড়বে ও দুটোই সমান
        ধীর হবে — ফলে গাড়ি কোনো দিকেই ঘুরবে না!
        <br />
        <br />
        আলোর ক্ষেত্রেও তাই: বিভেদতলের ওপর <strong>লম্বভাবে</strong> (
        <span className="font-mono text-[0.92em]">i = 0°</span>) পড়লে পানিতে
        ঢুকে <strong>বেগ ঠিকই কমে যাবে</strong>, কিন্তু দিক মোটেও বদলাবে না (
        <span className="font-mono text-[0.92em]">r = 0°</span>)। তাই তখন{" "}
        <strong>আলো বাঁকে না</strong>!
      </>
    ),
    caption: "খেয়াল করো: পানিতে ফোটনের গতি কমেছে ঠিকই, কিন্তু দুই পাশ সমান বলে পথ সোজা ✓",
    presetMode: "air-to-water",
    presetAngle: 0,
  },
  {
    id: 7,
    badge: "পরীক্ষা",
    tag: "নিজে বদলে দেখো",
    title: "আপতন কোণ ও মাধ্যম বদলে প্রতিসরণ নিজেই দেখো",
    body: (
      <>
        এবার স্লাইডারটি টেনে <strong>আপতন কোণ (i)</strong> বদলে দেখো —{" "}
        <span className="font-mono text-[0.92em]">0°</span> হলে রশ্মি সোজা চলে
        যায়, আর কোণ বাড়ালে প্রতিসরণের বাঁকও বাড়তে থাকে! চাইলে ওপরের বাটনে ক্লিক
        করে <strong>বায়ু → পানি</strong> ও <strong>পানি → বায়ু</strong> দুটিই
        পরীক্ষা করে নাও।
      </>
    ),
    caption: "স্লাইডার ও বাটন বদলে বাস্তব কোণের মান (∠i, ∠r) সরাসরি দেখে নাও ✓",
  },
];

// Helper: sample a ray moving obliquely across y = CY
function samplePoint(
  t: number,
  xHit: number,
  tHit: number,
  theta1: number,
  theta2: number,
  v2: number
) {
  const dt = t - tHit;
  if (dt <= 0) {
    return {
      x: xHit + dt * Math.sin(theta1),
      y: CY + dt * Math.cos(theta1),
      inSlow: false,
    };
  }
  return {
    x: xHit + dt * v2 * Math.sin(theta2),
    y: CY + dt * v2 * Math.cos(theta2),
    inSlow: true,
  };
}

// Geometry for Step 2: Road -> Mud toy car analogy
const CAR_T1 = degToRad(45);
const CAR_T2 = degToRad(26);
const CAR_V2 = Math.sin(CAR_T2) / Math.sin(CAR_T1); // ~0.62
const CAR_HALF_W = 16;
const CAR_WIDTH = CAR_HALF_W * 2;
const CAR_AX_HIT = 204;
const CAR_BX_HIT = CAR_AX_HIT + CAR_WIDTH / Math.cos(CAR_T1);
const CAR_TB = CAR_WIDTH * Math.tan(CAR_T1);

// Geometry for Step 3: 5 photons marching side-by-side (exact Snell's law: air -> water)
const WF_T1 = degToRad(45);
const WF_T2 = Math.asin(Math.sin(WF_T1) / N_WATER); // ~32.14°
const WF_V2 = 1 / N_WATER;
const WF_SPACING = 14;
const WF_COUNT = 5;
const WF_X0_HIT = 190;
const WF_PHOTON_META = Array.from({ length: WF_COUNT }, (_, k) => ({
  xHit: WF_X0_HIT + (k * WF_SPACING) / Math.cos(WF_T1),
  tHit: k * WF_SPACING * Math.tan(WF_T1),
}));

// Geometry for Step 4: Frozen unequal-distance comparison (Δt = WF_TB4)
const CMP_WIDTH = 56;
const CMP_A0 = { x: 190, y: CY };
const CMP_B0 = {
  x: CMP_A0.x + CMP_WIDTH * Math.cos(WF_T1),
  y: CMP_A0.y - CMP_WIDTH * Math.sin(WF_T1),
};
const CMP_TB = CMP_WIDTH * Math.tan(WF_T1); // 56
const CMP_B1 = { x: CMP_A0.x + CMP_WIDTH / Math.cos(WF_T1), y: CY };
const CMP_A1 = {
  x: CMP_A0.x + CMP_TB * WF_V2 * Math.sin(WF_T2),
  y: CMP_A0.y + CMP_TB * WF_V2 * Math.cos(WF_T2),
};

export function RefractionBasicsScrollStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [mode, setMode] = useState<DirectionMode>("air-to-water");
  const [angleDeg, setAngleDeg] = useState<number>(45);

  const maxAngle = mode === "air-to-water" ? 72 : 45;
  const safeAngle = Math.min(angleDeg, maxAngle);
  const { rDeg, delta } = computeSnell(mode, safeAngle);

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
          const next = STEPS[closestIdx];
          if (next?.presetMode) setMode(next.presetMode);
          if (typeof next?.presetAngle === "number") setAngleDeg(next.presetAngle);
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

  // Compute exact endpoints for current mode & angle
  const iRad = degToRad(safeAngle);
  const rRad = degToRad(rDeg);

  const inStart =
    mode === "air-to-water"
      ? { x: CX - RAY_LEN * Math.sin(iRad), y: CY - RAY_LEN * Math.cos(iRad) }
      : { x: CX - RAY_LEN * Math.sin(iRad), y: CY + RAY_LEN * Math.cos(iRad) };

  const outEnd =
    mode === "air-to-water"
      ? { x: CX + RAY_LEN * Math.sin(rRad), y: CY + RAY_LEN * Math.cos(rRad) }
      : { x: CX + RAY_LEN * Math.sin(rRad), y: CY - RAY_LEN * Math.cos(rRad) };

  const straightEnd =
    mode === "air-to-water"
      ? { x: CX + RAY_LEN * Math.sin(iRad), y: CY + RAY_LEN * Math.cos(iRad) }
      : { x: CX + RAY_LEN * Math.sin(iRad), y: CY - RAY_LEN * Math.cos(iRad) };

  // Angle arc paths measured relative to normal
  const incidentArc =
    safeAngle > 0
      ? mode === "air-to-water"
        ? buildArcPath(CX, CY, 34, -90 - safeAngle, -90)
        : buildArcPath(CX, CY, 34, 90, 90 + safeAngle)
      : "";

  const refractedArc =
    rDeg > 0
      ? mode === "air-to-water"
        ? buildArcPath(CX, CY, 38, 90 - rDeg, 90)
        : buildArcPath(CX, CY, 38, -90, -90 + rDeg)
      : "";

  const iLabelPos =
    mode === "air-to-water"
      ? {
          x: CX - 48 * Math.sin(iRad / 2),
          y: CY - 48 * Math.cos(iRad / 2) + 4,
        }
      : {
          x: CX - 48 * Math.sin(iRad / 2),
          y: CY + 48 * Math.cos(iRad / 2) + 4,
        };

  const rLabelPos =
    mode === "air-to-water"
      ? {
          x: CX + 52 * Math.sin(rRad / 2),
          y: CY + 52 * Math.cos(rRad / 2) + 4,
        }
      : {
          x: CX + 52 * Math.sin(rRad / 2),
          y: CY - 52 * Math.cos(rRad / 2) + 4,
        };

  useGSAP(
    () => {
      if (tlRef.current) {
        tlRef.current.kill();
        tlRef.current = null;
      }

      const root = stageRef.current;
      if (!root) return;

      const sim = { t: 0 };

      // Step 2: Road -> Mud toy car analogy
      if (activeStep === 2) {
        const carGroup = root.querySelector<SVGGElement>(".rf-car-group");
        const statusText = root.querySelector<SVGTextElement>(".rf-car-status");
        const statusBg = root.querySelector<SVGRectElement>(".rf-car-status-bg");
        const rightTag = root.querySelector<SVGGElement>(".rf-car-right-tag");
        const leftTag = root.querySelector<SVGGElement>(".rf-car-left-tag");
        const wRight = root.querySelector<SVGRectElement>(".rf-car-wheel-r");
        const wLeft = root.querySelector<SVGRectElement>(".rf-car-wheel-l");

        const render = () => {
          const p = (sim.t % 6.0) / 6.0;
          const tPhys = -62 + p * 168; // A hits at t=0, B hits at t=32
          const A = samplePoint(tPhys, CAR_AX_HIT, 0, CAR_T1, CAR_T2, CAR_V2);
          const B = samplePoint(
            tPhys,
            CAR_BX_HIT,
            CAR_TB,
            CAR_T1,
            CAR_T2,
            CAR_V2
          );

          const mx = (A.x + B.x) / 2;
          const my = (A.y + B.y) / 2;
          // Wavefront vector B-A points driver-left; perpendicular forward vector is (-(By-Ay), Bx-Ax)
          const vx = -(B.y - A.y);
          const vy = B.x - A.x;
          const angleScreenDeg = radToDeg(Math.atan2(vy, vx));

          carGroup?.setAttribute(
            "transform",
            `translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${angleScreenDeg.toFixed(1)})`
          );

          const turning = A.inSlow && !B.inSlow;
          const bothInMud = A.inSlow && B.inSlow;

          wRight?.setAttribute("fill", A.inSlow ? "#fb923c" : "#fde047");
          wLeft?.setAttribute("fill", B.inSlow ? "#fb923c" : "#fde047");

          if (rightTag) {
            rightTag.setAttribute("opacity", turning ? "1" : "0");
          }
          if (leftTag) {
            leftTag.setAttribute("opacity", turning ? "1" : "0");
          }

          if (statusText && statusBg) {
            if (!A.inSlow) {
              statusText.textContent = "দুটো চাকা রাস্তায় — সোজা ও দ্রুত!";
              statusText.setAttribute("fill", "#fef08a");
              statusBg.setAttribute("stroke", "#facc15");
            } else if (turning) {
              statusText.textContent = "ডান চাকা ধীর, বাম দ্রুত → ঘুরে যাচ্ছে!";
              statusText.setAttribute("fill", "#fed7aa");
              statusBg.setAttribute("stroke", "#fb923c");
            } else if (bothInMud) {
              statusText.textContent = "দুটোই কাদায় — নতুন সোজা পথে চলছে ✓";
              statusText.setAttribute("fill", "#bbf7d0");
              statusBg.setAttribute("stroke", "#4ade80");
            }
          }
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 6.0,
          duration: 6.0,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      // Step 3: 5 photons marching side-by-side (wavefront tilts toward normal)
      if (activeStep === 3) {
        const dots = root.querySelectorAll<SVGCircleElement>(".rf-march-dot");
        const bar = root.querySelector<SVGLineElement>(".rf-march-bar");
        const statusText = root.querySelector<SVGTextElement>(".rf-march-status");

        const render = () => {
          const p = (sim.t % 5.6) / 5.6;
          const tPhys = -62 + p * 184;
          const pts = WF_PHOTON_META.map((m) =>
            samplePoint(tPhys, m.xHit, m.tHit, WF_T1, WF_T2, WF_V2)
          );

          let inWaterCount = 0;
          pts.forEach((pt, idx) => {
            const dot = dots[idx];
            if (!dot) return;
            if (pt.inSlow) inWaterCount++;
            dot.setAttribute("cx", pt.x.toFixed(1));
            dot.setAttribute("cy", pt.y.toFixed(1));
            dot.setAttribute("fill", pt.inSlow ? "#38bdf8" : "#fde047");
          });

          const first = pts[0];
          const last = pts[pts.length - 1];
          if (bar && first && last) {
            bar.setAttribute("x1", first.x.toFixed(1));
            bar.setAttribute("y1", first.y.toFixed(1));
            bar.setAttribute("x2", last.x.toFixed(1));
            bar.setAttribute("y2", last.y.toFixed(1));
          }

          if (statusText) {
            if (inWaterCount === 0) {
              statusText.textContent = "সব ফোটন বায়ুতে — সবাই সমান দ্রুত!";
              statusText.setAttribute("fill", "#fef08a");
            } else if (inWaterCount < WF_COUNT) {
              statusText.textContent =
                "একে একে পানিতে ঢুকে ধীর হচ্ছে → সারি কাত হচ্ছে!";
              statusText.setAttribute("fill", "#fdba74");
            } else {
              statusText.textContent =
                "সবগুলো পানিতে — পুরো রশ্মি অভিলম্বের দিকে বেঁকে গেছে ✓";
              statusText.setAttribute("fill", "#7dd3fc");
            }
          }
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 5.6,
          duration: 5.6,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      // Step 4: Frozen unequal-distance comparison (animated pulse A0->A1 vs B0->B1)
      if (activeStep === 4) {
        const dotA = root.querySelector<SVGCircleElement>(".rf-cmp-dot-a");
        const dotB = root.querySelector<SVGCircleElement>(".rf-cmp-dot-b");
        const lineA = root.querySelector<SVGLineElement>(".rf-cmp-prog-a");
        const lineB = root.querySelector<SVGLineElement>(".rf-cmp-prog-b");
        const front = root.querySelector<SVGLineElement>(".rf-cmp-front");

        const render = () => {
          const cycle = sim.t % 4.4;
          const q = Math.min(1, cycle / 2.6);

          const ax = CMP_A0.x + (CMP_A1.x - CMP_A0.x) * q;
          const ay = CMP_A0.y + (CMP_A1.y - CMP_A0.y) * q;
          const bx = CMP_B0.x + (CMP_B1.x - CMP_B0.x) * q;
          const by = CMP_B0.y + (CMP_B1.y - CMP_B0.y) * q;

          dotA?.setAttribute("cx", ax.toFixed(1));
          dotA?.setAttribute("cy", ay.toFixed(1));
          dotB?.setAttribute("cx", bx.toFixed(1));
          dotB?.setAttribute("cy", by.toFixed(1));

          lineA?.setAttribute("x2", ax.toFixed(1));
          lineA?.setAttribute("y2", ay.toFixed(1));
          lineB?.setAttribute("x2", bx.toFixed(1));
          lineB?.setAttribute("y2", by.toFixed(1));

          front?.setAttribute("x1", ax.toFixed(1));
          front?.setAttribute("y1", ay.toFixed(1));
          front?.setAttribute("x2", bx.toFixed(1));
          front?.setAttribute("y2", by.toFixed(1));
        };

        render();
        tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
          t: 4.4,
          duration: 4.4,
          ease: "none",
          onUpdate: render,
        });
        return;
      }

      if (activeStep === 0) return;

      // Steps 1, 5, 6, 7: Photons moving along exact incident & refracted rays
      const dots = root.querySelectorAll<SVGCircleElement>(".rf-ray-dot");
      const speedIn = mode === "air-to-water" ? 1.0 : 1 / N_WATER;
      const speedOut = mode === "air-to-water" ? 1 / N_WATER : 1.0;
      const tIn = 1 / speedIn;
      const tOut = 1 / speedOut;
      const tTot = tIn + tOut;

      const render = () => {
        dots.forEach((dot, idx) => {
          const p = (sim.t * 0.28 + idx * 0.2) % 1;
          const cur = p * tTot;
          let x: number;
          let y: number;
          let fill: string;

          if (cur <= tIn) {
            const q = cur / tIn;
            x = inStart.x + (CX - inStart.x) * q;
            y = inStart.y + (CY - inStart.y) * q;
            fill = mode === "air-to-water" ? "#fde047" : "#38bdf8";
          } else {
            const q = (cur - tIn) / tOut;
            x = CX + (outEnd.x - CX) * q;
            y = CY + (outEnd.y - CY) * q;
            fill = mode === "air-to-water" ? "#38bdf8" : "#fde047";
          }

          const op = p < 0.06 ? p / 0.06 : p > 0.94 ? (1 - p) / 0.06 : 1;
          dot.setAttribute("cx", x.toFixed(1));
          dot.setAttribute("cy", y.toFixed(1));
          dot.setAttribute("fill", fill);
          dot.setAttribute("opacity", Math.max(0, op).toFixed(2));
        });
      };

      render();
      tlRef.current = gsap.timeline({ repeat: -1 }).to(sim, {
        t: 6,
        duration: 6,
        ease: "none",
        onUpdate: render,
      });
    },
    {
      scope: stageRef,
      dependencies: [activeStep, mode, safeAngle, rDeg],
      revertOnUpdate: true,
    }
  );

  const current = STEPS[activeStep] ?? STEPS[0];

  function scrollToStep(idx: number) {
    setActiveStep(idx);
    const next = STEPS[idx];
    if (next?.presetMode) setMode(next.presetMode);
    if (typeof next?.presetAngle === "number") setAngleDeg(next.presetAngle);
    const el = stepRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  // Static guide lines for Step 2 (car tracks)
  const carAStart = samplePoint(-62, CAR_AX_HIT, 0, CAR_T1, CAR_T2, CAR_V2);
  const carAEnd = samplePoint(108, CAR_AX_HIT, 0, CAR_T1, CAR_T2, CAR_V2);
  const carBStart = samplePoint(-62, CAR_BX_HIT, CAR_TB, CAR_T1, CAR_T2, CAR_V2);
  const carBEnd = samplePoint(108, CAR_BX_HIT, CAR_TB, CAR_T1, CAR_T2, CAR_V2);

  // Static guide lines for Step 3 (5 photon paths)
  const marchTracks = WF_PHOTON_META.map((m) => ({
    s: samplePoint(-62, m.xHit, m.tHit, WF_T1, WF_T2, WF_V2),
    e: samplePoint(122, m.xHit, m.tHit, WF_T1, WF_T2, WF_V2),
    xHit: m.xHit,
  }));

  const isRoadMudScene = activeStep === 2;
  const isRayScene =
    activeStep === 1 || activeStep === 5 || activeStep === 6 || activeStep === 7;

  return (
    <div
      data-refraction-basics-story="true"
      className="my-6 flex flex-col gap-4 sm:my-8 md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.25fr)] md:items-start md:gap-8"
    >
      {/* Left column: scrolling step cards */}
      <div className="order-2 space-y-3 md:order-1 md:space-y-12 md:py-6">
        {STEPS.map((step, idx) => {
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
                "block w-full cursor-pointer rounded-2xl border border-l-4 px-4 py-3.5 text-left transition-all duration-300 sm:px-5 sm:py-4",
                isActive
                  ? "border-accent/40 border-l-accent bg-accent/8 shadow-xs"
                  : isPassed
                    ? "border-accent/25 border-l-accent/60 bg-surface"
                    : "border-border border-l-border bg-surface hover:border-border-strong"
              )}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2 sm:mb-2">
                <span
                  className={cn(
                    "inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-accent text-white"
                      : isPassed
                        ? "bg-accent/15 text-accent"
                        : "bg-surface-muted text-muted"
                  )}
                >
                  {step.badge}
                </span>
                <span
                  className={cn(
                    "text-[10px] font-medium transition-colors duration-300",
                    isActive || isPassed ? "text-accent" : "text-subtle"
                  )}
                >
                  {step.tag}
                </span>
              </div>

              <div className="text-[14.5px] font-semibold leading-snug text-foreground sm:text-[15.5px]">
                {step.title}
              </div>

              <div
                className={cn(
                  "mt-1.5 text-[13.5px] leading-relaxed sm:mt-2 sm:text-[14px]",
                  isActive ? "text-foreground" : "text-foreground/85"
                )}
              >
                {step.body}
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: sticky animation stage */}
      <div className="order-1 story-stage-sticky md:order-2">
        <div
          ref={stageRef}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-sm sm:p-4 md:p-5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          {/* Header (no step count, no library name) */}
          <div className="mb-2 flex items-start justify-between gap-2 sm:mb-3 sm:gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-accent sm:text-[11px]">
                অ্যানিমেশন · আলোর প্রতিসরণ
              </div>
              <div className="mt-0.5 truncate text-xs font-semibold text-foreground sm:text-sm">
                {current.title}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1 pt-1">
              {STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={s.badge}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    idx === activeStep
                      ? "w-5 bg-accent"
                      : idx < activeStep
                        ? "w-2 bg-accent/45"
                        : "w-2 bg-slate-300 hover:bg-slate-400 dark:bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Interactive controls (try-it step) */}
          {activeStep === 7 && (
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface-muted/50 px-2.5 py-1.5 sm:mb-3 sm:px-3 sm:py-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setMode("air-to-water")}
                  className={cn(
                    "cursor-pointer rounded-lg px-2 py-1 text-[10.5px] font-semibold transition-colors sm:text-[11px]",
                    mode === "air-to-water"
                      ? "bg-accent text-white"
                      : "bg-surface text-muted hover:text-foreground"
                  )}
                >
                  বায়ু → পানি
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("water-to-air");
                    if (angleDeg > 45) setAngleDeg(32);
                  }}
                  className={cn(
                    "cursor-pointer rounded-lg px-2 py-1 text-[10.5px] font-semibold transition-colors sm:text-[11px]",
                    mode === "water-to-air"
                      ? "bg-accent text-white"
                      : "bg-surface text-muted hover:text-foreground"
                  )}
                >
                  পানি → বায়ু
                </button>
              </div>

              <label className="flex min-w-[140px] flex-1 items-center gap-2 text-[10.5px] font-medium text-foreground sm:text-[11px]">
                <span className="shrink-0 font-mono">
                  i={toBanglaDigits(Math.round(safeAngle))}°
                </span>
                <input
                  type="range"
                  min={0}
                  max={maxAngle}
                  step={1}
                  value={safeAngle}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  aria-label="আপতন কোণ"
                  className="w-full accent-blue-600"
                />
                <span className="shrink-0 font-mono text-sky-600 dark:text-sky-400">
                  r={toBanglaDigits(Math.round(rDeg))}°
                </span>
              </label>
            </div>
          )}

          {/* SVG Stage */}
          <div className="flex justify-center overflow-hidden rounded-xl border border-slate-800 bg-slate-950 p-1.5 sm:p-3 md:p-4">
            <svg
              viewBox="0 0 470 218"
              className="h-auto w-full"
              role="img"
              aria-label="আলোর প্রতিসরণ এবং আলো কেন বাঁকা পথে যায় তার অ্যানিমেশন"
            >
              <defs>
                <filter id="rfGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Background regions */}
              {isRoadMudScene ? (
                <>
                  <rect x="0" y="0" width="470" height={CY} fill="#1e293b" />
                  <rect
                    x="0"
                    y={CY}
                    width="470"
                    height={218 - CY}
                    fill="#451a03"
                  />
                  {/* Subtle mud texture dots */}
                  {[
                    [45, 130], [92, 165], [148, 128], [182, 186], [295, 132],
                    [345, 174], [398, 140], [435, 188], [116, 198], [326, 122],
                  ].map(([mx, my], i) => (
                    <circle
                      key={i}
                      cx={mx}
                      cy={my}
                      r={i % 2 === 0 ? 2.2 : 1.6}
                      fill="#92400e"
                      opacity="0.7"
                    />
                  ))}
                  <line
                    x1="0"
                    y1={CY}
                    x2="470"
                    y2={CY}
                    stroke="#fbbf24"
                    strokeWidth="2"
                  />
                  <text
                    x="14"
                    y="22"
                    fill="#f8fafc"
                    fontSize="11"
                    fontWeight="700"
                  >
                    পাকা রাস্তা (মসৃণ · দ্রুত)
                  </text>
                  <text
                    x="14"
                    y={CY + 94}
                    fill="#fed7aa"
                    fontSize="11"
                    fontWeight="700"
                  >
                    কাদামাটি / বালি (খসখসে · ধীর)
                  </text>
                  <text
                    x="456"
                    y={CY - 7}
                    textAnchor="end"
                    fill="#fcd34d"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    সীমানা
                  </text>
                </>
              ) : (
                <>
                  <rect x="0" y="0" width="470" height={CY} fill="#0c1f33" />
                  <rect
                    x="0"
                    y={CY}
                    width="470"
                    height={218 - CY}
                    fill="#052e3a"
                  />
                  <line
                    x1="0"
                    y1={CY}
                    x2="470"
                    y2={CY}
                    stroke="#38bdf8"
                    strokeWidth="2"
                  />
                  <text
                    x="14"
                    y="22"
                    fill="#bae6fd"
                    fontSize="11"
                    fontWeight="700"
                  >
                    বায়ু (হালকা মাধ্যম)
                  </text>
                  <text
                    x="14"
                    y="36"
                    fill="#7dd3fc"
                    fontSize="9"
                    opacity="0.85"
                  >
                    বেগ ≈ 3 × 10⁸ m/s
                  </text>

                  <text
                    x="14"
                    y={CY + 94}
                    fill="#99f6e4"
                    fontSize="11"
                    fontWeight="700"
                  >
                    পানি (ঘন মাধ্যম)
                  </text>
                  <text
                    x="14"
                    y={CY + 106}
                    fill="#5eead4"
                    fontSize="9"
                    opacity="0.85"
                  >
                    বেগ ≈ 2.25 × 10⁸ m/s
                  </text>
                  <text
                    x="456"
                    y={CY - 7}
                    textAnchor="end"
                    fill="#7dd3fc"
                    fontSize="9.8"
                    fontWeight="600"
                  >
                    বিভেদতল
                  </text>
                </>
              )}

              {/* Normal (dashed vertical line) */}
              {!isRoadMudScene && activeStep !== 3 && activeStep !== 4 && (
                <g>
                  <line
                    x1={CX}
                    y1="10"
                    x2={CX}
                    y2="208"
                    stroke="#94a3b8"
                    strokeDasharray="5 4"
                    strokeWidth="1.4"
                  />
                  <text
                    x={CX + 6}
                    y="20"
                    fill="#cbd5e1"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    অভিলম্ব
                  </text>
                </g>
              )}

              {/* STEP 0: Intro */}
              {activeStep === 0 && (
                <g>
                  <circle cx={CX} cy={CY} r="5.5" fill="#facc15" />
                  <rect
                    x="278"
                    y={CY + 16}
                    width="174"
                    height="36"
                    rx="8"
                    fill="#0f172a"
                    fillOpacity="0.85"
                    stroke="#38bdf8"
                    strokeOpacity="0.45"
                  />
                  <text
                    x="365"
                    y={CY + 31}
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="10"
                    fontWeight="600"
                  >
                    আপতন বিন্দুতে খাড়া রেখা
                  </text>
                  <text
                    x="365"
                    y={CY + 45}
                    textAnchor="middle"
                    fill="#7dd3fc"
                    fontSize="9.5"
                  >
                    (বিভেদতলের সাথে ৯০° কোণ)
                  </text>
                </g>
              )}

              {/* STEP 2: Road -> Mud toy car analogy */}
              {activeStep === 2 && (
                <g>
                  {/* Tire tracks */}
                  <line
                    x1={carAStart.x}
                    y1={carAStart.y}
                    x2={CAR_AX_HIT}
                    y2={CY}
                    stroke="#cbd5e1"
                    strokeDasharray="4 4"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                  />
                  <line
                    x1={CAR_AX_HIT}
                    y1={CY}
                    x2={carAEnd.x}
                    y2={carAEnd.y}
                    stroke="#fb923c"
                    strokeDasharray="4 4"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  <line
                    x1={carBStart.x}
                    y1={carBStart.y}
                    x2={CAR_BX_HIT}
                    y2={CY}
                    stroke="#cbd5e1"
                    strokeDasharray="4 4"
                    strokeOpacity="0.35"
                    strokeWidth="2"
                  />
                  <line
                    x1={CAR_BX_HIT}
                    y1={CY}
                    x2={carBEnd.x}
                    y2={carBEnd.y}
                    stroke="#fb923c"
                    strokeDasharray="4 4"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />

                  {/* Straight-if-no-turn faint reference */}
                  <line
                    x1={CX}
                    y1={CY - 12}
                    x2={CX + 78}
                    y2={CY + 66}
                    stroke="#94a3b8"
                    strokeDasharray="2 4"
                    strokeWidth="1"
                    opacity="0.4"
                  />

                  {/* Top-down rigid toy car (local +X is forward, +Y is driver's right) */}
                  <g
                    className="rf-car-group"
                    transform="translate(170, 48) rotate(45)"
                  >
                    {/* Wheels: front-right (+x,+y), front-left (+x,-y), rear-right, rear-left */}
                    <rect
                      className="rf-car-wheel-r"
                      x="-2"
                      y="12"
                      width="13"
                      height="6"
                      rx="2"
                      fill="#fde047"
                      stroke="#0f172a"
                      strokeWidth="0.9"
                    />
                    <rect
                      className="rf-car-wheel-l"
                      x="-2"
                      y="-18"
                      width="13"
                      height="6"
                      rx="2"
                      fill="#fde047"
                      stroke="#0f172a"
                      strokeWidth="0.9"
                    />
                    {/* Rear wheels */}
                    <rect
                      x="-20"
                      y="12"
                      width="11"
                      height="6"
                      rx="2"
                      fill="#94a3b8"
                      stroke="#0f172a"
                      strokeWidth="0.9"
                    />
                    <rect
                      x="-20"
                      y="-18"
                      width="11"
                      height="6"
                      rx="2"
                      fill="#94a3b8"
                      stroke="#0f172a"
                      strokeWidth="0.9"
                    />
                    {/* Front axle bar */}
                    <line
                      x1="4.5"
                      y1="-12"
                      x2="4.5"
                      y2="12"
                      stroke="#e2e8f0"
                      strokeWidth="2.5"
                    />
                    {/* Car body */}
                    <rect
                      x="-23"
                      y="-12"
                      width="36"
                      height="24"
                      rx="6"
                      fill="#2563eb"
                      stroke="#bfdbfe"
                      strokeWidth="1.2"
                    />
                    {/* Windshield */}
                    <rect
                      x="0"
                      y="-9"
                      width="8"
                      height="18"
                      rx="2"
                      fill="#bae6fd"
                      opacity="0.9"
                    />
                    {/* Direction nose arrow */}
                    <polygon points="21,0 13,-4.5 13,4.5" fill="#fef08a" />
                  </g>

                  {/* Dynamic callouts during pivot moment */}
                  <g className="rf-car-right-tag" opacity="0">
                    <rect
                      x="48"
                      y={CY + 16}
                      width="124"
                      height="24"
                      rx="6"
                      fill="#7c2d12"
                      stroke="#fb923c"
                    />
                    <text
                      x="110"
                      y={CY + 32}
                      textAnchor="middle"
                      fill="#ffedd5"
                      fontSize="9.8"
                      fontWeight="700"
                    >
                      ডান চাকা আগে ধীর!
                    </text>
                  </g>
                  <g className="rf-car-left-tag" opacity="0">
                    <rect
                      x="278"
                      y={CY - 48}
                      width="142"
                      height="24"
                      rx="6"
                      fill="#1e3a8a"
                      stroke="#93c5fd"
                    />
                    <text
                      x="349"
                      y={CY - 32}
                      textAnchor="middle"
                      fill="#dbeafe"
                      fontSize="9.8"
                      fontWeight="700"
                    >
                      বাম চাকা রাস্তায় দ্রুত!
                    </text>
                  </g>

                  {/* Top-right live status pill */}
                  <rect
                    className="rf-car-status-bg"
                    x="156"
                    y="10"
                    width="302"
                    height="26"
                    rx="13"
                    fill="#0f172a"
                    fillOpacity="0.9"
                    stroke="#facc15"
                    strokeWidth="1"
                  />
                  <text
                    className="rf-car-status"
                    x="307"
                    y="27"
                    textAnchor="middle"
                    fill="#fef08a"
                    fontSize="9.9"
                    fontWeight="700"
                  >
                    দুটো চাকা রাস্তায় — সোজা ও দ্রুত!
                  </text>
                </g>
              )}

              {/* STEP 3: 5 photons marching side-by-side */}
              {activeStep === 3 && (
                <g>
                  {/* Individual photon guide tracks */}
                  {marchTracks.map((tr, i) => (
                    <g key={i}>
                      <line
                        x1={tr.s.x}
                        y1={tr.s.y}
                        x2={tr.xHit}
                        y2={CY}
                        stroke="#fde047"
                        strokeOpacity="0.25"
                        strokeWidth="1.6"
                      />
                      <line
                        x1={tr.xHit}
                        y1={CY}
                        x2={tr.e.x}
                        y2={tr.e.y}
                        stroke="#38bdf8"
                        strokeOpacity="0.3"
                        strokeWidth="1.6"
                      />
                    </g>
                  ))}

                  {/* Connecting wavefront line */}
                  <line
                    className="rf-march-bar"
                    stroke="#ffffff"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    opacity="0.9"
                  />

                  {/* 5 side-by-side photons */}
                  {WF_PHOTON_META.map((_, i) => (
                    <circle
                      key={i}
                      className="rf-march-dot"
                      r="5"
                      fill="#fde047"
                      filter="url(#rfGlow)"
                    />
                  ))}

                  {/* Live status pill */}
                  <rect
                    x="146"
                    y="12"
                    width="310"
                    height="26"
                    rx="13"
                    fill="#0f172a"
                    fillOpacity="0.9"
                    stroke="#38bdf8"
                    strokeOpacity="0.6"
                  />
                  <text
                    className="rf-march-status"
                    x="301"
                    y="29"
                    textAnchor="middle"
                    fill="#fef08a"
                    fontSize="10"
                    fontWeight="700"
                  >
                    সব ফোটন বায়ুতে — সবাই সমান দ্রুত!
                  </text>

                  {/* Tiny labels near edges */}
                  <text
                    x="130"
                    y={CY + 34}
                    textAnchor="end"
                    fill="#7dd3fc"
                    fontSize="9.2"
                    fontWeight="600"
                  >
                    ১ম প্রান্ত আগে ঢোকে →
                  </text>
                  <text
                    x="320"
                    y={CY + 34}
                    fill="#fde047"
                    fontSize="9.2"
                    fontWeight="600"
                  >
                    ← শেষ প্রান্ত পরে ঢোকে
                  </text>
                </g>
              )}

              {/* STEP 4: Frozen unequal-distance comparison */}
              {activeStep === 4 && (
                <g>
                  {/* Initial wavefront A0 - B0 (45° tilt) */}
                  <line
                    x1={CMP_A0.x}
                    y1={CMP_A0.y}
                    x2={CMP_B0.x}
                    y2={CMP_B0.y}
                    stroke="#facc15"
                    strokeDasharray="4 3"
                    strokeWidth="2"
                  />

                  {/* Background full paths */}
                  <line
                    x1={CMP_A0.x}
                    y1={CMP_A0.y}
                    x2={CMP_A1.x}
                    y2={CMP_A1.y}
                    stroke="#38bdf8"
                    strokeOpacity="0.3"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <line
                    x1={CMP_B0.x}
                    y1={CMP_B0.y}
                    x2={CMP_B1.x}
                    y2={CMP_B1.y}
                    stroke="#facc15"
                    strokeOpacity="0.3"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />

                  {/* Animated progress lines */}
                  <line
                    className="rf-cmp-prog-a"
                    x1={CMP_A0.x}
                    y1={CMP_A0.y}
                    x2={CMP_A0.x}
                    y2={CMP_A0.y}
                    stroke="#fb923c"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <line
                    className="rf-cmp-prog-b"
                    x1={CMP_B0.x}
                    y1={CMP_B0.y}
                    x2={CMP_B0.x}
                    y2={CMP_B0.y}
                    stroke="#fde047"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />

                  {/* Moving tilted wavefront connecting A(t) and B(t) */}
                  <line
                    className="rf-cmp-front"
                    stroke="#ffffff"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Anchor dots */}
                  <circle cx={CMP_A0.x} cy={CMP_A0.y} r="3.5" fill="#94a3b8" />
                  <circle cx={CMP_B0.x} cy={CMP_B0.y} r="3.5" fill="#94a3b8" />
                  <circle
                    className="rf-cmp-dot-a"
                    r="5.5"
                    fill="#fb923c"
                    filter="url(#rfGlow)"
                  />
                  <circle
                    className="rf-cmp-dot-b"
                    r="5.5"
                    fill="#fde047"
                    filter="url(#rfGlow)"
                  />

                  {/* Clear annotations */}
                  <text
                    x={CMP_A0.x - 10}
                    y={CMP_A0.y - 8}
                    textAnchor="end"
                    fill="#cbd5e1"
                    fontSize="10"
                    fontWeight="700"
                  >
                    A
                  </text>
                  <text
                    x={CMP_B0.x - 8}
                    y={CMP_B0.y - 7}
                    textAnchor="end"
                    fill="#fde047"
                    fontSize="10"
                    fontWeight="700"
                  >
                    B
                  </text>

                  {/* Callout boxes comparing distance in same Δt */}
                  <rect
                    x="278"
                    y="46"
                    width="178"
                    height="36"
                    rx="8"
                    fill="#1e293b"
                    fillOpacity="0.92"
                    stroke="#facc15"
                    strokeOpacity="0.65"
                  />
                  <text
                    x="367"
                    y="61"
                    textAnchor="middle"
                    fill="#fde047"
                    fontSize="10"
                    fontWeight="700"
                  >
                    বায়ুতে B প্রান্ত: বড় পথ!
                  </text>
                  <text
                    x="367"
                    y="75"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="9"
                  >
                    (দ্রুত বেগ → বেশি দূরত্ব)
                  </text>

                  <rect
                    x="16"
                    y="126"
                    width="162"
                    height="36"
                    rx="8"
                    fill="#431407"
                    fillOpacity="0.9"
                    stroke="#fb923c"
                    strokeOpacity="0.7"
                  />
                  <text
                    x="97"
                    y="141"
                    textAnchor="middle"
                    fill="#fdba74"
                    fontSize="10"
                    fontWeight="700"
                  >
                    পানিতে A প্রান্ত: ছোট পথ!
                  </text>
                  <text
                    x="97"
                    y="155"
                    textAnchor="middle"
                    fill="#fed7aa"
                    fontSize="9"
                  >
                    (ধীর বেগ → কম দূরত্ব)
                  </text>

                  <rect
                    x="156"
                    y="178"
                    width="298"
                    height="28"
                    rx="14"
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeOpacity="0.7"
                  />
                  <text
                    x="305"
                    y="196"
                    textAnchor="middle"
                    fill="#bae6fd"
                    fontSize="10.2"
                    fontWeight="700"
                  >
                    অসমান দূরত্ব → রেখা কাত → আলো বেঁকে যায় ✓
                  </text>
                </g>
              )}

              {/* STEPS 1, 5, 6, 7: Exact Snell's law ray diagram */}
              {isRayScene && (
                <g>
                  {/* Straight dotted path */}
                  {safeAngle > 0 && (
                    <line
                      x1={CX}
                      y1={CY}
                      x2={straightEnd.x}
                      y2={straightEnd.y}
                      stroke="#94a3b8"
                      strokeDasharray="4 4"
                      strokeWidth="1.3"
                      opacity="0.7"
                    />
                  )}

                  {/* Angle arcs */}
                  {incidentArc && (
                    <path
                      d={incidentArc}
                      fill="none"
                      stroke="#facc15"
                      strokeWidth="1.6"
                    />
                  )}
                  {refractedArc && (
                    <path
                      d={refractedArc}
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="1.6"
                    />
                  )}

                  {/* Incident ray */}
                  <line
                    x1={inStart.x}
                    y1={inStart.y}
                    x2={CX}
                    y2={CY}
                    stroke={mode === "air-to-water" ? "#facc15" : "#38bdf8"}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Refracted ray */}
                  <line
                    x1={CX}
                    y1={CY}
                    x2={outEnd.x}
                    y2={outEnd.y}
                    stroke={mode === "air-to-water" ? "#38bdf8" : "#facc15"}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Moving photons along exact Snell path */}
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <circle
                      key={idx}
                      className="rf-ray-dot"
                      r="4"
                      fill="#fde047"
                      filter="url(#rfGlow)"
                    />
                  ))}

                  {/* Incidence point */}
                  <circle cx={CX} cy={CY} r="4" fill="#ffffff" />

                  {/* Angle labels */}
                  {safeAngle > 0 ? (
                    <>
                      <text
                        x={iLabelPos.x}
                        y={iLabelPos.y}
                        textAnchor="middle"
                        fill="#fde047"
                        fontSize="10"
                        fontWeight="700"
                      >
                        i={toBanglaDigits(Math.round(safeAngle))}°
                      </text>
                      <text
                        x={rLabelPos.x}
                        y={rLabelPos.y}
                        textAnchor="middle"
                        fill="#7dd3fc"
                        fontSize="10"
                        fontWeight="700"
                      >
                        r={toBanglaDigits(Math.round(rDeg))}°
                      </text>
                    </>
                  ) : (
                    <g>
                      <rect
                        x={CX + 18}
                        y={CY - 48}
                        width="162"
                        height="26"
                        rx="7"
                        fill="#1e293b"
                        stroke="#facc15"
                        strokeOpacity="0.55"
                      />
                      <text
                        x={CX + 99}
                        y={CY - 31}
                        textAnchor="middle"
                        fill="#fde047"
                        fontSize="10"
                        fontWeight="600"
                      >
                        i = 0° → r = 0° (বাঁকে না!)
                      </text>
                    </g>
                  )}

                  {/* Readout pill on the right */}
                  {safeAngle > 0 && (
                    <g>
                      <rect
                        x="312"
                        y="16"
                        width="144"
                        height="44"
                        rx="8"
                        fill="#0f172a"
                        fillOpacity="0.88"
                        stroke="#334155"
                      />
                      <text
                        x="384"
                        y="33"
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="9.8"
                        fontWeight="600"
                      >
                        {mode === "air-to-water"
                          ? "অভিলম্বের দিকে বেঁকেছে"
                          : "অভিলম্ব থেকে দূরে সরেছে"}
                      </text>
                      <text
                        x="384"
                        y="49"
                        textAnchor="middle"
                        fill="#fbbf24"
                        fontSize="9.5"
                      >
                        বাঁক (δ) ≈ {toBanglaDigits(Math.round(delta))}°
                      </text>
                    </g>
                  )}

                  {/* Dotted path caption on Step 1 */}
                  {activeStep === 1 && (
                    <text
                      x={straightEnd.x + 8}
                      y={straightEnd.y + 4}
                      fill="#94a3b8"
                      fontSize="8.8"
                    >
                      আগের সোজা পথ
                    </text>
                  )}
                </g>
              )}
            </svg>
          </div>

          <div className="mt-2.5 hidden rounded-xl bg-slate-50 px-3 py-2 text-center text-[11.5px] font-medium text-muted sm:block dark:bg-slate-800/60">
            {current.caption}
          </div>
        </div>
      </div>
    </div>
  );
}
