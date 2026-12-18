"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
} from "lucide-react";
import { AccelerationStoryScene } from "@/components/animations/AccelerationStoryScene";
import { cn, toBanglaDigits } from "@/lib/utils";

export type StorySceneId =
  | "projectile-vectors"
  | "wave-particle-shm"
  | "bohr-photon"
  | "acceleration-motion"
  | "diffusion-kinetics";

export interface StoryStep {
  title: string;
  tag?: string;
  explanation: string;
  equation?: string;
}

interface StepStoryProps {
  title: string;
  scene: StorySceneId;
  steps?: StoryStep[];
}

const DEFAULT_STEPS: Record<StorySceneId, StoryStep[]> = {
  "projectile-vectors": [
    {
      title: "ধাপ ১: আদিবেগের দুটি স্বাধীন উপাংশে বিভাজন",
      tag: "t = ০ সে.",
      explanation:
        "একটি বস্তুকে θ কোণে v₀ বেগে ছুড়লে তার গতি আসলে দুটি আলাদা গতির যোগফল: অনুভূমিক দিকে vₓ = v₀ cosθ এবং উল্লম্ব দিকে vᵧ = v₀ sinθ।",
      equation: "vₓ = v₀ cos θ  |  vᵧ₀ = v₀ sin θ",
    },
    {
      title: "ধাপ ২: ওঠার পথে মাধ্যাকর্ষণ শুধু vᵧ কমায়",
      tag: "০ < t < T/২",
      explanation:
        "বাতাসের বাধা না থাকলে অনুভূমিক দিকে কোনো বল নেই, তাই vₓ পুরো পথে স্থির থাকে। কিন্তু নিচের দিকের অভিকর্ষজ ত্বরণ g প্রতি সেকেন্ডে vᵧ-কে ৯.৮ m/s করে কমাতে থাকে।",
      equation: "vₓ(t) = স্থির  |  vᵧ(t) = v₀ sin θ − gt",
    },
    {
      title: "ধাপ ৩: সর্বোচ্চ উচ্চতায় (Hₘₐₓ) vᵧ শূন্য হয়",
      tag: "t = T/২",
      explanation:
        "সর্বোচ্চ বিন্দুতে বস্তু মুহূর্তের জন্য আর উপরে ওঠে না (vᵧ = ০)। তবে বস্তু থেমে যায় না — কারণ অনুভূমিক বেগ vₓ তখনও সমানভাবে সামনে এগিয়ে নিয়ে যায়!",
      equation: "vᵧ = ০  ⇒  Hₘₐₓ = (v₀² sin² θ) / (2g)",
    },
    {
      title: "ধাপ ৪: নামার পথে vᵧ দিক বদলে নিচে বাড়ে",
      tag: "T/২ < t ≤ T",
      explanation:
        "সর্বোচ্চ বিন্দু পার হলে vᵧ ঋণাত্মক হয়ে নিচের দিকে বাড়তে থাকে। ফলে গতিপথটি একটি প্রতিসম পরাবৃত্ত (Parabola) তৈরি করে এবং পাল্লা R = vₓ × T পাওয়া যায়।",
      equation: "R = (v₀² sin 2θ) / g",
    },
  ],
  "wave-particle-shm": [
    {
      title: "ধাপ ১: মাধ্যমের কণা শুধু উপর-নিচে স্পন্দিত হয়",
      tag: "মূল ধারণা",
      explanation:
        "অনুপ্রস্থ তরঙ্গ সামনে এগিয়ে গেলেও পুকুরের পানির কণা বা দড়ির বিন্দু সামনে যায় না! প্রতিটি কণা নিজের সাম্যাবস্থার উপর ও নিচে সরল ছন্দিত স্পন্দনে (SHM) দোলে।",
      equation: "y(x, t) = A sin(kx − ωt + φ)",
    },
    {
      title: "ধাপ ২: সমদশা (Δφ = ০°) মানে গঠনমূলক উপরিপাতন",
      tag: "গঠনমূলক ব্যতিচার",
      explanation:
        "দুটি তরঙ্গের শীর্ষ (Crest) যখন একই সময়ে একই স্থানে মিলিত হয়, তখন তাদের বিস্তার যোগ হয়ে দ্বিগুণ শক্তিশালী লব্ধি তরঙ্গ তৈরি করে।",
      equation: "Δφ = ০°  ⇒  A_লব্ধি = A₁ + A₂",
    },
    {
      title: "ধাপ ৩: বিপরীত দশা (Δφ = ১৮০°) মানে ধ্বংসাত্মক উপরিপাতন",
      tag: "ধ্বংসাত্মক ব্যতিচার",
      explanation:
        "একটি তরঙ্গের শীর্ষ যখন অন্য তরঙ্গের পাদের (Trough) সাথে মিলে যায়, তখন একটি আরেকটিকে বাতিল করে দেয় — লব্ধি বিস্তার কমে শূন্যও হতে পারে!",
      equation: "Δφ = ১৮০°  ⇒  A_লব্ধি = |A₁ − A₂|",
    },
  ],
  "bohr-photon": [
    {
      title: "ধাপ ১: স্থায়ী কক্ষপথ ও কোয়ান্টাইজড শক্তি",
      tag: "বোরের ১ম স্বীকার্য",
      explanation:
        "ইলেকট্রন যেকোনো দূরত্বে ঘুরতে পারে না; শুধু নির্দিষ্ট কিছু অনুমোদিত শক্তিস্তরে (n = ১, ২, ৩...) ঘুরলে কোনো শক্তি বিকিরণ করে না।",
      equation: "Eₙ = −১৩.৬ / n²  eV",
    },
    {
      title: "ধাপ ২: শক্তি শোষণ করে উচ্চ স্তরে উত্তেজিত হওয়া",
      tag: "শোষণ (Absorption)",
      explanation:
        "বাইরে থেকে ঠিক ΔE = E₂ − E₁ শক্তির একটি ফোটন আঘাত করলে ইলেকট্রন সেটি শোষণ করে নিম্ন স্তর থেকে উচ্চ শক্তিস্তরে লাফ দেয়।",
      equation: "hν = E_উচ্চ − E_নিম্ন",
    },
    {
      title: "ধাপ ৩: নিচে নেমে আলোর ফোটন নিঃসরণ ও বর্ণালি",
      tag: "বিকিরণ (Emission)",
      explanation:
        "উচ্চ স্তর অস্থায়ী হওয়ায় ইলেকট্রন আবার নিচের স্তরে ফিরে আসে এবং শক্তির পার্থক্যটুকু নির্দিষ্ট তরঙ্গদৈর্ঘ্যের রঙিন আলো (ফোটন) হিসেবে ছেড়ে দেয়!",
      equation: "λ = hc / ΔE",
    },
  ],
  "acceleration-motion": [
    {
      title: "ধাপ ১: সমবেগে ত্বরণ শূন্য (a = ০)",
      tag: "সমবেগ",
      explanation:
        "বেগের মান ও দিক অপরিবর্তিত থাকলে বস্তু প্রতি সেকেন্ডে ঠিক সমান দূরত্ব অতিক্রম করে। স্ট্রোব বিন্দুগুলোর মাঝের দূরত্ব একদম সমান থাকে — তাই ত্বরণ শূন্য।",
      equation: "Δv = ০  ⇒  a = Δv / t = ০ m/s²",
    },
    {
      title: "ধাপ ২: ধনাত্মক ত্বরণ (a > ০) — বেগ বাড়ে",
      tag: "ত্বরণ",
      explanation:
        "বেগের দিকেই ত্বরণ কাজ করলে প্রতি সেকেন্ডে বেগ বাড়তে থাকে। ফলে প্রতি পরবর্তী সেকেন্ডে বস্তু আগের চেয়ে বেশি দূরত্ব পার হয় এবং বিন্দুগুলোর ফাঁক ক্রমশ বড় হয়।",
      equation: "v = u + at  (যেখানে v⃗ ও a⃗ একই দিকে)",
    },
    {
      title: "ধাপ ৩: ঋণাত্মক ত্বরণ বা মন্দন (a < ০) — ব্রেক কষা",
      tag: "মন্দন (Deceleration)",
      explanation:
        "ঋণাত্মক ত্বরণ মানেই গাড়ি পেছনে চলছে তা নয়! গাড়ি সামনের দিকেই যাচ্ছে (v⃗ ডানে), কিন্তু ত্বরণ বা ব্রেকের বল কাজ করছে উল্টো দিকে (a⃗ বামে)। তাই বেগ কমতে থাকে।",
      equation: "v < u  ⇒  a = (v − u) / t < ০",
    },
    {
      title: "ধাপ ৪: দ্রুতি সমান থাকলেও দিক বদলালে ত্বরণ হয়!",
      tag: "কেন্দ্রমুখী ত্বরণ",
      explanation:
        "বৃত্তাকার পথে ঘড়ির কাঁটার মতো সমান দ্রুতিতে ঘুরলেও প্রতি মুহূর্তে বেগের দিক বদলাচ্ছে। আর বেগ একটি ভেক্টর রাশি হওয়ায় দিক বদলানো মানেই কেন্দ্রমুখী ত্বরণ (a_c) আছে!",
      equation: "a_c = v² / r  (দিক সর্বদা কেন্দ্রের দিকে)",
    },
  ],
  "diffusion-kinetics": [
    {
      title: "ধাপ ১: কণার অবিরাম ও এলোমেলো তাপীয় গতি",
      tag: "গতিতত্ত্ব",
      explanation:
        "গ্যাস বা তরলের অণুগুলো কখনোই স্থির থাকে না। তাপমাত্রার কারণে প্রতিটি কণা সব দিকে এলোমেলোভাবে ছুটতে থাকে এবং একে অপরের সাথে সংঘর্ষ করে।",
      equation: "গড় গতিশক্তি Eₖ = (3/2) k_B T",
    },
    {
      title: "ধাপ ২: বেশি ঘনত্ব থেকে কম ঘনত্বে স্বতঃস্ফূর্ত বিস্তার",
      tag: "ঘনত্বের নতি",
      explanation:
        "মাঝের পর্দা সরিয়ে দিলে বাঁ পাশের ঘন অঞ্চল থেকে বেশি কণা ডান পাশের ফাঁকা অঞ্চলে ছড়িয়ে পড়ে — যতক্ষণ না দুই পাশেই ঘনত্ব সমান (সাম্যাবস্থা) হয়।",
      equation: "বেশি ঘনত্ব ──▶ কম ঘনত্ব  (স্বতঃস্ফূর্ত প্রক্রিয়া)",
    },
    {
      title: "ধাপ ৩: হালকা কণার ব্যাপন দ্রুত হয় (গ্রাহামের সূত্র)",
      tag: "আণবিক ভর বনাম বেগ",
      explanation:
        "একই তাপমাত্রায় অ্যামোনিয়া (NH₃, M = ১৭) হাইড্রোজেন ক্লোরাইড (HCl, M = ৩৬.৫)-এর চেয়ে হালকা হওয়ায় অনেক দ্রুত ছোটে। তাই সাদা NH₄Cl বলয়টি HCl প্রান্তের কাছে তৈরি হয়!",
      equation: "r₁ / r₂ = √(M₂ / M₁)",
    },
    {
      title: "ধাপ ৪: তাপমাত্রা বাড়ালে ব্যাপন হার দ্রুত হয়",
      tag: "তাপমাত্রার প্রভাব",
      explanation:
        "তাপমাত্রা বাড়ালে কণাগুলোর গড় গতিবেগ বেড়ে যায় (v ∝ √T)। তাই ঠান্ডা পানির চেয়ে গরম পানিতে পটাশিয়াম পারম্যাঙ্গানেট বা চায়ের রং অনেক দ্রুত ছড়িয়ে পড়ে।",
      equation: "v_rms = √(3RT / M)  ⇒  T ↑  হলে  ব্যাপন ↑",
    },
  ],
};

function SceneCanvas({ scene, stepIndex }: { scene: StorySceneId; stepIndex: number }) {
  if (scene === "projectile-vectors") {
    // 4 key positions along a parabola (t=0, t=0.28, t=0.5, t=0.78)
    const poses = [
      { x: 46, y: 152, vx: 42, vy: -52, label: "শুরু (t = ০)" },
      { x: 112, y: 78, vx: 42, vy: -24, label: "ওঠার পথ" },
      { x: 170, y: 54, vx: 42, vy: 0, label: "Hₘₐₓ (vᵧ = ০)" },
      { x: 245, y: 98, vx: 42, vy: 34, label: "নামার পথ" },
    ];
    const pose = poses[stepIndex % poses.length];

    return (
      <svg
        viewBox="0 0 340 190"
        className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
        role="img"
        aria-label="প্রাসের বেগ উপাংশ অ্যানিমেশন"
      >
        {/* Ground */}
        <line x1="20" y1="156" x2="320" y2="156" stroke="currentColor" strokeOpacity={0.25} strokeWidth={1.5} />
        {/* Full parabola guide */}
        <path
          d="M 46 152 Q 170 -44 294 152"
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.22}
          strokeDasharray="4 4"
          strokeWidth={1.75}
        />
        {/* Active animated projectile */}
        <motion.g
          animate={{ x: pose.x, y: pose.y }}
          transition={{ type: "spring", stiffness: 130, damping: 18 }}
        >
          {/* vx vector (constant emerald) */}
          <motion.line
            x1={0}
            y1={0}
            x2={pose.vx}
            y2={0}
            stroke="#10b981"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <polygon
            points={`${pose.vx + 5},0 ${pose.vx - 3},-4 ${pose.vx - 3},4`}
            fill="#10b981"
          />
          <text x={pose.vx + 7} y={4} fontSize={10} fill="#10b981" fontWeight={600}>
            vₓ
          </text>

          {/* vy vector (changes with step) */}
          {pose.vy !== 0 ? (
            <>
              <motion.line
                x1={0}
                y1={0}
                x2={0}
                animate={{ y2: pose.vy }}
                transition={{ type: "spring", stiffness: 140, damping: 18 }}
                stroke="#f59e0b"
                strokeWidth={2.5}
                strokeLinecap="round"
              />
              <motion.polygon
                animate={{
                  points:
                    pose.vy < 0
                      ? `0,${pose.vy - 5} -4,${pose.vy + 3} 4,${pose.vy + 3}`
                      : `0,${pose.vy + 5} -4,${pose.vy - 3} 4,${pose.vy - 3}`,
                }}
                fill="#f59e0b"
              />
              <text
                x={8}
                y={pose.vy < 0 ? pose.vy + 4 : pose.vy - 2}
                fontSize={10}
                fill="#f59e0b"
                fontWeight={600}
              >
                vᵧ
              </text>
            </>
          ) : null}

          {/* Resultant vector */}
          <motion.line
            x1={0}
            y1={0}
            x2={pose.vx}
            animate={{ y2: pose.vy }}
            stroke="#2563eb"
            strokeWidth={1.6}
            strokeDasharray="3 2"
          />

          <circle r={7} fill="#2563eb" />
          <circle r={3} fill="#ffffff" />
        </motion.g>

        <text x="26" y="24" fontSize="11" fill="currentColor" opacity={0.7}>
          {pose.label}
        </text>
      </svg>
    );
  }

  if (scene === "wave-particle-shm") {
    const phaseOffsets = [0, 0, Math.PI];
    const phi = phaseOffsets[stepIndex % phaseOffsets.length];
    const makeWave = (amp: number, shift: number) => {
      const pts: string[] = [];
      for (let x = 20; x <= 320; x += 6) {
        const angle = ((x - 20) / 300) * Math.PI * 4 + shift;
        const y = 95 - amp * Math.sin(angle);
        pts.push(`${x === 20 ? "M" : "L"} ${x} ${y.toFixed(1)}`);
      }
      return pts.join(" ");
    };
    const resAmp = stepIndex === 0 ? 28 : stepIndex === 1 ? 52 : 4;

    return (
      <svg
        viewBox="0 0 340 190"
        className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
        role="img"
        aria-label="তরঙ্গের দশা ও উপরিপাতন অ্যানিমেশন"
      >
        <line x1="20" y1="95" x2="320" y2="95" stroke="currentColor" strokeOpacity={0.2} />
        <motion.path
          animate={{ d: makeWave(26, 0) }}
          transition={{ duration: 0.45 }}
          fill="none"
          stroke="#10b981"
          strokeWidth={1.75}
          strokeOpacity={0.65}
        />
        {stepIndex > 0 ? (
          <motion.path
            animate={{ d: makeWave(26, phi) }}
            transition={{ duration: 0.45 }}
            fill="none"
            stroke="#f59e0b"
            strokeWidth={1.75}
            strokeDasharray="4 3"
          />
        ) : null}
        <motion.path
          animate={{ d: makeWave(resAmp, 0) }}
          transition={{ duration: 0.5 }}
          fill="none"
          stroke="#2563eb"
          strokeWidth={2.75}
        />
        {/* Oscillating vertical guide particle */}
        <line x1="132" y1="35" x2="132" y2="155" stroke="currentColor" strokeOpacity={0.2} strokeDasharray="3 3" />
        <motion.circle
          cx={132}
          animate={{ cy: [95 - resAmp, 95 + resAmp, 95 - resAmp] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          r={6}
          fill="#2563eb"
          stroke="#ffffff"
          strokeWidth={1.5}
        />
        <text x="24" y="24" fontSize="11" fill="currentColor" opacity={0.75}>
          {stepIndex === 0
            ? "কণাটি শুধু উপর-নিচে স্পন্দিত হচ্ছে"
            : stepIndex === 1
              ? "Δφ = ০° → বিস্তার দ্বিগুণ (গঠনমূলক)"
              : "Δφ = ১৮০° → পরস্পরকে বাতিল (ধ্বংসাত্মক)"}
        </text>
      </svg>
    );
  }

  if (scene === "acceleration-motion") {
    return <AccelerationStoryScene stepIndex={stepIndex} />;
  }

  if (scene === "diffusion-kinetics") {
    if (stepIndex === 2) {
      // Graham's Law NH3 vs HCl tube meeting closer to HCl side
      return (
        <svg
          viewBox="0 0 340 190"
          className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
          role="img"
          aria-label="গ্রাহামের ব্যাপন সূত্র: NH3 ও HCl গ্যাসের বিক্রিয়ায় সাদা বলয়"
        >
          {/* Glass tube */}
          <rect
            x="24"
            y="72"
            width="292"
            height="46"
            rx="8"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.35}
            strokeWidth={2}
          />
          {/* Left gas NH3 */}
          <text x="28" y="62" fontSize="10" fill="#2563eb" fontWeight={700}>
            NH₃ (M = ১৭) · দ্রুত
          </text>
          <motion.circle
            initial={{ cx: 40 }}
            animate={{ cx: 196 }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.8 }}
            cy={95}
            r={6}
            fill="#2563eb"
          />

          {/* Right gas HCl */}
          <text x="220" y="62" fontSize="10" fill="#ef4444" fontWeight={700}>
            HCl (M = ৩৬.৫) · ধীর
          </text>
          <motion.circle
            initial={{ cx: 300 }}
            animate={{ cx: 196 }}
            transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.8 }}
            cy={95}
            r={7.5}
            fill="#ef4444"
          />

          {/* White smoke ring at ~59% from left */}
          <motion.rect
            x={193}
            y={74}
            width={6}
            height={42}
            rx={3}
            fill="#10b981"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <text x="196" y="138" textAnchor="middle" fontSize="10" fill="#10b981" fontWeight={700}>
            সাদা NH₄Cl বলয় (~৫৯% দূরত্বে)
          </text>
        </svg>
      );
    }

    const particles = [
      { id: 1, x0: 55, y0: 66, x1: 215, y1: 72, xHot: 245, yHot: 58 },
      { id: 2, x0: 78, y0: 96, x1: 140, y1: 112, xHot: 280, yHot: 120 },
      { id: 3, x0: 46, y0: 122, x1: 265, y1: 128, xHot: 190, yHot: 64 },
      { id: 4, x0: 102, y0: 74, x1: 285, y1: 84, xHot: 295, yHot: 104 },
      { id: 5, x0: 64, y0: 108, x1: 185, y1: 60, xHot: 125, yHot: 132 },
      { id: 6, x0: 118, y0: 130, x1: 245, y1: 104, xHot: 75, yHot: 72 },
    ];
    const isBarrierOpen = stepIndex >= 1;
    const isHot = stepIndex === 3;

    return (
      <svg
        viewBox="0 0 340 190"
        className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
        role="img"
        aria-label="ব্যাপনের কণা গতি ও তাপমাত্রার প্রভাব অ্যানিমেশন"
      >
        <rect
          x="26"
          y="40"
          width="288"
          height="112"
          rx="10"
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.3}
          strokeWidth={2}
        />
        {/* Divider barrier in step 0 */}
        {!isBarrierOpen ? (
          <line
            x1="168"
            y1="40"
            x2="168"
            y2="152"
            stroke="#f59e0b"
            strokeWidth={2.5}
            strokeDasharray="4 3"
          />
        ) : null}

        {particles.map((p, idx) => {
          const tx = isHot ? p.xHot : isBarrierOpen ? p.x1 : p.x0;
          const ty = isHot ? p.yHot : isBarrierOpen ? p.y1 : p.y0;
          return (
            <motion.circle
              key={p.id}
              animate={{
                cx: [tx, tx + (idx % 2 === 0 ? 14 : -14), tx],
                cy: [ty, ty + (idx % 2 === 0 ? -10 : 10), ty],
              }}
              transition={{
                duration: isHot ? 0.7 : 1.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              r={6}
              fill={isHot ? "#f59e0b" : "#2563eb"}
            />
          );
        })}

        <text x="26" y="24" fontSize="10.5" fill="currentColor" opacity={0.75}>
          {stepIndex === 0
            ? "কণাগুলো বাঁ পাশে আবদ্ধ অবস্থায় ছোটাছুটি করছে"
            : stepIndex === 1
              ? "পর্দা সরালে কণাগুলো কম ঘনত্বের ডান দিকে ছড়ায়"
              : "তাপমাত্রা বেশি (T ↑) ⇒ কণার বেগ ও ব্যাপন দ্রুত"}
        </text>
      </svg>
    );
  }

  // bohr-photon
  const radii = [32, 54, 76];
  const activeOrbit = stepIndex === 0 ? 0 : stepIndex === 1 ? 2 : 0;
  const targetR = radii[activeOrbit];

  return (
    <svg
      viewBox="0 0 340 190"
      className="h-auto w-full rounded-xl border border-border bg-surface-muted/40"
      role="img"
      aria-label="বোর পরমাণুর ইলেকট্রন শক্তিস্তর পরিবর্তন অ্যানিমেশন"
    >
      <g transform="translate(170, 95)">
        {radii.map((r, idx) => (
          <circle
            key={r}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeOpacity={idx === activeOrbit ? 0.55 : 0.2}
            strokeDasharray={idx === activeOrbit ? undefined : "3 3"}
            strokeWidth={idx === activeOrbit ? 1.75 : 1}
          />
        ))}
        {/* Nucleus */}
        <circle r={10} fill="#ef4444" />
        <text textAnchor="middle" y={3.5} fontSize={9} fill="#ffffff" fontWeight={700}>
          +
        </text>
        {/* Electron */}
        <motion.circle
          animate={{ cx: targetR, cy: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          r={6}
          fill="#2563eb"
          stroke="#ffffff"
          strokeWidth={1.5}
        />
        {/* Photon indicator */}
        {stepIndex === 1 ? (
          <motion.g
            initial={{ x: -135, opacity: 0 }}
            animate={{ x: -targetR - 10, opacity: [0, 1, 0.2] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            <path d="M 0 0 Q 6 -7 12 0 T 24 0" fill="none" stroke="#f59e0b" strokeWidth={2.5} />
            <text x="0" y="-10" fontSize="9" fill="#f59e0b" fontWeight={600}>
              ফোটন শোষণ
            </text>
          </motion.g>
        ) : null}
        {stepIndex === 2 ? (
          <motion.g
            initial={{ x: 38, opacity: 1 }}
            animate={{ x: 130, opacity: [1, 1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
          >
            <path d="M 0 0 Q 6 -7 12 0 T 24 0" fill="none" stroke="#10b981" strokeWidth={2.5} />
            <text x="-8" y="-10" fontSize="9" fill="#10b981" fontWeight={600}>
              ফোটন বিকিরণ
            </text>
          </motion.g>
        ) : null}
      </g>
    </svg>
  );
}

export function StepStory({ title, scene, steps }: StepStoryProps) {
  const resolvedSteps = steps ?? DEFAULT_STEPS[scene];
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % resolvedSteps.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [autoPlay, resolvedSteps.length]);

  const current = resolvedSteps[active] ?? resolvedSteps[0];

  return (
    <div className="my-7 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/50 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-accent">
          <Layers className="h-4 w-4" aria-hidden="true" />
          <span>{title}</span>
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs text-foreground transition-colors hover:border-border-strong"
        >
          {autoPlay ? (
            <>
              <Pause className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>অটো-প্লে থামান</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3 text-accent" aria-hidden="true" />
              <span>অটো-প্লে</span>
            </>
          )}
        </button>
      </div>

      {/* Step selector tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-border/70 px-4 py-2.5">
        {resolvedSteps.map((step, idx) => {
          const isCurrent = idx === active;
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => {
                setActive(idx);
                setAutoPlay(false);
              }}
              className={cn(
                "relative rounded-lg px-2.5 py-1 text-xs transition-colors",
                isCurrent
                  ? "font-semibold text-accent"
                  : "text-muted hover:text-foreground"
              )}
            >
              {isCurrent ? (
                <motion.span
                  layoutId={`story-pill-${scene}`}
                  className="absolute inset-0 rounded-lg bg-accent/10 border border-accent/30"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                />
              ) : null}
              <span className="relative z-10">
                ধাপ {toBanglaDigits(idx + 1)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 p-4 sm:p-5 md:grid-cols-[1.05fr_1fr] md:items-center">
        <SceneCanvas scene={scene} stepIndex={active} />

        <div className="min-h-[168px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.22 }}
              className="space-y-2.5"
            >
              {current.tag ? (
                <span className="inline-block rounded-md bg-surface-muted px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                  {current.tag}
                </span>
              ) : null}
              <h4 className="text-base font-bold text-foreground">
                {current.title}
              </h4>
              <p className="text-sm leading-relaxed text-muted">
                {current.explanation}
              </p>
              {current.equation ? (
                <div className="rounded-lg border border-border bg-surface-muted/70 px-3 py-2 font-mono text-xs text-foreground">
                  {current.equation}
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3">
            <button
              type="button"
              disabled={active === 0}
              onClick={() => {
                setActive((p) => Math.max(0, p - 1));
                setAutoPlay(false);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs text-foreground disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              আগের ধাপ
            </button>

            <span className="text-xs text-subtle">
              {toBanglaDigits(active + 1)} / {toBanglaDigits(resolvedSteps.length)}
            </span>

            <button
              type="button"
              disabled={active === resolvedSteps.length - 1}
              onClick={() => {
                setActive((p) => Math.min(resolvedSteps.length - 1, p + 1));
                setAutoPlay(false);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs text-foreground disabled:opacity-40"
            >
              পরের ধাপ
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
